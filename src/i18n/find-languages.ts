import { matches } from '~/lib/search-text';
import { hrefLangOf, LOCALES, type Locale, languageOf } from './locales';

/** 除了语言自己的名字，还能用英文、中文和当前语言里的叫法找，“德语”“德文”和 German 都是 Deutsch */
const namesOf = (locale: Locale, current: Locale) => [
  languageOf(locale).name,
  ...['en', 'zh-CN', 'zh-TW', languageOf(current).lang].map(
    (lang) => new Intl.DisplayNames(lang, { type: 'language' }).of(hrefLangOf(locale)) ?? '',
  ),
];

export const findLanguages = (query: string, current: Locale) =>
  query.trim() ? LOCALES.filter((locale) => matches(query, namesOf(locale, current))) : LOCALES;
