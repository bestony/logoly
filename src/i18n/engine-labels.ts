import { FONTS, STYLES, why } from '~/engine/engine.js';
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

export const fontName = (locale: Locale, id: FontId) =>
  (locale === 'en' && FONTS_EN[id]) || FONTS[id].name;

export const fieldName = (locale: Locale, field: string) =>
  (locale === 'en' && FIELDS_EN[field]) || field;
