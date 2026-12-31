import { DEFAULT_LOCALE, LOCALES, type Locale, localePath } from '~/i18n/locales';
import { MESSAGES } from '~/i18n/messages';
import { SITE_URL } from './site';

/** 一个页面的标题、简介、分享信息和各语言版本的地址 */
export function pageHead(locale: Locale, path: '/' | '/make') {
  const t = MESSAGES[locale];
  const title = path === '/' ? t.homeTitle : t.makeTitle;
  const description = path === '/' ? t.homeDescription : t.makeDescription;
  const url = SITE_URL + localePath(locale, path);
  const image = `${SITE_URL}/social-share.png`;
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Logoly' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: image },
    ],
    links: [
      { rel: 'canonical', href: url },
      ...LOCALES.map((l) => ({
        rel: 'alternate',
        hrefLang: MESSAGES[l].htmlLang,
        href: SITE_URL + localePath(l, path),
      })),
      {
        rel: 'alternate',
        hrefLang: 'x-default',
        href: SITE_URL + localePath(DEFAULT_LOCALE, path),
      },
    ],
  };
}
