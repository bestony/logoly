import { DirectionProvider } from '@base-ui/react/direction-provider';
import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { useEffect } from 'react';
import { SiteFrame } from '~/components/site-frame';
import { languageOf, splitPath } from '~/i18n/locales';
import { loadMessages } from '~/i18n/messages';
import { useI18n } from '~/i18n/use-i18n';
import { ADSENSE_ID } from '~/lib/ads';
import { initConsent } from '~/stores/consent';
import { restore } from '~/stores/generator';
import appCss from '~/styles/app.css?url';
import measure from '../measure.txt?raw';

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
      // AdSense 靠它确认网站是谁的，放在哪个网址上都不会加载广告
      { name: 'google-adsense-account', content: ADSENSE_ID },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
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
        {/* 同名的 meta 在 head() 里只留得下一个，所以写在这里 */}
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#111113" />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: 只在预览里量，不上线 */}
        <script dangerouslySetInnerHTML={{ __html: measure }} />
        <HeadContent />
      </head>
      <body className="google-anno-skip">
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
