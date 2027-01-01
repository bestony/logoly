import { existsSync } from 'node:fs';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { STYLES } from './src/engine/engine.js';
import { hrefLangOf, LOCALES, localePath } from './src/i18n/locales.ts';
import { PAGES, SITE_URL } from './src/lib/site.ts';

// 每种语言的每一页都在构建时生成静态 HTML，产物在 dist/client，不需要服务器
const page = (path: string, locales = LOCALES) =>
  LOCALES.map((locale) => ({
    path: localePath(locale, path),
    sitemap: locales.includes(locale)
      ? {
          alternateRefs: locales.map((l) => ({
            href: SITE_URL + localePath(l, path),
            hreflang: hrefLangOf(l),
          })),
        }
      : { exclude: true },
  }));

// 风格说明页写了文字才进网站地图，见 src/content/styles/README.md
const written = (style: string) =>
  LOCALES.filter((locale) => existsSync(`src/content/styles/${style}/${locale}.md`));

const pages = [
  ...page('/'),
  ...page('/faq'),
  ...PAGES.flatMap((id) => page(`/${id}`)),
  ...STYLES.flatMap(({ id }) => [...page(`/${id}/make`), ...page(`/${id}`, written(id))]),
];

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
