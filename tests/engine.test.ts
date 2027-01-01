import { describe, expect, it } from 'vitest';
import { clean, fits, mark, render, STYLES, sizeParts } from '~/engine/engine.js';
import type { FullSpec } from '~/engine/types';
import { PORNHUB_PALETTE, parseColor } from '~/lib/palettes';
import { createSpecs, iconMarkup, resolveSpec } from '~/lib/specs';

const drawAll = async (name: string, sub: string) => {
  const specs = createSpecs(7, 2)
    .filter((spec) => fits(spec.style, name, sub))
    .map((spec) => resolveSpec(spec, { name, sub, field: '' }));
  const drawings = await Promise.all(
    specs.map(async (spec: FullSpec) => {
      const icon = iconMarkup(spec.icon);
      return {
        style: spec.style,
        parts: await Promise.all([
          render(spec, name, icon, { bg: true, pad: 0.2, size: 1024 }),
          render(spec, name, icon, { mono: '#000000' }),
          mark(spec, name, icon, { size: 64 }),
        ]),
      };
    }),
  );
  return drawings;
};

it('认得各种写法的色号', () => {
  for (const text of ['#F90', 'f90', ' ff9900 ', '#FF9900', '＃ＦＦ９９００'])
    expect(parseColor(text), text).toBe('#ff9900');
  for (const text of ['', '#', '#ff99', '#ff99001', 'orange', '#gg0000'])
    expect(parseColor(text), text).toBeUndefined();
});

describe('engine', () => {
  it.each([
    ['Logoly', 'coffee and bread'],
    ['Blue Bottle Coffee', 'since 2002'],
    ['山野咖啡', '好豆慢烘'],
    ['龍門書店', ''],
    ['さくら', ''],
  ])('每种适合的风格都能画出 %s', async (name, sub) => {
    const drawings = await drawAll(name, sub);
    expect(drawings.length).toBeGreaterThan(20);
    for (const { style, parts } of drawings) {
      for (const { svg, w, h } of parts) {
        expect(svg, style).not.toMatch(/NaN|undefined|Infinity/);
        expect(w, style).toBeGreaterThan(0);
        expect(h, style).toBeGreaterThan(0);
      }
    }
  });

  it.each(['Hi', 'Logoly', 'International Coffee Lab', '山野', '山野咖啡和面包'])(
    'PornHub 风格的每种排法都能画出 %s',
    async (name) => {
      for (const lay of ['h', 'v']) {
        for (const side of ['first', 'last']) {
          const spec = {
            style: 'pornhub',
            fl: 'inter-700',
            fc: 'noto-sans-sc-900',
            o: { lay, side },
          };
          const { svg, w, h } = await render({ ...spec, p: PORNHUB_PALETTE }, name);
          expect(svg).not.toMatch(/NaN|undefined/);
          expect(svg.match(/#ff9900/g)).toHaveLength(1);
          expect(h).toBeGreaterThan(0);
          if (lay === 'h') expect(w).toBeGreaterThan(h * 0.8);
        }
      }
    },
  );

  it.each([
    ['Logoly Cat', 'coffee and bread'],
    ['山野咖啡', '好豆慢烘'],
  ])('每种风格的文字都能翻转，小图标也跟着翻：%s', async (name, sub) => {
    const specs = createSpecs(7, 3)
      .filter((spec) => fits(spec.style, name, sub) && spec.o.txt !== 'no')
      .map((spec) => resolveSpec(spec, { name, sub, field: '' }));
    for (const spec of specs) {
      const icon = iconMarkup(spec.icon);
      const plain = await render(spec, name, icon);
      for (const flip of ['h', 'v', 'r'] as const) {
        const { svg, w } = await render({ ...spec, flip }, name, icon);
        expect(svg, spec.style).not.toMatch(/NaN|undefined|Infinity/);
        expect(svg, `${spec.style} ${flip}`).not.toBe(plain.svg);
        // 左右翻只动字，整个 Logo 一样大
        if (flip === 'h') expect(w, spec.style).toBeCloseTo(plain.w, 0);
      }
    }
    const pornhub = { style: 'pornhub', fl: 'inter-700', fc: 'noto-sans-sc-900' };
    const small = (flip?: 'r') =>
      mark({ ...pornhub, o: { lay: 'h', side: 'last' }, p: PORNHUB_PALETTE, flip }, name);
    expect((await small('r')).svg).not.toBe((await small()).svg);
  });

  /** 一种颜色的字最左、最右、最上、最下到哪里 */
  const edges = (svg: string, color: string) => {
    const d = new RegExp(`<path fill="${color}" d="([^"]+)"`).exec(svg)?.[1] ?? '';
    const numbers = (d.match(/-?\d*\.?\d+/g) ?? []).map(Number);
    const xs = numbers.filter((_, i) => i % 2 === 0);
    const ys = numbers.filter((_, i) => i % 2 === 1);
    return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  };
  const word = {
    style: 'word',
    fl: 'outfit-700',
    fc: 'noto-sans-sc-900',
    o: {},
    p: { bg: '#ffffff', fg: '#123456' },
  };

  it('上下翻以后，往下伸的笔画朝上', async () => {
    const [, , top, bottom] = edges((await render(word, 'py')).svg, '#123456');
    const turned = edges((await render({ ...word, flip: 'v' }, 'py')).svg, '#123456');
    expect(turned[3] - turned[2]).toBeCloseTo(bottom - top, 0);
    expect(bottom).toBeGreaterThan(5);
    expect(turned[3]).toBeLessThan(0);
  });

  /** 每画一次，裁切用的编号都不同 */
  const withoutIds = (svg: string) => svg.replace(/\b[csm]\d+(?=[")])/g, 'id');

  it('前后两段的字号分开调，只看比例；有两段的风格都管用', async () => {
    const names = ['EditMe', '山野咖啡'];
    for (const name of names) {
      for (const spec of createSpecs(7, 6).filter((item) => fits(item.style, name, 'x'))) {
        const draw = async (sz?: [number, number]) =>
          withoutIds((await render({ ...spec, sub: 'x', sz }, name)).svg);
        const plain = await draw();
        expect(await draw([1, 1]), spec.style).toBe(plain);
        if (sizeParts({ ...spec, sub: 'x' }, name)) {
          const less = await draw([1, 0.5]);
          expect(less, `${spec.style} ${name}`).not.toBe(plain);
          expect(less).not.toMatch(/NaN|undefined/);
          expect(await draw([1.6, 0.8]), spec.style).toBe(less);
        } else expect(await draw([1, 0.5]), spec.style).toBe(plain);
      }
    }
  });

  it('PornHub 风格：后半段调小，还在同一条基线上，色块跟着变小', async () => {
    const spec = {
      style: 'pornhub',
      fl: 'inter-700',
      fc: 'noto-sans-sc-900',
      o: { lay: 'h', side: 'last' },
      p: PORNHUB_PALETTE,
    };
    const draw = async (sz?: [number, number]) => {
      const { svg } = await render({ ...spec, sz }, 'EditMe');
      const [, , top, bottom] = edges(svg, '#000000');
      return { height: bottom - top, bottom, box: Number(/height="([\d.]+)"/.exec(svg)?.[1]) };
    };
    const [plain, small] = [await draw(), await draw([1, 0.5])];
    expect(small.height).toBeCloseTo(plain.height / 2, 0);
    expect(small.box).toBeCloseTo(plain.box / 2, 0);
    expect(small.bottom).toBeCloseTo(plain.bottom / 2, 0);
  });

  it('保存的内容坏了也画得出来', async () => {
    const plain = (await render(word, 'Logoly')).svg;
    for (const broken of [{ sz: null, flip: null }, { sz: 'big', flip: 'x' }, { sz: [{}, -1] }]) {
      const spec = { ...word, ...broken } as unknown as typeof word;
      expect((await render(spec, 'Logoly')).svg).toBe(plain);
    }
  });

  it('画出来的 SVG 只有路径，不带输入的文字', async () => {
    const [{ parts }] = await drawAll('Logoly', '');
    expect(parts[0].svg).not.toContain('<text');
    expect(parts[0].svg).not.toContain('Logoly');
  });

  it('去掉没有字形的字符', () => {
    expect(clean('Hi🙂 there')).toMatchObject({ t: 'Hi there', bad: ['🙂'] });
    expect(STYLES.every(({ id }) => !fits(id, '🙂', ''))).toBe(true);
  });
});
