/** 风格窗口里的分组和顺序。每种风格只在一组里，tests/app.test.tsx 会检查有没有漏 */
export const STYLE_GROUPS = {
  brand: ['pornhub', 'youtube', 'iqiyi', 'youku', 'picas'],
  text: [
    'word',
    'weight',
    'accent',
    'swap',
    'code',
    'sub',
    'slice',
    'stripe',
    'overlap',
    'pixel',
    'stack',
    'hop',
    'split',
  ],
  shape: ['block', 'frame', 'tag', 'tiles', 'shadow', 'skew', 'crop'],
  mark: ['icon', 'badge', 'combo', 'ring', 'play', 'heart', 'pattern'],
} as const;
