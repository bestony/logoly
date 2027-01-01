// 画每种风格的小图，放进 public/pictures。加了新风格以后运行 npm run pictures
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const OUT = 'public/pictures';
/** 小图的宽高，和样式里 .picture 的比例一样 */
const [WIDTH, HEIGHT] = [56, 40];

/** 深色模式里要换的颜色：字、底、蓝色。底色和样式里的 --fill 一样 */
const INK = '#111113';
const GROUND = '#f1f1f3';
const BLUE = '#2f5bff';
const IN_DARK = { [INK]: '#f4f4f5', [GROUND]: '#212125', [BLUE]: '#5c7fff' };
const COLORS = {
  bg: GROUND,
  fg: INK,
  ac: BLUE,
  on: '#ffffff',
  c1: '#ff4a2b',
  c2: '#2f9bff',
  c3: '#ffc400',
};

/** 每张图写什么字、用哪些选项。字越少越好，看得出这种风格就够了 */
const PICTURES = {
  pornhub: { text: 'Ab', o: { lay: 'h', side: 'last' }, ground: true },
  youtube: { text: 'Ab', o: { lay: 'h', side: 'last' }, p: { fg: INK } },
  iqiyi: { text: 'Ab', o: { gap: 'side' }, box: [36, 25] },
  youku: { text: 'ab', o: { lay: 'h' } },
  picas: { text: 'Ab', o: { slant: 'it' } },
  play: { text: 'Ab', o: { cut: 'v', lay: 'h', txt: 'no' }, box: [30, 24] },
  // 小到看不清字，只留方块
  heart: {
    text: 'A',
    o: { kind: 'tile', n: '5', txt: 'no', plain: 1 },
    p: { bg: GROUND, ac: '#e5303e', on: '#ffffff' },
    box: [30, 25],
  },
  block: { text: 'Ab', o: { side: 'last', r: 'pill' } },
  word: { text: 'Ab', fl: 'playfair-display-700' },
  icon: { text: 'A', o: { lay: 'h', base: 'none' }, icon: 'coffee' },
  badge: { text: 'A', o: { shape: 'circle', n: '1' }, box: [30, 26] },
  accent: { text: 'Ab', o: { kind: 'dot' } },
  frame: { text: 'Ab', o: { kind: 'line', sw: 'bold' }, box: [36, 24] },
  code: { text: 'a', o: { kind: 'tag' } },
  swap: { text: 'bo', o: { kind: 'solid' } },
  tiles: { text: 'Ab', o: { shape: 'square', col: 'one' }, box: [38, 20] },
  weight: { text: 'Ab', o: { order: 'bold' } },
  split: { text: 'Ab', o: { dir: 'v' }, box: [36, 24] },
  slice: { text: 'Ab', o: { kind: 'shift' } },
  overlap: { text: 'ab', o: { ov: '.22' }, box: [34, 20] },
  pixel: { text: 'Ab', o: { cur: 'none' } },
  stack: { text: 'Abcd', o: { base: 'none', col: 'alt' }, box: [30, 27] },
  combo: { text: 'Ab', o: { shape: 'round', n: '1' } },
  pattern: { text: 'Ab', o: { kind: 'arc', v: '1', txt: 'no' }, box: [30, 26] },
  stripe: { text: 'Ab', o: { dir: 'h', n: '5' } },
  hop: { text: 'abc', o: { kind: 'updown' } },
  shadow: { text: 'Ab', o: { kind: 'box' }, box: [36, 24] },
  ring: { text: 'abcabc', o: { mid: 'letter', dot: 'no' }, box: [33, 33] },
  crop: { text: 'Ab', o: { kind: 'bottom' }, box: [38, 24] },
  tag: { text: 'Ab', o: { shape: 'bubble' }, box: [36, 26] },
  sub: { text: 'Ab', sub: 'abcdef', o: { kind: 'line' }, box: [36, 24] },
  skew: { text: 'Ab', o: { kind: 'band' }, box: [38, 22] },
};

// 引擎是给浏览器写的：字体用 fetch 取，网址用 import.meta.env 拼
globalThis.fetch = async (url) => {
  const { buffer } = new Uint8Array(await readFile(`public${url}`));
  return { ok: true, arrayBuffer: async () => buffer };
};
const server = await createServer({
  configFile: false,
  appType: 'custom',
  server: { middlewareMode: true, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  resolve: { tsconfigPaths: true },
});
const { STYLES, render } = await server.ssrLoadModule('/src/engine/engine.js');
const { ALL_ICONS } = await server.ssrLoadModule('/src/lib/specs.ts');
const { OWN_PALETTES } = await server.ssrLoadModule('/src/lib/palettes.ts');

const round = (n) => Number(n.toFixed(3));
/** 图片里也跟着系统换深浅色，只写用到的颜色 */
const themed = (svg) => {
  const used = Object.entries(IN_DARK).filter(([color]) => svg.includes(color));
  if (!used.length) return svg;
  const name = (i) => `--c${i}`;
  const list = (pick) => used.map((pair, i) => `${name(i)}:${pick(pair)}`).join(';');
  const style = `:root{${list(([light]) => light)}}@media(prefers-color-scheme:dark){:root{${list(([, dark]) => dark)}}}`;
  return `<style>${style}</style>${used.reduce(
    (text, [color], i) => text.replaceAll(color, `var(${name(i)})`),
    svg,
  )}`;
};

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
for (const style of STYLES) {
  const picture = PICTURES[style.id];
  if (!picture) throw new Error(`scripts/style-pictures.mjs 里还没有 ${style.id} 的小图`);
  const { text, sub, o = {}, box = [34, 18], ground, icon, fl = style.fl[0] } = picture;
  const p = { ...COLORS, ...OWN_PALETTES[style.id], ...picture.p };
  const { svg, w, h } = await render(
    { style: style.id, fl, fc: style.fc[0], p, o, sub },
    text,
    ALL_ICONS.find(([key]) => key === icon)?.[1],
  );
  const [x, y] = svg
    .match(/viewBox="([^"]+)"/)[1]
    .split(' ')
    .map(Number);
  const k = Math.min(box[0] / w, box[1] / h);
  const place = [(WIDTH - w * k) / 2 - x * k, (HEIGHT - h * k) / 2 - y * k].map(round).join(' ');
  const logo = svg.replace(/^<svg[^>]*>|<\/svg>$/g, '');
  await writeFile(
    `${OUT}/${style.id}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">${themed(
      (ground ? `<path fill="${p.bg}" d="M0 0h${WIDTH}v${HEIGHT}H0z"/>` : '') +
        `<g transform="translate(${place}) scale(${round(k)})">${logo}</g>`,
    )}</svg>\n`,
  );
}
await server.close();
console.log(`${(await readdir(OUT)).length} 张小图在 ${OUT}`);
