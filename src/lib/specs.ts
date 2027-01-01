import { STYLES, twoLines } from '~/engine/engine.js';
import { ICONS } from '~/engine/icons.js';
import type { FullSpec, Spec, StyleDef } from '~/engine/types';
import { PALETTES, PORNHUB_PALETTE, TRI_PALETTES } from './palettes';
import { createRandom, shuffle } from './random';

export const ALL_ICONS = Object.values(ICONS).flat();
const ICON_BY_KEY = new Map(ALL_ICONS);

/** 页面上输入的内容，没有自带名字的方案都跟着它变 */
export interface Brief {
  name: string;
  sub: string;
  field: string;
}

/** 排在墙上第一个的风格，和它开头几张的样子：先经典横排，再上下排 */
const LEAD_STYLE = 'pornhub';
const LEAD_LAYOUTS = ['h', 'v'];

const leadFirst = ({ id }: StyleDef) => (id === LEAD_STYLE ? 0 : 1);

function leadSpec(index: number): Pick<Spec, 'fl' | 'fc' | 'p' | 'o'> {
  const { fl, fc } = STYLES[LEAD_STYLE];
  return {
    fl: fl[0],
    fc: fc[0],
    p: { ...PORNHUB_PALETTE },
    o: { lay: LEAD_LAYOUTS[index], side: 'last' },
  };
}

/** 每种风格各出 perStyle 个方案。种子和页码相同，方案就相同 */
export function createSpecs(seed: number, perStyle: number, page = 0): Spec[] {
  const random = createRandom(seed * 1009 + page * 7919);
  const palettes = shuffle(PALETTES, random);
  const kits = STYLES.map((style) => ({
    style,
    fl: shuffle(style.fl, random),
    fc: shuffle(style.fc, random),
    tri: shuffle(TRI_PALETTES, random),
    opts: style.opts.map(([key, , values]) => [key, shuffle(values, random)] as const),
  }));

  const specs: Spec[] = [];
  let paletteIndex = 0;
  for (let i = 0; i < perStyle; i++) {
    const order = shuffle(kits, random);
    // 每一批的第一张都是它
    if (i === 0 && page === 0) order.sort((a, b) => leadFirst(a.style) - leadFirst(b.style));
    for (const { style, fl, fc, tri, opts } of order) {
      const palette = style.tri ? tri[i % tri.length] : palettes[paletteIndex++ % palettes.length];
      specs.push({
        id: `${seed}-${page}-${specs.length}`,
        style: style.id,
        fl: fl[i % fl.length],
        fc: fc[i % fc.length],
        p: { ...palette },
        o: Object.fromEntries(
          opts.map(([key, values], j) => {
            // 第一个选项逐个轮换，其余选项每轮完一圈再错开一位，避免总是同样的搭配
            const shift = j ? Math.floor(i / values.length) : 0;
            return [key, values[(i + shift) % values.length][0]];
          }),
        ),
        ik: Math.floor(random() * 1e6),
        ...(style.id === LEAD_STYLE && page === 0 && i < LEAD_LAYOUTS.length && leadSpec(i)),
      });
    }
  }
  return specs;
}

/** 方案实际用到的图标名；不用图标的风格没有 */
export function iconKey(spec: Spec, field: string): string | undefined {
  if (!STYLES[spec.style].icon) return undefined;
  if (spec.icon && ICON_BY_KEY.has(spec.icon)) return spec.icon;
  const pool = ICONS[field] ?? ALL_ICONS;
  return pool[(spec.ik || 0) % pool.length][0];
}

export const iconMarkup = (key: string | undefined) => (key ? ICON_BY_KEY.get(key) : undefined);

/** 把名字、副标题和图标定下来，之后不再跟着输入变 */
export function resolveSpec(spec: Spec, brief: Brief): FullSpec {
  return {
    ...structuredClone(spec),
    name: spec.name || brief.name,
    sub: spec.sub ?? brief.sub,
    icon: iconKey(spec, brief.field),
  };
}

/** 两个方案画出来一样时，这个值相同 */
export function specKey(spec: FullSpec): string {
  const { ln: _, ...options } = spec.o;
  return JSON.stringify([
    spec.style,
    spec.fl,
    spec.fc,
    spec.p,
    options,
    Boolean(twoLines(spec, spec.name)),
    spec.icon,
    spec.cs,
    spec.track,
    spec.split,
    spec.sz,
    spec.flip,
    spec.mk,
    spec.style === 'sub' ? spec.sub : '',
    spec.name,
  ]);
}

/** 方形的 Logo（徽标、环形、纯图案）要画得大一点 */
export const isSquare = ({ style, o }: Spec) =>
  Boolean(STYLES[style].noText || STYLES[style].sq || o.txt === 'no');

export const sameSpec = (a: Spec, b: Spec) => JSON.stringify(a) === JSON.stringify(b);
