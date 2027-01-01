import { readFileSync } from 'node:fs';
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { STYLES } from '~/engine/engine.js';
import { LOCALES, languageOf, localePath } from '~/i18n/locales';
import { stylePageText } from '~/i18n/style-pages';
import { isStyle, loadStyleText, styleLocales } from '~/lib/content';
import * as exporter from '~/lib/export';
import { parseMarkdown } from '~/lib/markdown';
import { pageHead } from '~/lib/seo';
import { PAGES, SITE_URL } from '~/lib/site';
import { getRouter } from '~/router';
import { resetGenerator, setBrief } from '~/stores/generator';

async function open(url: string) {
  const router = getRouter();
  router.update({ ...router.options, history: createMemoryHistory({ initialEntries: [url] }) });
  await act(() => router.load());
  render(<RouterProvider router={router} />, { container: document });
  await screen.findByRole('banner');
  return router;
}
const meta = (name: string) =>
  document.querySelector(`meta[name="${name}"]`)?.getAttribute('content');
const canonical = () => document.querySelector('link[rel="canonical"]')?.getAttribute('href');

beforeEach(resetGenerator);
afterEach(() => vi.restoreAllMocks());

describe('介绍和条款页', () => {
  it.each(['faq', ...PAGES])('/%s 有标题、简介，页脚能点到', async (page) => {
    await open(`/${page}`);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBeTruthy();
    expect(meta('description')?.length).toBeGreaterThan(40);
    expect(canonical()).toBe(`https://www.logoly.pro/${page}`);
    expect(document.body.textContent).not.toMatch(/\{\w+\}/);
    const footer = within(screen.getByRole('contentinfo'));
    const links = footer.getAllByRole('link').map((link) => link.getAttribute('href'));
    expect(links.slice(0, 6)).toEqual(['/faq', ...PAGES.map((id) => `/${id}`)]);
  });

  it('译文说明以英文版为准，站内链接留在当前语言', async () => {
    await open('/ja/terms');
    expect(screen.getByRole('link', { name: '英語版' }).getAttribute('href')).toBe('/terms');
    const hrefs = [...document.querySelectorAll('main a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('/ja/licenses');
    expect(hrefs).toContain('mailto:xiqingongzi+logoly@gmail.com');
  });

  it('许可页列出放在本站的每款字体', async () => {
    await open('/licenses');
    expect(document.querySelectorAll('a[href^="/fonts/licenses/"]')).toHaveLength(34);
  });
});

describe('风格说明页', () => {
  it('还没写文字时不收录，有样子和去做一个的按钮', async () => {
    const router = await open('/zh/overlap');
    expect(meta('robots')).toBe('noindex');
    expect(canonical()).toBeUndefined();
    await waitFor(() => expect(document.querySelectorAll('.samples .art img')).toHaveLength(6));
    fireEvent.click(screen.getByRole('link', { name: '做一个' }));
    await waitFor(() => expect(router.state.location.href).toBe('/zh/overlap/make'));
    expect(canonical()).toBe('https://www.logoly.pro/zh/overlap/make');
  });

  it('写了文字的语言才收录，互相连起来', () => {
    const page = { path: '/overlap', title: 't', locales: ['zh', 'ja'] as const };
    const head = pageHead({ ...page, locales: [...page.locales], locale: 'zh' });
    expect(head.links?.map(({ href }) => href)).toEqual([
      'https://www.logoly.pro/zh/overlap',
      'https://www.logoly.pro/zh/overlap',
      'https://www.logoly.pro/ja/overlap',
    ]);
    const other = pageHead({ ...page, locales: [...page.locales], locale: 'en' });
    expect(other.meta).toContainEqual({ name: 'robots', content: 'noindex' });
  });

  const written = LOCALES.flatMap((locale) =>
    STYLES.filter(({ id }) => styleLocales(id).includes(locale)).map(({ id }) => ({ locale, id })),
  );
  it.each(written)('$locale 的 $id 有说明，制作页能点到，标题不重复', async ({ locale, id }) => {
    const path = localePath(locale, `/${id}`);
    await open(path);
    expect(meta('robots')).toBeUndefined();
    expect(canonical()).toBe(`https://www.logoly.pro${path}`);
    expect(meta('description')?.length).toBeGreaterThan(40);
    const heading = screen.getByRole('heading', { level: 1 }).textContent;
    cleanup();
    await open(`${path}/make`);
    const own = stylePageText(locale, id);
    expect(screen.getByRole('link', { name: own?.guide }).getAttribute('href')).toBe(path);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(own?.title);
    expect(own?.title).not.toBe(heading);
  });

  it('说明里的站内链接都指向存在的页面', async () => {
    for (const { locale, id } of written) {
      const text = await loadStyleText(id, locale);
      for (const [, href] of text.matchAll(/\]\((\/[^)]*)\)/g)) {
        const [, style, make] = href.split('/');
        expect(isStyle(style), `${locale} ${id} ${href}`).toBe(true);
        if (!make) expect(styleLocales(style)).toContain(locale);
      }
    }
  });
});

describe('语言', () => {
  it.each(LOCALES)('%s 打得开，语言和方向都对', async (locale) => {
    await open(locale === 'en' ? '/overlap/make' : `/${locale}/overlap/make`);
    const { lang, rtl } = languageOf(locale);
    expect(document.documentElement.lang).toBe(lang);
    expect(document.documentElement.dir).toBe(rtl ? 'rtl' : 'ltr');
    expect(document.querySelectorAll('link[rel="alternate"]')).toHaveLength(LOCALES.length + 1);
    expect(document.body.textContent).not.toMatch(/\{\w+\}|undefined/);
  });

  it('换语言还停在同一页，名字也还在', async () => {
    const router = await open('/overlap/make?layout=stacked');
    act(() => setBrief({ name: 'Pebble' }));
    fireEvent.click(screen.getByRole('button', { name: 'English, Language' }));
    fireEvent.click(await screen.findByRole('link', { name: 'Deutsch' }));
    await waitFor(() => expect(router.state.location.href).toBe('/de/overlap/make?layout=stacked'));
    await waitFor(() => expect(document.documentElement.lang).toBe('de'));
  });
});

describe('Clarity 录不到名字', () => {
  /** 名字和副标题只有这里有，搜得到就是漏了 */
  const NAME = 'Zyqo';
  const SUB = 'Wumpf';
  const masked = (node: Node) =>
    Boolean((node instanceof Element ? node : node.parentElement)?.closest('[data-clarity-mask]'));

  /** 没有遮住的文字、属性里都不能有名字，也不能有画着字的 SVG */
  function check() {
    const walker = document.createTreeWalker(
      document,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
    );
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node instanceof Element) {
        for (const { name, value } of node.attributes) {
          // 输入框里的内容 Clarity 总会遮住。图片地址在遮住的地方里会清空
          if (name === 'value' && node.matches('input')) continue;
          if (name === 'src' && node.matches('img') && masked(node)) continue;
          expect(unescape(value), `${node.tagName} ${name}`).not.toMatch(/zyqo|wumpf/i);
        }
        // 直接写在页面里的 SVG 只能是图标，路径遮不住
        if (node.matches('svg')) expect(node.getAttribute('viewBox')).toBe('0 0 24 24');
      } else if (!masked(node)) {
        expect(node.textContent).not.toMatch(/zyqo|wumpf/i);
      }
    }
    expect(decodeURIComponent(document.title)).not.toMatch(/zyqo|wumpf/i);
  }

  it.each(['/', '/sub/make', '/tiles/make', '/sub', '/?view=fav'])('%s', async (url) => {
    setBrief({ name: NAME, sub: SUB });
    const router = await open(url);
    act(() => setBrief({ name: NAME, sub: SUB }));
    await new Promise((done) => setTimeout(done, 1500));
    check();
    expect(decodeURIComponent(router.state.location.href)).not.toMatch(/zyqo|wumpf/i);
  });

  it('微调、提示和下载', async () => {
    let link: HTMLAnchorElement | undefined;
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      link = this;
    });
    URL.createObjectURL = () => 'blob:x';
    URL.revokeObjectURL = () => {};
    await open('/sub/make');
    act(() => setBrief({ name: `${NAME}\u0639`, sub: SUB }));
    await waitFor(() => expect(document.querySelector('.card .open img')).toBeTruthy());
    fireEvent.click(document.querySelector('.card .open') as Element);
    const dialog = await screen.findByRole('main', { name: 'Adjust logo' });
    await waitFor(() => expect(dialog.querySelectorAll('.art img').length).toBeGreaterThan(4));
    check();
    fireEvent.click(within(dialog).getByRole('combobox', { name: /^Font/ }));
    await waitFor(() =>
      expect(document.querySelectorAll('.font-item img').length).toBeGreaterThan(2),
    );
    check();
    fireEvent.click(within(dialog).getByRole('button', { name: 'SVG' }));
    await waitFor(() => expect(link).toBeTruthy());
    // 下载用的链接带着文件名，但从来不放进页面
    expect(link?.download).toContain(NAME);
    expect(link?.isConnected).toBe(false);
    expect(exporter.fileName(NAME, 'svg')).toContain(NAME);
    check();
  });
});

it('Markdown 里的标题、列表、加粗和链接', () => {
  expect(
    parseMarkdown('# 标题\n\n第一段\n接着写。\n\n## 小节\n- 一\n- **二**\n\n1. [甲](/a)'),
  ).toEqual({
    title: '标题',
    blocks: [
      { type: 'p', content: ['第一段 接着写。'] },
      { type: 'h2', content: ['小节'] },
      { type: 'ul', items: [['一'], [{ bold: '二' }]] },
      { type: 'ol', items: [[{ text: '甲', href: '/a' }]] },
    ],
  });
});

describe('给搜索引擎的信息', () => {
  const data = () =>
    JSON.parse(document.querySelector('script[type="application/ld+json"]')?.textContent ?? '{}')[
      '@graph'
    ];

  it.each(LOCALES)('%s 的首页和 PornHub 风格页各有自己的标题和简介', async (locale) => {
    const prefix = locale === 'en' ? '' : `/${locale}`;
    await open(prefix || '/');
    const home = [document.title, meta('description')];
    expect(home[0]).toMatch(/PornHub/);
    expect(home[1]).toMatch(/PornHub/);
    expect(data().map((item: { '@type': string }) => item['@type'])).toEqual(
      locale === 'en' ? ['WebSite', 'WebApplication'] : ['WebApplication'],
    );
    cleanup();
    await open(`${prefix}/pornhub/make`);
    expect(document.title).toMatch(/PornHub/);
    expect(meta('description')).toMatch(/PNG/);
    expect(home).not.toContain(document.title);
    expect(home).not.toContain(meta('description'));
  });

  it('分享信息、图标和主题色都在', async () => {
    await open('/zh');
    const property = (name: string) =>
      document.querySelector(`meta[property="${name}"]`)?.getAttribute('content');
    expect(property('og:locale')).toBe('zh_CN');
    expect(property('og:url')).toBe('https://www.logoly.pro/zh');
    expect(meta('twitter:title')).toBe(document.title);
    expect(meta('twitter:description')).toBe(meta('description'));
    expect(meta('twitter:site')).toBe('@xiqingongzi');
    expect(meta('google-adsense-account')).toBe('ca-pub-9877802927933140');
    expect(document.querySelectorAll('meta[name="theme-color"]')).toHaveLength(2);
    expect(document.querySelector('link[rel="apple-touch-icon"]')).toBeTruthy();
    expect(document.body.classList.contains('google-anno-skip')).toBe(true);
  });

  it('robots.txt 指向的网站地图和规范网址是同一个域名', () => {
    expect(readFileSync('public/robots.txt', 'utf8')).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });
});
