// 英文和中文以外的名字：俄文、希腊文、希伯来文、泰文、韩文和带符号的拉丁字母。
// 这里只管认字、排顺序、挑字体，画图还在 engine.js
import { ALPHABETS, HANGUL } from './scripts.js';

const SCRIPT = new Map(
  Object.entries(ALPHABETS).flatMap(([key, letters]) => [...letters].map((ch) => [ch, key])),
);

/** 这个字属于哪种文字，见 ALPHABETS；韩文是 k，其他是 undefined */
export const scriptOf = (ch) =>
  SCRIPT.get(clusters.has(ch) ? 'ก' : ch) ?? (HANGUL.test(ch) ? 'k' : undefined);
/** 名字里用到的文字，连成一串，例如 xc */
export const scriptsOf = (text) =>
  [...new Set([...text].map(scriptOf))].filter((key) => key && key !== 'k').join('');

// 泰文的元音和声调写在辅音的上面、下面，一个辅音带着它们算一个字。
// 引擎处处按“一个字符就是一个字”来排，所以给每种组合发一个私有区的字符代替
const THAI_CLUSTER = /[\u0e01-\u0e2e][\u0e31\u0e34-\u0e3a\u0e47-\u0e4d]*\u0e33?/g;
const clusters = new Map();
const codes = new Map();
const PRIVATE = 0xe000;
const PRIVATE_END = 0xf8ff;

/** 把泰文的组合换成代替的字符 */
export const joinMarks = (text) =>
  text.replace(THAI_CLUSTER, (cluster) => {
    if (cluster.length === 1) return cluster;
    let code = codes.get(cluster);
    if (!code) {
      const next = PRIVATE + codes.size;
      if (next > PRIVATE_END) return cluster;
      code = String.fromCharCode(next);
      codes.set(cluster, code);
      clusters.set(code, cluster);
    }
    return code;
  });
/** 换回原来的文字 */
export const splitMarks = (text) => [...text].map((ch) => clusters.get(ch) ?? ch).join('');

const BELOW = /[\u0e38-\u0e3a]/;
const SARA_AM = '\u0e33';
const NIKHAHIT = '\u0e4d';
const SARA_AA = '\u0e32';
/** 右上角有长竖的辅音，上面的符号要往左让 */
const TALL = /[ปฝฟฬ]/;

/**
 * 一个组合的字形，用法和 opentype.js 的 Glyph 一样。
 * 字体自带的叠放规则 opentype.js 读不了，所以自己排：声调压在元音上面，不和它们重叠
 */
export function clusterGlyph(font, ch) {
  const cluster = clusters.get(ch);
  if (!cluster) return undefined;
  const [base, ...rest] = cluster.replace(SARA_AM, '');
  // “ำ”拆成上面的小圈和后面的竖笔，声调在小圈上面
  const am = cluster.endsWith(SARA_AM);
  const marks = [...rest.filter((m) => BELOW.test(m))];
  if (am) marks.push(NIKHAHIT);
  marks.push(...rest.filter((m) => !BELOW.test(m)));

  const SIZE = 1000;
  const main = font.charToGlyph(base);
  const advance = (glyph) => (glyph.advanceWidth * SIZE) / font.unitsPerEm;
  const box = (glyph) => glyph.getPath(0, 0, SIZE).getBoundingBox();
  const mainBox = box(main);
  const gap = SIZE * 0.03;
  let top = -Infinity;
  const parts = [{ glyph: main, x: 0, y: 0 }];
  for (const mark of marks) {
    const glyph = font.charToGlyph(mark);
    const b = box(glyph);
    // 有的字体把符号画在原点左边，有的画在右边，统一成靠着辅音的右边线
    let x = b.x1 < 0 ? advance(main) : mainBox.x2 - b.x2;
    let y = 0;
    if (BELOW.test(mark)) y = Math.max(0, mainBox.y2 + gap - b.y1);
    else {
      if (TALL.test(base)) x -= Math.max(0, x + b.x2 - (mainBox.x2 - SIZE * 0.13));
      // y 轴朝下：上一个符号的顶是 top，这个符号的底不能低过它
      if (top > -Infinity) y = Math.min(0, top - gap - b.y2);
      top = b.y1 + y;
    }
    parts.push({ glyph, x, y });
  }
  let width = advance(main);
  if (am) {
    const tail = font.charToGlyph(SARA_AA);
    parts.push({ glyph: tail, x: width, y: 0 });
    width += advance(tail);
  }
  return {
    index: 0,
    advanceWidth: (width * font.unitsPerEm) / SIZE,
    getPath(x, y, size) {
      const k = size / SIZE;
      const paths = parts.map((p) => p.glyph.getPath(x + p.x * k, y + p.y * k, size));
      for (const path of paths.slice(1)) paths[0].extend(path);
      return paths[0];
    },
  };
}

// 希伯来文从右往左写。引擎从左往右排，所以先换成眼睛看到的顺序
const HEBREW = /[\u05d0-\u05ea]/;
const LETTER = /\p{L}/u;
const MIRROR = { '(': ')', ')': '(', '[': ']', ']': '[', '{': '}', '}': '{', '<': '>', '>': '<' };

/** 整个名字是不是从右往左读：看第一个字母 */
export const isRtl = (text) => HEBREW.test([...text].find((ch) => LETTER.test(ch)) ?? '');

/** 从阅读顺序换成从左到右的显示顺序 */
export function toVisual(text, rtl = isRtl(text)) {
  if (!HEBREW.test(text)) return text;
  // 数字和其他文字的词仍然从左往右；中间的空格和标点跟着整体方向
  const runs =
    text.match(
      /[\u05d0-\u05ea]+|[^\u05d0-\u05ea\s\p{P}\p{S}]+(?:[^\u05d0-\u05ea]*[^\u05d0-\u05ea\s\p{P}\p{S}])?|[\s\S]/gu,
    ) ?? [];
  const shown = runs.map((run) =>
    HEBREW.test(run) ? [...run].reverse().join('') : rtl && run in MIRROR ? MIRROR[run] : run,
  );
  if (rtl) return shown.reverse().join('');
  // 夹在英文里的一段希伯来文，词的顺序也要反过来
  const first = runs.findIndex((run) => HEBREW.test(run));
  const last = runs.findLastIndex((run) => HEBREW.test(run));
  return [
    ...shown.slice(0, first),
    ...shown.slice(first, last + 1).reverse(),
    ...shown.slice(last + 1),
  ].join('');
}

/** 大写。希腊文整词大写时不带重音，“Καφές”是“ΚΑΦΕΣ” */
export const upperOf = (ch) => {
  const upper = ch.toUpperCase();
  return scriptOf(ch) === 'g'
    ? upper
        .normalize('NFD')
        .replace(/\u0301/g, '')
        .normalize('NFC')
    : upper;
};

const THAI_LEADING_VOWEL = /^[\u0e40-\u0e44]/;
/** 一个词里适合当首字母的那几个字：泰文跳过写在前面的元音，也不带上下的符号 */
export const initialLetters = (word) =>
  [...(word.length > 1 ? word.replace(THAI_LEADING_VOWEL, '') : word)].map((ch) =>
    (clusters.get(ch) ?? ch)[0] === ch[0] ? ch : [...clusters.get(ch)][0],
  );

/**
 * 原来的字体缺字时的替补，按原字体的类别分。同一类有好几款，墙上才不会都一个样。
 * 每款支持哪些文字看清单
 */
export const FALLBACKS = {
  sans: [
    'Rubik:700',
    'Montserrat:800',
    'Commissioner:800',
    'Kanit:700',
    'Heebo:900',
    'Manrope:800',
    'Secular One:400',
    'Prompt:700',
    'M PLUS Rounded 1c:800',
    'Unbounded:700',
    'Mitr:600',
    'Comfortaa:700',
    'Chakra Petch:700',
    'Geologica:800',
    'K2D:800',
    'Fredoka:600',
    'Tektur:700',
    'Karantina:700',
    'Anuphan:700',
  ],
  serif: [
    'Playfair Display:700',
    'Frank Ruhl Libre:700',
    'Alegreya:800',
    'Trirong:700',
    'Suez One:400',
    'Pridi:600',
    'EB Garamond:700',
    'Taviraj:700',
    'David Libre:700',
    'Source Serif 4:700',
  ],
  script: ['Pacifico:400', 'Lobster:400', 'Playpen Sans:700', 'Pattaya:400', 'Solitreo:400'],
  mono: ['JetBrains Mono:700', 'Cousine:700', 'IBM Plex Mono:600', 'Chakra Petch:700'],
  pixel: ['Tiny5:700', 'Handjet:700', 'Press Start 2P:400', 'Pixelify Sans:700'],
};
/** 上面都不合适时用它们 */
export const LAST_RESORT = ['Google Sans:700', 'M PLUS Rounded 1c:800'];

/** 中文字体换成风格相近的韩文字体 */
export const KOREAN_FOR = {
  'noto-sans-sc-900': 'gh:Noto Sans KR:900',
  'noto-sans-sc-500': 'gh:Noto Sans KR:500',
  'noto-sans-sc-300': 'gh:Noto Sans KR:300',
  'noto-serif-sc-700': 'gh:Nanum Myeongjo:800',
  'zcool-kuaile': 'gh:Jua:400',
  'zcool-xiaowei': 'gh:Song Myung:400',
  'zcool-qingke': 'gh:Black Han Sans:400',
};
