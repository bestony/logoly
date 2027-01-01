# Development

How the site is built and what to change where. To set it up, see [Get Started](../README.md#get-started).

## Commands

| Command             | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Start the development server                       |
| `npm run build`     | Build static pages into `dist/client`              |
| `npm run preview`   | Serve the build                                    |
| `npm run check`     | Check formatting and lint with Biome (`check:fix`) |
| `npm run typecheck` | Check types                                        |
| `npm test`          | Run the tests                                      |
| `npm run fonts`     | Refresh the addresses of the Google Fonts files    |
| `npm run pictures`  | Draw the small picture of each style               |

## How it is built

[TanStack Start](https://tanstack.com/start) with TanStack Router and TanStack Store, React and TypeScript. Every page is prerendered, so any static host can serve `dist/client`. `vercel.json` sets this up for Vercel.

```
src/
  engine/      the logo engine: name and options in, SVG paths out. No React, no page code.
               The site calls it through background.ts, which draws in a Web Worker
  i18n/        languages. languages/ holds one file of interface text per language
  content/     texts in Markdown: pages/ (about, privacy, terms…) and styles/ (about one style)
  lib/         generating designs, palettes, the queue that draws logos (draw.ts), exporting files
  stores/      name, favorites and generated designs, saved in localStorage
  components/  the pages and the editor. Selects, menus, windows and messages use Base UI
  routes/      TanStack Router files; {-$locale} is the optional language prefix
public/fonts/  fonts the engine loads when a design needs them, with their licenses
public/pictures/  a small picture of each style, drawn by the engine, for the style filter
```

To add a style, add an entry to `STYLES` in `src/engine/engine.js` and its names to every file in `src/i18n/languages`. Put it in a group in `src/lib/style-groups.ts`, give it a picture in `scripts/style-pictures.mjs` and run `npm run pictures`. The tests fail when one of these is missing.

To add a language, add it to `src/i18n/locales.ts`, then copy `src/i18n/languages/en.ts` and the `en.md` files in `src/content/pages` and translate them. The pages, the sitemap and the language window follow by themselves.

`/overlap` and `/zh/overlap` are for a text about one style. Write it in `src/content/styles`, as the [README there](../src/content/styles/README.md) explains. A page without text stays out of search engines.

The fonts in `public/fonts` cover every style on the wall. The rest of the Google Fonts library is not in this repository: `public/fonts/google` holds the list and the address of each file, and the browser downloads a font from `fonts.gstatic.com` when someone looks at it. The name never goes to Google. When Google updates its fonts, run `npm run fonts` and commit the result.

To make Chinese the default language, change `DEFAULT_LOCALE` in `src/i18n/locales.ts`.

## Search engines

`src/lib/seo.ts` writes the title, description, share information and language versions of every page. The addresses use `SITE_URL` in `src/lib/site.ts`, which is the www address, because `logoly.pro` redirects there. If that changes, change `SITE_URL` and `public/robots.txt` together.

## Analytics

Google Analytics and Microsoft Clarity start only on `logoly.pro` and `www.logoly.pro`, see `src/lib/analytics.ts`. Clarity records the page, so everything that shows a name carries `data-clarity-mask="true"`, and logos are drawn as images, because Clarity can't mask the paths of an SVG in the page. `tests/pages.test.tsx` checks this.

In the European Economic Area, the United Kingdom and Switzerland, neither script is loaded until the visitor agrees, see `src/stores/consent.ts`. The pages are static, so the country comes from Vercel: the `/region` rules in `vercel.json` answer with one of two files in `public/geo`. When the country is unknown the site asks too. On other hosts nothing is asked or loaded, but “Cookie choices” in the footer still shows the notice.

## Ads

Google AdSense Auto ads load only on `logoly.pro` and `www.logoly.pro`, and only when `/region` says the visitor is outside those places, see `src/lib/ads.ts`. Showing ads there needs a consent tool certified by Google, and the notice on this site only asks about statistics. AdSense decides where the ads go; the editor makes room for an ad fixed to the edge of the screen, so it can’t cover the download buttons.

## Old addresses

Version 1 had the pages `/onlyfans` and `/vertical-ph`. `vercel.json` sends the first to the home page and the second to the stacked PornHub style.
