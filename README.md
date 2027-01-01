# Logoly

A minimal logo maker. Type a name and see finished logos in 26 styles, adjust the one you like, and download it as SVG, PDF, PNG or a full set of files. It works with names in Latin, Chinese, Japanese, Korean, Cyrillic, Greek, Hebrew and Thai.

![CI](https://github.com/bestony/logoly/actions/workflows/ci.yml/badge.svg) ![GitHub stars](https://img.shields.io/github/stars/bestony/logoly.svg?style=social)

This is version 2, rewritten in React. Version 1, the Vue app that makes PornHub and OnlyFans style logos, is on the `master` branch. Its `/onlyfans` and `/vertical-ph` addresses redirect to the new pages, set up in `vercel.json`.

## Features

- 26 styles, filled with the name as you type. The PornHub style from version 1 comes first, side by side or stacked
- Pick from the whole Google Fonts library: 1690 font families, with every weight and italic
- Change the font, colors, icon, layout, line breaks, letter case and spacing, with undo
- See the logo in a navigation bar, a browser tab, as an app icon and in one color
- Download one SVG, PDF, PNG or `favicon.ico`, a zip with every website icon, or a zip with light, dark and one-color logos, an avatar, favicons and app icons
- Save favorites in the browser
- 28 languages, each with its own address: English at `/`, Chinese at `/zh`, Japanese at `/ja` and so on
- Every style has its own page, such as `/overlap/make` and `/zh/overlap/make`

Logos are drawn in the browser. There is no server of our own, and the text in every SVG and PDF is already converted to paths.

## Get started

You need Node.js 22.12 or newer and npm.

```sh
npm install
npm run dev
```

| Command             | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Start the development server                       |
| `npm run build`     | Build static pages into `dist/client`              |
| `npm run preview`   | Serve the build                                    |
| `npm run check`     | Check formatting and lint with Biome (`check:fix`) |
| `npm run typecheck` | Check types                                        |
| `npm test`          | Run the tests                                      |
| `npm run fonts`     | Refresh the addresses of the Google Fonts files    |

## How it is built

[TanStack Start](https://tanstack.com/start) with TanStack Router and TanStack Store, React and TypeScript. Every page is prerendered, so any static host can serve `dist/client`. `vercel.json` sets this up for Vercel.

```
src/
  engine/      the logo engine: name and options in, SVG paths out. No React, no page code
  i18n/        languages. languages/ holds one file of interface text per language
  content/     texts in Markdown: pages/ (about, privacy, terms…) and styles/ (about one style)
  lib/         generating designs, palettes, exporting files
  stores/      name, favorites and generated designs, saved in localStorage
  components/  the pages and the editor. Selects, the font list, the header menu and messages use Base UI
  routes/      TanStack Router files; {-$locale} is the optional language prefix
public/fonts/  fonts the engine loads when a design needs them, with their licenses
```

To add a style, add an entry to `STYLES` in `src/engine/engine.js` and its names to every file in `src/i18n/languages`. The tests fail when a translation is missing.

To add a language, add it to `src/i18n/locales.ts`, then copy `src/i18n/languages/en.ts` and the `en.md` files in `src/content/pages` and translate them. The page, the sitemap and the language menu follow by themselves.

`/overlap` and `/zh/overlap` are for a text about one style. Write it in `src/content/styles`, as the [README there](src/content/styles/README.md) explains. A page without text stays out of search engines.

The fonts in `public/fonts` cover every style on the wall. The rest of the Google Fonts library is not in this repository: `public/fonts/google` holds the list and the address of each file, and the browser downloads a font from `fonts.gstatic.com` when someone looks at it. The name never goes to Google. When Google updates its fonts, run `npm run fonts` and commit the result.

To make Chinese the default language, change `DEFAULT_LOCALE` in `src/i18n/locales.ts`.

### Search engines

`src/lib/seo.ts` writes the title, description, share information and language versions of every page. The addresses use `SITE_URL` in `src/lib/site.ts`, which is the www address, because `logoly.pro` redirects there. If that changes, change `SITE_URL` and `public/robots.txt` together.

### Analytics

Google Analytics and Microsoft Clarity start only on `logoly.pro` and `www.logoly.pro`, see `src/lib/analytics.ts`. Clarity records the page, so everything that shows a name carries `data-clarity-mask="true"`, and logos are drawn as images, because Clarity can't mask the paths of an SVG in the page. `tests/pages.test.tsx` checks this.

In the European Economic Area, the United Kingdom and Switzerland, neither script is loaded until the visitor agrees, see `src/stores/consent.ts`. The pages are static, so the country comes from Vercel: the `/region` rules in `vercel.json` answer with one of two files in `public/geo`. When the country is unknown the site asks too. On other hosts nothing is asked or loaded, but “Cookie choices” in the footer still shows the notice.

### Ads

Google AdSense Auto ads load only on `logoly.pro` and `www.logoly.pro`, and only when `/region` says the visitor is outside those places, see `src/lib/ads.ts`. Showing ads there needs a consent tool certified by Google, and the notice on this site only asks about statistics. AdSense decides where the ads go; the editor makes room for an ad fixed to the edge of the screen, so it can’t cover the download buttons.

## Contributing

Open an [issue](https://github.com/bestony/logoly/issues/new/choose) to report a bug or ask for a feature. To work on the code, read the [contributing guide](Contributing.md). Changes are listed in the [changelog](Changelog.md).

## License

The code is under [WTFPL 2](LICENSE). The fonts in this repository keep their own SIL Open Font License 1.1, in [`public/fonts/licenses`](public/fonts/licenses). The fonts loaded from Google are under the OFL, Apache 2.0 or Ubuntu Font Licence; the list in `public/fonts/google/index.json` says which. The icons come from Lucide under the [ISC license](src/engine/lucide-LICENSE.txt).
