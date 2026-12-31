import { describe, expect, it } from 'vitest';
import { clean, fits, mark, render, STYLES } from '~/engine/engine.js';
import type { FullSpec } from '~/engine/types';
import { PORNHUB_PALETTE } from '~/lib/palettes';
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
