import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LOCALES } from '~/i18n/locales';
import { loadMessages } from '~/i18n/messages';
import { ADSENSE_ID } from '~/lib/ads';
import { GA_ID } from '~/lib/analytics';
import { loadPage } from '~/lib/content';
import { getRouter } from '~/router';
import { answerConsent, consentStore, initConsent, resetConsent } from '~/stores/consent';
import vercel from '../vercel.json';

const HOST = 'logoly.pro';
const MONTH = 1000 * 60 * 60 * 24 * 31;
const scripts = () => [
  ...document.querySelectorAll<HTMLScriptElement>(
    'script[src*="googletagmanager"], script[src*="clarity.ms"]',
  ),
];
const ads = () => document.querySelectorAll('script[src*="googlesyndication"]');
const google = () => (window.dataLayer ?? []).map((entry) => [...(entry as IArguments)]);
const clarity = () => (window.clarity?.q ?? []).map((entry) => [...(entry as IArguments)]);
const asking = () => consentStore.state.asking;
const saved = () => JSON.parse(localStorage.getItem('logoly-stats') ?? 'null');
const remember = (answer: string, age = 0) =>
  localStorage.setItem('logoly-stats', JSON.stringify({ answer, at: Date.now() - age }));

/** /region 的回答：europe、other，或者出错 */
let region: () => Promise<Response>;
const from = (text: string, status = 200) => {
  region = async () => new Response(text, { status });
};
const asked = vi.fn();
const realFetch = globalThis.fetch;

beforeEach(() => {
  resetConsent();
  asked.mockClear();
  from('europe\n');
  vi.stubGlobal('fetch', (url: string, init?: RequestInit) => {
    if (url !== '/region') return realFetch(url, init);
    asked();
    return region();
  });
});
afterEach(() => {
  vi.stubGlobal('fetch', realFetch);
  for (const script of [...scripts(), ...ads()]) script.remove();
  for (const key of ['gtag', 'dataLayer', 'clarity', `ga-disable-${GA_ID}`] as const) {
    delete window[key];
  }
});

const nothingLoaded = () => {
  expect(scripts()).toHaveLength(0);
  expect(ads()).toHaveLength(0);
  expect(window.gtag).toBeUndefined();
  expect(window.clarity).toBeUndefined();
};

describe('统计要不要先问', () => {
  it('欧洲访客：先问，同意之前什么都不加载', async () => {
    await initConsent(HOST);
    expect(asking()).toBe(true);
    nothingLoaded();
  });

  it('同意后两个统计都启动，当前这一页算一次浏览，以后不再问', async () => {
    await initConsent(HOST);
    answerConsent('agreed', HOST);
    expect(asking()).toBe(false);
    expect(scripts()).toHaveLength(2);
    // config 会上报当前页的浏览，同意的信号要排在它前面
    expect(google().map(([command]) => command)).toEqual(['consent', 'js', 'config']);
    expect(google()[0][2]).toMatchObject({ analytics_storage: 'granted', ad_storage: 'denied' });
    expect(clarity()).toEqual([
      ['consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' }],
    ]);
    expect(saved().answer).toBe('agreed');
  });

  it('同意过的欧洲访客再来：统计直接启动，不问，也没有广告', async () => {
    remember('agreed', 5 * MONTH);
    await initConsent(HOST);
    expect(asking()).toBe(false);
    expect(scripts()).toHaveLength(2);
    expect(ads()).toHaveLength(0);
    expect(google()[0][0]).toBe('consent');
  });

  it('拒绝后什么都不加载，再来也不问', async () => {
    const reload = vi.fn();
    await initConsent(HOST);
    answerConsent('declined', HOST, reload);
    expect(asking()).toBe(false);
    expect(reload).not.toHaveBeenCalled();
    await initConsent(HOST);
    expect(asking()).toBe(false);
    nothingLoaded();
  });

  it('先同意再拒绝：停下、删掉 Cookie、重新打开页面', async () => {
    const reload = vi.fn();
    await initConsent(HOST);
    answerConsent('agreed', HOST);
    for (const name of ['_ga', '_ga_ABC', '_clck', '_clsk', 'other']) {
      // biome-ignore lint/suspicious/noDocumentCookie: 测试
      document.cookie = `${name}=1; path=/`;
    }
    answerConsent('declined', HOST, reload);
    expect(window[`ga-disable-${GA_ID}`]).toBe(true);
    expect(clarity().at(-1)?.[1]).toMatchObject({ analytics_Storage: 'denied' });
    expect(document.cookie).toBe('other=1');
    expect(reload).toHaveBeenCalledOnce();
    expect(saved().answer).toBe('declined');
  });

  it('先拒绝再同意：马上启动', async () => {
    remember('declined');
    await initConsent(HOST);
    nothingLoaded();
    answerConsent('agreed', HOST);
    expect(scripts()).toHaveLength(2);
  });

  it('在另一个标签页拒绝，这一页也停下', async () => {
    remember('agreed');
    await initConsent(HOST);
    remember('declined');
    window.dispatchEvent(new StorageEvent('storage', { key: 'logoly-stats' }));
    expect(window[`ga-disable-${GA_ID}`]).toBe(true);
  });

  it('欧洲以外：不问，直接启动，和以前一样', async () => {
    from('other\n');
    await initConsent(HOST);
    expect(asking()).toBe(false);
    expect(scripts()).toHaveLength(2);
    expect(google().map(([command]) => command)).toEqual(['js', 'config']);
    expect(clarity()).toEqual([]);
  });

  it.each(['logoly.pro', 'www.logoly.pro'])('欧洲以外的 %s 上有广告，只加载一次', async (host) => {
    from('other\n');
    await initConsent(host);
    await initConsent(host);
    expect([...ads()].map((script) => script.getAttribute('src'))).toEqual([
      `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`,
    ]);
  });

  it('欧洲以外同意过统计的访客也有广告', async () => {
    from('other');
    remember('agreed');
    await initConsent(HOST);
    expect(ads()).toHaveLength(1);
  });

  it('同意统计不等于同意广告：欧洲访客点了同意也没有广告', async () => {
    await initConsent(HOST);
    answerConsent('agreed', HOST);
    await initConsent(HOST);
    expect(ads()).toHaveLength(0);
  });

  it('六个月后：欧洲再问一次；欧洲以外拒绝过的一直算数', async () => {
    remember('agreed', 7 * MONTH);
    await initConsent(HOST);
    expect(asking()).toBe(true);
    nothingLoaded();

    resetConsent();
    from('other');
    remember('declined', 7 * MONTH);
    await initConsent(HOST);
    expect(asking()).toBe(false);
    nothingLoaded();
  });

  it.each<[string, () => void]>([
    ['没有国家信息', () => from('Not found', 404)],
    ['回答看不懂', () => from('<!doctype html>')],
    [
      '网络出错',
      () => {
        region = () => Promise.reject(new TypeError('offline'));
      },
    ],
  ])('认不出地区（%s）：也先问', async (_, prepare) => {
    prepare();
    await initConsent(HOST);
    expect(asking()).toBe(true);
    nothingLoaded();
  });

  it('等地区结果时已经回答了，以回答为准', async () => {
    let finish = (_: Response) => {};
    region = () => new Promise((resolve) => (finish = resolve));
    const started = initConsent(HOST);
    answerConsent('declined', HOST);
    finish(new Response('other'));
    await started;
    nothingLoaded();
  });

  it('预览网址不查地区、不自动问，同意了也不启动', async () => {
    await initConsent('logoly-abc.vercel.app');
    expect(asked).not.toHaveBeenCalled();
    expect(asking()).toBe(false);
    answerConsent('agreed', 'logoly-abc.vercel.app');
    nothingLoaded();
  });
});

describe('vercel.json 里的地区规则', () => {
  const answer = (country?: string) =>
    vercel.rewrites.find(
      ({ has: [{ value }] }) => country && new RegExp(`^${value}$`).test(country),
    )?.destination;

  it.each(['DE', 'FR', 'SE', 'GR', 'IS', 'LI', 'NO', 'GB', 'CH', 'RE', 'XX'])('%s 要问', (code) => {
    expect(answer(code)).toBe('/geo/europe.txt');
  });
  it.each(['CN', 'US', 'JP', 'TR', 'RU', 'UA', 'BR'])('%s 不问', (code) => {
    expect(answer(code)).toBe('/geo/other.txt');
  });
  it('没有国家时没有规则匹配，页面当作认不出', () => {
    expect(answer()).toBeUndefined();
  });
});

describe('询问条', () => {
  async function open(url: string) {
    const router = getRouter();
    router.update({ ...router.options, history: createMemoryHistory({ initialEntries: [url] }) });
    await act(() => router.load());
    render(<RouterProvider router={router} />, { container: document });
    await screen.findByRole('banner');
  }

  it('页脚能打开，焦点移过去；两个按钮样子相同；选完收起，焦点回到页脚', async () => {
    await open('/zh/about');
    expect(screen.queryByRole('region', { name: '访问统计' })).toBeNull();
    const link = within(screen.getByRole('contentinfo')).getByRole('button', {
      name: 'Cookie 选择',
    });
    fireEvent.click(link);
    const notice = within(await screen.findByRole('region', { name: '访问统计' }));
    await waitFor(() => expect(document.activeElement?.textContent).toBe('访问统计'));
    const [decline, agree] = notice.getAllByRole('button');
    expect([decline.textContent, agree.textContent]).toEqual(['拒绝', '同意']);
    expect(decline.className).toBe(agree.className);
    expect(notice.getByRole('link').getAttribute('href')).toBe('/zh/privacy');
    fireEvent.click(decline);
    await waitFor(() => expect(screen.queryByRole('region', { name: '访问统计' })).toBeNull());
    expect(document.activeElement).toBe(link);
    expect(saved().answer).toBe('declined');
  });

  it('自动出现时不抢焦点', async () => {
    await open('/he');
    await act(() => initConsent(HOST));
    expect(await screen.findByRole('button', { name: 'מסכימים' })).toBeTruthy();
    expect(document.querySelector('.notice')?.contains(document.activeElement)).toBe(false);
  });

  it.each(LOCALES)('%s 的隐私政策写了怎样改选择', async (locale) => {
    const { stats } = await loadMessages(locale);
    expect(await loadPage('privacy', locale)).toContain(stats.choice);
  });
});
