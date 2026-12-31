import { useParams } from '@tanstack/react-router';
import { DEFAULT_LOCALE, isLocale, type Locale } from './locales';
import { MESSAGES, type Messages } from './messages';

/** 当前语言由网址决定：/ 是默认语言，/zh 是中文 */
export function useI18n(): { locale: Locale; t: Messages } {
  const { locale: param } = useParams({ strict: false });
  const locale = isLocale(param) ? param : DEFAULT_LOCALE;
  return { locale, t: MESSAGES[locale] };
}
