import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as exporter from '~/lib/export';
import { getRouter } from '~/router';
import { generatorStore, resetGenerator } from '~/stores/generator';
import vercel from '../vercel.json';

async function open(url: string, saved?: object) {
  if (saved) localStorage.setItem('logoly-v1', JSON.stringify(saved));
  const router = getRouter();
  router.update({ ...router.options, history: createMemoryHistory({ initialEntries: [url] }) });
  await act(() => router.load());
  render(<RouterProvider router={router} />, { container: document });
  await screen.findByRole('banner');
  return router;
}

/** 墙上的 Logo 是图片，从地址里还原出 SVG */
const svgOf = (root: Element | null | undefined) =>
  decodeURIComponent(root?.querySelector('.art img')?.getAttribute('src')?.split(',')[1] ?? '');
const cards = () => [...document.querySelectorAll<HTMLElement>('.wall .card')];
const drawn = () =>
  waitFor(
    () => {
      expect(cards().length).toBeGreaterThan(0);
      for (const card of cards()) expect(card.querySelector('.open img')).toBeTruthy();
    },
    { timeout: 15000 },
  );
const type = (label: string | RegExp, value: string, root: HTMLElement = document.body) =>
  fireEvent.input(within(root).getByLabelText(label), {
    target: { value },
    inputType: 'insertText',
  });
/** 打开下拉框，选一项 */
async function choose(label: string | RegExp, option: string | RegExp) {
  fireEvent.click(await screen.findByRole('combobox', { name: label }));
  const item = await screen.findByRole('option', { name: option });
  fireEvent.pointerDown(item);
  fireEvent.click(item);
}
/** 打开字体列表，返回浮层 */
async function openFonts() {
  fireEvent.click(screen.getByRole('combobox', { name: /^字体/ }));
  return screen.findByRole('dialog', { name: '字体' });
}
const stored = () => JSON.parse(localStorage.getItem('logoly-v1') ?? '{}');
const wallName = () => screen.getByLabelText('名字');

async function openFirst(style: string) {
  await open(`/zh/${style}/make`);
  await drawn();
  fireEvent.click(cards()[0].querySelector('.open') as HTMLElement);
  return screen.findByRole('dialog');
}

beforeEach(resetGenerator);

describe('首页', () => {
  it('打开就是 Logo 墙，根网址是英文，/zh 是中文', async () => {
    await open('/');
    expect(document.documentElement.lang).toBe('en');
    await drawn();
    cleanup();
    await open('/zh');
    expect(document.documentElement.lang).toBe('zh-CN');
    await drawn();
  });

  it('/en 转到根网址，参数还在', async () => {
    const router = await open('/en/pixel/make?layout=stacked');
    expect(router.state.location.href).toBe('/pixel/make?layout=stacked');
  });

  it('旧网址都跳到首页', () => {
    const targets = Object.fromEntries(vercel.redirects.map((r) => [r.source, r.destination]));
    expect(targets).toEqual({
      '/onlyfans{/}?': '/',
      '/make{/}?': '/',
      '/zh/make{/}?': '/zh',
      '/vertical-ph{/}?': '/pornhub/make?layout=stacked',
    });
  });

  it.each([
    ['/onlyfans', 'Page not found'],
    ['/nostyle/make', 'Page not found'],
    ['/overlap/other', 'Page not found'],
    ['/nolanguage/overlap/make', 'Page not found'],
    ['/zh/nostyle', '没有这个页面'],
    ['/zh/nostyle/make', '没有这个页面'],
  ])('不存在的网址 %s', async (url, message) => {
    await open(url);
    expect(await screen.findByText(message)).toBeTruthy();
  });

  it('?view=风格 的旧链接转到新网址', async () => {
    const router = await open('/zh?view=pixel');
    await waitFor(() => expect(router.state.location.href).toBe('/zh/pixel/make'));
    await waitFor(() => expect(cards().length).toBeGreaterThanOrEqual(11));
  });
});

describe('Logo 墙', () => {
  it('铺出每种风格，隐藏不适合的并说明原因', async () => {
    await open('/zh');
    await drawn();
    // 没填副标题，少一种“主副标题”，每种三个
    expect(cards()).toHaveLength(25 * 3);
    expect(screen.getByText(/主副标题（填上副标题才会出现）/)).toBeTruthy();
    type(/副标题/, 'coffee');
    await waitFor(() => expect(cards()).toHaveLength(26 * 3));
  });

  it('PornHub 风格排第一，第一张是经典配色，换一批之后也是', async () => {
    await open('/zh');
    await drawn();
    const tabs = within(screen.getByRole('navigation', { name: '按风格筛选' }));
    expect(tabs.getAllByRole('link')[1].textContent).toBe('PornHub 风格');
    const first = () => ({
      style: cards()[0].querySelector('small')?.textContent,
      background: cards()[0].style.getPropertyValue('--b'),
    });
    expect(first()).toEqual({ style: 'PornHub 风格', background: '#000000' });
    fireEvent.click(screen.getByRole('button', { name: '换一批' }));
    expect(first()).toEqual({ style: 'PornHub 风格', background: '#000000' });
    expect(screen.getByText('Logoly 和 Pornhub 没有任何关系。')).toBeTruthy();
  });

  it('/vertical-ph 跳过来时，上下排的在前面', async () => {
    const { destination } =
      vercel.redirects.find(({ source }) => source.startsWith('/vertical-ph')) ?? {};
    await open(destination ?? '');
    await drawn();
    const taller = cards().map((card) => {
      const [, , width, height] =
        svgOf(card)
          .match(/viewBox="([^"]+)"/)?.[1]
          .split(' ') ?? [];
      return Number(height) / Number(width) > 0.45;
    });
    expect(taller[0]).toBe(true);
    expect(taller).toEqual([...taller].sort((a, b) => Number(b) - Number(a)));
  });

  it('每种风格有自己的网址，换风格不丢正在输入的名字，能后退', async () => {
    const router = await open('/');
    const input = screen.getByLabelText('Name');
    type('Name', 'Pebble');
    fireEvent.click(screen.getByRole('link', { name: 'Pixel' }));
    await waitFor(() => expect(router.state.location.href).toBe('/pixel/make'));
    await waitFor(() => expect(cards().length).toBeGreaterThanOrEqual(11));
    expect(new Set(cards().map((c) => c.querySelector('small')?.textContent))).toEqual(
      new Set(['Pixel']),
    );
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Pixel logo maker');
    expect(document.title).toBe('Pixel logo maker · Logoly');
    expect(document.querySelectorAll('.tabs [aria-current], .tabs .on')).toHaveLength(1);
    expect(screen.getByLabelText('Name')).toBe(input);
    act(() => router.history.back());
    await waitFor(() => expect(router.state.location.href).toBe('/'));
    expect(screen.getByLabelText('Name')).toBe(input);
    expect((input as HTMLInputElement).value).toBe('Pebble');
  });

  it('名字不适合当前风格时留在原地，说明原因', async () => {
    const router = await open('/zh/swap/make');
    await waitFor(() => expect(cards().length).toBeGreaterThanOrEqual(11));
    type('名字', '山野');
    expect(await screen.findByText('“山野”不适合“字母换图形”，只支持英文。')).toBeTruthy();
    expect(router.state.location.href).toBe('/zh/swap/make');
  });

  it('输入法拼写时不重画', async () => {
    await open('/zh');
    const input = wallName();
    fireEvent.compositionStart(input);
    const event = new InputEvent('input', { bubbles: true, isComposing: true });
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, 'shan');
    fireEvent(input, event);
    expect(generatorStore.state.name).toBe('Logoly');
    fireEvent.compositionEnd(input);
    expect(generatorStore.state.name).toBe('shan');
  });

  it('收藏、取消、撤销，刷新后还在', async () => {
    const router = await open('/zh');
    await drawn();
    const heart = cards()[1].querySelector('.fav') as HTMLElement;
    fireEvent.click(heart);
    expect(heart.getAttribute('aria-pressed')).toBe('true');
    expect(stored().favs).toHaveLength(1);
    expect(stored().favs[0]).not.toHaveProperty('id');

    fireEvent.click(screen.getByRole('link', { name: '收藏 1' }));
    await waitFor(() => expect(router.state.location.search).toEqual({ view: 'fav' }));
    await waitFor(() => expect(cards()).toHaveLength(1));
    fireEvent.click(cards()[0].querySelector('.fav') as HTMLElement);
    expect(screen.getByText(/还没有收藏/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: '撤销' }));
    expect(cards()).toHaveLength(1);
    expect(stored().favs).toHaveLength(1);
  });

  it('读得出原型最早版本的收藏，并保持单行', async () => {
    const spec = { style: 'word', fl: 'outfit-700', fc: 'noto-sans-sc-900', o: {}, ik: 1 };
    const p = { bg: '#ffffff', fg: '#111113', ac: '#2f5bff', on: '#ffffff' };
    await open('/zh?view=fav', {
      seed: 9,
      name: 'Hello World Studio',
      favs: [{ ...spec, p }],
    });
    await waitFor(() => expect(cards()).toHaveLength(1));
    expect(generatorStore.state.favorites[0].o.ln).toBe('1');
    expect((wallName() as HTMLInputElement).value).toBe('Hello World Studio');
  });
});

describe('微调', () => {
  it('改了能撤销和还原，关掉后留在墙上，还能再撤销', async () => {
    const dialog = await openFirst('badge');
    const pressed = () =>
      within(dialog)
        .getAllByRole('button', { pressed: true })
        .map((button) => button.textContent);
    const before = generatorStore.state.specs.find((spec) => spec.style === 'badge');
    const target = before?.o.shape === 'circle' ? '水滴' : '圆形';
    fireEvent.click(within(dialog).getByRole('button', { name: target }));
    expect(pressed()).toContain(target);
    fireEvent.click(within(dialog).getByRole('button', { name: '撤销' }));
    expect(pressed()).not.toContain(target);

    fireEvent.click(within(dialog).getByRole('button', { name: target }));
    fireEvent.click(within(dialog).getByRole('button', { name: '关闭' }));
    await waitFor(() => expect(screen.queryByRole('dialog', { name: '微调 Logo' })).toBeNull());
    const now = () => generatorStore.state.specs.find((spec) => spec.id === before?.id);
    expect(now()?.o.shape).toBe(target === '水滴' ? 'drop' : 'circle');
    expect(now()).not.toHaveProperty('name');
    fireEvent.click(screen.getByRole('button', { name: '撤销' }));
    expect(now()?.o).toEqual(before?.o);
  });

  it('方向键换下一个，改动会先留下', async () => {
    const dialog = await openFirst('word');
    const [first, second] = generatorStore.state.specs.filter((spec) => spec.style === 'word');
    type('字距', '0.3', dialog);
    fireEvent.keyDown(dialog, { key: 'ArrowRight' });
    const track = (id: string) => generatorStore.state.specs.find((spec) => spec.id === id)?.track;
    expect(track(first.id)).toBe(0.3);
    expect(track(second.id)).toBeUndefined();
    expect((within(dialog).getByLabelText('字距') as HTMLInputElement).value).not.toBe('0.3');
  });

  it('名字不适合时不能下载，并说明原因', async () => {
    const dialog = await openFirst('tiles');
    type('名字', 'LongName', dialog);
    expect(
      within(dialog).getByText('“LongName”不适合“逐字方格”，名字要在 6 个字以内。'),
    ).toBeTruthy();
    const kit = within(dialog).getByRole('button', { name: '下载整套' }) as HTMLButtonElement;
    expect(kit.disabled).toBe(true);
  });

  it('从 Google Fonts 全库里搜字体，换字重和斜体，再撤销', async () => {
    const dialog = await openFirst('word');
    const press = (name: string) =>
      fireEvent.click(within(dialog).getByRole('button', { name, pressed: false }));
    const fonts = await openFonts();
    expect(await within(fonts).findByText(/^1\d{3} 款字体$/)).toBeTruthy();
    // 只画看得见的几行
    expect(within(fonts).getAllByRole('option').length).toBeLessThan(20);

    type('搜字体名', 'work sans', fonts);
    expect(within(fonts).getByText('1 款字体')).toBeTruthy();
    await waitFor(() => expect(fonts.querySelector('[data-highlighted]')).toBeTruthy());
    fireEvent.keyDown(within(fonts).getByLabelText('搜字体名'), { key: 'Enter' });
    await waitFor(() => expect(screen.queryByRole('dialog', { name: '字体' })).toBeNull());
    await choose('字重', '超粗');
    press('斜体');
    expect(within(dialog).getByRole('button', { name: '斜体' }).ariaPressed).toBe('true');
    fireEvent.click(within(dialog).getByRole('button', { name: '收藏' }));
    expect(stored().favs[0].fl).toBe('gf:Work Sans:900i');
    fireEvent.click(within(dialog).getAllByRole('button', { name: '撤销' })[0]);
    expect(within(dialog).getByRole('button', { name: '正体' }).ariaPressed).toBe('true');
  });

  it('只看有斜体的字体', async () => {
    const dialog = await openFirst('word');
    const fonts = await openFonts();
    fireEvent.click(within(fonts).getByRole('button', { name: '斜体' }));
    expect(within(fonts).getByText(/^3\d{2} 款字体$/)).toBeTruthy();
    // 点选之后不收起来，方便接着试
    fireEvent.click(within(fonts).getAllByRole('option')[2]);
    expect(within(dialog).getByRole('button', { name: '斜体' }).ariaPressed).toBe('true');
    expect(screen.getByRole('dialog', { name: '字体' })).toBeTruthy();
  });

  it('中文名字列出 Google 上的中文字体', async () => {
    const dialog = await openFirst('word');
    const label = () => screen.getByRole('combobox', { name: /^字体/ }).ariaLabel;
    const latin = label();
    type('名字', '山野咖啡', dialog);
    await waitFor(() => expect(label()).not.toBe(latin));
    const fonts = await openFonts();
    type('搜字体名', '霞鹜文楷 TC', fonts);
    fireEvent.click(within(fonts).getByRole('option', { name: '霞鹜文楷 TC' }));
    fireEvent.click(within(dialog).getByRole('button', { name: '收藏' }));
    expect(stored().favs[0].fc).toBe('gc:LXGW WenKai TC');
  });

  it('Google 的字体取不到时可以重试', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const online = globalThis.fetch;
    const offline = vi.fn(async (url: string) => {
      if (url.startsWith('https://')) throw new Error('offline');
      return online(url);
    });
    vi.stubGlobal('fetch', offline);
    const dialog = await openFirst('word');
    const fonts = await openFonts();
    type('搜字体名', 'karla', fonts);
    fireEvent.click(within(fonts).getByRole('option', { name: 'Karla' }));
    const retry = await within(dialog).findByRole('button', { name: '重试' });
    vi.stubGlobal('fetch', online);
    fireEvent.click(retry);
    await waitFor(() => expect(dialog.querySelector('.big .art img')).toBeTruthy());
    expect(within(dialog).queryByRole('button', { name: '重试' })).toBeNull();
  });

  it('颜色太接近时提醒', async () => {
    const dialog = await openFirst('word');
    type('底色', '#ffffff', dialog);
    type('文字', '#fffff0', dialog);
    expect(within(dialog).getByText(/两种颜色太接近/)).toBeTruthy();
  });

  it('下载 SVG', async () => {
    const download = vi.spyOn(exporter, 'download').mockImplementation(() => {});
    const dialog = await openFirst('icon');
    fireEvent.click(within(dialog).getByRole('button', { name: 'SVG' }));
    await waitFor(() => expect(download).toHaveBeenCalled());
    const [name, blob] = download.mock.calls[0];
    expect(name).toBe('Logoly-logo.svg');
    expect(blob.type).toBe('image/svg+xml');
    expect(within(dialog).getByText('已导出 SVG。')).toBeTruthy();
  });

  it('下载 PDF', async () => {
    const download = vi.spyOn(exporter, 'download').mockImplementation(() => {});
    const dialog = await openFirst('pornhub');
    type('名字', '山野咖啡', dialog);
    fireEvent.click(within(dialog).getByRole('button', { name: 'PDF' }));
    await within(dialog).findByText('已导出 PDF。');
    const [name, blob] = download.mock.lastCall ?? [];
    expect(name).toBe('山野咖啡-logo.pdf');
    expect(blob?.type).toBe('application/pdf');
  });

  it('下载只统计一次，不带用户输入的名字', async () => {
    vi.spyOn(exporter, 'download').mockImplementation(() => {});
    window.gtag = vi.fn();
    const dialog = await openFirst('icon');
    type('名字', '山野咖啡', dialog);
    fireEvent.click(within(dialog).getByRole('button', { name: 'SVG' }));
    await within(dialog).findByText('已导出 SVG。');
    expect(vi.mocked(window.gtag).mock.calls).toEqual([['event', 'download', { format: 'svg' }]]);
    delete window.gtag;
  });
});
