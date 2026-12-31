import type { ComponentProps } from 'react';
import {
  DEFAULT_LOCALE,
  hrefLangOf,
  LOCALES,
  type Locale,
  languageOf,
  localePath,
} from '~/i18n/locales';
import { AUTHOR_URL, OPERATOR, SITE_URL, X_ACCOUNT } from './site';

interface Page {
  locale: Locale;
  /** 不带语言的路径 */
  path: string;
  title: string;
  description?: string;
  /** 有哪些语言的版本，默认全都有。当前语言不在里面时，不让搜索引擎收录 */
  locales?: Locale[];
}

/** 分享信息要写成“语言_地区”，例如 zh_CN。没写地区的语言用最常见的那个 */
function shareLocale(locale: Locale) {
  const { language, region } = new Intl.Locale(languageOf(locale).lang).maximize();
  return `${language}_${region}`;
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
            { name: 'twitter:description', content: description },
          ]
        : []),
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Logoly' },
      { property: 'og:locale', content: shareLocale(locale) },
      { property: 'og:title', content: title },
      { property: 'og:url', content: address(locale) },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'Logoly' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: X_ACCOUNT },
      { name: 'twitter:title', content: title },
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

/**
 * 首页的结构化数据。只写网站上真有的：没有评分和评价，就不写，也不会因此得到带星的搜索结果。
 * 网站名称 Google 只认根网址上的，所以只放在默认语言的首页。
 */
export function siteData(locale: Locale, description: string) {
  const url = SITE_URL + localePath(locale, '/');
  const author = { '@type': 'Person', name: OPERATOR, url: AUTHOR_URL };
  const app = {
    '@type': 'WebApplication',
    name: 'Logoly',
    url,
    description,
    inLanguage: hrefLangOf(locale),
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Any',
    image: `${SITE_URL}/social-share.png`,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
    author,
  };
  const site = { '@type': 'WebSite', name: 'Logoly', alternateName: 'Logoly.Pro', url };
  const data = {
    'script:ld+json': {
      '@context': 'https://schema.org',
      '@graph': locale === DEFAULT_LOCALE ? [site, app] : [app],
    },
  };
  // 路由认得 script:ld+json，会输出成 <script>，只是类型里没写
  return data as ComponentProps<'meta'>;
}
