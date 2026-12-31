import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { LOCALES, localePath } from './src/i18n/locales.ts';
import { SITE_URL } from './src/lib/site.ts';

// 每种语言都在构建时生成静态 HTML，产物在 dist/client，不需要服务器
const pages = LOCALES.map((locale) => ({
  path: localePath(locale, '/'),
  sitemap: {
    alternateRefs: LOCALES.map((l) => ({ href: SITE_URL + localePath(l, '/'), hreflang: l })),
  },
}));

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tanstackStart({
      prerender: { enabled: true, crawlLinks: false, autoStaticPathsDiscovery: false },
      pages: [
        ...pages,
        { path: '/404', prerender: { outputPath: '/404.html' }, sitemap: { exclude: true } },
      ],
      sitemap: { enabled: true, host: SITE_URL },
    }),
    viteReact(),
  ],
});
