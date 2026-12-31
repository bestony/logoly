import type { ColorKey, LetterCase } from '~/engine/types';
import type { ToastMessage } from '~/stores/toast';
import type { Locale } from './locales';

export interface KitFacts {
  name: string;
  style: string;
  font: string;
  usesIcons: boolean;
  darkBackground: boolean;
  /** [颜色用途, 色值] */
  colors: [string, string][];
}

const FAVICON_TAGS = [
  '<link rel="icon" href="/favicon.ico" sizes="32x32">',
  '<link rel="icon" href="/icon.svg" type="image/svg+xml">',
  '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
];

const zh = {
  htmlLang: 'zh-CN',
  languageName: '中文',
  otherLanguage: 'English',

  homeTitle: 'Logoly 极简 Logo 生成器',
  homeDescription:
    '输入名字，直接看到成品 Logo。换字体、配色、图标和排列，再下载 SVG、PNG 或整套文件。中文和英文名字都支持，免费开源。',
  makeTitle: '挑 Logo · Logoly',
  makeDescription: '输入名字，直接铺出各种风格的成品 Logo，点选后微调，再下载 SVG 或 PNG。',

  home: '首页',
  favorites: '收藏',
  save: '收藏',

  // 首页
  heroTitle: '输入名字，马上看到 Logo',
  heroText: (styles: number) => `${styles} 种风格，中文英文都行。挑一个，调一调，下载就能用。`,
  heroButton: '去挑 Logo',
  showcase: '用你的名字做的几个样子',
  allStyles: (styles: number) => `看全部 ${styles} 种风格`,
  stepsTitle: '三步做好',
  steps: [
    ['输入名字', '品牌、店铺或项目名都可以，副标题和行业选填。'],
    [
      '挑一个，再微调',
      '换字体、配色、图标、字距和排列，旁边就能看到放进导航栏、浏览器标签和 App 图标里的样子。',
    ],
    [
      '下载',
      '一次拿到整套：各种底色和单色的 Logo、头像、网站图标和 App 图标；也可以只要一个 SVG 或 PNG。',
    ],
  ],
  faqTitle: '常见问题',
  faq: [
    [
      '做出来的 Logo 能商用吗？',
      '可以。字体都用 OFL 开源许可，图标来自 Lucide（ISC 许可），都允许商用。正式使用前，请自己确认名字和图形没有和别人的商标冲突。',
    ],
    [
      '名字会上传到服务器吗？',
      '不会。Logo 在你的浏览器里画出来，收藏也只存在这台设备上。网站用 Google Analytics 统计访问量和下载次数，不包含你输入的内容。',
    ],
    ['下载的 SVG 需要另外装字体吗？', '不需要。文字已经转成路径，在哪里打开都一样。'],
  ],

  // 挑选页
  pageTitle: '输入名字，直接挑 Logo',
  name: '名字',
  namePlaceholder: '品牌、店铺或项目名',
  sub: '副标题，选填',
  subPlaceholder: '例如 coffee and bread',
  field: '行业，选填，用来挑图标',
  anyField: '不限',
  again: '换一批',
  more: '再来一些',
  filterLabel: '按风格筛选',
  all: '全部',
  favoritesNote: '收藏只保存在这台设备的浏览器里。',
  hiddenNote: (items: { name: string; why: string }[]) =>
    `有 ${items.length} 种风格暂时隐藏：${items.map((i) => `${i.name}（${i.why}）`).join('、')}。`,
  missingNote: (chars: string[]) => `字体里没有这些字符，Logo 里先去掉了：${chars.join(' ')}。`,
  noFavorites: '还没有收藏。看到喜欢的，点右上角的心形。',
  noMatch: '这个名字不适合这种风格，换一种试试。',
  noUsableName: '这个名字里没有可用的字，换成中文、英文或数字试试。',
  loadingFonts: '正在加载字体',
  loadedSize: (megabytes: string) => `，已下载 ${megabytes} MB`,
  fontFailed: '字体没有加载成功，请刷新重试',
  openCard: (style: string) => `微调：${style}`,

  // 微调
  editor: '微调 Logo',
  previous: '上一个',
  next: '下一个',
  undo: '撤销',
  reset: '还原',
  close: '关闭',
  subShort: '副标题',
  font: '字体',
  palette: '配色',
  paletteItem: (index: number) => `配色 ${index}`,
  colors: {
    bg: '底色',
    fg: '文字',
    ac: '强调色',
    on: '强调色上的字',
    c1: '颜色一',
    c2: '颜色二',
    c3: '颜色三',
  } satisfies Record<ColorKey, string> as Record<ColorKey, string>,
  swapColors: '底色和文字互换',
  lines: '名字排成',
  lineCounts: { 1: '一行', 2: '两行' },
  icon: '图标',
  iconCategory: '图标分类',
  allIcons: '全部图标',
  splitAt: '从第几个字后面拆开',
  letterCase: '大小写',
  cases: {
    as: '按输入',
    lower: '全小写',
    upper: '全大写',
    title: '首字母大写',
  } satisfies Record<LetterCase, string> as Record<LetterCase, string>,
  tracking: '字距',
  markLetters: '小图标里放',
  markCounts: { 1: '一个字', 2: '两个字' },
  mockNav: '网站导航栏',
  mockTab: '浏览器标签',
  mockApp: 'App 图标',
  mockMono: '单色',
  notFit: (name: string, style: string, why: string) => `“${name}”不适合“${style}”，${why}。`,
  fontMissing: (chars: string[]) => `字体里没有这些字符，先去掉了：${chars.join(' ')}`,
  lowContrast: '有两种颜色太接近，字可能看不清。',
  fontRetry: '字体没有加载成功，请重试。',

  // 导出
  pngSize: 'PNG 尺寸',
  withBackground: '带底色',
  square: '正方形',
  downloadKit: '下载整套',
  singleFile: '单个文件',
  copySvg: '复制 SVG',
  working: '处理中…',
  savedSvg: '已导出 SVG。',
  savedPng: '已导出 PNG。',
  copied: '已复制 SVG，可以直接粘贴到 Figma 等工具。',
  copyFailed: '浏览器不允许复制，请改用下载。',
  saveFailed: '没有保存成功，可以重试，或改用“复制 SVG”。',
  packing: (step: number, total: number) => `正在打包 ${step}/${total}…`,
  savedKit: '整套文件已保存，用法写在“说明.txt”里。',
  kitReadmeName: '说明.txt',
  kitReadme: ({ name, style, font, usesIcons, darkBackground, colors }: KitFacts): string[] => [
    `${name} Logo 文件`,
    '',
    `风格：${style}`,
    `字体：${font}（SIL OFL 1.1 开源许可，可商用）`,
    ...(usesIcons ? ['图标：Lucide（ISC 许可，可商用）'] : []),
    '',
    '颜色',
    ...colors.map(([label, value]) => `  ${label}  ${value}`),
    '',
    'logo 文件夹：SVG 是矢量文件，放大不会糊，交给设计或印刷时用它；PNG 长边 2048 像素。',
    '  logo-with-background  带底色的原版',
    `  logo-on-light         透明底，放在浅色背景上${darkBackground ? '（文字颜色按浅色背景调整过）' : ''}`,
    `  logo-on-dark          透明底，放在深色背景上${darkBackground ? '' : '（文字颜色按深色背景调整过）'}`,
    '  logo-black / white    单色版，用在印章、刻字、水印等场合',
    '',
    'social 文件夹：头像（avatar-800）、方形图和链接分享图（1200×630）。',
    '',
    'icon 文件夹：网站和 App 图标。app-icon-1024 不带圆角，应用商店会自己加。',
    '把 favicon.ico、icon.svg、apple-touch-icon.png 放到网站根目录，再把下面三行放进 <head>：',
    '',
    ...FAVICON_TAGS,
    '',
    '正式使用前，请自行确认名字和图形没有与他人商标冲突。',
  ],

  // 提示
  toasts: {
    favoriteRemoved: '已取消收藏。',
    favoriteUpdated: '收藏已更新。',
    changesKept: '改动留在墙上了，点心形可以长期保存。',
  } satisfies Record<ToastMessage, string> as Record<ToastMessage, string>,

  // 页脚和找不到页面
  footer:
    '字体均为可商用的开源字体（OFL 许可），图标来自 Lucide（ISC 许可）。正式使用前，请自行确认名字和图形没有与他人商标冲突。',
  source: '源代码',
  notFoundTitle: '没有这个页面',
  notFoundText: '网址可能写错了，或者页面已经搬走。',
  backHome: '回首页',
  crashTitle: '页面出错了',
  crashText: '刷新一下通常就好。一直这样的话，请到 GitHub 告诉我们。',
};

export type Messages = typeof zh;

const en: Messages = {
  htmlLang: 'en',
  languageName: 'English',
  otherLanguage: '中文',

  homeTitle: 'Logoly, a minimal logo maker',
  homeDescription:
    'Type a name and see finished logos right away. Change the font, colors, icon and layout, then download SVG, PNG or the full set. Free and open source.',
  makeTitle: 'Pick a logo · Logoly',
  makeDescription:
    'Type a name to see finished logos in many styles. Pick one, adjust it, and download SVG or PNG.',

  home: 'Home',
  favorites: 'Saved',
  save: 'Save',

  heroTitle: 'Type a name, see your logo',
  heroText: (styles) =>
    `${styles} styles for English and Chinese names. Pick one, adjust it, download it.`,
  heroButton: 'See logos',
  showcase: 'A few logos made with your name',
  allStyles: (styles) => `See all ${styles} styles`,
  stepsTitle: 'Three steps',
  steps: [
    ['Type a name', 'A brand, a shop or a project. The tagline and industry are optional.'],
    [
      'Pick one and adjust it',
      'Change the font, colors, icon, spacing and layout, and see it in a navigation bar, a browser tab and as an app icon.',
    ],
    [
      'Download',
      'Get the full set: logos for any background and in one color, an avatar, website and app icons. Or take just one SVG or PNG.',
    ],
  ],
  faqTitle: 'Questions',
  faq: [
    [
      'Can I use the logos commercially?',
      'Yes. The fonts use the open source OFL license and the icons come from Lucide (ISC license); both allow commercial use. Before you use a logo, check that the name and the design don’t conflict with someone else’s trademark.',
    ],
    [
      'Is my name sent to a server?',
      'No. Logos are drawn in your browser, and saved ones stay on this device. The site counts visits and downloads with Google Analytics, without anything you type.',
    ],
    [
      'Do I need to install fonts to use the SVG?',
      'No. The text is already converted to paths, so it looks the same everywhere.',
    ],
  ],

  pageTitle: 'Type a name, pick a logo',
  name: 'Name',
  namePlaceholder: 'Brand, shop or project',
  sub: 'Tagline, optional',
  subPlaceholder: 'Such as coffee and bread',
  field: 'Industry, optional, for icons',
  anyField: 'Any',
  again: 'New set',
  more: 'Show more',
  filterLabel: 'Filter by style',
  all: 'All',
  favoritesNote: 'Saved logos are kept only in this browser on this device.',
  hiddenNote: (items) =>
    `${items.length} ${items.length === 1 ? 'style is' : 'styles are'} hidden for now: ${items
      .map((i) => `${i.name} (${i.why})`)
      .join(', ')}.`,
  missingNote: (chars) => `Left out, because the fonts don’t have them: ${chars.join(' ')}.`,
  noFavorites: 'Nothing saved yet. Press the heart on a logo you like.',
  noMatch: 'This style doesn’t suit the name. Try another one.',
  noUsableName: 'This name has no usable characters. Try letters, numbers or Chinese characters.',
  loadingFonts: 'Loading fonts',
  loadedSize: (megabytes) => `, ${megabytes} MB so far`,
  fontFailed: 'The font didn’t load. Refresh to try again.',
  openCard: (style) => `Adjust: ${style}`,

  editor: 'Adjust logo',
  previous: 'Previous',
  next: 'Next',
  undo: 'Undo',
  reset: 'Reset',
  close: 'Close',
  subShort: 'Tagline',
  font: 'Font',
  palette: 'Colors',
  paletteItem: (index) => `Palette ${index}`,
  colors: {
    bg: 'Background',
    fg: 'Text',
    ac: 'Accent',
    on: 'Text on accent',
    c1: 'Color 1',
    c2: 'Color 2',
    c3: 'Color 3',
  },
  swapColors: 'Swap background and text',
  lines: 'Name on',
  lineCounts: { 1: 'One line', 2: 'Two lines' },
  icon: 'Icon',
  iconCategory: 'Icon category',
  allIcons: 'All icons',
  splitAt: 'Split after character',
  letterCase: 'Letter case',
  cases: { as: 'As typed', lower: 'lowercase', upper: 'UPPERCASE', title: 'Title Case' },
  tracking: 'Letter spacing',
  markLetters: 'Letters in the small icon',
  markCounts: { 1: 'One', 2: 'Two' },
  mockNav: 'Navigation bar',
  mockTab: 'Browser tab',
  mockApp: 'App icon',
  mockMono: 'One color',
  notFit: (name, style, why) => `“${name}” doesn’t work with “${style}”: ${why}.`,
  fontMissing: (chars) => `Left out, because the fonts don’t have them: ${chars.join(' ')}`,
  lowContrast: 'Two colors are very close, so the text may be hard to read.',
  fontRetry: 'The font didn’t load. Please try again.',

  pngSize: 'PNG size',
  withBackground: 'Background',
  square: 'Square',
  downloadKit: 'Download full set',
  singleFile: 'Single file',
  copySvg: 'Copy SVG',
  working: 'Working…',
  savedSvg: 'SVG downloaded.',
  savedPng: 'PNG downloaded.',
  copied: 'SVG copied. You can paste it into Figma and similar tools.',
  copyFailed: 'The browser blocked copying. Download the file instead.',
  saveFailed: 'Not saved. Try again, or use “Copy SVG”.',
  packing: (step, total) => `Packing ${step}/${total}…`,
  savedKit: 'Full set downloaded. README.txt explains each file.',
  kitReadmeName: 'README.txt',
  kitReadme: ({ name, style, font, usesIcons, darkBackground, colors }) => [
    `${name} logo files`,
    '',
    `Style: ${style}`,
    `Font: ${font} (SIL OFL 1.1, free for commercial use)`,
    ...(usesIcons ? ['Icons: Lucide (ISC license, free for commercial use)'] : []),
    '',
    'Colors',
    ...colors.map(([label, value]) => `  ${label}  ${value}`),
    '',
    'logo folder: SVG files are vector and stay sharp at any size, so use them for design and print. PNG files are 2048 pixels on the long side.',
    '  logo-with-background  the original, with its background',
    `  logo-on-light         transparent, for light backgrounds${darkBackground ? ' (text color adjusted)' : ''}`,
    `  logo-on-dark          transparent, for dark backgrounds${darkBackground ? '' : ' (text color adjusted)'}`,
    '  logo-black / white    one color, for stamps, engraving and watermarks',
    '',
    'social folder: avatar (avatar-800), square image and link preview (1200x630).',
    '',
    'icon folder: website and app icons. app-icon-1024 has square corners because app stores round them.',
    'Put favicon.ico, icon.svg and apple-touch-icon.png in the root of your website and add these lines to <head>:',
    '',
    ...FAVICON_TAGS,
    '',
    'Before you use the logo, check that the name and the design don’t conflict with someone else’s trademark.',
  ],

  toasts: {
    favoriteRemoved: 'Removed from saved.',
    favoriteUpdated: 'Saved logo updated.',
    changesKept: 'Your changes stay on the wall. Press the heart to keep them.',
  },

  footer:
    'All fonts are open source and free for commercial use (OFL license). Icons come from Lucide (ISC license). Before you use a logo, check that the name and the design don’t conflict with someone else’s trademark.',
  source: 'Source code',
  notFoundTitle: 'Page not found',
  notFoundText: 'The address may be wrong, or the page has moved.',
  backHome: 'Go to the home page',
  crashTitle: 'Something went wrong',
  crashText: 'Refreshing usually helps. If it keeps happening, please tell us on GitHub.',
};

export const MESSAGES: Record<Locale, Messages> = { en, zh };
