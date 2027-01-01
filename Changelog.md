# Changelog

## 2.0.0 (unreleased)

- Rewrote the site in React with TanStack Start, Router and Store. The Vue app is not carried over. The PornHub generator is back as the first style, side by side or stacked, and the OnlyFans generator is gone.
- Redirected the old addresses `/onlyfans` to the home page and `/vertical-ph` to the stacked PornHub style.
- Added styles that people asked for on GitHub: YouTube, iQIYI, Youku and Picas style, a three-color play button and a heart built from the letters of the name. They use the visitor’s own words and draw no company’s icon. Eight more OFL fonts come with them.
- Added a logo engine with 32 styles for names in Latin, Chinese, Japanese, Korean, Cyrillic, Greek, Hebrew and Thai.
- Added an editor with undo, and downloads as SVG, PDF, PNG or a full set of files. PDFs are vector, with the text as paths.
- The two halves of a name, its two lines, or the name and the tagline can have their own font size. Text can be flipped or turned upside down, and colors can be typed as a code such as `#FF9900`.
- Website icons can be downloaded on their own: a `favicon.ico` with 16, 32 and 48 pixel images, or a zip with the `.ico`, SVG, PNG and home screen icons, a web manifest and the lines for `<head>`. The full set holds the same files.
- Single files can be a GIF too, still and with up to 256 colors, and take any width and height from 16 to 4096 pixels. With only one of the two, the other follows the proportions.
- The home page opens straight on the logo wall. Pages carry titles and labels only, without descriptive text.
- Added the whole Google Fonts library to the editor, with search, categories, weights and italics.
- Added 28 languages, each with its own address.
- Gave every style its own address, such as `/overlap/make`, and a page for a text about it.
- Wrote the texts for the PornHub, pixel, text ring, code and initial badge styles in English and Chinese. Their `/make` pages have their own titles and link to the texts.
- Added questions, about, contact, privacy, terms and license pages.
- Languages are chosen in a window with a search field that also knows their English and Chinese names.
- Selects, the font list, the header menu, the language window and messages use Base UI.
- Every page has the same header and footer, the editor included. The header menu leads to the PornHub style, every other style, the questions and the about page.
- Kept Google Analytics and added Microsoft Clarity on the live site. Neither gets what people type. Visitors in Europe are asked first, and everyone can change their choice from the footer.
- Titles and descriptions mention the PornHub style again. Added a robots.txt, home screen icons, structured data and fuller share information, and all addresses now name www.logoly.pro.
- Kept the Google AdSense Auto ads on the live site, except for visitors in Europe.

## 2025.11.14

- Added a Vitest-based test harness (jsdom environment, global setup, and 99% coverage gates) and expanded suites for stores, generators, and font utilities.
- Refactored generators to share logic via new composables, centralized font metadata/configuration, and improved selection persistence plus font-loading behavior.
- Cleaned up Vuetify imports, refreshed dependencies, and tuned the Vite build for compressed outputs.
- Adopted Biome for consistent formatting/linting, standardized project styles, and committed a Bun lockfile for deterministic installs.
- Introduced GitHub Actions CI driven by Bun to run install, lint, test, and build steps on every push/PR.

## 2024.03.23

- Upgraded to Vue 3
- Added OnlyFans Generator
- Added SVG Export

## 2020.10.08

- Added Font-Selector-Component

## 2019.05.04

- Fix Typo at Slogan.vue
- Add vuex for keep text while switch layout
- use Canvas export

## 2019.03.26

- add Vertical Pornhub Logo

## 2019.03.25

- Download Image with Dark Background.
- Inverse prefix and suffix

## 2019.03.23

- Init Project
- Download as PNG
- Custom Font Style
