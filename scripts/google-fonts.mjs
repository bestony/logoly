// 更新 Google Fonts 的字体文件网址：npm run fonts
// 网站不保存这些字体，用到哪款才让浏览器去 fonts.gstatic.com 取哪款。
// 读 public/fonts/google/index.json 里的字体清单，写出同目录的 latin-*.json 和 chinese-*.json。
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { CHARS } from '../src/engine/chars.js';
import { CHINESE_CHUNK, LATIN_CHUNK } from '../src/engine/google-fonts-layout.js';

const DIR = new URL('../public/fonts/google/', import.meta.url);
const HOST = 'https://fonts.gstatic.com/';
/** 压缩后超过这个大小（多半带日文、韩文），就只要拉丁字母 */
const TOO_BIG = 160_000;
/** 只有斜体，清单里按正体列 */
const ITALIC_ONLY = new Set(['Molle']);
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
  for (const [key, url] of await fontUrls([family], CHARS.LAT)) urls.set(key, url);
});

for (const file of await readdir(DIR)) {
  if (/^(latin|chinese)-\d+\.json$/.test(file)) await rm(new URL(file, DIR));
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
console.log(`${latin.length} Latin families (${trimmed} trimmed), ${index.cjk.length} Chinese`);
