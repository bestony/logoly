import { readdirSync } from 'node:fs';
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { STYLES } from '~/engine/engine.js';
import * as exporter from '~/lib/export';
import { STYLE_GROUPS } from '~/lib/style-groups';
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

const findEditor = () => screen.findByRole('main', { name: '微调 Logo' });
const editor = () => screen.queryByRole('main', { name: '微调 Logo' });

async function openFirst(style: string) {
  await open(`/zh/${style}/make`);
  await drawn();
  fireEvent.click(cards()[0].querySelector('.open') as HTMLElement);
  return findEditor();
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
    expect(vercel.trailingSlash).toBe(false);
    expect(vercel.redirects.every((r) => r.permanent === true)).toBe(true);
    const targets = Object.fromEntries(vercel.redirects.map((r) => [r.source, r.destination]));
    expect(targets).toEqual({
      '/onlyfans{/}?': '/',
      '/make{/}?': '/',
      '/zh/make{/}?': '/zh',
      '/vertical-ph{/}?': '/pornhub/make?layout=stacked',
      '/tiktok{/}?': '/',
      '/twitch{/}?': '/',
      '/netflix{/}?': '/',
      '/instagram{/}?': '/',
      '/spotify{/}?': '/',
      '/whatsapp{/}?': '/',
      '/twitter{/}?': '/',
      '/xiaohongshu{/}?': '/',
      '/snapchat{/}?': '/',
      '/discord{/}?': '/',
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

describe('常见问题', () => {
  it('在自己的页面上，首页只剩 Logo 墙；首页上的旧位置转过去', async () => {
    await open('/zh');
    expect(screen.queryByText('名字会上传到服务器吗？')).toBeNull();
    expect(document.querySelector('main:not([hidden])')?.querySelectorAll('h2')).toHaveLength(0);
    cleanup();
    const router = await open('/zh#questions');
    await waitFor(() => expect(router.state.location.href).toBe('/zh/faq'));
    expect(await screen.findByRole('heading', { level: 1, name: '常见问题' })).toBeTruthy();
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(3);
  });
});

describe('Logo 墙', () => {
  it('铺出每种风格，隐藏不适合的并说明原因', async () => {
    await open('/zh');
    await drawn();
    // 没填副标题，少一种“主副标题”，每种三个
    expect(cards()).toHaveLength(31 * 3);
    type(/副标题/, 'coffee');
    await waitFor(() => expect(cards()).toHaveLength(32 * 3));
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
    expect(
      screen.getByText('Logoly 和 Pornhub、YouTube、爱奇艺、优酷、Picas 没有任何关系。'),
    ).toBeTruthy();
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
    expect(document.querySelectorAll('.style-row [aria-current], .style-row .on')).toHaveLength(1);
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
    fireEvent.click(within(dialog).getByRole('button', { name: '返回' }));
    await waitFor(() => expect(editor()).toBeNull());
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

  it('直接填色号，写得不对就说明，取色器跟着变', async () => {
    const dialog = await openFirst('word');
    const code = within(dialog).getByLabelText('文字，色号') as HTMLInputElement;
    const swatch = within(dialog).getByLabelText('文字') as HTMLInputElement;
    const before = swatch.value;
    expect(code.value).toBe(before.toUpperCase());

    // 打到三位时先不换，打满六位马上换
    type('文字，色号', '#1a2', dialog);
    expect(swatch.value).toBe(before);
    type('文字，色号', '1a2b3c', dialog);
    expect(swatch.value).toBe('#1a2b3c');
    fireEvent.blur(code);
    expect(code.value).toBe('#1A2B3C');

    type('文字，色号', '#f90', dialog);
    fireEvent.keyDown(code, { key: 'Enter' });
    expect(swatch.value).toBe('#ff9900');
    expect(code.value).toBe('#FF9900');

    type('文字，色号', '#ff99', dialog);
    expect(within(dialog).queryByRole('alert')).toBeNull();
    fireEvent.blur(code);
    expect(within(dialog).getByRole('alert').textContent).toContain('#FF9900');
    expect(code.getAttribute('aria-invalid')).toBe('true');
    expect(swatch.value).toBe('#ff9900');
    type('文字，色号', 'orange', dialog);
    expect(within(dialog).getByRole('alert')).toBeTruthy();

    // 从别处换了颜色，填错的就不要了
    fireEvent.click(within(dialog).getByRole('button', { name: '底色和文字互换' }));
    expect(within(dialog).queryByRole('alert')).toBeNull();
    expect(code.value).toBe(swatch.value.toUpperCase());

    type('文字，色号', '', dialog);
    fireEvent.blur(code);
    expect(code.value).toBe(swatch.value.toUpperCase());
  });

  it('两段字号和翻转：进导出的文件，能撤销，收藏后刷新还在', async () => {
    const download = vi.spyOn(exporter, 'download').mockImplementation(() => {});
    download.mockClear();
    const save = async () => {
      fireEvent.click(within(dialog).getByRole('button', { name: 'SVG' }));
      const count = download.mock.calls.length;
      await waitFor(() => expect(download.mock.calls.length).toBeGreaterThan(count));
      return download.mock.calls.at(-1)?.[1].text();
    };
    const dialog = await openFirst('pornhub');
    const plain = await save();
    type('后半段', '0.5', dialog);
    const small = await save();
    expect(small).not.toBe(plain);
    fireEvent.click(within(dialog).getByRole('button', { name: '180°' }));
    expect(await save()).not.toBe(small);
    fireEvent.click(within(dialog).getByRole('button', { name: '收藏' }));
    expect(stored().favs[0]).toMatchObject({ sz: [1, 0.5], flip: 'r' });

    fireEvent.click(within(dialog).getByRole('button', { name: '撤销' }));
    expect(await save()).toBe(small);
    type('后半段', '1', dialog);
    expect(await save()).toBe(plain);

    const saved = stored();
    cleanup();
    resetGenerator();
    await open('/zh?view=fav', saved);
    await waitFor(() => expect(cards()).toHaveLength(1));
    expect(generatorStore.state.favorites[0]).toMatchObject({ sz: [1, 0.5], flip: 'r' });
  });

  it('只有分成两段的才有字号，副标题也能单独调', async () => {
    const dialog = await openFirst('word');
    expect(within(dialog).queryByText('字号')).toBeNull();
    fireEvent.click(within(dialog).getByRole('button', { name: '两行' }));
    expect(within(dialog).getByText('字号')).toBeTruthy();
    expect(within(dialog).getByLabelText('前半段')).toBeTruthy();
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

  it('自己填宽和高，PNG、GIF、SVG 都按这个尺寸', async () => {
    const download = vi.spyOn(exporter, 'download').mockImplementation(() => {});
    const png = vi.spyOn(exporter, 'pngBlob').mockResolvedValue(new Blob(['png']));
    const gif = vi.spyOn(exporter, 'gifBlob').mockResolvedValue(new Blob(['gif']));
    window.gtag = vi.fn();
    const dialog = await openFirst('word');
    expect(within(dialog).queryByLabelText('宽')).toBeNull();
    await choose('尺寸', '自定义');
    await within(dialog).findByLabelText('宽');

    // 先是原来的宽，高空着，显示按比例算出来的
    const height = within(dialog).getByLabelText('高') as HTMLInputElement;
    expect((within(dialog).getByLabelText('宽') as HTMLInputElement).value).toBe('1024');
    await waitFor(() => expect(Number(height.placeholder)).toBeGreaterThan(16));
    type('宽', '２００', dialog);
    type('高', '200', dialog);
    expect((within(dialog).getByLabelText('正方形') as HTMLInputElement).disabled).toBe(true);

    fireEvent.click(within(dialog).getByRole('button', { name: 'PNG' }));
    await within(dialog).findByText('已导出 PNG。');
    fireEvent.click(within(dialog).getByRole('button', { name: 'GIF' }));
    await within(dialog).findByText('已导出 GIF。');
    for (const made of [png, gif]) {
      expect(made.mock.lastCall?.[1]).toEqual({ width: 200, height: 200 });
      expect(made.mock.lastCall?.[0].svg).toContain('width="200" height="200"');
    }
    expect(download.mock.lastCall?.[0]).toBe('Logoly-logo.gif');
    expect(vi.mocked(window.gtag).mock.lastCall).toEqual(['event', 'download', { format: 'gif' }]);
    delete window.gtag;
  });

  it('尺寸填得不对时说明范围，单个文件不能下载，整套不受影响', async () => {
    const dialog = await openFirst('word');
    await choose('尺寸', '自定义');
    await within(dialog).findByLabelText('宽');
    const button = (name: string) =>
      within(dialog).getByRole('button', { name }) as HTMLButtonElement;
    const problem = () => within(dialog).queryByText('宽和高要填 16 到 4096 的整数。');
    for (const wrong of ['5000', '15', '1.5', 'abc', '']) {
      type('宽', wrong, dialog);
      expect(problem(), wrong).toBeTruthy();
      for (const name of ['PNG', 'GIF', 'SVG', 'PDF', '复制 SVG']) {
        expect(button(name).disabled, name).toBe(true);
      }
      expect(button('下载整套').disabled).toBe(false);
    }
    // 横着的 Logo 高 4096，宽就超出了；再把宽也填上就可以
    type('高', '4096', dialog);
    await waitFor(() => expect(problem()).toBeTruthy());
    type('宽', '4096', dialog);
    expect(problem()).toBeNull();
    expect(button('PNG').disabled).toBe(false);
  });

  it('下载 favicon.ico 和全部网站图标', async () => {
    const download = vi.spyOn(exporter, 'download').mockImplementation(() => {});
    vi.spyOn(exporter, 'buildFavicon').mockResolvedValue(new Blob(['ico']));
    vi.spyOn(exporter, 'buildIconPack').mockResolvedValue(new Blob(['zip']));
    window.gtag = vi.fn();
    const dialog = await openFirst('pornhub');
    type('名字', '山野咖啡', dialog);
    const row = within(within(dialog).getByRole('group', { name: 'Favicon' }));
    fireEvent.click(row.getByRole('button', { name: 'favicon.ico' }));
    await within(dialog).findByText('已导出 favicon.ico。');
    expect(download.mock.lastCall?.[0]).toBe('favicon.ico');
    fireEvent.click(row.getByRole('button', { name: '全部网站图标' }));
    await within(dialog).findByText(/^网站图标已保存/);
    expect(download.mock.lastCall?.[0]).toBe('山野咖啡-favicon.zip');
    expect(vi.mocked(window.gtag).mock.calls).toEqual([
      ['event', 'download', { format: 'ico' }],
      ['event', 'download', { format: 'icons' }],
    ]);
    delete window.gtag;
  });

  it('网站图标按实际大小预览；名字不适合这种风格时不能下载', async () => {
    const dialog = await openFirst('swap');
    const row = within(dialog).getByRole('group', { name: 'Favicon' });
    await waitFor(() => expect(row.querySelectorAll('.art img')).toHaveLength(2));
    type('名字', '山野咖啡', dialog);
    await waitFor(() => expect(row.querySelector('.art img')).toBeNull());
    for (const button of within(row).getAllByRole('button')) {
      expect((button as HTMLButtonElement).disabled).toBe(true);
    }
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

describe('微调是普通页面', () => {
  const href = (router: Awaited<ReturnType<typeof open>>) => router.state.location.href;
  const openCard = async (index: number) => {
    await drawn();
    fireEvent.click(cards()[index].querySelector('.open') as HTMLElement);
    return findEditor();
  };

  it('有页头和页脚，网址是那种风格自己的；后退回到墙上，焦点回到那张', async () => {
    const router = await open('/zh');
    const page = await openCard(0);
    expect(href(router)).toBe('/zh/pornhub/make');
    expect(screen.getByRole('banner')).toBeTruthy();
    expect(screen.getByRole('contentinfo')).toBeTruthy();
    expect(document.activeElement).toBe(page);
    // 墙还在，只是藏起来，也没有跟着网址重排
    expect(document.querySelector<HTMLElement>('main:has(.wall)')?.hidden).toBe(true);
    expect(cards()).toHaveLength(31 * 3);

    type('名字', '山野', page);
    fireEvent.click(within(page).getByRole('button', { name: '返回' }));
    await waitFor(() => expect(editor()).toBeNull());
    expect(href(router)).toBe('/zh');
    expect(cards()).toHaveLength(31 * 3);
    expect(document.activeElement).toBe(cards()[0].querySelector('.open'));
    expect(generatorStore.state.specs[0].name).toBe('山野');

    act(() => router.history.forward());
    const again = within(await findEditor());
    expect((again.getByLabelText('名字') as HTMLInputElement).value).toBe('山野');
  });

  it('PornHub 风格：从菜单进去，换成上下排，改颜色和名字，再下载', async () => {
    const download = vi.spyOn(exporter, 'download').mockImplementation(() => {});
    const router = await open('/zh/about');
    const menu = within(screen.getByRole('navigation', { name: '菜单' }));
    fireEvent.click(menu.getAllByRole('link', { name: 'PornHub 风格' })[0]);
    await waitFor(() => expect(href(router)).toBe('/zh/pornhub/make'));
    const page = await openCard(0);
    fireEvent.click(within(page).getByRole('button', { name: '上下', pressed: false }));
    type('名字', 'My Blog', page);
    type('强调色', '#00aaff', page);
    fireEvent.click(within(page).getByRole('button', { name: 'SVG' }));
    await within(page).findByText('已导出 SVG。');
    const [name, blob] = download.mock.lastCall ?? [];
    expect(name).toBe('My-Blog-logo.svg');
    const svg = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.readAsText(blob as Blob);
    });
    expect(svg).toContain('#00aaff');
  });

  it('换到别的风格时网址跟着换，不多出历史记录', async () => {
    const router = await open('/zh');
    const page = await openCard(0);
    const second = generatorStore.state.specs[1].style;
    fireEvent.click(within(page).getByRole('button', { name: '下一个' }));
    await waitFor(() => expect(href(router)).toBe(`/zh/${second}/make`));
    act(() => router.history.back());
    await waitFor(() => expect(href(router)).toBe('/zh'));
    await waitFor(() => expect(editor()).toBeNull());
  });

  it('从页头去别的地方，改动留下；点同一种风格就回到它的墙', async () => {
    const router = await open('/zh/pornhub/make');
    const page = await openCard(0);
    const id = cards()[0].querySelector<HTMLElement>('.open')?.dataset.logo;
    type('字距', '0.2', page);
    const menu = within(screen.getByRole('navigation', { name: '菜单' }));
    fireEvent.click(menu.getAllByRole('link', { name: 'PornHub 风格' })[0]);
    await waitFor(() => expect(editor()).toBeNull());
    expect(href(router)).toBe('/zh/pornhub/make');
    expect(generatorStore.state.specs.find((spec) => spec.id === id)?.track).toBe(0.2);

    act(() => router.history.back());
    await findEditor();
    fireEvent.click(menu.getByRole('link', { name: '关于' }));
    await waitFor(() => expect(editor()).toBeNull());
    expect(href(router)).toBe('/zh/about');
  });

  it('微调时换语言，改到一半的还在，返回到新语言的墙', async () => {
    const router = await open('/zh');
    const page = await openCard(0);
    type('名字', 'Pebble', page);
    fireEvent.click(screen.getByRole('button', { name: '简体中文, 语言' }));
    fireEvent.click(await screen.findByRole('link', { name: 'English' }));
    const translated = await screen.findByRole('main', { name: 'Adjust logo' });
    expect(href(router)).toBe('/pornhub/make');
    expect((within(translated).getByLabelText('Name') as HTMLInputElement).value).toBe('Pebble');
    fireEvent.click(within(translated).getByRole('button', { name: 'Back' }));
    await waitFor(() => expect(screen.queryByRole('main', { name: 'Adjust logo' })).toBeNull());
    expect(href(router)).toBe('/pornhub/make');
  });

  it.each([
    ['刷新后还在同一张', 7, true],
    ['刷新后找不到那一张，就留在墙上', 8, false],
  ])('%s', async (_, seed, found) => {
    localStorage.setItem('logoly-v1', JSON.stringify({ seed, name: 'Pebble' }));
    const router = getRouter();
    const history = createMemoryHistory({ initialEntries: ['/zh'] });
    history.push('/zh/pornhub/make', { editing: { logo: '7-0-0', ids: ['7-0-0', '7-0-1'] } });
    router.update({ ...router.options, history });
    await act(() => router.load());
    render(<RouterProvider router={router} />, { container: document });
    if (found) {
      const page = within(await findEditor());
      expect((page.getByLabelText('名字') as HTMLInputElement).value).toBe('Pebble');
    } else {
      await drawn();
      expect(editor()).toBeNull();
      expect(document.querySelector<HTMLElement>('main')?.hidden).toBe(false);
    }
  });
});

describe('页头的菜单', () => {
  it('每一页都有：PornHub 风格第一个，全部风格有 32 个真链接，常见问题和关于', async () => {
    await open('/zh/terms');
    const menu = screen.getByRole('navigation', { name: '菜单' });
    const top = [...menu.querySelectorAll('.menu-list > li > *:not([hidden])')];
    expect(top.map((item) => item.textContent)).toEqual([
      'PornHub 风格',
      '全部风格',
      '常见问题',
      '关于',
    ]);
    expect(top[0].getAttribute('href')).toBe('/zh/pornhub/make');
    expect(top[2].getAttribute('href')).toBe('/zh/faq');
    const styles = [...menu.querySelectorAll('.menu-links a')];
    expect(styles).toHaveLength(32);
    for (const link of styles) expect(link.getAttribute('href')).toMatch(/^\/zh\/\w+\/make$/);
  });

  it('下拉能打开，点一种风格就过去并收起', async () => {
    const router = await open('/zh/about');
    const trigger = screen.getByRole('button', { name: '全部风格' });
    fireEvent.click(trigger);
    await waitFor(() => expect(trigger.ariaExpanded).toBe('true'));
    fireEvent.click(await screen.findByRole('link', { name: '像素字' }));
    await waitFor(() => expect(router.state.location.href).toBe('/zh/pixel/make'));
    await waitFor(() => expect(trigger.ariaExpanded).toBe('false'));
  });

  it('窄屏的按钮打开同样的链接，点了就收起', async () => {
    const router = await open('/zh/about');
    fireEvent.click(screen.getByRole('button', { name: '菜单' }));
    const popup = await waitFor(() => {
      const found = document.querySelector<HTMLElement>('.small-menu');
      expect(found).toBeTruthy();
      return found as HTMLElement;
    });
    const links = within(popup).getAllByRole('link');
    expect(links).toHaveLength(3 + 32);
    expect(links[0].textContent).toBe('PornHub 风格');
    fireEvent.click(links[1]);
    await waitFor(() => expect(document.querySelector('.small-menu')).toBeNull());
    expect(router.state.location.href).toBe('/zh/faq');
  });
});

describe('按风格筛选', () => {
  const row = () => screen.getByRole('navigation', { name: '按风格筛选' });
  const names = (root: HTMLElement) =>
    within(root)
      .getAllByRole('link')
      .map((a) => a.textContent);
  const openStyles = async () => {
    fireEvent.click(screen.getByRole('button', { name: '更多风格' }));
    const dialog = await screen.findByRole('dialog', { name: '全部风格' });
    const search = within(dialog).getByLabelText('搜索风格');
    const find = (text: string) => {
      fireEvent.change(search, { target: { value: text } });
      return within(dialog).queryAllByRole('link');
    };
    return { dialog, search, find };
  };

  it('每种风格有一张小图，都分在一组里', () => {
    const ids = STYLES.map(({ id }) => id).sort();
    expect(Object.values(STYLE_GROUPS).flat().sort()).toEqual(ids);
    expect(readdirSync('public/pictures').sort()).toEqual(ids.map((id) => `${id}.svg`).sort());
  });

  it('一行里只有适合这个名字的，窗口里有全部，不适合的写明原因', async () => {
    await open('/zh');
    expect(names(row())).toHaveLength(32);
    expect(names(row())).not.toContain('主副标题');
    const { dialog } = await openStyles();
    expect(within(dialog).getAllByRole('link')).toHaveLength(32);
    expect(
      within(dialog)
        .getAllByRole('heading', { level: 3 })
        .map((h) => h.textContent),
    ).toEqual(['品牌风格', '纯文字', '色块和边框', '图标和图案', '暂时隐藏']);
    expect(names(dialog).at(-1)).toBe('主副标题填上副标题才会出现');
  });

  it('搜得到当前语言的名字、中文名和英文编号；选中以后窗口关上，只看这一种', async () => {
    const router = await open('/de');
    fireEvent.click(screen.getByRole('button', { name: 'Weitere Stile' }));
    const dialog = await screen.findByRole('dialog', { name: 'Alle Stile' });
    const search = within(dialog).getByLabelText('Stile suchen');
    const find = (text: string) => {
      fireEvent.change(search, { target: { value: text } });
      return within(dialog)
        .queryAllByRole('link')
        .map((a) => a.getAttribute('href'));
    };
    for (const text of ['gestreift', '条纹', 'STRIPE'])
      expect(find(text)).toEqual(['/de/stripe/make']);
    expect(find('qqq')).toEqual([]);
    expect(within(dialog).getByText('Kein Stil gefunden.')).toBeTruthy();
    find('stripe');
    fireEvent.submit(search);
    await waitFor(() => expect(router.state.location.href).toBe('/de/stripe/make'));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(document.querySelector('.style-row .on')?.textContent).toBe('Gestreift');
  });

  it('点窗口里的一种，正在输入的名字还在', async () => {
    const router = await open('/zh');
    type('名字', 'Pebble');
    const { find } = await openStyles();
    fireEvent.click(find('像素')[0]);
    await waitFor(() => expect(router.state.location.href).toBe('/zh/pixel/make'));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect((wallName() as HTMLInputElement).value).toBe('Pebble');
  });

  it('名字里没有可用的字时，不说是风格的问题', async () => {
    await open('/zh', { v: 2, name: '🎉' });
    await screen.findByText(/这个名字里没有可用的字/);
    const { dialog } = await openStyles();
    expect(within(dialog).queryByText('暂时隐藏')).toBeNull();
  });
});

describe('换语言的窗口', () => {
  const openLanguages = async () => {
    fireEvent.click(screen.getByRole('button', { name: '简体中文, 语言' }));
    const dialog = await screen.findByRole('dialog', { name: '选择语言' });
    const found = () => within(dialog).queryAllByRole('link') as HTMLAnchorElement[];
    return { dialog, found, search: within(dialog).getByLabelText('搜索语言') };
  };

  it('列出 28 种，都是真链接，标出现在的语言；选一种留在同一页，参数也带着', async () => {
    const router = await open('/zh/pornhub/make?layout=stacked');
    const { dialog, found, search } = await openLanguages();
    await waitFor(() => expect(document.activeElement).toBe(search));
    expect(found()).toHaveLength(28);
    expect(
      found()
        .filter((a) => a.ariaCurrent)
        .map((a) => a.textContent),
    ).toEqual(['简体中文']);
    const german = within(dialog).getByRole('link', { name: 'Deutsch' }) as HTMLAnchorElement;
    expect([german.getAttribute('href'), german.hreflang]).toEqual(['/de/pornhub/make', 'de']);
    fireEvent.click(german);
    await waitFor(() => expect(router.state.location.href).toBe('/de/pornhub/make?layout=stacked'));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(await screen.findByRole('button', { name: 'Deutsch, Sprache' })).toBeTruthy();
  });

  it('能搜自己的名字、英文名和中文名；只剩一种时回车就过去；没有就说明', async () => {
    const router = await open('/zh/about');
    const { dialog, found, search } = await openLanguages();
    const find = (text: string) => {
      fireEvent.change(search, { target: { value: text } });
      return found().map((a) => a.textContent);
    };
    for (const text of ['deutsch', 'German', '德语', '德文'])
      expect(find(text)).toEqual(['Deutsch']);
    expect(find('cestina')).toEqual(['Čeština']);
    expect(find('中文')).toEqual(['简体中文', '繁體中文']);
    expect(find('葡萄牙')).toHaveLength(2);
    expect(find('qqq')).toEqual([]);
    expect(within(dialog).getByText('没有找到这种语言。')).toBeTruthy();
    find('日语');
    fireEvent.submit(search);
    await waitFor(() => expect(router.state.location.href).toBe('/ja/about'));
  });

  it('方向键从搜索框走进格子，再走回来；Esc 关闭，焦点回到按钮', async () => {
    await open('/zh');
    const { found, search } = await openLanguages();
    await waitFor(() => expect(document.activeElement).toBe(search));
    const press = (key: string) => fireEvent.keyDown(document.activeElement as Element, { key });
    press('ArrowDown');
    expect(document.activeElement).toBe(found()[0]);
    press('ArrowRight');
    expect(document.activeElement).toBe(found()[1]);
    press('ArrowLeft');
    press('ArrowUp');
    expect(document.activeElement).toBe(search);
    press('Escape');
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(document.activeElement).toBe(screen.getByRole('button', { name: '简体中文, 语言' }));
  });
});
