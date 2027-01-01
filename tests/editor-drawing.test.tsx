import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { act, fireEvent, screen, render as show, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { drawForEditor } from '~/components/editor/preview';
import * as engine from '~/engine/engine.js';
import type { FullSpec, StyleDef } from '~/engine/types';
import { createSpecs, iconMarkup, resolveSpec } from '~/lib/specs';
import { getRouter } from '~/router';
import { resetGenerator } from '~/stores/generator';

// 照常画，只多记一笔画了几次
vi.mock('~/engine/engine.js', async (importOriginal) => {
  const actual = await importOriginal<typeof engine>();
  return { ...actual, render: vi.fn(actual.render), mark: vi.fn(actual.mark) };
});
const render = vi.mocked(engine.render);
const mark = vi.mocked(engine.mark);

beforeEach(resetGenerator);

describe('微调时画几次', () => {
  async function openEditor() {
    const router = getRouter();
    const history = createMemoryHistory({ initialEntries: ['/zh/weight/make'] });
    router.update({ ...router.options, history });
    await act(() => router.load());
    show(<RouterProvider router={router} />, { container: document });
    const card = await waitFor(
      () => {
        const cards = [...document.querySelectorAll('.wall .card')];
        expect(cards.length).toBeGreaterThan(0);
        for (const item of cards) expect(item.querySelector('.open img')).toBeTruthy();
        return cards[0].querySelector('.open') as HTMLElement;
      },
      { timeout: 15000 },
    );
    fireEvent.click(card);
    return screen.findByRole('main', { name: '微调 Logo' });
  }
  const sources = (root: Element) =>
    [...root.querySelectorAll('.stage .art img, .site-icons .art img')].map((image) =>
      image.getAttribute('src'),
    );

  it('打开和每改一下，都只画主图、小图标和单色版各一次', async () => {
    const page = await openEditor();
    await waitFor(() => expect(sources(page)).toHaveLength(8));
    const slider = within(page).getByLabelText('字距');
    for (const value of ['0.05', '0.12', '0.2']) {
      const before = sources(page);
      render.mockClear();
      mark.mockClear();
      fireEvent.change(slider, { target: { value } });
      // 主图、黑版、白版
      await waitFor(() => {
        for (const at of [0, 4, 5]) expect(sources(page)[at]).not.toBe(before[at]);
      });
      await act(async () => {});
      expect(render.mock.calls.map(([, , , options]) => options?.mono)).toEqual([
        undefined,
        '#000000',
      ]);
      expect(mark).toHaveBeenCalledTimes(1);
    }
  });
});

describe('合起来画的和分开画的一样', () => {
  /** 剪裁和蒙版的编号每画一次都往后数，不算差别 */
  const withoutIds = (svg: string) => {
    const ids = [...new Set([...svg.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]))];
    return ids.reduce(
      (text, id, i) =>
        text
          .replaceAll(` id="${id}"`, ` id="${i}"`)
          .replaceAll(`href="#${id}"`, `href="#${i}"`)
          .replaceAll(`url(#${id})`, `url(#${i})`),
      svg,
    );
  };

  /** 一种风格全部选项的每种搭配 */
  const combinations = ({ opts }: StyleDef) =>
    opts.reduce<Record<string, string>[]>(
      (all, [key, , values]) =>
        all.flatMap((o) => values.map(([value]) => ({ ...o, [key]: value }))),
      [{}],
    );

  const NAMES = [
    ['Logoly', 'coffee and bread'],
    ['Blue Bottle', 'since 2002'],
    ['山野咖啡', '好豆慢烘'],
  ];
  const CHANGES: Partial<FullSpec>[] = [
    {},
    { flip: 'h', track: 0.2, cs: 'upper' },
    { flip: 'v', sz: [1.5, 0.75], mk: '2' },
    { flip: 'r', track: -0.05, cs: 'lower' },
  ];

  it.each(engine.STYLES.map((style) => [style.id, style] as const))('%s', async (id, style) => {
    const { p, ...first } = createSpecs(3, 1).find((spec) => spec.style === id) as FullSpec;
    // 单色版不该用到设计里的颜色，特意放进黑和白
    const palettes = [p, { ...p, bg: '#000000', fg: '#ffffff' }];
    let compared = 0;
    for (const [name, sub] of NAMES) {
      if (!engine.fits(id, name, sub)) continue;
      for (const [i, o] of combinations(style).entries()) {
        for (const [j, change] of CHANGES.entries()) {
          for (const lines of style.lines ? ['1', '2'] : [undefined]) {
            const spec = resolveSpec(
              {
                ...first,
                ...change,
                fl: style.fl[(i + j) % style.fl.length],
                fc: style.fc[(i + j) % style.fc.length],
                p: palettes[(i + j) % 2],
                o: lines ? { ...o, ln: lines } : o,
              },
              { name, sub, field: '' },
            );
            const icon = iconMarkup(spec.icon);
            const { logo, small, black, white } = await drawForEditor(spec);
            const separate = await Promise.all([
              engine.render(spec, name, icon),
              engine.mark(spec, name, icon),
              engine.render(spec, name, icon, { mono: '#000000' }),
              engine.render(spec, name, icon, { mono: '#ffffff' }),
            ]);
            const label = JSON.stringify({ name, o: spec.o, change });
            [logo, small, black, white].forEach((svg, at) => {
              expect(withoutIds(svg) === withoutIds(separate[at].svg), `${at} ${label}`).toBe(true);
            });
            compared++;
          }
        }
      }
    }
    expect(compared).toBeGreaterThan(0);
  });
});
