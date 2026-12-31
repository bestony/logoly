import { STYLES } from '~/engine/engine.js';
import { LOCALES, type Locale, languageOf } from '~/i18n/locales';
import { fill } from '~/i18n/messages';
import { CONTACT_EMAIL, OPERATOR, type PageId, POLICY_DATE } from './site';

const pages = import.meta.glob<string>('../content/pages/*/*.md', {
  query: '?raw',
  import: 'default',
});
const styles = import.meta.glob<string>('../content/styles/*/*.md', {
  query: '?raw',
  import: 'default',
});

export const isStyle = (value: unknown): value is string =>
  STYLES.some((style) => style.id === value);

/** 介绍、条款这类页面的 Markdown */
export async function loadPage(page: PageId, locale: Locale) {
  const text = await pages[`../content/pages/${page}/${locale}.md`]();
  return fill(text, { operator: OPERATOR, email: CONTACT_EMAIL, styles: STYLES.length });
}

/** 某种风格的说明，还没写就是空串 */
export const loadStyleText = async (style: string, locale: Locale) =>
  ((await styles[`../content/styles/${style}/${locale}.md`]?.()) ?? '').trim();

/** 哪些语言写了这种风格的说明 */
export const styleLocales = (style: string): Locale[] =>
  LOCALES.filter((locale) => `../content/styles/${style}/${locale}.md` in styles);

/** 日期写成这种语言的习惯格式 */
export const policyDate = (locale: Locale) =>
  new Intl.DateTimeFormat(languageOf(locale).lang, {
    dateStyle: 'long',
    calendar: 'gregory',
    timeZone: 'UTC',
  }).format(new Date(POLICY_DATE));
