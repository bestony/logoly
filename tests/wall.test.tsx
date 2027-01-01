import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as engine from '~/engine/engine.js';
import { getRouter } from '~/router';
import { generatorStore, resetGenerator } from '~/stores/generator';

const editorLoaded = vi.hoisted(() => vi.fn());
vi.mock('~/components/editor/editor', async (original) => {
  editorLoaded();
  return original();
});
vi.mock('~/engine/engine.js', async (original) => {
  const actual = await original<typeof engine>();
  return { ...actual, render: vi.fn(actual.render) };
});
const draw = vi.mocked(engine.render);

/** 由测试决定哪些元素快滚到了 */
const watched = new Map<Element, (near: boolean) => void>();
const near = new Set<Element>();
const scrollTo = async (elements: Element[]) => {
  for (const element of near) if (!elements.includes(element)) watched.get(element)?.(false);
  near.clear();
  for (const element of elements) {
    near.add(element);
    watched.get(element)?.(true);
  }
};
const idle = vi.fn<(callback: () => void) => number>(() => 1);

beforeEach(() => {
  resetGenerator();
  watched.clear();
  near.clear();
  draw.mockClear();
  idle.mockClear();
  vi.stubGlobal('requestIdleCallback', idle);
  vi.stubGlobal('cancelIdleCallback', () => {});
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      private elements: Element[] = [];
      constructor(private report: (entries: object[]) => void) {}
      observe(element: Element) {
        this.elements.push(element);
        watched.set(element, (isIntersecting) =>
          this.report([{ isIntersecting, target: element }]),
        );
        this.report([{ isIntersecting: false, target: element }]);
      }
      unobserve() {}
      disconnect() {
        for (const element of this.elements) watched.delete(element);
      }
    },
  );
});

const cards = () => [...document.querySelectorAll<HTMLElement>('.wall .card')];
const image = (card: Element) => card.querySelector('.open img')?.getAttribute('src');
const withImage = () => cards().filter(image);
const drawn = (list: Element[]) =>
  waitFor(() => expect(list.every(image)).toBe(true), { timeout: 15000 });
const type = (label: RegExp | string, value: string) =>
  fireEvent.input(screen.getByLabelText(label), { target: { value }, inputType: 'insertText' });
/** 等输入停下来之后的那次更新，再多等一会儿，看有没有多画 */
const settle = () => act(() => new Promise((resolve) => setTimeout(resolve, 300)));

async function open(url: string, state?: object) {
  const router = getRouter();
  const history = createMemoryHistory({ initialEntries: ['/zh'] });
  if (state) history.push(url, state);
  else history.replace(url);
  router.update({ ...router.options, history });
  await act(() => router.load());
  render(<RouterProvider router={router} />, { container: document });
  await screen.findByRole('banner');
  return router;
}

/** 打开墙，滚到开头几张，等它们画好 */
async function openWall(count: number) {
  const router = await open('/zh');
  const first = cards().slice(0, count);
  await act(() => scrollTo(first));
  await drawn(first);
  return { router, first };
}

describe('制作页的代码', () => {
  it('打开墙时不下载，等浏览器空闲；鼠标移上去就提前下载', async () => {
    await openWall(1);
    await waitFor(() => expect(idle).toHaveBeenCalled(), { timeout: 4000 });
    expect(editorLoaded).not.toHaveBeenCalled();
    fireEvent.pointerEnter(cards()[0].querySelector('.open') as Element);
    await waitFor(() => expect(editorLoaded).toHaveBeenCalled());
  });

  it('刷新时正在微调，不等空闲', async () => {
    await open('/zh/pornhub/make', { editing: { logo: '7-0-0', ids: ['7-0-0', '7-0-1'] } });
    expect(await screen.findByRole('main', { name: '微调 Logo' })).toBeTruthy();
    expect(idle).not.toHaveBeenCalled();
  });
});

describe('Logo 墙只画看得见的', () => {
  it('卡片全都在，快滚到才画；画过的滚走了还留着', async () => {
    const { first } = await openWall(4);
    expect(cards()).toHaveLength(31 * 3);
    expect(withImage()).toEqual(first);
    // 没画的也能用键盘走到，读屏软件也念得出
    const last = cards().at(-1) as HTMLElement;
    expect(within(last).getAllByRole('button')).toHaveLength(2);
    expect(last.querySelector('.open')?.getAttribute('aria-label')).toBeTruthy();

    await act(() => scrollTo([last]));
    await drawn([last]);
    expect(withImage()).toEqual([...first, last]);
  });

  it('改名字只重画看得见的，别的等滚到再画', async () => {
    const { first } = await openWall(4);
    const before = first.map(image);
    await act(() => scrollTo(first.slice(0, 2)));
    draw.mockClear();
    type('名字', 'Pebble');
    await waitFor(() => expect(image(first[0])).not.toBe(before[0]));
    await waitFor(() => expect(image(first[1])).not.toBe(before[1]));
    await settle();
    expect(draw.mock.calls.length).toBeLessThanOrEqual(2);
    expect(image(first[2])).toBe(before[2]);

    await act(() => scrollTo(first.slice(2)));
    await waitFor(() => expect(image(first[2])).not.toBe(before[2]));
  });

  it('点爱心、再来一些、改用不到的副标题，都不重画', async () => {
    const { first } = await openWall(6);
    draw.mockClear();
    const before = first.map(image);
    fireEvent.click(first[1].querySelector('.fav') as Element);
    expect(generatorStore.state.favorites).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: '再来一些' }));
    expect(cards()).toHaveLength(31 * 5);
    type(/副标题/, 'coffee');
    await waitFor(() => expect(cards()).toHaveLength(32 * 5));
    await settle();
    expect(draw).not.toHaveBeenCalled();
    expect(first.map(image)).toEqual(before);

    // 没重画，但收藏下来的是现在的副标题
    fireEvent.click(first[2].querySelector('.fav') as Element);
    expect(generatorStore.state.favorites[0].sub).toBe('coffee');
  });

  it('微调时墙藏着不画；回来时焦点在那张上，再画成改过的样子', async () => {
    const { first } = await openWall(3);
    const before = image(first[0]);
    fireEvent.click(first[0].querySelector('.open') as Element);
    const page = await screen.findByRole('main', { name: '微调 Logo' });
    await act(() => scrollTo([]));
    fireEvent.input(within(page).getByLabelText('名字'), {
      target: { value: 'Pebble' },
      inputType: 'insertText',
    });
    await settle();
    expect(image(first[0])).toBe(before);
    fireEvent.click(within(page).getByRole('button', { name: '返回' }));
    await waitFor(() => expect(screen.queryByRole('main', { name: '微调 Logo' })).toBeNull());
    expect(document.activeElement).toBe(first[0].querySelector('.open'));
    await act(() => scrollTo(first));
    await waitFor(() => expect(image(first[0])).not.toBe(before));
  });
});
