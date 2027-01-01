/** 内置字体的文件名，或 gf:字体名:字重（斜体在后面加 i）、gc:中文字体名、gh:韩文字体名:字重 */
export type FontId = string;
export type LetterCase = 'as' | 'lower' | 'upper' | 'title';

export type ColorKey = 'bg' | 'fg' | 'ac' | 'on' | 'c1' | 'c2' | 'c3';
/** 普通风格用 bg、fg、ac、on；叠色风格用 bg、fg、c1、c2、c3 */
export type Palette = { bg: string; fg: string } & Partial<Record<ColorKey, string>>;

/** [键, 中文名, [值, 中文名][]] */
export type OptionDef = [string, string, [string, string][]];

export interface StyleDef {
  id: string;
  name: string;
  /** 可用的英文、中文字体 */
  fl: FontId[];
  fc: FontId[];
  /** 逗号分隔的可调颜色 */
  keys: string;
  opts: OptionDef[];
  /** 不适合时的原因 */
  why?: string;
  cs?: LetterCase;
  split?: 1;
  icon?: 1;
  tri?: 1;
  /** 自己配一款细体 */
  thin?: Record<FontId, FontId>;
  /** 名字可以排成两行 */
  lines?: 1;
  sq?: 1;
  noText?: 1;
  noTrack?: 1;
}

/** 一个 Logo 方案。没有 name 时，跟着页面上输入的名字变 */
export interface Spec {
  /** 只在页面里用来认出是哪一张，不保存 */
  id: string;
  style: string;
  fl: FontId;
  fc: FontId;
  p: Palette;
  o: Record<string, string>;
  /** 没有指定图标时，用它从图标库里挑一个 */
  ik: number;
  icon?: string;
  cs?: LetterCase;
  track?: number;
  split?: number;
  /** 前后两段（或名字和副标题）的字号倍数，没有就是一样大 */
  sz?: [number, number];
  /** 文字怎么翻：左右、上下、倒转 180 度 */
  flip?: 'h' | 'v' | 'r';
  /** 小图标里放几个字 */
  mk?: string;
  name?: string;
  sub?: string;
}

/** 名字、副标题和图标都已经确定的方案，用于微调、收藏和导出 */
export type FullSpec = Spec & { name: string; sub: string };
