import type { FontId, LetterCase, Palette, Spec, StyleDef } from './types';

export interface FontDef {
  name: string;
  track: number;
  cs: LetterCase;
  group: string;
  /** 许可：0 或没有是 OFL，1 是 Apache 2.0，2 是 UFL */
  lic?: number;
}

/** Google Fonts 里的一款英文字体 */
export interface GoogleFamily {
  /** 字体名 */
  n: string;
  /** 分类，GF.cats 的下标 */
  c: number;
  /** 默认字重和全部字重 */
  w: number;
  ws: number[];
  /** 斜体的默认字重和全部字重 */
  it?: { w: number; ws: number[] };
  /** 除了英文还能写哪些文字，见 scripts.js 的 ALPHABETS */
  scripts: string;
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

/** 只有放在本站的字体，不会变。全库的字体用 info() 查 */
export const FONTS: Record<FontId, FontDef>;
/** Google Fonts 全库，library() 下载清单以后才有内容 */
export const GF: {
  list: GoogleFamily[];
  cats: string[];
  fams: Map<string, GoogleFamily>;
  cjk: Map<string, unknown>;
  korean: Map<string, unknown>;
};
export function library(): Promise<unknown>;
/** 全库里适合这种风格和名字的字体。c 是分类，中文和韩文字体是 -1 */
export function libraryFor(
  style: string,
  name: string,
  italic?: boolean,
): { id: FontId; name: string; c: number }[];
/** 内置或全库的字体信息，不认识的给一份默认值 */
export function info(id: FontId): FontDef;
/** 字体 id 对应的 Google 字体，内置的几款也认得 */
export function familyOf(id: FontId): GoogleFamily | undefined;
export function weightOf(id: FontId): number;
export function weightId(family: GoogleFamily, weight: number, italic?: boolean): FontId;
export function ital(id: FontId): boolean;
/** 换成同一款字体的斜体或正体，字重取最接近的 */
export function slant(id: FontId, italic: boolean): FontId;
export const STYLES: StyleDef[] & Record<string, StyleDef>;
/** 汉字、假名和韩文字 */
export const CJK: RegExp;
/** 字体下载进度，on 在每次变化时调用 */
export const stat: {
  todo: number;
  done: number;
  bytes: number;
  on: ((stat: { todo: number; bytes: number }) => void) | null;
};
export function load(id: FontId): Promise<unknown>;
/** 已经读进内存的字体。超过 memory.limit 以后，最久没用的会被放掉 */
export const loaded: Record<FontId, object>;
/** 字体和画过的字大约占多少字节，limit 是上限 */
export const memory: { limit: number; readonly used: number };
/** 去掉没有字形的字符。text 是留下的文字，t 是给引擎用的同一段字（泰文一个组合算一个字符），bad 是去掉的 */
export function clean(name: string): { t: string; text: string; bad: string[]; ext: string[] };
/** 不适合时返回中文原因，适合时返回空串 */
export function why(style: string, name: string, sub?: string): string;
export function fits(style: string, name: string, sub?: string): boolean;
/** 名字或字体要先有 library() 的清单，才知道实际用哪款字体 */
export function needsLibrary(spec: Drawable, name: string): boolean;
/** 画这张图要的字体都先下载、读好，之后画就不用等 */
export function prepare(spec: Drawable, name: string): Promise<void>;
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
/** 能分开调字号的两段：halves 是名字的前后两段或两行，sub 是名字和副标题；null 表示没有 */
export function sizeParts(spec: Drawable, name: string): 'halves' | 'sub' | null;
export function lineSplit(name: string): number;
export function autoSplit(name: string): number;
export function fontOf(spec: Pick<Spec, 'fl' | 'fc' | 'style'>, name: string): FontId;
export function fontsFor(style: string, name: string): FontId[];
export function isDark(hex: string): boolean;
