# Changelog

## 2.0.0 (unreleased)

- Rewrote the site in React with TanStack Start, Router and Store. The Vue app is not carried over. The PornHub generator is back as the first style, side by side or stacked, and the OnlyFans generator is gone.
- Redirected the old addresses `/onlyfans`, `/about` and `/vertical-ph` to the home page. `/vertical-ph` opens the stacked layout.
- Added a logo engine with 26 styles for English, Chinese and Japanese kana.
- Added an editor with undo, and downloads as SVG, PDF, PNG or a full set of files. PDFs are vector, with the text as paths.
- The home page opens straight on the logo wall, in English and Chinese. Pages carry titles and labels only, without descriptive text.
- Added the whole Google Fonts library to the editor, with search, categories, weights and italics.
- Kept Google Analytics on the live site. It counts visits and downloads, never what people type.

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
