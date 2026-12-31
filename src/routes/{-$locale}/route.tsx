import { createFileRoute, notFound, redirect } from '@tanstack/react-router';
import { DEFAULT_LOCALE, isLocale } from '~/i18n/locales';

export const Route = createFileRoute('/{-$locale}')({
  params: {
    // 不是语言的就不算这一段，留给风格页和介绍页去认
    parse: ({ locale }) => (locale === undefined || isLocale(locale) ? { locale } : false),
  },
  beforeLoad: ({ params, location }) => {
    // 上面的 parse 只在有别的路由可选时起作用，/foo 这样的还会走到这里
    if (params.locale !== undefined && !isLocale(params.locale)) throw notFound();
    // 默认语言只保留一个网址，/en 转到 /
    if (params.locale === DEFAULT_LOCALE) {
      throw redirect({
        href: location.href.replace(`/${DEFAULT_LOCALE}`, '') || '/',
        statusCode: 301,
      });
    }
  },
});
