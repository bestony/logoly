import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as exporter from '~/lib/export';
import { getRouter } from '~/router';
import { generatorStore, resetGenerator } from '~/stores/generator';

async function open(url: string, saved?: object) {
  if (saved) localStorage.setItem('logoly-v1', JSON.stringify(saved));
  const router = getRouter();
  router.update({ ...router.options, history: createMemoryHistory({ initialEntries: [url] }) });
  await act(() => router.load());
  render(<RouterProvider router={router} />, { container: document });
  await screen.findByRole('banner');
  return router;
}

const cards = () => [...document.querySelectorAll<HTMLElement>('.wall .card')];
const drawn = () =>
  waitFor(
    () => {
      expect(cards().length).toBeGreaterThan(0);
      for (const card of cards()) expect(card.querySelector('.open svg')).toBeTruthy();
    },
    { timeout: 15000 },
  );
const type = (label: string | RegExp, value: string, root: HTMLElement = document.body) =>
  fireEvent.change(within(root).getByLabelText(label), { target: { value } });
const stored = () => JSON.parse(localStorage.getItem('logoly-v1') ?? '{}');
const wallName = () => screen.getByLabelText('名字');

async function openFirst(style: string) {
  await open(`/zh/make?view=${style}`);
  await drawn();
  fireEvent.click(cards()[0].querySelector('.open') as HTMLElement);
  return screen.getByRole('dialog');
}

beforeEach(resetGenerator);

describe('首页', () => {
  it('根网址是英文，/zh 是中文', async () => {
    await open('/');
    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'Type a name, see your logo',
    );
  });

  it('输入名字，点按钮，带着名字进挑选页', async () => {
    const router = await open('/zh');
    expect(document.documentElement.lang).toBe('zh-CN');
    type('名字', '山野');
    fireEvent.click(screen.getByRole('button', { name: '去挑 Logo' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/zh/make'));
    expect(await screen.findByDisplayValue('山野')).toBeTruthy();
  });

  it('/en 转到根网址，不认识的语言显示找不到', async () => {
    const router = await open('/en/make');
    expect(router.state.location.pathname).toBe('/make');
    resetGenerator();
  });

  it('不存在的网址', async () => {
    await open('/onlyfans');
    expect(await screen.findByText('Page not found')).toBeTruthy();
  });
});

describe('挑选页', () => {
  it('铺出每种风格，隐藏不适合的并说明原因', async () => {
    await open('/zh/make');
    await drawn();
    // 没填副标题，少一种“主副标题”，每种三个
    expect(cards()).toHaveLength(24 * 3);
    expect(screen.getByText(/主副标题（填上副标题才会出现）/)).toBeTruthy();
    type(/副标题/, 'coffee');
    await waitFor(() => expect(cards()).toHaveLength(25 * 3));
  });

  it('按风格筛选会写进网址，并补够数量', async () => {
    const router = await open('/make');
    fireEvent.click(screen.getByRole('button', { name: 'Pixel' }));
    await waitFor(() => expect(router.state.location.search).toEqual({ view: 'pixel' }));
    await waitFor(() => expect(cards().length).toBeGreaterThanOrEqual(11));
    expect(new Set(cards().map((c) => c.querySelector('small')?.textContent))).toEqual(
      new Set(['Pixel']),
    );
  });

  it('名字改得不适合当前风格时回到全部', async () => {
    const router = await open('/zh/make?view=swap');
    await waitFor(() => expect(cards().length).toBeGreaterThanOrEqual(11));
    fireEvent.change(wallName(), { target: { value: '山野' } });
    await waitFor(() => expect(router.state.location.search).toEqual({}));
  });

  it('输入法拼写时不重画', async () => {
    await open('/zh/make');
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
    const router = await open('/zh/make');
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
    await open('/zh/make?view=fav', {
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
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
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
