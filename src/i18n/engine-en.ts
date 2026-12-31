/**
 * 引擎自带中文名，这里是对应的英文。
 * 引擎新增风格、选项或字体后，tests/i18n.test.ts 会指出还缺哪些翻译。
 */
interface StyleLabels {
  name: string;
  /** 选项键 -> [选项名, 值 -> 名称] */
  opts?: Record<string, [string, Record<string, string>]>;
}

const badge = { round: 'Rounded', circle: 'Circle', square: 'Square', drop: 'Drop' };

export const STYLES_EN: Record<string, StyleLabels> = {
  pornhub: {
    name: 'PornHub style',
    opts: {
      lay: ['Layout', { h: 'Side by side', v: 'Stacked' }],
      side: ['Block position', { last: 'Second half', first: 'First half' }],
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
    opts: { shape: ['Shape', badge], n: ['Letters', { 1: 'One', 2: 'Two' }] },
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
    opts: { shape: ['Badge shape', badge], n: ['Badge letters', { 1: 'One', 2: 'Two' }] },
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
};

export const FONTS_EN: Record<string, string> = {
  'noto-sans-sc-900': 'Noto Sans SC Black',
  'noto-sans-sc-500': 'Noto Sans SC Medium',
  'noto-sans-sc-300': 'Noto Sans SC Light',
  'noto-serif-sc-700': 'Noto Serif SC',
  'zcool-kuaile': 'ZCOOL KuaiLe',
  'zcool-xiaowei': 'ZCOOL XiaoWei',
  'zcool-qingke': 'ZCOOL QingKe HuangYou',
  'fusion-pixel': 'Fusion Pixel',
};

export const FIELDS_EN: Record<string, string> = {
  餐饮: 'Food and drink',
  科技: 'Technology',
  设计: 'Design',
  自然: 'Nature',
  商业: 'Business',
  教育: 'Education',
  健康: 'Health',
  媒体: 'Media',
  出行: 'Travel',
};

/** 引擎给出的不适合的原因 */
export const REASONS_EN: Record<string, string> = {
  名字里没有可用的字: 'the name has no usable characters',
  只支持英文: 'Latin letters only',
  繁体和生僻字没有细体: 'traditional and rare characters have no light weight',
  像素字体里缺少这些字: 'the pixel font lacks these characters',
  名字太短: 'the name is too short',
  '名字里要有字母 O 或 A': 'the name needs an O or an A',
  '名字要在 6 个字以内': 'the name can have up to 6 characters',
  '名字要在 4 到 12 个字之间，不能中英混排':
    'the name needs 4 to 12 characters, without mixing Chinese and Latin letters',
  '名字至少要 3 个字': 'the name needs at least 3 characters',
  填上副标题才会出现: 'add a tagline to see it',
};
