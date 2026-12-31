import { DirectionProvider } from '@base-ui/react/direction-provider';
import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { useEffect } from 'react';
import { SiteFrame } from '~/components/site-frame';
import { languageOf, splitPath } from '~/i18n/locales';
import { loadMessages } from '~/i18n/messages';
import { useI18n } from '~/i18n/use-i18n';
import { initConsent } from '~/stores/consent';
import { restore } from '~/stores/generator';
import appCss from '~/styles/app.css?url';

export const Route = createRootRoute({
  beforeLoad: async ({ location }) => {
    const { locale } = splitPath(location.pathname);
    return { locale, t: await loadMessages(locale) };
  },
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'color-scheme', content: 'light dark' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
  }),
  component: Root,
});

function Root() {
  const { locale } = useI18n();
  const { lang, rtl } = languageOf(locale);
  const direction = rtl ? 'rtl' : 'ltr';
  useEffect(restore, []);
  useEffect(() => {
    initConsent();
  }, []);
  return (
    <html lang={lang} dir={direction}>
      <head>
        <HeadContent />
      </head>
      <body>
        <DirectionProvider direction={direction}>
          <SiteFrame>
            <Outlet />
          </SiteFrame>
        </DirectionProvider>
        <Scripts />
      </body>
    </html>
  );
}
