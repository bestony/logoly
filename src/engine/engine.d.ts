import type { FontId, LetterCase, Palette, Spec, StyleDef } from './types';

export interface FontDef {
  name: string;
  track: number;
  cs: LetterCase;
  group: string;
}

export interface Drawing {
  w: number;
  h: number;
  svg: string;
}

export interface RenderOptions {
  /** 四周留白，占 Logo 大小的比例 */
  pad?: number;
  /** 是否画底色 */
  bg?: boolean;
  /** 补成正方形 */
  square?: boolean;
  /** 补成指定宽高比 */
  ratio?: number;
  /** 长边像素，写进 SVG 的 width 和 height */
  size?: number;
  /** 单色版的颜色 */
  mono?: string;
}

type Drawable = Pick<Spec, 'style' | 'fl' | 'fc' | 'o'> &
  Partial<Omit<Spec, 'p'>> & { p: Partial<Palette> };

export const FONTS: Record<FontId, FontDef>;
export const STYLES: StyleDef[] & Record<string, StyleDef>;
export const CJK: RegExp;
/** 字体下载进度，on 在每次变化时调用 */
export const stat: {
  todo: number;
  done: number;
  bytes: number;
  on: ((stat: { todo: number; bytes: number }) => void) | null;
};
export function load(id: FontId): Promise<unknown>;
/** 去掉没有字形的字符。t 是留下的，bad 是去掉的 */
export function clean(name: string): { t: string; bad: string[]; ext: string[] };
/** 不适合时返回中文原因，适合时返回空串 */
export function why(style: string, name: string, sub?: string): string;
export function fits(style: string, name: string, sub?: string): boolean;
export function render(
  spec: Drawable,
  name: string,
  icon?: string,
  options?: RenderOptions,
): Promise<Drawing>;
/** 方形小图标。full 铺满，否则带圆角 */
export function mark(
  spec: Drawable,
  name: string,
  icon?: string,
  options?: { full?: boolean; size?: number },
): Promise<Drawing>;
/** 换成适合放在浅色或深色背景上的颜色 */
export function onGround<T extends Drawable>(spec: T, dark: boolean): T;
export function contrast(a: string, b: string): number;
/** 名字是否排成两行；null 表示这种风格没得选 */
export function twoLines(spec: Drawable, name: string): boolean | null;
export function lineSplit(name: string): number;
export function autoSplit(name: string): number;
export function fontOf(spec: Pick<Spec, 'fl' | 'fc' | 'style'>, name: string): FontId;
export function fontsFor(style: string, name: string): FontId[];
export function isDark(hex: string): boolean;
