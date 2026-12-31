import type { Spec } from '~/engine/types';
import { PALETTES, PORNHUB_PALETTE, TRI_PALETTES } from './palettes';

const show = (
  style: string,
  fl: string,
  fc: string,
  palette: Spec['p'],
  o: Spec['o'] = {},
  icon?: string,
): Spec => ({ id: `show-${style}`, style, fl, fc, p: palette, o, icon, ik: 0 });

/** 首页展示的几个方案，尽量让字体、配色和风格都不一样 */
export const SHOWCASE: Spec[] = [
  show('pornhub', 'inter-700', 'noto-sans-sc-900', PORNHUB_PALETTE, { lay: 'h', side: 'last' }),
  show('overlap', 'fredoka-600', 'zcool-qingke', TRI_PALETTES[0], { ov: '.22' }),
  show(
    'icon',
    'manrope-800',
    'noto-serif-sc-700',
    PALETTES[4],
    { lay: 'h', base: 'color' },
    'leaf',
  ),
  show('slice', 'archivo-800', 'noto-sans-sc-900', PALETTES[6], { kind: 'shift' }),
  show('combo', 'dm-serif-display-400', 'zcool-xiaowei', PALETTES[1], { shape: 'circle', n: '1' }),
  show('pixel', 'silkscreen-400', 'fusion-pixel', PALETTES[11], { cur: 'block' }),
  show('hop', 'fredoka-600', 'zcool-kuaile', PALETTES[10], { kind: 'arch' }),
  show('shadow', 'archivo-800', 'noto-sans-sc-900', PALETTES[7], { kind: 'box' }),
  show('weight', 'outfit-800', 'noto-sans-sc-900', PALETTES[8], { order: 'bold' }),
  show('stripe', 'montserrat-800', 'zcool-qingke', PALETTES[2], { dir: 'h', n: '5' }),
  show(
    'ring',
    'archivo-800',
    'noto-sans-sc-900',
    PALETTES[9],
    { mid: 'icon', dot: 'yes' },
    'rocket',
  ),
  show('skew', 'league-spartan-700', 'noto-sans-sc-900', PALETTES[5], { kind: 'band' }),
];
