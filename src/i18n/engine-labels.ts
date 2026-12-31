import { info, ital, STYLES, why } from '~/engine/engine.js';
import type { FontId, OptionDef } from '~/engine/types';
import { FIELDS_EN, FONTS_EN, REASONS_EN, STYLES_EN } from './engine-en';
import type { Locale } from './locales';

export const styleName = (locale: Locale, id: string) =>
  (locale === 'en' && STYLES_EN[id]?.name) || STYLES[id].name;

/** 这种风格为什么不能用在这个名字上；能用时是空串 */
export function styleReason(locale: Locale, id: string, name: string, sub: string) {
  const reason = why(id, name, sub);
  return (locale === 'en' && REASONS_EN[reason]) || reason;
}

export const optionName = (locale: Locale, style: string, [key, zh]: OptionDef) =>
  (locale === 'en' && STYLES_EN[style]?.opts?.[key]?.[0]) || zh;

export const optionValueName = (
  locale: Locale,
  style: string,
  key: string,
  [value, zh]: [string, string],
) => (locale === 'en' && STYLES_EN[style]?.opts?.[key]?.[1][value]) || zh;

/** Google 上的中文字体，中文界面里用它们的中文名 */
const GOOGLE_FONTS_ZH: Record<string, string> = {
  'Ma Shan Zheng': '马善政毛笔楷书',
  'Zhi Mang Xing': '志莽行书',
  'Liu Jian Mao Cao': '刘建毛草',
  'Long Cang': '龙藏体',
  'LXGW WenKai TC': '霞鹜文楷 TC',
  'LXGW Marker Gothic': '霞鹜漫黑',
  'WDXL Lubrifont SC': 'WDXL 滑油字',
  'Chiron GoRound TC': '昭源环方',
  'Chiron Hei HK': '昭源黑体',
  'Chiron Sung HK': '昭源宋体',
  'Chocolate Classical Sans': '朱古力黑体',
  'Cactus Classical Serif': '仙人掌明体',
  Huninn: '粉圆体',
  Iansui: '芫荽',
};

export function fontName(locale: Locale, id: FontId) {
  const { name } = info(id);
  const label = (locale === 'en' ? FONTS_EN[id] : GOOGLE_FONTS_ZH[name]) || name;
  if (!ital(id)) return label;
  return `${label} ${locale === 'en' ? 'Italic' : '斜体'}`;
}

export const fieldName = (locale: Locale, field: string) =>
  (locale === 'en' && FIELDS_EN[field]) || field;
