interface Language {
  /** <html lang>，也用来选复数形式 */
  lang: string;
  /** 给搜索引擎的标记，和 lang 不同时才写 */
  hrefLang?: string;
  /** 用这种语言自己的写法 */
  name: string;
  rtl?: boolean;
}

/** 键就是网址里的前缀，例如 /ja。顺序就是语言菜单里的顺序 */
const LANGUAGES = {
  en: { lang: 'en', name: 'English' },
  zh: { lang: 'zh-CN', hrefLang: 'zh-Hans', name: '简体中文' },
  'zh-tw': { lang: 'zh-TW', hrefLang: 'zh-Hant', name: '繁體中文' },
  ja: { lang: 'ja', name: '日本語' },
  id: { lang: 'id', name: 'Bahasa Indonesia' },
  ms: { lang: 'ms', name: 'Bahasa Melayu' },
  cs: { lang: 'cs', name: 'Čeština' },
  da: { lang: 'da', name: 'Dansk' },
  de: { lang: 'de', name: 'Deutsch' },
  es: { lang: 'es', name: 'Español' },
  fr: { lang: 'fr', name: 'Français' },
  hr: { lang: 'hr', name: 'Hrvatski' },
  it: { lang: 'it', name: 'Italiano' },
  hu: { lang: 'hu', name: 'Magyar' },
  nl: { lang: 'nl', name: 'Nederlands' },
  no: { lang: 'nb', name: 'Norsk' },
  pl: { lang: 'pl', name: 'Polski' },
  'pt-br': { lang: 'pt-BR', name: 'Português (Brasil)' },
  'pt-pt': { lang: 'pt-PT', name: 'Português (Portugal)' },
  sk: { lang: 'sk', name: 'Slovenčina' },
  sl: { lang: 'sl', name: 'Slovenščina' },
  fi: { lang: 'fi', name: 'Suomi' },
  sv: { lang: 'sv', name: 'Svenska' },
  el: { lang: 'el', name: 'Ελληνικά' },
  ru: { lang: 'ru', name: 'Русский' },
  he: { lang: 'he', name: 'עברית', rtl: true },
  th: { lang: 'th', name: 'ไทย' },
  ko: { lang: 'ko', name: '한국어' },
} satisfies Record<string, Language>;

export type Locale = keyof typeof LANGUAGES;
export const LOCALES = Object.keys(LANGUAGES) as Locale[];
export const languageOf = (locale: Locale): Language => LANGUAGES[locale];
export const hrefLangOf = (locale: Locale) =>
  languageOf(locale).hrefLang ?? languageOf(locale).lang;

/** 默认语言没有网址前缀，其他语言在前面加 /zh 这样的前缀 */
export const DEFAULT_LOCALE: Locale = 'en';

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && Object.hasOwn(LANGUAGES, value);

/** 路由里的 {-$locale} 参数：默认语言不写 */
export const localeParam = (locale: Locale) => (locale === DEFAULT_LOCALE ? undefined : locale);

export const localePath = (locale: Locale, path: string) =>
  locale === DEFAULT_LOCALE ? path : `/${locale}${path === '/' ? '' : path}`;

/** 网址拆成语言和不带语言的路径 */
export function splitPath(pathname: string): { locale: Locale; path: string } {
  const [, first, ...rest] = pathname.split('/');
  return isLocale(first)
    ? { locale: first, path: `/${rest.join('/')}` }
    : { locale: DEFAULT_LOCALE, path: pathname };
}
