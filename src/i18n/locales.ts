export const LOCALES = ['en', 'zh'] as const;
export type Locale = (typeof LOCALES)[number];

/** 默认语言没有网址前缀，其他语言在前面加 /zh 这样的前缀 */
export const DEFAULT_LOCALE: Locale = 'en';

export const isLocale = (value: unknown): value is Locale =>
  (LOCALES as readonly unknown[]).includes(value);

/** 路由里的 {-$locale} 参数：默认语言不写 */
export const localeParam = (locale: Locale) => (locale === DEFAULT_LOCALE ? undefined : locale);

export const localePath = (locale: Locale, path: string) =>
  locale === DEFAULT_LOCALE ? path : `/${locale}${path === '/' ? '' : path}`;
