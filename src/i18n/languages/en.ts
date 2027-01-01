/**
 * English, and the model for every other language: same keys, same {placeholders}.
 * Texts that depend on a number list the plural forms of the language (one, few, many, other).
 */
const en = {
  homeTitle: 'Logoly logo generator: PornHub style and more',
  homeDescription:
    'Type a name and get finished logos, from the PornHub style to minimal wordmarks. Change the font, colors and layout, then download SVG, PDF or PNG. Free and open source.',

  home: 'Home',
  menu: 'Menu',
  allStyles: 'All styles',
  favorites: 'Saved',
  save: 'Save',

  pageTitle: 'Type a name, see your logo',
  faqTitle: 'Questions',
  faq: [
    [
      'Can I use the logos commercially?',
      'Yes. The fonts are open source (OFL, Apache or UFL license) and the icons come from Lucide (ISC license); both allow commercial use. Before you use a logo, check that the name and the design don’t conflict with someone else’s trademark.',
    ],
    [
      'Is my name sent to a server?',
      'No. Logos are drawn in your browser, and saved ones stay on this device. Extra fonts are downloaded from Google when you view them, without your name. Google Analytics and Microsoft Clarity measure how the site is used, without anything you type.',
    ],
    [
      'Do I need to install fonts to use the SVG or PDF?',
      'No. The text is already converted to paths, so it looks the same everywhere.',
    ],
  ],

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
  moreStyles: 'More styles',
  searchStyles: 'Search styles',
  noStyle: 'No style found.',
  styleGroups: {
    brand: 'Brand styles',
    text: 'Text only',
    shape: 'Blocks and frames',
    mark: 'Icons and patterns',
    hidden: 'Hidden for now',
  },
  missingNote: 'Left out, because the fonts don’t have them: {chars}.',
  noFavorites: 'Nothing saved yet. Press the heart on a logo you like.',
  noMatch: 'This style doesn’t suit the name. Try another one.',
  noUsableName: 'This name has no usable characters. Try letters or numbers.',
  loadingFonts: 'Loading fonts',
  loadedSize: ', {size} MB so far',
  fontFailed: 'The font didn’t load. Refresh to try again.',
  openCard: 'Adjust: {style}',

  editor: 'Adjust logo',
  previous: 'Previous',
  next: 'Next',
  undo: 'Undo',
  reset: 'Reset',
  back: 'Back',
  subShort: 'Tagline',
  font: 'Font',
  searchFonts: 'Search fonts',
  fontCategory: 'Font category',
  allFonts: 'All',
  recommendedFonts: 'Recommended',
  fontCategories: {
    sans: 'Sans serif',
    serif: 'Serif',
    display: 'Display',
    hand: 'Handwriting',
    mono: 'Monospace',
  },
  fontCount: { one: '{count} font', other: '{count} fonts' },
  noFont: 'No fonts found. Try another search, or the font may lack a character in this name.',
  loadingLibrary: 'Loading more fonts…',
  libraryFailed: 'More fonts didn’t load.',
  retry: 'Try again',
  italicFonts: 'Italic',
  slant: 'Upright or italic',
  slants: { upright: 'Upright', italic: 'Italic' },
  weight: 'Weight',
  weights: {
    100: 'Thin',
    200: 'Extra light',
    300: 'Light',
    400: 'Regular',
    500: 'Medium',
    600: 'Semibold',
    700: 'Bold',
    800: 'Extra bold',
    900: 'Black',
  },
  palette: 'Colors',
  paletteItem: 'Palette {number}',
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
  colorCode: '{color}, color code',
  badColor: 'Write the code like #FF9900 or #F90',
  lines: 'Name on',
  lineCounts: { 1: 'One line', 2: 'Two lines' },
  icon: 'Icon',
  iconCategory: 'Icon category',
  allIcons: 'All icons',
  splitAt: 'Split position',
  letterCase: 'Letter case',
  cases: { as: 'As typed', lower: 'lowercase', upper: 'UPPERCASE', title: 'Title Case' },
  tracking: 'Letter spacing',
  size: 'Font size',
  flip: 'Flip text',
  flips: { none: 'None', h: 'Horizontal', v: 'Vertical', r: '180°' },
  markLetters: 'Letters in the small icon',
  markCounts: { 1: 'One', 2: 'Two' },
  mockNav: 'Navigation bar',
  mockTab: 'Browser tab',
  mockApp: 'App icon',
  mockMono: 'One color',
  notFit: '“{name}” doesn’t work with “{style}”: {why}.',
  fontMissing: 'Left out, because the fonts don’t have them: {chars}',
  lowContrast: 'Two colors are very close, so the text may be hard to read.',
  fontRetry: 'The font didn’t load.',

  exportSize: 'Size',
  customSize: 'Custom',
  width: 'Width',
  height: 'Height',
  sizeRange: 'Width and height must be whole numbers from {min} to {max}.',
  withBackground: 'Background',
  square: 'Square',
  downloadKit: 'Download full set',
  singleFile: 'Single file',
  downloadIcons: 'All website icons',
  copySvg: 'Copy SVG',
  working: 'Working…',
  savedSvg: 'SVG downloaded.',
  savedPng: 'PNG downloaded.',
  savedGif: 'GIF downloaded.',
  savedPdf: 'PDF downloaded.',
  savedIco: 'favicon.ico downloaded.',
  savedIcons: 'Website icons downloaded. README.txt shows how to add them.',
  copied: 'SVG copied. You can paste it into Figma and similar tools.',
  copyFailed: 'The browser blocked copying. Download the file instead.',
  saveFailed: 'Download failed. Try again, or use “Copy SVG”.',
  packing: 'Packing {step}/{total}…',
  savedKit: 'Full set downloaded. README.txt explains each file.',
  // README.txt in the full set
  kit: {
    fileName: 'README.txt',
    title: '{name} logo files',
    style: 'Style: {style}',
    font: 'Font: {font} ({license}, free for commercial use)',
    icons: 'Icons: Lucide (ISC license, free for commercial use)',
    colors: 'Colors',
    logoFolder:
      'logo folder: SVG and PDF files are vector and stay sharp at any size, so use them for design and print. PNG files are 2048 pixels on the long side.',
    withBackground: 'the original, with its background',
    onLight: 'transparent, for light backgrounds',
    onDark: 'transparent, for dark backgrounds',
    // added after onLight or onDark
    adjusted: ' (text color adjusted)',
    oneColor: 'one color, for stamps, engraving and watermarks',
    socialFolder: 'social folder: avatar (avatar-800), square image and link preview (1200x630).',
    iconFolder:
      'icon folder: website and app icons. app-icon-1024 has square corners because app stores round them.',
    siteRoot: 'Put these files in the root of your website:',
    siteHead: 'Add these lines to <head>:',
    trademark:
      'Before you use the logo, check that the name and the design don’t conflict with someone else’s trademark.',
  },

  toasts: {
    favoriteRemoved: 'Removed from saved.',
    favoriteUpdated: 'Saved logo updated.',
    changesKept: 'Your changes stay on the wall. Press the heart to keep them.',
  },

  notAffiliated: 'Logoly is not affiliated with Pornhub, YouTube, iQIYI, Youku or Picas.',
  source: 'Source code',
  notFoundTitle: 'Page not found',
  backHome: 'Go to the home page',
  crashTitle: 'Something went wrong',
  crashText: 'Refreshing usually helps. If it keeps happening, please tell us on GitHub.',

  language: 'Language',
  chooseLanguage: 'Choose language',
  searchLanguages: 'Search languages',
  noLanguage: 'No language found.',
  close: 'Close',

  // The notice that asks before counting visits, and the footer link that opens it again
  stats: {
    title: 'Visitor statistics',
    text: 'May we use Google Analytics and Microsoft Clarity to see how the site is used? They set cookies and record the pages you open, clicks and scrolling, but not your names or logos. If you decline, everything still works.',
    agree: 'Agree',
    decline: 'Decline',
    choice: 'Cookie choices',
  },

  // The page of each style. {style} is a style name, such as Pixel
  makeTitle: '{style} logo maker',
  makeDescription:
    'Type a name and see your “{style}” logo right away. Change the font, colors and layout, then download SVG, PDF or PNG. Free, also for commercial use.',
  // Description of the PornHub style page for search results
  pornhubDescription:
    'Put your own words in a PornHub style logo, side by side or stacked. Change the colors and font, then download PNG, SVG or PDF for a meme, a stream or a slide. Free, and not affiliated with Pornhub.',
  makeOne: 'Make one',

  // Links in the footer
  pages: {
    about: 'About',
    contact: 'Contact',
    privacy: 'Privacy',
    terms: 'Terms',
    licenses: 'Font and icon licenses',
  },
  updated: 'Last updated: {date}',
  // Shown on translated pages only. Keep [text]({english})
  translated:
    'This is a translation. If it differs from the [English version]({english}), the English version applies.',

  // Name of each style, then its options: [option name, { value: name }]
  styles: {
    pornhub: {
      name: 'PornHub style',
      opts: {
        lay: ['Layout', { h: 'Side by side', v: 'Stacked' }],
        side: ['Block position', { last: 'Second half', first: 'First half' }],
      },
    },
    youtube: {
      name: 'YouTube style',
      opts: {
        lay: ['Layout', { h: 'Side by side', v: 'Stacked' }],
        side: ['Block position', { last: 'Second half', first: 'First half' }],
      },
    },
    iqiyi: {
      name: 'iQIYI style',
      opts: {
        gap: ['Frame opening', { side: 'Left and right', corner: 'Two corners', none: 'Closed' }],
      },
    },
    youku: {
      name: 'Youku style',
      opts: {
        lay: ['Layout', { h: 'Side by side', v: 'Stacked' }],
      },
    },
    picas: {
      name: 'Picas style',
      opts: {
        slant: ['Upright or italic', { it: 'Italic', up: 'Upright' }],
      },
    },
    play: {
      name: 'Three-color play button',
      opts: {
        cut: ['Shape', { v: 'Vertical cuts', h: 'Horizontal cuts', step: 'Three arrows' }],
        lay: ['Layout', { h: 'Side by side', v: 'Stacked' }],
        txt: ['Name', { yes: 'Show', no: 'Play button only' }],
      },
    },
    heart: {
      name: 'Letter heart',
      opts: {
        kind: ['Letters', { tile: 'On tiles', bare: 'Without tiles' }],
        n: ['How many', { 5: 'Fewer', 7: 'More' }],
        txt: ['Name', { no: 'Heart only', yes: 'Show' }],
      },
    },
    block: {
      name: 'Color block',
      opts: {
        side: ['Block position', { last: 'Second half', first: 'First half' }],
        r: ['Block shape', { round: 'Rounded', square: 'Square', pill: 'Pill' }],
      },
    },
    word: { name: 'Wordmark' },
    icon: {
      name: 'Icon + text',
      opts: {
        lay: ['Layout', { h: 'Side by side', v: 'Stacked' }],
        base: ['Icon style', { none: 'Line', color: 'Color line', fill: 'On a tile' }],
      },
    },
    badge: {
      name: 'Initial badge',
      opts: {
        shape: ['Shape', { round: 'Rounded', circle: 'Circle', square: 'Square', drop: 'Drop' }],
        n: ['Letters', { 1: 'One', 2: 'Two' }],
      },
    },
    accent: {
      name: 'Accent mark',
      opts: {
        kind: [
          'Accent',
          { dot: 'End dot', under: 'Underline', letter: 'One colored letter', top: 'Top dot' },
        ],
      },
    },
    frame: {
      name: 'Framed',
      opts: {
        kind: ['Frame', { line: 'One line', two: 'Two lines', pill: 'Split pill' }],
        sw: ['Stroke', { thin: 'Thin', bold: 'Bold' }],
      },
    },
    code: {
      name: 'Code symbols',
      opts: {
        kind: [
          'Symbol',
          { tag: 'Tag </>', bracket: 'Brackets', path: 'Path ~/', prompt: 'Terminal' },
        ],
      },
    },
    swap: {
      name: 'Letter to shape',
      opts: {
        kind: [
          'Shape',
          {
            solid: 'Solid circle',
            half: 'Two-tone circle',
            target: 'Ring and dot',
            moon: 'Crescent',
          },
        ],
      },
    },
    tiles: {
      name: 'Letter tiles',
      opts: {
        shape: ['Tile', { square: 'Square', round: 'Rounded', circle: 'Circle' }],
        col: ['Color', { one: 'One color', alt: 'Alternating' }],
      },
    },
    weight: {
      name: 'Bold and light',
      opts: { order: ['Order', { bold: 'Bold first', thin: 'Light first' }] },
    },
    split: {
      name: 'Two-tone split',
      opts: { dir: ['Direction', { v: 'Left / right', h: 'Top / bottom', d: 'Diagonal' }] },
    },
    slice: {
      name: 'Sliced',
      opts: { kind: ['Cut', { shift: 'Shifted', gap: 'Thin gap', diag: 'Diagonal' }] },
    },
    overlap: {
      name: 'Overlapping colors',
      opts: { ov: ['Overlap', { '.13': 'Less', '.22': 'More' }] },
    },
    pixel: {
      name: 'Pixel',
      opts: { cur: ['Cursor', { none: 'None', under: 'Underscore', block: 'Block' }] },
    },
    stack: {
      name: 'Letter grid',
      opts: {
        base: ['Background block', { none: 'Off', fill: 'On' }],
        col: ['Color', { one: 'One color', alt: 'Alternating rows' }],
      },
    },
    combo: {
      name: 'Badge + name',
      opts: {
        shape: [
          'Badge shape',
          { round: 'Rounded', circle: 'Circle', square: 'Square', drop: 'Drop' },
        ],
        n: ['Badge letters', { 1: 'One', 2: 'Two' }],
      },
    },
    pattern: {
      name: 'Name pattern',
      opts: {
        kind: ['Pattern', { sq: 'Squares', dot: 'Dots', arc: 'Quarter circles' }],
        v: ['Variation', { 1: 'No. 1', 2: 'No. 2', 3: 'No. 3', 4: 'No. 4' }],
        txt: ['Name', { yes: 'Show', no: 'Pattern only' }],
      },
    },
    stripe: {
      name: 'Striped',
      opts: {
        dir: ['Direction', { h: 'Horizontal', d: 'Diagonal' }],
        n: ['Density', { 7: 'Fine', 5: 'Coarse' }],
      },
    },
    hop: {
      name: 'Bouncing letters',
      opts: { kind: ['Motion', { updown: 'Up and down', arch: 'Arch', tilt: 'Tilted' }] },
    },
    shadow: {
      name: 'Hard shadow',
      opts: { kind: ['Shadow', { box: 'Box', text: 'Text', pill: 'Pill' }] },
    },
    ring: {
      name: 'Text ring',
      opts: {
        mid: ['Center', { icon: 'Icon', letter: 'Initial', none: 'Empty' }],
        dot: ['Separator dots', { yes: 'On', no: 'Off' }],
      },
    },
    crop: {
      name: 'Cropped edge',
      opts: { kind: ['Edge', { bottom: 'Bottom', top: 'Top', side: 'Sides' }] },
    },
    tag: {
      name: 'Shaped label',
      opts: {
        shape: ['Shape', { bubble: 'Bubble', arrow: 'Arrow', ticket: 'Ticket', flag: 'Flag' }],
      },
    },
    sub: {
      name: 'Name + tagline',
      opts: {
        kind: [
          'Layout',
          { below: 'Small text below', line: 'Thin line between', side: 'Side by side' },
        ],
      },
    },
    skew: {
      name: 'Slanted band',
      opts: {
        kind: ['Style', { band: 'One band', two: 'Two-tone', line: 'Italic with underline' }],
      },
    },
  },

  // Icon categories
  fields: {
    food: 'Food and drink',
    tech: 'Technology',
    design: 'Design',
    nature: 'Nature',
    business: 'Business',
    education: 'Education',
    health: 'Health',
    media: 'Media',
    travel: 'Travel',
  },

  // Why a style can’t be used with a name. Shown inside notFit and in the style window, so no capital and no period
  reasons: {
    unusable: 'the name has no usable characters',
    latinOnly: 'Latin letters only',
    noLight: 'traditional and rare Chinese characters have no light weight',
    noPixel: 'the pixel font lacks these characters',
    tooShort: 'the name is too short',
    needsOA: 'the name needs a Latin O or A',
    upTo6: 'the name can have up to 6 characters',
    from4To12: 'the name needs 4 to 12 characters, without mixing writing systems',
    atLeast3: 'the name needs at least 3 characters',
    needsTagline: 'add a tagline to see it',
  },
};

export default en;
