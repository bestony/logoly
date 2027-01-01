import { isDark } from '~/engine/engine.js';
import type { ColorKey, Palette, StyleDef } from '~/engine/types';

const parse = (line: string) => line.split(' ').map((hex) => `#${hex}`);

/** 底色、文字、强调色、强调色上的文字 */
export const PALETTES: Palette[] = [
  '111113 ffffff ffd60a 111113',
  'ffffff 111113 2f5bff ffffff',
  'ffffff 111113 ff4a2b ffffff',
  'ff5a3c ffffff 111113 ffffff',
  '173f35 f5ead2 ff7a45 ffffff',
  '2f5bff ffffff ffd60a 111113',
  'f3f1ec 111113 d7263d ffffff',
  'ffd60a 111113 d7263d ffffff',
  'ecebff 1e1a4b 8b3dff ffffff',
  '1e1a4b ffffff 7cf5c4 1e1a4b',
  'ffd9e6 5a0f2e ff2e74 ffffff',
  '0c1a14 eafff4 3ddc84 0c1a14',
  'c8f04b 111113 6a2bff ffffff',
  '5a2e1b ffe9cf ffb800 5a2e1b',
  'd7263d ffffff 111113 ffffff',
  '7cd0ff 10223a 1b3bd1 ffffff',
].map((line) => {
  const [bg, fg, ac, on] = parse(line);
  return { bg, fg, ac, on };
});

/** PornHub 风格的配色，和旧版的默认颜色一样 */
export const PORNHUB_PALETTE: Palette = {
  bg: '#000000',
  fg: '#ffffff',
  ac: '#ff9900',
  on: '#000000',
};

/** 仿某种排版的风格，第一套配色用它常见的颜色 */
export const OWN_PALETTES: Record<string, Palette> = {
  pornhub: PORNHUB_PALETTE,
  youtube: { bg: '#ffffff', fg: '#16161a', ac: '#e9141d', on: '#ffffff' },
  iqiyi: { bg: '#ffffff', fg: '#0fa82c', ac: '#0fa82c', on: '#ffffff' },
  youku: { bg: '#ffffff', fg: '#f0402f', ac: '#2b9ff5', on: '#ffffff' },
  picas: { bg: '#ffffff', fg: '#c62828', ac: '#111113', on: '#ffffff' },
  heart: { bg: '#e5303e', fg: '#ffffff', ac: '#ffffff', on: '#e5303e' },
};

/** 叠色风格用的配色：底色和三个颜色 */
export const TRI_PALETTES: Palette[] = [
  'ffffff ff4a2b 2f9bff ffc400',
  '111113 ff3b30 22c55e 3b6cff',
  'fff8e0 ff5a3c 2fa8ff 8bd450',
  'ffffff 7a5cff 00c2a8 ff7ab6',
  'ffffff ff2e74 00b8d9 ffc400',
  '1e1a4b ff5ca8 3ddcff ffb800',
  'f3f1ec d7263d 1b7fd1 e8a400',
  'ecebff 6a4dff ff6a5c 19b8a6',
].map((line) => {
  const [bg, c1, c2, c3] = parse(line);
  return { bg, c1, c2, c3, fg: isDark(bg) ? '#ffffff' : '#111113' };
});

export function palettesFor(style: StyleDef) {
  if (style.tri) return TRI_PALETTES;
  const own = OWN_PALETTES[style.id];
  return own ? [own, ...PALETTES] : PALETTES;
}

/** 这种风格能改的颜色，底色总是可以改 */
export const colorKeys = (style: StyleDef) => [
  ...new Set(['bg', ...style.keys.split(',')] as ColorKey[]),
];

/** 人填的色号换成 #rrggbb。#F90、ff9900、全角的都认，不是色号时没有 */
export function parseColor(text: string): string | undefined {
  const code = text.normalize('NFKC').trim().replace(/^#/, '').toLowerCase();
  if (/^[0-9a-f]{6}$/.test(code)) return `#${code}`;
  return /^[0-9a-f]{3}$/.test(code) ? `#${code.replace(/./g, '$&$&')}` : undefined;
}
