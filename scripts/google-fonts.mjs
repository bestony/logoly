// 更新 Google Fonts 的字体文件网址：npm run fonts
// 网站不保存这些字体，用到哪款才让浏览器去 fonts.gstatic.com 取哪款。
// 读 public/fonts/google/index.json 里的字体清单，写出同目录的 latin-*.json、chinese-*.json 和 korean-*.json，
// 再把每款字体支持哪些文字、有哪些韩文字体写回清单。
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import opentype from 'opentype.js';
import { CHARS } from '../src/engine/chars.js';
import { withoutLigatures } from '../src/engine/font-file.js';
import { CHINESE_CHUNK, LATIN_CHUNK } from '../src/engine/google-fonts-layout.js';
import { ALPHABETS, COMMON_HANGUL, hangulOrder, KOREAN_CHUNK } from '../src/engine/scripts.js';

const DIR = new URL('../public/fonts/google/', import.meta.url);
const HOST = 'https://fonts.gstatic.com/';
/** 压缩后超过这个大小（多半带日文、韩文），就只要字母 */
const TOO_BIG = 160_000;
/** 只有斜体，清单里按正体列 */
const ITALIC_ONLY = new Set(['Molle']);
const LETTERS = CHARS.LAT + Object.values(ALPHABETS).join('');
/** 韩文字体和字重。同一款的第二、第三个字重只给“粗细对比”和副标题用，不单独列出来 */
const KOREAN = [
  ['Noto Sans KR', 900, 500, 300],
  ['Black Han Sans', 400],
  ['Do Hyeon', 400],
  ['Jua', 400],
  ['Nanum Gothic', 800],
  ['Gothic A1', 900],
  ['IBM Plex Sans KR', 700],
  ['Gowun Dodum', 400],
  ['Sunflower', 700],
  ['Dongle', 700],
  ['Gasoek One', 400],
  ['Bagel Fat One', 400],
  ['Gugi', 400],
  ['Orbit', 400],
  ['Noto Serif KR', 900],
  ['Nanum Myeongjo', 800],
  ['Gowun Batang', 700],
  ['Song Myung', 400],
  ['Hahmlet', 900],
  ['Diphylleia', 400],
  ['Grandiflora One', 400],
  ['Stylish', 400],
  ['Cute Font', 400],
  ['Poor Story', 400],
  ['Yeon Sung', 400],
  ['Kirang Haerang', 400],
  ['Single Day', 400],
  ['Gaegu', 700],
  ['Gamja Flower', 400],
  ['Hi Melody', 400],
  ['Nanum Pen Script', 400],
  ['Nanum Brush Script', 400],
  ['East Sea Dokdo', 400],
  ['Dokdo', 400],
];
const FAMILIES_PER_REQUEST = 8;
const PARALLEL = 16;

async function get(url, init) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, init);
      if (response.ok) return response;
      if (response.status < 500 && response.status !== 429) throw new Error(`${response.status}`);
    } catch (error) {
      if (attempt === 4) throw new Error(`${url.slice(0, 200)}: ${error.message}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 500 * attempt));
  }
}

async function each(items, run) {
  const queue = items.entries();
  const work = async () => {
    for (const [index, item] of queue) await run(item, index);
  };
  await Promise.all(Array.from({ length: PARALLEL }, work));
}

/** 不说自己是浏览器，Google 就给 TTF；浏览器拿到的是 WOFF2，opentype.js 读不了 */
async function fontUrls(families, text) {
  // 斜体的字重后面带 i，如 700i
  const query = families.map(({ name, weights }) => {
    const axes = weights.map((w) => (String(w).endsWith('i') ? `1,${parseInt(w, 10)}` : `0,${w}`));
    const spec = ITALIC_ONLY.has(name) ? 'ital@1' : `ital,wght@${axes.join(';')}`;
    return `family=${encodeURIComponent(name)}:${spec}`;
  });
  if (text) query.push(`text=${encodeURIComponent(text)}`);
  const css = await (
    await get(`https://fonts.googleapis.com/css2?${query.join('&')}`, {
      headers: { 'User-Agent': 'logoly-fonts' },
    })
  ).text();
  const faces = css.matchAll(
    /font-family: '(.+?)';\s*font-style: (\w+);\s*font-weight: (\d+);[\s\S]*?url\((.+?)\) format\('truetype'\)/g,
  );
  const urls = new Map();
  for (const [, name, style, weight, url] of faces) {
    if (!url.startsWith(HOST)) throw new Error(`unexpected host: ${url}`);
    const italic = style === 'italic' && !ITALIC_ONLY.has(name) ? 'i' : '';
    urls.set(`${name}:${weight}${italic}`, url.slice(HOST.length));
  }
  for (const { name, weights } of families) {
    for (const weight of weights) {
      if (!urls.has(`${name}:${weight}`)) throw new Error(`no file for ${name} ${weight}`);
    }
  }
  return urls;
}

const chunks = (list, size) =>
  Array.from({ length: Math.ceil(list.length / size) }, (_, i) =>
    list.slice(i * size, (i + 1) * size),
  );
const save = (name, data) => writeFile(new URL(name, DIR), `${JSON.stringify(data)}\n`);

/** 字体里有没有这些字 */
async function reader(url) {
  const buffer = await (await get(HOST + url)).arrayBuffer();
  const font = opentype.parse(withoutLigatures(buffer));
  return (text) => [...text].filter((ch) => !font.charToGlyphIndex(ch)).join('');
}

const index = JSON.parse(await readFile(new URL('index.json', DIR), 'utf8'));
const latin = index.fonts.map(([name, , weight, weights, , , italic]) => ({
  name,
  weights: [...(weights || [weight]), ...(italic?.[1] ?? []).map((w) => `${w}i`)],
}));

const urls = new Map();
await each(chunks(latin, FAMILIES_PER_REQUEST), async (families) => {
  for (const [key, url] of await fontUrls(families)) urls.set(key, url);
});
let trimmed = 0;
await each(latin, async (family) => {
  const { name, weights } = family;
  const head = await get(HOST + urls.get(`${name}:${weights[0]}`), {
    method: 'HEAD',
    headers: { 'Accept-Encoding': 'gzip' },
  });
  // 很大的文件不报大小，同样当成太大
  const size = head.headers.get('content-length');
  if (size && Number(size) <= TOO_BIG) return;
  trimmed++;
  for (const [key, url] of await fontUrls([family], LETTERS)) urls.set(key, url);
});

// 每款支持哪些文字，按各组的代号连成一串，写在清单每一行的最后
await each(latin, async ({ name, weights }, i) => {
  const missing = await reader(urls.get(`${name}:${weights[0]}`));
  const scripts = Object.entries(ALPHABETS).filter(([, letters]) => !missing(letters));
  const row = index.fonts[i];
  row[6] ??= 0;
  row[7] = scripts.map(([key]) => key).join('');
});

for (const file of await readdir(DIR)) {
  if (/^(latin|chinese|korean)-\d+\.json$/.test(file)) await rm(new URL(file, DIR));
}
for (const [i, families] of chunks(latin, LATIN_CHUNK).entries()) {
  const keys = families.flatMap(({ name, weights }) => weights.map((w) => `${name}:${w}`));
  await save(`latin-${i}.json`, Object.fromEntries(keys.map((key) => [key, urls.get(key)])));
}

// 中文字体很大，按 CHARS 里的顺序切成小段；第一项是拉丁字母，带一个“国”字用来量高度
const han = chunks([...CHARS.BASE, ...CHARS.EXT.join('')], CHINESE_CHUNK).map((c) => c.join(''));
for (const [i, [name, weight, coverage]] of index.cjk.entries()) {
  const files = [];
  const bits = Buffer.from(coverage, 'base64');
  await each([`${CHARS.LAT}国`, ...han], async (text, part) => {
    const start = (part - 1) * CHINESE_CHUNK;
    const has = (n) => bits[n >> 3] & (1 << (n & 7));
    // 整段字这款字体都没有
    if (part && ![...text].some((_, k) => has(start + k))) {
      files[part] = '';
      return;
    }
    files[part] = (await fontUrls([{ name, weights: [weight] }], text)).get(`${name}:${weight}`);
  });
  await save(`chinese-${i}.json`, files);
}

// 韩文字体同样切成小段。只有常用字的字体，后面的段就不要了
const hangul = chunks(hangulOrder(), KOREAN_CHUNK).map((c) => c.join(''));
const commonChunks = Math.ceil(COMMON_HANGUL / KOREAN_CHUNK);
index.korean = [];
for (const [name, ...weights] of KOREAN) {
  for (const weight of weights) {
    const part = async (text) =>
      (await fontUrls([{ name, weights: [weight] }], text)).get(`${name}:${weight}`);
    const files = [await part(`${CHARS.LAT}국`)];
    const lack = (await reader(files[0]))(CHARS.LAT);
    let full = true;
    await each(hangul, async (text, i) => {
      const url = await part(text);
      files[i + 1] = url;
      // 一整段字都没有时，Google 给的网址打不开
      const read = await reader(url).catch((error) => {
        if (i < commonChunks) throw error;
        return (all) => all;
      });
      const missing = read(text);
      if (!missing) return;
      full = false;
      const common = text.slice(0, Math.max(0, COMMON_HANGUL - i * KOREAN_CHUNK));
      if ([...missing].some((ch) => common.includes(ch)))
        throw new Error(`${name} lacks ${missing}`);
    });
    await save(
      `korean-${index.korean.length}.json`,
      full ? files : files.slice(0, commonChunks + 1),
    );
    // 名字、字重、是不是全部韩文字都有、缺的英文字符、是不是单独列出来
    index.korean.push([name, weight, Number(full), lack, Number(weight === weights[0])]);
  }
}

const rows = (list) => list.map((row) => JSON.stringify(row)).join(',\n');
await writeFile(
  new URL('index.json', DIR),
  `{"lack":${JSON.stringify(index.lack)},\n"fonts":[\n${rows(index.fonts)}\n],\n"cjk":[\n${rows(index.cjk)}\n],\n"korean":[\n${rows(index.korean)}\n]}\n`,
);
console.log(
  `${latin.length} Latin families (${trimmed} trimmed), ${index.cjk.length} Chinese, ${KOREAN.length} Korean`,
);
