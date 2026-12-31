import { info, ital, STYLES, why } from '~/engine/engine.js';
import type { FontId, OptionDef } from '~/engine/types';
import type { Messages } from './messages';

/**
 * 引擎自带中文名，这里换成当前语言的。
 * 引擎新增风格、选项或字体后，tests/i18n.test.ts 会指出还缺哪些翻译。
 */
interface StyleLabels {
  name: string;
  /** 选项键 -> [选项名, 值 -> 名称] */
  opts?: Record<string, [string, Record<string, string>]>;
}
const labels = (t: Messages, style: string) =>
  (t.styles as unknown as Record<string, StyleLabels> | undefined)?.[style];

export const styleName = (t: Messages, id: string) => labels(t, id)?.name ?? STYLES[id].name;

/** 引擎给出的不适合的原因 -> 译文的键 */
export const REASONS: Record<string, keyof NonNullable<Messages['reasons']>> = {
  名字里没有可用的字: 'unusable',
  只支持英文: 'latinOnly',
  繁体和生僻字没有细体: 'noLight',
  像素字体里缺少这些字: 'noPixel',
  名字太短: 'tooShort',
  '名字里要有字母 O 或 A': 'needsOA',
  '名字要在 6 个字以内': 'upTo6',
  '名字要在 4 到 12 个字之间，不能中英混排': 'from4To12',
  '名字至少要 3 个字': 'atLeast3',
  填上副标题才会出现: 'needsTagline',
};

/** 这种风格为什么不能用在这个名字上；能用时是空串 */
export function styleReason(t: Messages, id: string, name: string, sub: string) {
  const reason = why(id, name, sub);
  return t.reasons?.[REASONS[reason]] ?? reason;
}

export const optionName = (t: Messages, style: string, [key, zh]: OptionDef) =>
  labels(t, style)?.opts?.[key]?.[0] ?? zh;

export const optionValueName = (
  t: Messages,
  style: string,
  key: string,
  [value, zh]: [string, string],
) => labels(t, style)?.opts?.[key]?.[1][value] ?? zh;

/** 引擎里用中文写的字体名，在其他语言里用英文名 */
export const FONTS_EN: Record<string, string> = {
  'noto-sans-sc-900': 'Noto Sans SC Black',
  'noto-sans-sc-500': 'Noto Sans SC Medium',
  'noto-sans-sc-300': 'Noto Sans SC Light',
  'noto-serif-sc-700': 'Noto Serif SC',
  'zcool-kuaile': 'ZCOOL KuaiLe',
  'zcool-xiaowei': 'ZCOOL XiaoWei',
  'zcool-qingke': 'ZCOOL QingKe HuangYou',
  'fusion-pixel': 'Fusion Pixel',
};

export function fontName(t: Messages, id: FontId) {
  const { name } = info(id);
  const label = (t.fonts ? t.fonts[name] : FONTS_EN[id]) ?? name;
  return ital(id) ? `${label} ${t.slants.italic}` : label;
}

/** 引擎里图标的分类 -> 译文的键 */
export const FIELDS: Record<string, keyof NonNullable<Messages['fields']>> = {
  餐饮: 'food',
  科技: 'tech',
  设计: 'design',
  自然: 'nature',
  商业: 'business',
  教育: 'education',
  健康: 'health',
  媒体: 'media',
  出行: 'travel',
};
export const fieldName = (t: Messages, field: string) => t.fields?.[FIELDS[field]] ?? field;
