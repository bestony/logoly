import { createFileRoute, notFound, redirect } from '@tanstack/react-router';
import { DEFAULT_LOCALE, isLocale } from '~/i18n/locales';

export const Route = createFileRoute('/{-$locale}')({
  beforeLoad: ({ params, location }) => {
    if (params.locale === undefined) return { locale: DEFAULT_LOCALE };
    if (!isLocale(params.locale)) throw notFound();
    // 默认语言只保留一个网址，/en 转到 /
    if (params.locale === DEFAULT_LOCALE) {
      throw redirect({
        href: location.href.replace(`/${DEFAULT_LOCALE}`, '') || '/',
        statusCode: 301,
      });
    }
    return { locale: params.locale };
  },
});
