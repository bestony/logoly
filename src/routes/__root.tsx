import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { useEffect } from 'react';
import { SiteFrame } from '~/components/site-frame';
import { useI18n } from '~/i18n/use-i18n';
import { startAnalytics } from '~/lib/analytics';
import { restore } from '~/stores/generator';
import appCss from '~/styles/app.css?url';

export const Route = createRootRoute({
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
  const { t } = useI18n();
  useEffect(restore, []);
  useEffect(() => startAnalytics(), []);
  return (
    <html lang={t.htmlLang}>
      <head>
        <HeadContent />
      </head>
      <body>
        <SiteFrame>
          <Outlet />
        </SiteFrame>
        <Scripts />
      </body>
    </html>
  );
}
