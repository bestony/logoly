Fonts used by the logo engine on the wall, as WOFF subsets. `src/engine/chars.js` lists the characters they cover.

Every font is under the SIL Open Font License 1.1. The license of each family is in `licenses/`, named like the font file. `noto-sans-sc-900-x1` to `-x8` and `noto-serif-sc-700-x1` to `-x8` hold traditional and rare characters and kana, from the same Noto families.

## google/

The rest of Google Fonts, loaded from `fonts.gstatic.com` when needed. No font files are kept here.

- `index.json`: `fonts` lists `[family, category, default weight, all weights or 0, index into lack, license, [default italic weight, italic weights, index into lack]]`. Categories are 0 sans, 1 serif, 2 display, 3 handwriting, 4 monospace. Licenses are 0 OFL, 1 Apache 2.0, 2 Ubuntu Font Licence. `lack` holds the characters a family doesn't have. `cjk` lists the Chinese families with a bitmap of the characters they cover, in the order of `src/engine/chars.js`.
- `latin-*.json` and `chinese-*.json`: file addresses, written by `npm run fonts`.
