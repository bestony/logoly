# Logoly

A minimal logo maker. Type a name and see finished logos in 25 styles, adjust the one you like, and download it as SVG, PNG or a full set of files. It works with English, Chinese (simplified and traditional) and Japanese kana.

![CI](https://github.com/bestony/logoly/actions/workflows/ci.yml/badge.svg) ![GitHub stars](https://img.shields.io/github/stars/bestony/logoly.svg?style=social)

This is version 2, rewritten in React. Version 1, the Vue app that makes PornHub and OnlyFans style logos, is on the `master` branch.

## Features

- 25 styles, filled with the name as you type
- Change the font, colors, icon, layout, line breaks, letter case and spacing, with undo
- See the logo in a navigation bar, a browser tab, as an app icon and in one color
- Download one SVG or PNG, or a zip with light, dark and one-color logos, an avatar, favicons and app icons
- Save favorites in the browser
- English at `/`, Chinese at `/zh`

Logos are drawn in the browser. There is no server, and the text in every SVG is already converted to paths.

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

## How it is built

[TanStack Start](https://tanstack.com/start) with TanStack Router and TanStack Store, React and TypeScript. Every page is prerendered, so any static host can serve `dist/client`. `vercel.json` sets this up for Vercel.

```
src/
  engine/      the logo engine: name and options in, SVG paths out. No React, no page code
  i18n/        languages, interface text, and English names for the engine's styles
  lib/         generating designs, palettes, exporting files
  stores/      name, favorites and generated designs, saved in localStorage
  components/  pages and the editor
  routes/      TanStack Router files; {-$locale} is the optional language prefix
public/fonts/  fonts the engine loads when a design needs them, with their licenses
```

To add a style, add an entry to `STYLES` in `src/engine/engine.js` and its English name in `src/i18n/engine-en.ts`. The tests fail when a translation is missing.

To make Chinese the default language, change `DEFAULT_LOCALE` in `src/i18n/locales.ts`.

## Contributing

Open an [issue](https://github.com/bestony/logoly/issues/new/choose) to report a bug or ask for a feature. To work on the code, read the [contributing guide](Contributing.md). Changes are listed in the [changelog](Changelog.md).

## License

The code is under [WTFPL 2](LICENSE). The fonts keep their own SIL Open Font License 1.1, in [`public/fonts/licenses`](public/fonts/licenses), and the icons come from Lucide under the [ISC license](src/engine/lucide-LICENSE.txt).
