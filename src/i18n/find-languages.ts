import { hrefLangOf, LOCALES, type Locale, languageOf } from './locales';

/** 大小写和音标都不管：cestina 能找到 Čeština */
const simple = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

/** 除了语言自己的名字，还能用英文、中文和当前语言里的叫法找，“德语”“德文”和 German 都是 Deutsch */
const namesOf = (locale: Locale, current: Locale) => [
  languageOf(locale).name,
  ...['en', 'zh-CN', 'zh-TW', languageOf(current).lang].map(
    (lang) => new Intl.DisplayNames(lang, { type: 'language' }).of(hrefLangOf(locale)) ?? '',
  ),
];

export function findLanguages(query: string, current: Locale) {
  const wanted = simple(query);
  if (!wanted) return LOCALES;
  return LOCALES.filter((locale) =>
    namesOf(locale, current).some((name) => simple(name).includes(wanted)),
  );
}
