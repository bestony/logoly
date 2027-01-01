<img align="right" src="https://postimg.aliavv.com/mbp/adpsj.png" alt="Logoly Pro">

# Logoly —— A Pornhub Flavour Logo Generator

![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-9cf) ![CI](https://github.com/bestony/logoly/actions/workflows/ci.yml/badge.svg) ![GitHub last commit](https://img.shields.io/github/last-commit/bestony/logoly.svg) ![GitHub issues](https://img.shields.io/github/issues/bestony/logoly.svg) ![GitHub stars](https://img.shields.io/github/stars/bestony/logoly.svg?style=social)

**A Simple Online Logo Generator for People Who Want to Design Logos Easily.**

Type a name and see it as finished logos: in the PornHub style, and in 25 more.

## Screenshot

![The home page: the name Logoly as logos in different styles](docs/images/wall.png)

![The editor: a PornHub style logo with its font, colors and downloads](docs/images/editor.png)

## Features

- generate logos like **PornHub**, side by side or stacked, and in 25 other styles
- download your own logo in PNG/SVG/PDF format, as website icons with a `favicon.ico`, or as a full set of files
- customize the font: 1690 families from Google Fonts, in every weight and italic
- customize the colors, icon, layout, letter case and spacing, with undo
- see the logo in a navigation bar, in a browser tab, as an app icon and in one color
- write the name in Latin, Chinese, Japanese, Korean, Cyrillic, Greek, Hebrew or Thai letters
- use the site in 28 languages
- save favorites in your browser

Logos are drawn in your browser, and the name is never uploaded. The text in every SVG and PDF is already converted to paths, so the files look the same everywhere.

## How to Use

1. open the Logoly website: [https://www.logoly.pro/](https://www.logoly.pro/)
2. type your name in the box
3. click a logo you like, or choose a style from the menu first
4. change the font, colors and layout as you like
5. click **Download full set**, or **Single file** for one PNG, SVG, PDF or favicon

## Changelog

See [Changelog](Changelog.md). This is version 2, rewritten in React. Version 1, the Vue app, is [still in the history](https://github.com/bestony/logoly/tree/9603ac669f5505fb7ad2d1bfbe134b3c5b04836d).

## How to Contribute

For those who want to request new features or submit bug reports, click [this link](https://github.com/bestony/logoly/issues/new/choose) to open a new issue.

For those who want to play around with this project, read the `Get Started` section, then the [Development Guide](docs/development.md): how the code is organized, how to add a style or a language, and how search engines, statistics and ads are set up.

Before you open a pull request, I suggest you read the [Contributing Guide](Contributing.md).

## Requirements

- Node.js 22.12+
- npm (official package manager; please don't submit other lockfiles)

## Get Started

1. clone this project
2. install dependencies with `npm install` (or `npm ci` for a clean install) at the project root directory
3. start the development server with `npm run dev`
4. make changes
5. check them with `npm run check`, `npm run typecheck` and `npm test`
6. build with `npm run build`

## Related Project

- [Logoly.pro MiniProgram](https://github.com/GHLandy/logoly-pro)

## Sponsors

[<img src="https://postimg.aliavv.com/picgo/20190331211014.png" height="40" alt="LeanCloud">](http://www.leancloud.app/)

## LICENSE

[WTFPL 2](LICENSE) for the code. The fonts in this repository keep their own [SIL Open Font License 1.1](public/fonts/licenses). Fonts loaded from Google are under the OFL, Apache 2.0 or Ubuntu Font Licence. The icons come from Lucide, under the [ISC license](src/engine/lucide-LICENSE.txt).

Logoly is not affiliated with Pornhub.
