import { DEFAULT_LOCALE, hrefLangOf, LOCALES, type Locale, localePath } from '~/i18n/locales';
import { SITE_URL } from './site';

interface Page {
  locale: Locale;
  /** 不带语言的路径 */
  path: string;
  title: string;
  description?: string;
  /** 有哪些语言的版本，默认全都有。当前语言不在里面时，不让搜索引擎收录 */
  locales?: Locale[];
}

/** 标题、简介、分享信息和各语言版本的地址 */
export function pageHead({ locale, path, title, description, locales = LOCALES }: Page) {
  if (!locales.includes(locale)) {
    return { meta: [{ title }, { name: 'robots', content: 'noindex' }] };
  }
  const address = (l: Locale) => SITE_URL + localePath(l, path);
  const image = `${SITE_URL}/social-share.png`;
  return {
    meta: [
      { title },
      ...(description
        ? [
            { name: 'description', content: description },
            { property: 'og:description', content: description },
          ]
        : []),
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Logoly' },
      { property: 'og:title', content: title },
      { property: 'og:url', content: address(locale) },
      { property: 'og:image', content: image },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: image },
    ],
    links: [
      { rel: 'canonical', href: address(locale) },
      ...locales.map((l) => ({ rel: 'alternate', hrefLang: hrefLangOf(l), href: address(l) })),
      ...(locales.includes(DEFAULT_LOCALE)
        ? [{ rel: 'alternate', hrefLang: 'x-default', href: address(DEFAULT_LOCALE) }]
        : []),
    ],
  };
}
