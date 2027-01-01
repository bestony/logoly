import { CHARS } from './chars.js';
import { withoutLigatures } from './font-file.js';
import { CHINESE_CHUNK, LATIN_CHUNK } from './google-fonts-layout.js';
import { COMMON_HANGUL, HANGUL, hangulOrder, KOREAN_CHUNK } from './scripts.js';
import {
  clusterGlyph,
  FALLBACKS,
  initialLetters,
  isRtl,
  joinMarks,
  KOREAN_FOR,
  LAST_RESORT,
  scriptOf,
  scriptsOf,
  splitMarks,
  toVisual,
  upperOf,
} from './world.js';

// Logo 引擎：输入名字和参数，输出纯 SVG 路径（不依赖字体文件）
const FONTS = {};
const addF = (s, group) =>
  s.split(',').forEach((x) => {
    const [file, name, track = '-.03', cs = 'as'] = x.trim().split('|');
    FONTS[file] = { name, track: +track, cs, group };
  });
addF(
  'outfit-700|Outfit, archivo-800|Archivo|-.04, poppins-700|Poppins|-.04, manrope-800|Manrope|-.04, league-spartan-700|League Spartan|-.04, montserrat-800|Montserrat|-.03, lexend-600|Lexend|-.04, rubik-700|Rubik|-.03, space-grotesk-700|Space Grotesk|-.04, inter-700|Inter|-.04, syne-800|Syne|-.03, unbounded-700|Unbounded|-.05, fredoka-600|Fredoka|0, comfortaa-700|Comfortaa|-.04',
  'sans',
);
addF('jost-500|Jost|.26|upper, bebas-neue-400|Bebas Neue|.03|upper', 'wide');
addF(
  'dm-serif-display-400|DM Serif Display|-.01, playfair-display-700|Playfair Display|-.01, fraunces-700|Fraunces|-.02, cormorant-garamond-600|Cormorant Garamond|.02',
  'serif',
);
addF('pacifico-400|Pacifico|0', 'script');
addF('league-gothic-400|League Gothic|0, oswald-700|Oswald|-.02, anton-400|Anton|0', 'narrow');
addF(
  'playball-400|Playball|0, shrikhand-400|Shrikhand|0, chonburi-400|Chonburi|0, bungee-400|Bungee|-.01, rampart-one-400|Rampart One|0',
  'display',
);
addF(
  'jetbrains-mono-700|JetBrains Mono|-.04|lower, space-mono-700|Space Mono|-.05|lower, ibm-plex-mono-600|IBM Plex Mono|-.04|lower',
  'mono',
);
addF(
  'pixelify-sans-700|Pixelify Sans|0|lower, silkscreen-400|Silkscreen|0|upper, press-start-2p-400|Press Start 2P|0|lower, vt323-400|VT323|0|lower',
  'pixel',
);
addF(
  'outfit-800|Outfit, outfit-200|Outfit, montserrat-200|Montserrat, jost-700|Jost|0, jost-300|Jost|0',
  'part',
);
addF(
  'noto-sans-sc-900|思源黑体 粗|0, noto-serif-sc-700|思源宋体|.04, zcool-kuaile|站酷快乐体|0, zcool-xiaowei|站酷小薇|.04, zcool-qingke|站酷庆科黄油体|0',
  'cjk',
);
addF('noto-sans-sc-500|思源黑体 中|0', 'part');
addF('noto-sans-sc-300|思源黑体 细|0', 'part');
addF('fusion-pixel|缝合像素|0', 'cjkpixel');
// 只放内置字体，定下来就不再变。全库里用到的字体另外记在 GINFO
Object.freeze(FONTS);
const GINFO = new Map();
const grp = (...g) => Object.keys(FONTS).filter((k) => g.includes(FONTS[k].group));
// Google Fonts 全库：id 是 gf:字体名:字重（英文，斜体在字重后加 i）、gc:字体名（中文）、gh:字体名:字重（韩文）；清单 fonts/google/index.json 用到时才取
const GF = {
  fams: new Map(),
  slug: new Map(),
  cjk: new Map(),
  korean: new Map(),
  list: [],
  cats: ['sans', 'serif', 'display', 'hand', 'mono'],
};
const isG = (id) => typeof id === 'string' && /^g[fch]:/.test(id);
const ital = (id) => typeof id === 'string' && /^gf:.*i$/.test(id);
const slugOf = (n) => n.toLowerCase().replace(/ /g, '-');
const GTRACK = [-0.03, -0.01, -0.01, 0, -0.04],
  NOTE = { track: -0.02, cs: 'as' };
// 字体信息；清单没到之前也能从 id 里读出名字
const info = (id) => {
  if (FONTS[id]) return FONTS[id];
  if (!isG(id)) return FONTS['outfit-700'];
  if (GINFO.has(id)) return GINFO.get(id);
  const [k, n, w] = id.split(':');
  if (k === 'gh') return { name: n, weight: +w, ...NOTE, track: 0, group: 'gh' };
  const f = k === 'gf' ? GF.fams.get(n) : GF.cjk.get(n);
  if (!f) return { name: n, weight: parseInt(w) || 400, ...NOTE };
  const font =
    k === 'gf'
      ? {
          name: n,
          weight: parseInt(w),
          track: GTRACK[f.c],
          cs: 'as',
          group: 'gf',
          lack: ital(id) ? f.it?.lack : f.lack,
          lic: f.lic,
        }
      : { name: n, weight: 400, track: 0, cs: 'as', group: 'gc' };
  GINFO.set(id, font);
  return font;
};
// 韩文和中文一样是方块字，排版上按中文处理
const CJK = /[\u2e80-\u9fff\uf900-\ufaff\uac00-\ud7a3]/;

// 繁体、生僻字和假名放在扩展字体里，按需加载；中文字体里混排的英文，必要时换成配对的英文字体
const EXTF = ['noto-sans-sc-900', 'noto-serif-sc-700'];
const PAIR = {
  'noto-sans-sc-900': 'outfit-800',
  'noto-sans-sc-500': 'jost-500',
  'noto-sans-sc-300': 'outfit-200',
  'noto-serif-sc-700': 'playfair-display-700',
  'zcool-kuaile': 'fredoka-600',
  'zcool-xiaowei': 'cormorant-garamond-600',
  'zcool-qingke': 'outfit-700',
  'fusion-pixel': 'pixelify-sans-700',
};
const LAT = new Set(CHARS.LAT),
  BASE = new Set(CHARS.BASE),
  PXNO = new Set(CHARS.PXNO),
  EXT = new Map(CHARS.EXT.flatMap((t, i) => [...t].map((ch) => [ch, i + 1])));
const ORDER = new Map([...CHARS.BASE, ...CHARS.EXT.join('')].map((ch, i) => [ch, i])),
  CHUNK = CHINESE_CHUNK;
const covers = (id, ch) => {
  const f = GF.cjk.get(id.slice(3)),
    i = ORDER.get(ch);
  return !f || i === undefined || !!(f.cov[i >> 3] & (1 << (i & 7)));
};
// 韩文字排在第几个；字体的分段按这个顺序
let hangul;
const hangulAt = (ch) => (hangul ||= new Map(hangulOrder().map((c, i) => [c, i]))).get(ch);
const koreanHas = (id, ch) =>
  hangulAt(ch) < COMMON_HANGUL || GF.korean.get(id.slice(3))?.full !== false;
const LOWLAT = /^[ -~·]$/; // 中文字体自带的英文字符
// 去掉没有字形的字符（表情、阿拉伯文等）；bad 是去掉的，ext 是要用扩展字体的。
// t 给引擎用，泰文的组合已经换成代替的字符；text 是能显示的文字
const cleaned = new Map();
function clean(name) {
  if (cleaned.has(name)) return cleaned.get(name);
  const bad = new Set(),
    ext = new Set();
  let t = '';
  for (const ch of splitMarks(name).normalize('NFC')) {
    if (/\s/.test(ch)) t += ' ';
    else if (LAT.has(ch) || BASE.has(ch)) t += ch;
    else if (EXT.has(ch)) {
      t += ch;
      ext.add(ch);
    } else if (scriptOf(ch)) t += ch;
    else if (!/[\u200b-\u200f\ufe00-\ufe0f]/.test(ch)) bad.add(ch);
  }
  const text = splitMarks(t.replace(/ +/g, ' ').trim());
  const r = {
    t: joinMarks(text),
    text,
    bad: [...bad],
    ext: [...ext],
    px: [...t].some((ch) => PXNO.has(ch) || HANGUL.test(ch)),
  };
  if (cleaned.size > 500) cleaned.clear();
  cleaned.set(name, r);
  return r;
}

const loaded = {},
  pending = {},
  stat = { todo: 0, done: 0, bytes: 0, on: null };
const tick = () => stat.on?.(stat);
async function bytes(r) {
  // 边下边报进度
  if (!r.body?.getReader) return r.arrayBuffer();
  const rd = r.body.getReader(),
    a = [];
  let n = 0;
  for (;;) {
    const { done, value } = await rd.read();
    if (done) break;
    a.push(value);
    n += value.length;
    stat.bytes += value.length;
    tick();
  }
  const u = new Uint8Array(n);
  let o = 0;
  for (const x of a) {
    u.set(x, o);
    o += x.length;
  }
  return u.buffer;
}
const grab = (url) =>
  (stat.todo++, tick(), fetch(url))
    .then((r) => {
      if (!r.ok) throw Error('加载失败：' + url);
      return bytes(r);
    })
    .finally(() => {
      stat.done++;
      if (stat.done === stat.todo) stat.done = stat.todo = stat.bytes = 0;
      tick();
    });
const text8 = (b) => new TextDecoder().decode(b),
  unb64 = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0)).buffer;
const json = (name) =>
  grab(`${import.meta.env.BASE_URL}fonts/google/${name}.json`).then((b) => JSON.parse(text8(b)));
let idx;
const library = () =>
  (idx ||= json('index')
    .then((d) => {
      GF.list = d.fonts.map(([n, c, w, ws, l, lic, it, scripts = ''], i) => {
        const f = {
          n,
          c,
          w,
          ws: ws || [w],
          lack: d.lack[l],
          lic,
          scripts,
          it: it ? { w: it[0], ws: it[1], lack: d.lack[it[2]] } : undefined,
          urls: 'latin-' + Math.floor(i / LATIN_CHUNK),
        };
        GF.fams.set(n, f);
        GF.slug.set(slugOf(n), f);
        return f;
      });
      d.cjk.forEach(([n, , cov, lack], i) =>
        GF.cjk.set(n, { n, cov: new Uint8Array(unb64(cov)), lack, urls: 'chinese-' + i }),
      );
      (d.korean ?? []).forEach(([n, w, full, lack, listed], i) =>
        GF.korean.set(n + ':' + w, { n, w, full: !!full, lack, listed, urls: 'korean-' + i }),
      );
      return GF;
    })
    .catch((e) => {
      idx = null;
      throw e;
    }));
// 每款字体的文件网址分成小份存着，用到才取
const lists = {},
  urlList = (k) =>
    (lists[k] ||= json(k).catch((e) => {
      delete lists[k];
      throw e;
    }));
// 取一款 Google 字体的字形文件；中文和韩文的 id 可以带 #n，表示第 n 段
async function gfile(id) {
  await library();
  const [whole, i] = id.split('#'),
    [k, n, w] = whole.split(':'),
    f = k === 'gh' ? GF.korean.get(n + ':' + w) : (k === 'gc' ? GF.cjk : GF.fams).get(n);
  if (!f) throw Error('没有这款字体：' + n);
  const url = (await urlList(f.urls))[k === 'gf' ? n + ':' + w : i === undefined ? 0 : +i + 1];
  if (!url) throw Error('没有这个字重：' + id);
  return grab('https://fonts.gstatic.com/' + url);
}
// 字体留在内存里的上限。超过以后先放掉最久没用的，正在用和正在等的不放，再用到时重新读，
// 文件通常还在浏览器缓存里。
// 64 MB 的由来：首页一面墙要同时用的字体，英文名约 12 MB，中文名约 36 MB，繁体约 38 MB，
// 都放得下，来回切换或改名字不用重新读；选字体列表翻上几百款会到三百多 MB，只有这时才会清。
const memory = { limit: 64 * 2 ** 20, used: 0 };
// 一款字体大约占多少字节，按量出来的平均数估：固定的一份，加上文件里的每个字节、每个字形，
// 和画过的字的每一段笔画
const PER_FONT = 130_000,
  PER_BYTE = 1.6,
  PER_GLYPH = 300,
  PER_COMMAND = 240;
const grow = (f, size) => {
  f._size += size;
  memory.used += size;
};
const load = (id) =>
  loaded[id]
    ? Promise.resolve(loaded[id])
    : (pending[id] ||= (isG(id) ? gfile(id) : grab(`${import.meta.env.BASE_URL}fonts/${id}.woff`))
        .then(async (b) => {
          const { parse } = await import('opentype.js');
          // lowMemory：用到哪个字才读哪个字。不加的话，中文字体的几千个字会全部读出来
          const f = parse(withoutLigatures(b), { lowMemory: true });
          f._g = {};
          f._size = 0;
          grow(f, PER_FONT + Math.round(b.byteLength * PER_BYTE) + f.numGlyphs * PER_GLYPH);
          return (loaded[id] = f);
        })
        // 读完就不留这个 Promise，不然它会一直拿着字体
        .finally(() => delete pending[id]));
// 每款字体有几张图正在用或正在等，没有的不记
const users = new Map();
let clock = 0;
function trim() {
  if (memory.used <= memory.limit) return;
  const idle = Object.keys(loaded)
    .filter((id) => !users.has(id))
    .sort((a, b) => (loaded[a]._at || 0) - (loaded[b]._at || 0));
  for (const id of idle) {
    memory.used -= loaded[id]._size;
    delete loaded[id];
    if (memory.used <= memory.limit) return;
  }
}
// 等画图要用的字体都到齐。画的过程是同步的，紧接在等完以后，
// 所以从开始等，到等完后的下一个任务为止，都算正在用
async function ready(ids) {
  for (const id of ids) users.set(id, (users.get(id) || 0) + 1);
  try {
    await Promise.all(ids.map(load));
  } finally {
    setTimeout(() => {
      clock++;
      for (const id of ids) {
        if (loaded[id]) loaded[id]._at = clock;
        if (users.get(id) > 1) users.set(id, users.get(id) - 1);
        else users.delete(id);
      }
      trim();
    });
  }
}

const E = 100,
  n2 = (v) => +v.toFixed(2);
const glyph = (f, ch) =>
  (f._g[ch] ||= (() => {
    const g = clusterGlyph(f, ch) || f.charToGlyph(ch),
      path = g.getPath(0, 0, E),
      b = path.getBoundingBox();
    grow(f, path.commands.length * PER_COMMAND);
    return { g, b, empty: b.x1 === b.x2, aw: (g.advanceWidth * E) / f.unitsPerEm };
  })());
const cap = (id) => {
  const f = loaded[id],
    c = ['国', '국'].find((ch) => f.charToGlyphIndex(ch)) || 'H';
  return -glyph(f, c).b.y1;
};
// 一行文字 -> 每个字的路径与外框
const swapLat = (id, text) =>
  PAIR[id] &&
  (id === 'zcool-kuaile'
    ? /[A-Za-z]/.test(text)
    : [...text].some((ch) => LAT.has(ch) && !LOWLAT.test(ch) && !BASE.has(ch)));
function pick(id, ch, sw) {
  if (HANGUL.test(ch)) {
    const k = koreanOf(id);
    return [
      (koreanHas(k, ch) ? k : KOREAN_FOR[EXTF[0]]) + '#' + Math.floor(hangulAt(ch) / KOREAN_CHUNK),
      1,
    ];
  }
  const sc = scriptOf(ch);
  if (sc) return [scriptsOfFont(id).includes(sc) ? id : alphabetFont(id, sc), 1];
  if (isG(id)) {
    const list = { c: GF.cjk, h: GF.korean }[id[1]];
    if (LAT.has(ch) || ch === ' ')
      return (list ? list.get(id.slice(3)) : info(id))?.lack?.includes(ch)
        ? ['outfit-700', 1]
        : [id, 1];
    if (id[1] === 'c' && covers(id, ch)) return [id + '#' + Math.floor(ORDER.get(ch) / CHUNK), 1];
    return EXT.has(ch) ? [EXTF[0] + '-x' + EXT.get(ch), 1] : [EXTF[0], 1];
  }
  return EXT.has(ch) && PAIR[id]
    ? [(EXTF.includes(id) ? id : EXTF[0]) + '-x' + EXT.get(ch), 1]
    : PAIR[id] && LAT.has(ch) && (sw || (ch === '·' && !loaded[id]?.charToGlyphIndex(ch)))
      ? [PAIR[id], 1.06]
      : [id, 1];
}
// 正在画的 Logo 里名字怎么翻：h 左右，v 上下，r 倒转。render 和 mark 每次画之前定下来，画的过程是同步的
let turned = '';
const TURNS = ['h', 'v', 'r'];
const mirrored = () => turned === 'h' || turned === 'r',
  upended = () => turned === 'v' || turned === 'r';
// 一行字在原来的位置上翻。each 是每个字自己翻、次序不变，给一字一格的风格用
function turn(gl, H, each) {
  const vis = gl.filter((g) => !g.q.empty),
    h = mirrored(),
    v = upended();
  if (!(h || v) || !vis.length) return gl;
  const sum = Math.min(...vis.map((g) => g.x0)) + Math.max(...vis.map((g) => g.x1)),
    out = gl.map((g) => {
      const w = g.x0 + g.x1,
        dx = h && !each ? sum - w : 0;
      return {
        ...g,
        x: g.x + dx,
        x0: g.x0 + dx,
        x1: g.x1 + dx,
        ...(h && { fx: w - 2 * g.x }),
        ...(v && { fy: -H, y0: -H - g.y1, y1: -H - g.y0 }),
      };
    });
  return h && !each ? out.reverse() : out;
}
// how：each 见上面；still 不翻，给名字以外的字用
function run(id, text, track = 0, k0 = 1, how = '') {
  let x = 0,
    prev;
  const gl = [],
    sw = swapLat(id, text);
  for (const ch of text) {
    const [fid, sc] = pick(id, ch, sw),
      f = loaded[fid],
      k = k0 * sc,
      q = glyph(f, ch);
    if (prev && gl[gl.length - 1].f === f) {
      let kr = 0;
      try {
        kr = f.getKerningValue(prev.g, q.g) || 0;
      } catch {}
      x += (kr * E * k) / f.unitsPerEm;
    }
    gl.push({
      ch,
      n: gl.length,
      q,
      x,
      k,
      f,
      x0: x + q.b.x1 * k,
      x1: x + q.b.x2 * k,
      y0: q.b.y1 * k,
      y1: q.b.y2 * k,
    });
    x += q.aw * k + track * E * k0;
    prev = q;
  }
  const out = how === 'still' ? gl : turn(gl, cap(id) * k0, how === 'each');
  return box(
    out.filter((g) => !g.q.empty),
    out,
  );
}
const box = (vis, gl = vis) => ({
  gl,
  x0: Math.min(...vis.map((g) => g.x0)),
  x1: Math.max(...vis.map((g) => g.x1)),
  y0: Math.min(...vis.map((g) => g.y0)),
  y1: Math.max(...vis.map((g) => g.y1)),
});
// 一个字的路径。翻转过的字有 fx、fy：翻转后左右两边、上下两边坐标之和，从 g.x、g.y 算起
function outline(g, dx = 0, dy = 0) {
  const x = g.x + dx,
    y = dy + (g.y || 0),
    path = g.q.g.getPath(x, y, E * g.k);
  for (const c of path.commands)
    for (const i of ['', 1, 2]) {
      if (c['x' + i] === undefined) continue;
      if (g.fx !== undefined) c['x' + i] = 2 * x + g.fx - c['x' + i];
      if (g.fy !== undefined) c['y' + i] = 2 * y + g.fy - c['y' + i];
    }
  return path;
}
const dOf = (g, dx, dy) => (g.q.empty ? '' : outline(g, dx, dy).toPathData(2));
const text = (r, fill, dx = 0, dy = 0) =>
  `<path fill="${fill}" d="${r.gl.map((g) => dOf(g, dx, dy)).join('')}"/>`;
const rect = (x, y, w, h, fill, r = 0, x2 = '') =>
  `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}"${r ? ` rx="${n2(r)}"` : ''} fill="${fill}"${x2}/>`;
const poly = (p, fill) =>
  `<path fill="${fill}" d="M${p.map((a) => a.map(n2).join(' ')).join('L')}Z"/>`;
let uid = 0;
const clip = (d, inner) => {
  const id = 'c' + uid++;
  return `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`;
};
const pd = (p) => 'M' + p.map((a) => a.map(n2).join(' ')).join('L') + 'Z';

// 名字处理
const TAILS =
  'studio|studios|coffee|works|space|world|house|store|books|craft|cloud|labs|shop|peak|book|hub|lab|app|bay|kit|box|pay|bit|dev|bot|net|web|ify|go|io|ai|up|ly|fy|me'.split(
    '|',
  );
function autoSplit(t) {
  const s = [...t],
    n = s.length;
  let m;
  if (n < 2) return 1;
  if ((m = t.trim().indexOf(' ')) > 0) return [...t.slice(0, m)].length;
  for (let i = 1; i < n; i++) if (/\p{Ll}/u.test(s[i - 1]) && /\p{Lu}/u.test(s[i])) return i;
  if (CJK.test(t)) return n === 2 ? 1 : n === 3 ? 2 : Math.ceil(n / 2);
  for (const e of TAILS) if (t.toLowerCase().endsWith(e) && n - e.length >= 2) return n - e.length;
  return Math.max(1, Math.round(n * 0.55));
}
const up = (t) =>
  [...t]
    .map((ch) => {
      const u = upperOf(ch);
      return [...u].every((x) => LAT.has(x) || x === ' ' || scriptOf(x)) ? u : ch;
    })
    .join(''); // 大写后没有字形的字符保持原样
const setCase = (t, c) =>
  c === 'lower'
    ? t.toLowerCase()
    : c === 'upper'
      ? up(t)
      : c === 'title'
        ? t
            .toLowerCase()
            .replace(/(^|\s)\S/g, (x) => (scriptsOf(x) === 'g' ? x.toUpperCase() : up(x)))
        : t;
function initials(t, n) {
  const w = t.trim().split(/\s+/).map(initialLetters);
  if (n === 1) return up(w[0][0]);
  if (w.length > 1) return up(w[0][0] + w[1][0]);
  const c = [...t].filter((x) => /\p{Lu}/u.test(x));
  if (c.length > 1 && c.length < t.length) return up(c[0] + c[1]);
  return up(w[0].slice(0, 2).join(''));
}
// 名字拆成两段。从左往右排时 [左, 右]，上下排时 [上, 下]：从右往左读的名字，前半段在右边或上面
const halves = (c, stacked) => {
  const s = [...c.L],
    k = Math.min(Math.max(1, c.split || autoSplit(c.L)), s.length - 1),
    parts = [s.slice(0, k).join('').trimEnd(), s.slice(k).join('').trimStart()].map((t) =>
      toVisual(t, c.rtl),
    );
  return c.rtl && !stacked ? parts.reverse() : parts;
};
// 两段各自的大小，次序和 halves 一样
const sizes = (c, stacked) => (c.rtl && !stacked ? [c.z[1], c.z[0]] : c.z);
const flip = (c, key, a, b) => (c.rtl ? { ...c, [key]: c[key] === a ? b : a } : c);
// 长名字自动排成两行
const wide = (t) => [...t].reduce((n, ch) => n + (CJK.test(ch) ? 1.7 : 1), 0);
const isTwo = (c) =>
  c.ln === '1' || len(c.t) < 2
    ? false
    : c.ln === '2' || (/ /.test(c.t) ? wide(c.t) > 12 : CJK.test(c.t) && len(c.t) >= 8);
function lineSplit(t) {
  const s = [...t],
    sp = s.map((ch, i) => (ch === ' ' ? i : -1)).filter((i) => i > 0);
  if (!sp.length) return autoSplit(t);
  return sp.reduce((b, i) => {
    const d = (i) => Math.abs(wide(s.slice(0, i).join('')) - wide(s.slice(i + 1).join('')));
    return d(i) < d(b) ? i : b;
  });
}
// 名字的一行或两行；两行时 r.two 为真，mid 是竖直中心
function name1(c, center) {
  if (!isTwo(c)) {
    const r = run(c.f, c.t, c.track);
    r.mid = -cap(c.f) / 2;
    r.end = [c.rtl ? r.x0 : r.x1, 0];
    return r;
  }
  const [a, b] = halves({ ...c, split: c.split || lineSplit(c.L) }, 1),
    [za, zb] = c.z,
    ra = run(c.f, a, c.track, za),
    rb = run(c.f, b, c.track, zb),
    H = cap(c.f),
    dy = Math.max(0, ra.y1) + H * 0.26 - Math.min(rb.y0, -H * zb * 0.8),
    W = Math.max(ra.x1 - ra.x0, rb.x1 - rb.x0),
    out = [];
  for (const [r, y] of [
    [ra, 0],
    [rb, dy],
  ]) {
    const dx = (W - (r.x1 - r.x0)) * (center ? 0.5 : c.rtl ? 1 : 0) - r.x0;
    for (const g of r.gl)
      out.push({ ...g, x: g.x + dx, x0: g.x0 + dx, x1: g.x1 + dx, y, y0: g.y0 + y, y1: g.y1 + y });
  }
  const r = box(
    out.filter((g) => !g.q.empty),
    out,
  );
  r.two = true;
  r.mid = (r.y0 + r.y1) / 2;
  r.end = [c.rtl ? Math.min(...out.filter((g) => g.y).map((g) => g.x0)) : out.at(-1).x1, dy];
  return r;
}
const spaced = (c) => {
  const s = [...c.L],
    k = c.split || autoSplit(c.L);
  return s[k] === ' ' || s[k - 1] === ' ';
};
const mix = (a, b, dark) =>
  '#' +
  [1, 3, 5]
    .map((i) => {
      const x = parseInt(a.slice(i, i + 2), 16),
        y = parseInt(b.slice(i, i + 2), 16);
      return Math.round(dark ? 255 - ((255 - x) * (255 - y)) / 255 : (x * y) / 255)
        .toString(16)
        .padStart(2, '0');
    })
    .join('');
const lum = (h) => {
  const f = (i) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(1) + 0.7152 * f(3) + 0.0722 * f(5);
};
const contrast = (a, b) => {
  const x = lum(a),
    y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const blend = (a, b, t) =>
  '#' +
  [1, 3, 5]
    .map((i) =>
      Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');
// 底块上隔行用的第二种字色：和底块太接近时，改用淡一些的主字色
const second = (c) =>
  c.mono
    ? c.p.on
    : contrast(c.p.fg, c.p.ac) >= 2.2 && contrast(c.p.fg, c.p.on) >= 1.6
      ? c.p.fg
      : blend(c.p.on, c.p.ac, 0.4);
// 一条（可倾斜的）扫描线压到哪些笔画，返回 [左, 右] 区间；“切割错位”靠它找下刀处、去掉细条
function ink(r, y0, slope, xm) {
  const xs = [];
  for (const g of r.gl) {
    if (g.q.empty) continue;
    let px, py, sx, sy;
    const T = (x, y) => [x, y - slope * (x - xm)];
    const seg = (x, y) => {
      if (py !== undefined && py <= y0 !== y <= y0)
        xs.push([px + ((y0 - py) * (x - px)) / (y - py), y > py ? 1 : -1]);
      px = x;
      py = y;
    };
    for (const c of outline(g).commands) {
      if (c.type === 'M') {
        [px, py] = [sx, sy] = T(c.x, c.y);
      } else if (c.type === 'Z') seg(sx, sy);
      else if (c.type === 'L') seg(...T(c.x, c.y));
      else {
        const [ax, ay] = [px, py],
          [bx1, by1] = T(c.x1, c.y1),
          [ex, ey] = T(c.x, c.y),
          [cx2, cy2] = c.type === 'C' ? T(c.x2, c.y2) : [];
        for (let i = 1; i <= 8; i++) {
          const t = i / 8,
            u = 1 - t;
          c.type === 'C'
            ? seg(
                u ** 3 * ax + 3 * u * u * t * bx1 + 3 * u * t * t * cx2 + t ** 3 * ex,
                u ** 3 * ay + 3 * u * u * t * by1 + 3 * u * t * t * cy2 + t ** 3 * ey,
              )
            : seg(
                u * u * ax + 2 * u * t * bx1 + t * t * ex,
                u * u * ay + 2 * u * t * by1 + t * t * ey,
              );
        }
      }
    }
  }
  xs.sort((a, b) => a[0] - b[0]);
  let n = 0,
    from = 0;
  const out = [];
  for (const [x, d] of xs) {
    if (!n) from = x;
    n += d;
    if (!n) {
      const l = out.at(-1);
      if (l && from - l[1] < 0.01) l[1] = x;
      else out.push([from, x]);
    }
  }
  return out;
}
// 区间相减：a 里有、b 里没有的部分
const minus = (a, b) =>
  a.flatMap(([l, r]) => {
    const out = [];
    for (const [p, q] of b) {
      if (q <= l || p >= r) continue;
      if (p > l) out.push([l, p]);
      l = Math.max(l, q);
    }
    if (l < r) out.push([l, r]);
    return out;
  });
const isDark = (h) =>
  parseInt(h.slice(1, 3), 16) * 0.3 +
    parseInt(h.slice(3, 5), 16) * 0.59 +
    parseInt(h.slice(5, 7), 16) * 0.11 <
  140;

const SANS = grp('sans'),
  HEAVY = [
    'archivo-800',
    'montserrat-800',
    'outfit-700',
    'unbounded-700',
    'league-spartan-700',
    'poppins-700',
    'manrope-800',
  ],
  ROUND = [
    'outfit-700',
    'poppins-700',
    'league-spartan-700',
    'montserrat-800',
    'lexend-600',
    'comfortaa-700',
  ],
  ALLC = grp('cjk'),
  HC = ['noto-sans-sc-900', 'zcool-qingke', 'zcool-kuaile'];
const len = (t) => [...t.replace(/\s/g, '')].length;
const two = (t) => len(t) >= 2;
const R = { square: 0, round: 0.22, pill: 1 };

// 每种风格：fl/fc 可用的英文/中文字体，opts 可调项，ok 判断名字是否适合，draw 返回 [svg, 外框]
const STYLES = [
  {
    // 旧版 Logoly 的招牌样式：前半段直接写，后半段压在圆角色块上
    id: 'pornhub',
    name: 'PornHub 风格',
    fl: ['inter-700', ...SANS.filter((id) => id !== 'inter-700')],
    fc: ALLC,
    split: 1,
    ok: two,
    keys: 'fg,ac,on',
    opts: [
      [
        'lay',
        '排列',
        [
          ['h', '横排'],
          ['v', '上下'],
        ],
      ],
      [
        'side',
        '色块位置',
        [
          ['last', '后半段'],
          ['first', '前半段'],
        ],
      ],
    ],
    draw(c) {
      const H = cap(c.f);
      // 每段的外框，跟着这一段的字号变。色块上下留得一样多，有下伸笔画时再放宽
      const v = c.lay === 'v',
        side = v ? c.side : flip(c, 'side', 'first', 'last').side,
        z = sizes(c, v);
      const [a, b] = halves(c, v).map((t, i) => {
        const r = run(c.f, t, c.track, z[i]),
          box = (i === 0) === (side === 'first'),
          K = H * z[i],
          px = K * 0.24,
          py = K * 0.4;
        return {
          r,
          box,
          K,
          w: r.x1 - r.x0 + (box ? 2 * px : 0),
          top: box ? Math.min(-K - py, r.y0 - K * 0.15) : Math.min(-K, r.y0),
          bot: box ? Math.max(py, r.y1 + K * 0.15) : Math.max(0, r.y1),
        };
      });
      const W = Math.max(a.w, b.w);
      // 上下排时色块和整个 Logo 一样宽
      const part = (s, x, y, w) =>
        (s.box ? rect(x, y + s.top, w, s.bot - s.top, c.p.ac, s.K * 0.17) : '') +
        text(s.r, s.box ? c.p.on : c.p.fg, x + (w - (s.r.x1 - s.r.x0)) / 2 - s.r.x0, y);
      if (v) {
        const y = a.bot + H * 0.24 - b.top;
        return [part(a, 0, 0, W) + part(b, 0, y, W), [0, a.top, W, y + b.bot]];
      }
      const x = a.w + H * 0.17;
      return [
        part(a, 0, 0, a.w) + part(b, x, 0, b.w),
        [0, Math.min(a.top, b.top), x + b.w, Math.max(a.bot, b.bot)],
      ];
    },
  },
  {
    // 老式视频网站的排法：窄长的粗体字，后半段放进大圆角的色块
    id: 'youtube',
    name: 'YouTube 风格',
    fl: ['league-gothic-400', 'oswald-700', 'anton-400', 'bebas-neue-400'],
    fc: ['noto-sans-sc-900', 'zcool-qingke', 'noto-serif-sc-700'],
    split: 1,
    ok: two,
    keys: 'fg,ac,on',
    opts: [
      [
        'lay',
        '排列',
        [
          ['h', '横排'],
          ['v', '上下'],
        ],
      ],
      [
        'side',
        '色块位置',
        [
          ['last', '后半段'],
          ['first', '前半段'],
        ],
      ],
    ],
    draw: (c) => wordInBlock(c, { px: 0.2, py: 0.2, r: 0.34, gap: 0.09, row: 0.16 }),
  },
  {
    // 名字放在粗圆角边框里，边框可以留开口
    id: 'iqiyi',
    name: '爱奇艺风格',
    fl: ['outfit-700', 'montserrat-800', 'lexend-600', 'rubik-700', 'poppins-700', 'fredoka-600'],
    fc: HC,
    ok: () => 1,
    keys: 'fg,ac',
    lines: 1,
    opts: [
      [
        'gap',
        '边框开口',
        [
          ['side', '左右两侧'],
          ['corner', '对角'],
          ['none', '不开口'],
        ],
      ],
    ],
    draw(c) {
      const r = name1(c, 1),
        H = cap(c.f),
        sw = H * 0.17,
        x0 = r.x0 - H * 0.62,
        x1 = r.x1 + H * 0.62,
        y0 = Math.min(-H * (r.two ? c.z[0] : 1), r.y0) - H * 0.55,
        y1 = Math.max(0, r.y1) + H * 0.55,
        q = H * 0.5,
        m = (y0 + y1) / 2,
        o = sw / 2,
        P = (...v) => v.map(n2).join(' '),
        A = (x, y) => `A${P(q, q)} 0 0 1 ${P(x, y)}`;
      // 两侧的开口要看得出来，圆角之外不够高时就从圆角上让出来
      const e = Math.min(H * 0.34, (y1 - y0) / 2 - q),
        d = {
          none: `M${P(x0 + q, y0)}H${n2(x1 - q)}${A(x1, y0 + q)}V${n2(y1 - q)}${A(x1 - q, y1)}H${n2(x0 + q)}${A(x0, y1 - q)}V${n2(y0 + q)}${A(x0 + q, y0)}Z`,
          side: `M${P(x0, m - e)}V${n2(y0 + q)}${A(x0 + q, y0)}H${n2(x1 - q)}${A(x1, y0 + q)}V${n2(m - e)}M${P(x1, m + e)}V${n2(y1 - q)}${A(x1 - q, y1)}H${n2(x0 + q)}${A(x0, y1 - q)}V${n2(m + e)}`,
          corner: `M${P(x0, y1 - q * 1.2)}V${n2(y0 + q)}${A(x0 + q, y0)}H${n2(x1 - q * 1.2)}M${P(x1, y0 + q * 1.2)}V${n2(y1 - q)}${A(x1 - q, y1)}H${n2(x0 + q * 1.2)}`,
        }[c.gap];
      return [
        `<path d="${d}" fill="none" stroke="${c.p.ac}" stroke-width="${n2(sw)}" stroke-linecap="round" stroke-linejoin="round"/>` +
          text(r, c.p.fg),
        [x0 - o, y0 - o, x1 + o, y1 + o],
      ];
    },
  },
  {
    // 圆头粗体，前后两段各一种颜色
    id: 'youku',
    name: '优酷风格',
    fl: ['fredoka-600', 'comfortaa-700', 'outfit-700', 'poppins-700', 'lexend-600'],
    fc: ['zcool-kuaile', 'noto-sans-sc-900', 'zcool-qingke'],
    split: 1,
    ok: two,
    keys: 'fg,ac',
    cs: 'upper',
    opts: [
      [
        'lay',
        '排列',
        [
          ['h', '横排'],
          ['v', '上下'],
        ],
      ],
    ],
    draw(c) {
      const v = c.lay === 'v',
        H = cap(c.f);
      // 颜色跟着阅读顺序走：从右往左读的名字，前半段在右边
      const col = c.rtl && !v ? [c.p.ac, c.p.fg] : [c.p.fg, c.p.ac],
        z = sizes(c, v),
        [a, b] = halves(c, v).map((t, i) => run(c.f, t, c.track, z[i])),
        wa = a.x1 - a.x0,
        wb = b.x1 - b.x0;
      if (v) {
        const W = Math.max(wa, wb),
          y = Math.max(0, a.y1) + H * 0.22 - Math.min(-H * z[1], b.y0);
        return [
          text(a, col[0], (W - wa) / 2 - a.x0) + text(b, col[1], (W - wb) / 2 - b.x0, y),
          [0, a.y0, W, y + b.y1],
        ];
      }
      const x = wa + Math.max(H * 0.04, H * (spaced(c) ? 0.36 : 0.09) + c.track * E);
      return [
        text(a, col[0], -a.x0) + text(b, col[1], x - b.x0),
        [0, Math.min(a.y0, b.y0), x + wb, Math.max(a.y1, b.y1)],
      ];
    },
  },
  {
    // Picas 的做法：一款有个性的字体、一种颜色，默认斜着
    id: 'picas',
    name: 'Picas 风格',
    fl: [
      'playball-400',
      'shrikhand-400',
      'bungee-400',
      'rampart-one-400',
      'chonburi-400',
      'pacifico-400',
    ],
    fc: ['zcool-kuaile', 'zcool-xiaowei', 'zcool-qingke', 'noto-serif-sc-700'],
    ok: () => 1,
    keys: 'fg',
    lines: 1,
    opts: [
      [
        'slant',
        '正体或斜体',
        [
          ['it', '斜体'],
          ['up', '正体'],
        ],
      ],
    ],
    draw(c) {
      const r = name1(c),
        b = bx(r);
      // 已经选了真正的斜体，就不再推斜
      if (c.slant === 'up' || ital(c.f)) return [text(r, c.p.fg), b];
      const K = Math.tan((12 * Math.PI) / 180);
      return [
        `<g transform="skewX(-12)">${text(r, c.p.fg)}</g>`,
        [b[0] - K * b[3], b[1], b[2] - K * b[1], b[3]],
      ];
    },
  },
  {
    // 三块颜色拼成的播放键，旁边放名字
    id: 'play',
    name: '三色播放键',
    fl: SANS,
    fc: ALLC,
    ok: () => 1,
    keys: 'fg,c1,c2,c3',
    tri: 1,
    lines: 1,
    opts: [
      [
        'cut',
        '切法',
        [
          ['v', '竖切'],
          ['h', '横切'],
          ['step', '三个箭头'],
        ],
      ],
      [
        'lay',
        '排列',
        [
          ['h', '左右'],
          ['v', '上下'],
        ],
      ],
      [
        'txt',
        '名字',
        [
          ['yes', '显示'],
          ['no', '只要播放键'],
        ],
      ],
    ],
    draw(c) {
      const solo = c.txt === 'no',
        v = c.lay === 'v',
        r = name1(c, v),
        H = cap(c.f),
        S = solo ? H * 3 : v ? H * 2.3 : r.two ? (r.y1 - r.y0) * 1.05 : H * 1.75,
        W = c.cut === 'step' ? S * 1.08 : S * 0.94,
        w = r.x1 - r.x0,
        y0 = solo ? 0 : v ? Math.min(-H * (r.two ? c.z[0] : 1), r.y0) - H * 0.5 - S : r.mid - S / 2,
        x0 = solo || !v ? 0 : w / 2 - W / 2;
      const g = playShape(c.cut, W, S)
        .map(
          (p, i) =>
            `<path fill="${c.p['c' + (i + 1)]}" d="${roundPoly(
              p.map(([x, y]) => [x0 + x, y0 + y]),
              S * 0.035,
            )}"/>`,
        )
        .join('');
      if (solo) return [g, [0, 0, W, S]];
      if (v)
        return [
          g + text(r, c.p.fg, -r.x0),
          [Math.min(0, x0), y0, Math.max(w, x0 + W), Math.max(0, r.y1)],
        ];
      const x = W + H * (r.two ? 0.5 : 0.36);
      return [
        g + text(r, c.p.fg, x - r.x0),
        [0, Math.min(y0, r.y0), x + w, Math.max(y0 + S, r.y1)],
      ];
    },
  },
  {
    // 名字里的字一块一块拼成爱心
    id: 'heart',
    name: '拼字爱心',
    fl: HEAVY.concat('rubik-700', 'fredoka-600'),
    fc: ALLC,
    ok: () => 1,
    keys: 'fg,ac,on',
    cs: 'upper',
    noTrack: 1,
    sq: 1,
    opts: [
      [
        'kind',
        '拼块',
        [
          ['tile', '方块'],
          ['bare', '只有字'],
        ],
      ],
      [
        'n',
        '字数',
        [
          ['5', '少一点'],
          ['7', '多一点'],
        ],
      ],
      [
        'txt',
        '名字',
        [
          ['no', '只要爱心'],
          ['yes', '显示'],
        ],
      ],
    ],
    draw(c) {
      const r = run(c.f, c.L.replace(/\s/g, ''), 0, 1, 'each'),
        g = r.gl.filter((x) => !x.q.empty),
        H = cap(c.f),
        bare = c.kind === 'bare' && !c.plain,
        my = (r.y0 + r.y1) / 2,
        // 每块一样大，放得下最宽和最高的字
        S = Math.max(H * 1.15, r.y1 - r.y0, ...g.map((x) => x.x1 - x.x0)) * (bare ? 1.14 : 1.3),
        u = S * (bare ? 1 : 1.07),
        // 18 格放不下的名字自动换成 27 格，不然末尾几个字会丢
        rows = HEARTS[!c.plain && g.length > 18 ? 7 : c.n],
        N = rows[0].length;
      let s = '',
        i = 0;
      rows.forEach((row, y) => {
        // 从右往左读的名字，每一行也从右往左排
        const xs = [...row].flatMap((on, x) => (on === '#' ? [x] : []));
        for (const x of c.rtl ? xs.reverse() : xs) {
          const q = g[i++ % g.length],
            X = x * u,
            Y = y * u;
          if (!bare) s += rect(X, Y, S, S, c.p.ac, S * 0.16);
          if (!c.plain)
            s += text(
              { gl: [q] },
              bare ? c.p.ac : c.p.on,
              X + S / 2 - (q.x0 + q.x1) / 2,
              Y + S / 2 - my,
            );
        }
      });
      const W = N * u - (u - S),
        h = rows.length * u - (u - S);
      if (c.txt !== 'yes' || c.plain) return [s, [0, 0, W, h]];
      // 名字放在下面，和爱心差不多宽
      const t0 = run(c.f, c.t, 0),
        k = Math.min((W * 1.1) / (t0.x1 - t0.x0), (S * 1.15) / H),
        t = run(c.f, c.t, 0, k),
        w = t.x1 - t.x0,
        T = Math.max(W, w),
        y = h + S * 0.35 - t.y0;
      return [
        `<g transform="translate(${n2((T - W) / 2)} 0)">${s}</g>` +
          text(t, c.p.fg, (T - w) / 2 - t.x0, y),
        [0, 0, T, y + t.y1],
      ];
    },
  },
  {
    id: 'block',
    name: '色块 + 文字',
    fl: SANS,
    fc: ALLC,
    split: 1,
    ok: two,
    keys: 'fg,ac,on',
    opts: [
      [
        'side',
        '色块位置',
        [
          ['last', '后半段'],
          ['first', '前半段'],
        ],
      ],
      [
        'r',
        '色块形状',
        [
          ['round', '圆角'],
          ['square', '直角'],
          ['pill', '胶囊'],
        ],
      ],
    ],
    draw(c) {
      c = flip(c, 'side', 'first', 'last');
      const [a, b] = halves(c),
        [za, zb] = sizes(c),
        ra = run(c.f, a, c.track, za),
        rb = run(c.f, b, c.track, zb),
        H = cap(c.f),
        K = H * (c.side === 'last' ? zb : za),
        inBox = c.side === 'last' ? rb : ra;
      const p = K * 0.26,
        px = K * (c.r === 'pill' ? 0.5 : 0.28),
        top = Math.min(-K, inBox.y0) - p,
        bot = Math.max(0, inBox.y1) + p,
        gap = H * 0.13,
        h = bot - top;
      const wa = ra.x1 - ra.x0,
        wb = rb.x1 - rb.x0,
        rr = c.r === 'pill' ? h / 2 : R[c.r] * K;
      const bx = c.side === 'last' ? wa + gap : 0,
        bw = (c.side === 'last' ? wb : wa) + 2 * px;
      const ax = c.side === 'last' ? -ra.x0 : px - ra.x0,
        bbx = c.side === 'last' ? bx + px - rb.x0 : bw + gap - rb.x0;
      return [
        rect(bx, top, bw, h, c.p.ac, rr) +
          text(ra, c.side === 'last' ? c.p.fg : c.p.on, ax) +
          text(rb, c.side === 'last' ? c.p.on : c.p.fg, bbx),
        [0, Math.min(top, ra.y0, rb.y0), wa + wb + gap + 2 * px, Math.max(bot, ra.y1, rb.y1)],
      ];
    },
  },
  {
    id: 'word',
    name: '纯文字',
    fl: grp('sans', 'wide', 'serif', 'script'),
    fc: ALLC,
    ok: () => 1,
    keys: 'fg',
    lines: 1,
    opts: [],
    draw(c) {
      const r = name1(c);
      return [text(r, c.p.fg), bx(r)];
    },
  },
  {
    id: 'icon',
    name: '图标 + 文字',
    fl: grp('sans', 'wide', 'serif'),
    fc: ALLC,
    ok: () => 1,
    keys: 'fg,ac,on',
    icon: 1,
    lines: 1,
    opts: [
      [
        'lay',
        '排列',
        [
          ['h', '左右'],
          ['v', '上下'],
        ],
      ],
      [
        'base',
        '图标样式',
        [
          ['none', '线条'],
          ['color', '彩色线条'],
          ['fill', '带底座'],
        ],
      ],
    ],
    draw(c) {
      const r = name1(c, c.lay === 'v'),
        H = cap(c.f),
        w = r.x1 - r.x0,
        fill = c.base === 'fill',
        S =
          r.two && c.lay === 'h'
            ? (r.y1 - r.y0) * (fill ? 1.05 : 0.92)
            : H * (c.lay === 'h' ? (fill ? 1.75 : 1.4) : fill ? 2.5 : 2.1),
        gap = H * (c.lay === 'h' ? (r.two ? 0.55 : 0.38) : 0.5);
      const X = c.lay === 'h' ? 0 : w / 2 - S / 2,
        Y = c.lay === 'h' ? r.mid - S / 2 : Math.min(-H, r.y0) - gap - S,
        k = ((fill ? 0.62 : 1) * S) / 24,
        o = (S - k * 24) / 2;
      const col = fill ? c.p.on : c.base === 'color' ? c.p.ac : c.p.fg,
        tx = c.lay === 'h' ? S + gap - r.x0 : -r.x0;
      return [
        (fill ? rect(X, Y, S, S, c.p.ac, S * 0.24) : '') +
          `<g transform="translate(${n2(X + o)} ${n2(Y + o)}) scale(${n2(k)})" fill="none" color="${col}" stroke="${col}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">${c.icon}</g>` +
          text(r, c.p.fg, tx),
        c.lay === 'h'
          ? [0, Math.min(Y, r.y0), S + gap + w, Math.max(Y + S, r.y1)]
          : [Math.min(0, X), Y, Math.max(w, X + S), r.y1],
      ];
    },
  },
  {
    id: 'badge',
    name: '首字母徽标',
    fl: grp('sans', 'serif'),
    fc: ALLC,
    ok: () => 1,
    keys: 'ac,on',
    noText: 1,
    opts: [
      [
        'shape',
        '形状',
        [
          ['round', '圆角方形'],
          ['circle', '圆形'],
          ['square', '直角'],
          ['drop', '水滴'],
        ],
      ],
      [
        'n',
        '字数',
        [
          ['1', '一个字'],
          ['2', '两个字'],
        ],
      ],
    ],
    draw(c) {
      const r = run(c.f, toVisual(initials(c.L, +c.n)), -0.05),
        w = r.x1 - r.x0,
        h = r.y1 - r.y0,
        S = Math.max(h * 2.05, w * (c.shape === 'circle' ? 1.65 : 1.5), cap(c.f) * 1.9);
      const q = S / 2;
      const drop = `<path fill="${c.p.ac}" d="M${n2(q)} 0A${n2(q)} ${n2(q)} 0 0 0 0 ${n2(q)}A${n2(q)} ${n2(q)} 0 0 0 ${n2(q)} ${n2(S)}H${n2(S)}V${n2(q)}A${n2(q)} ${n2(q)} 0 0 0 ${n2(q)} 0Z"/>`;
      return [
        (c.shape === 'drop'
          ? drop
          : rect(
              0,
              0,
              S,
              S,
              c.p.ac,
              c.shape === 'round' ? S * 0.25 : c.shape === 'circle' ? q : 0,
            )) + text(r, c.p.on, q - (r.x0 + r.x1) / 2, q - (r.y0 + r.y1) / 2),
        [0, 0, S, S],
      ];
    },
  },
  {
    id: 'accent',
    name: '文字加点缀',
    fl: SANS,
    fc: ALLC,
    ok: () => 1,
    keys: 'fg,ac',
    lines: 1,
    opts: [
      [
        'kind',
        '点缀',
        [
          ['dot', '句末圆点'],
          ['under', '下划线'],
          ['letter', '一个字换色'],
          ['top', '右上圆点'],
        ],
      ],
    ],
    draw(c) {
      const r = name1(c),
        H = cap(c.f),
        b = bx(r),
        q = H * 0.14;
      if (c.kind === 'dot') {
        const x = r.end[0] + (H * 0.09 + q) * (c.rtl ? -1 : 1),
          y = r.end[1];
        return [
          text(r, c.p.fg) + circ(x, y - q, q, c.p.ac),
          [Math.min(b[0], x - q), b[1], Math.max(b[2], x + q), Math.max(b[3], y)],
        ];
      }
      if (c.kind === 'top') {
        const x =
            Math.max(...r.gl.filter((g) => !g.y && !g.q.empty).map((g) => g.x1)) + H * 0.08 + q,
          y = Math.min(r.y0, -H * (r.two ? c.z[0] : 1)) + q;
        return [text(r, c.p.fg) + circ(x, y, q, c.p.ac), [b[0], b[1], Math.max(b[2], x + q), b[3]]];
      }
      if (c.kind === 'under') {
        const y = Math.max(0, r.y1) + H * 0.16;
        return [
          text(r, c.p.fg) + rect(r.x0, y, r.x1 - r.x0, H * 0.15, c.p.ac),
          [b[0], b[1], b[2], y + H * 0.15],
        ];
      }
      // 翻转以后换色的还是同一个字
      const order = [...r.gl].sort((g, h) => (g.y || 0) - (h.y || 0) || g.n - h.n);
      let i = Math.floor(order.length / 2);
      while (order[i].q.empty) i++;
      return [
        text({ gl: r.gl.filter((g) => g !== order[i]) }, c.p.fg) + text({ gl: [order[i]] }, c.p.ac),
        b,
      ];
    },
  },
  {
    id: 'frame',
    name: '线框文字',
    fl: [
      'jost-500',
      'archivo-800',
      'outfit-700',
      'bebas-neue-400',
      'montserrat-800',
      'space-grotesk-700',
      'playfair-display-700',
    ],
    fc: ALLC,
    split: 1,
    ok: () => 1,
    keys: 'fg',
    lines: 1,
    opts: [
      [
        'kind',
        '框型',
        [
          ['line', '单行框'],
          ['two', '两行堆叠'],
          ['pill', '胶囊分隔'],
        ],
      ],
      [
        'sw',
        '线条',
        [
          ['thin', '细'],
          ['bold', '粗'],
        ],
      ],
    ],
    draw(c) {
      const H = cap(c.f),
        sw = H * (c.sw === 'bold' ? 0.13 : 0.06),
        fr = (x, y, w, h, r = 0) =>
          rect(x, y, w, h, 'none', r, ` stroke="${c.p.fg}" stroke-width="${n2(sw)}"`),
        o = sw / 2;
      if (c.kind === 'line' || !two(c.t)) {
        const r = name1(c, 1),
          p = H * 0.75,
          y0 = Math.min(-H, r.y0) - p,
          y1 = Math.max(0, r.y1) + p;
        return [
          text(r, c.p.fg) + fr(r.x0 - p * 1.15, y0, r.x1 - r.x0 + p * 2.3, y1 - y0),
          [r.x0 - p * 1.15 - o, y0 - o, r.x1 + p * 1.15 + o, y1 + o],
        ];
      }
      const [a, b] = halves(c, c.kind === 'two'),
        [za, zb] = sizes(c, c.kind === 'two');
      if (c.kind === 'pill') {
        const ra = run(c.f, a, c.track, za),
          rb = run(c.f, b, c.track, zb),
          p = H * 0.62,
          y0 = Math.min(-H, ra.y0, rb.y0) - p,
          y1 = Math.max(0, ra.y1, rb.y1) + p,
          h = y1 - y0,
          wa = ra.x1 - ra.x0,
          wb = rb.x1 - rb.x0,
          e = p * 1.35,
          m = e + wa + p,
          W = m + p + wb + e,
          // 小的那段在格子里上下居中
          lift = (z) => (-H * (1 - z)) / 2;
        return [
          fr(0, y0, W, h, h / 2) +
            rect(m - o, y0, sw, h, c.p.fg) +
            text(ra, c.p.fg, e - ra.x0, lift(za)) +
            text(rb, c.p.fg, m + p - rb.x0, lift(zb)),
          [-o, y0 - o, W + o, y1 + o],
        ];
      }
      // 两行差得不多时先拉成一样宽，再各自乘上字号
      const fit = [a, b].map((t) => run(c.f, t, c.track)).map((r) => r.x1 - r.x0),
        q = fit[0] / fit[1],
        near = q > 0.55 && q < 1.8,
        ra = run(c.f, a, c.track, za * (near && q < 1 ? 1 / q : 1)),
        rb = run(c.f, b, c.track, zb * (near && q > 1 ? q : 1)),
        W = Math.max(ra.x1 - ra.x0, rb.x1 - rb.x0);
      const p = H * 0.42,
        dy = Math.max(0, ra.y1) + H * 0.24 - rb.y0;
      const x0 = -p,
        y0 = ra.y0 - p,
        y1 = dy + Math.max(0, rb.y1) + p;
      return [
        text(ra, c.p.fg, -ra.x0) + text(rb, c.p.fg, -rb.x0, dy) + fr(x0, y0, W + 2 * p, y1 - y0),
        [x0 - o, y0 - o, W + p + o, y1 + o],
      ];
    },
  },
  {
    id: 'code',
    name: '代码符号风',
    fl: grp('mono'),
    fc: ['noto-sans-sc-900'],
    ok: () => 1,
    keys: 'fg,ac',
    sym: 'jetbrains-mono-700',
    opts: [
      [
        'kind',
        '符号',
        [
          ['tag', '标签 </>'],
          ['bracket', '方括号'],
          ['path', '路径 ~/'],
          ['prompt', '命令行'],
        ],
      ],
    ],
    draw(c) {
      const L = { tag: '<', bracket: '[', path: '~/', prompt: '$' }[c.kind],
        Rr = { tag: '/>', bracket: ']', path: '', prompt: '' }[c.kind],
        t = run(c.f, c.t, c.track),
        l = run('jetbrains-mono-700', L, -0.06, 1, 'still'),
        g = 9,
        H = cap(c.f);
      let x = l.x1 - l.x0 + (c.kind === 'prompt' ? 32 : g),
        s = text(l, c.p.ac, -l.x0) + text(t, c.p.fg, x - t.x0);
      x += t.x1 - t.x0;
      let y0 = Math.min(l.y0, t.y0),
        y1 = Math.max(l.y1, t.y1);
      if (Rr) {
        const r = run('jetbrains-mono-700', Rr, -0.06, 1, 'still');
        x += g;
        s += text(r, c.p.ac, x - r.x0);
        x += r.x1 - r.x0;
      }
      if (c.kind === 'prompt') {
        s += rect(x + g, -H * 1.12, H * 0.62, H * 1.3, c.p.ac);
        x += g + H * 0.62;
        y0 = Math.min(y0, -H * 1.12);
        y1 = Math.max(y1, H * 0.18);
      }
      return [s, [0, y0, x, y1]];
    },
  },
  {
    id: 'swap',
    name: '字母换图形',
    fl: ROUND,
    fc: [],
    ok: (t) => !CJK.test(t) && /[oa]/i.test(t) && len(t) > 1,
    keys: 'fg,ac',
    lines: 1,
    why: '名字里要有字母 O 或 A',
    opts: [
      [
        'kind',
        '图形',
        [
          ['solid', '实心圆'],
          ['half', '双色圆'],
          ['target', '圆环圆点'],
          ['moon', '月牙'],
        ],
      ],
    ],
    draw(c) {
      const t = /o/i.test(c.t) ? c.t : up(c.t),
        r = name1({ ...c, t }),
        rest = [];
      let s = '';
      for (const g of r.gl) {
        const w = g.x1 - g.x0,
          h = g.y1 - g.y0,
          x = (g.x0 + g.x1) / 2,
          y = (g.y0 + g.y1) / 2,
          q = Math.min(w, h) / 2;
        if (/o/i.test(g.ch)) {
          const T = n2(y - q),
            B = n2(y + q),
            X = n2(x),
            Q = n2(q);
          s +=
            c.kind === 'half'
              ? `<path fill="${c.p.fg}" d="M${X} ${T}A${Q} ${Q} 0 0 0 ${X} ${B}Z"/><path fill="${c.p.ac}" d="M${X} ${T}A${Q} ${Q} 0 0 1 ${X} ${B}Z"/>`
              : c.kind === 'target'
                ? `<circle cx="${X}" cy="${n2(y)}" r="${n2(q * 0.84)}" fill="none" stroke="${c.p.fg}" stroke-width="${n2(q * 0.32)}"/>` +
                  circ(x, y, q * 0.36, c.p.ac)
                : c.kind === 'moon'
                  ? circ(x, y, q, c.p.fg) +
                    `<path fill="${c.mono ? '#000' : c.p.ac}" d="M${n2(x + q * 0.35)} ${n2(y - q * 0.937)}A${Q} ${Q} 0 1 0 ${n2(x + q * 0.35)} ${n2(y + q * 0.937)}A${n2(q * 0.98)} ${n2(q * 0.98)} 0 0 1 ${n2(x + q * 0.35)} ${n2(y - q * 0.937)}Z"/>`
                  : circ(x, y, q, c.p.ac);
        } else if (g.ch === 'A')
          s += poly(
            [
              [x, upended() ? g.y1 : g.y0],
              [g.x1, upended() ? g.y0 : g.y || 0],
              [g.x0, upended() ? g.y0 : g.y || 0],
            ],
            c.p.ac,
          );
        else rest.push(g);
      }
      return [(rest.length ? text({ gl: rest }, c.p.fg) : '') + s, bx(r)];
    },
  },
  {
    id: 'tiles',
    name: '逐字方格',
    fl: HEAVY,
    fc: ALLC,
    ok: (t) => len(t) > 1 && len(t) <= 6,
    keys: 'bg,fg,ac,on',
    why: '名字要在 6 个字以内',
    noTrack: 1,
    cs: 'upper',
    opts: [
      [
        'shape',
        '格子',
        [
          ['square', '方格'],
          ['round', '圆角'],
          ['circle', '圆形'],
        ],
      ],
      [
        'col',
        '颜色',
        [
          ['one', '单色'],
          ['alt', '两色交替'],
        ],
      ],
    ],
    draw(c) {
      const r = run(c.f, c.t.replace(/\s/g, ''), 0, 1, 'each'),
        H = cap(c.f),
        S = Math.max(
          H * 1.8,
          Math.max(...r.gl.map((g) => g.x1 - g.x0)) * 1.35,
          (r.y1 - r.y0) * 1.4,
        ),
        gap = c.shape === 'circle' ? 0 : S * 0.08,
        my = (r.y0 + r.y1) / 2;
      return [
        r.gl
          .map((g, i) => {
            const x = i * (S + gap),
              alt = c.col === 'alt' && i % 2;
            return (
              rect(
                x,
                my - S / 2,
                S,
                S,
                alt ? c.p.ac : c.p.fg,
                c.shape === 'circle' ? S / 2 : c.shape === 'round' ? S * 0.22 : 0,
              ) + text({ gl: [g] }, alt ? c.p.on : c.p.bg, x + S / 2 - (g.x0 + g.x1) / 2)
            );
          })
          .join(''),
        [0, my - S / 2, r.gl.length * (S + gap) - gap, my + S / 2],
      ];
    },
  },
  {
    id: 'weight',
    name: '粗细对比',
    fl: ['outfit-800', 'montserrat-800', 'jost-700'],
    fc: ['noto-sans-sc-900'],
    thin: {
      'outfit-800': 'outfit-200',
      'montserrat-800': 'montserrat-200',
      'jost-700': 'jost-300',
      'noto-sans-sc-900': 'noto-sans-sc-300',
    },
    split: 1,
    ok: two,
    keys: 'fg',
    opts: [
      [
        'order',
        '顺序',
        [
          ['bold', '先粗后细'],
          ['thin', '先细后粗'],
        ],
      ],
    ],
    draw(c) {
      c = flip(c, 'order', 'bold', 'thin');
      const [a, b] = halves(c),
        [za, zb] = sizes(c),
        th = c.th,
        ra = run(c.order === 'bold' ? c.f : th, a, c.track, za),
        rb = run(c.order === 'bold' ? th : c.f, b, c.track, zb),
        x = ra.x1 - ra.x0 + (spaced(c) ? 26 : 5 + c.track * 40);
      return [
        text(ra, c.p.fg, -ra.x0) + text(rb, c.p.fg, x - rb.x0),
        [0, Math.min(ra.y0, rb.y0), x + rb.x1 - rb.x0, Math.max(ra.y1, rb.y1)],
      ];
    },
  },
  {
    id: 'split',
    name: '双色分割',
    fl: HEAVY,
    fc: HC,
    ok: two,
    keys: 'bg,fg,ac,on',
    lines: 1,
    opts: [
      [
        'dir',
        '方向',
        [
          ['v', '左右'],
          ['h', '上下'],
          ['d', '斜向'],
        ],
      ],
    ],
    draw(c) {
      const r = name1(c, 1),
        H = cap(c.f),
        p = H * 0.5,
        px = H * 0.6,
        x0 = r.x0 - px,
        x1 = r.x1 + px,
        y0 = r.y0 - p,
        y1 = r.y1 + p,
        m = (x0 + x1) / 2,
        n = c.dir === 'h' ? (r.y0 + r.y1) / 2 : 0,
        s = c.dir === 'd' ? (y1 - y0) * 0.3 : 0;
      const B =
        c.dir === 'h'
          ? [
              [x0, n],
              [x1, n],
              [x1, y1],
              [x0, y1],
            ]
          : [
              [m + s, y0],
              [x1, y0],
              [x1, y1],
              [m - s, y1],
            ];
      return [
        poly(
          [
            [x0, y0],
            [x1, y0],
            [x1, y1],
            [x0, y1],
          ],
          c.p.fg,
        ) +
          text(r, c.p.bg) +
          poly(B, c.p.ac) +
          clip(pd(B), text(r, c.p.on)),
        [x0, y0, x1, y1],
      ];
    },
  },
  {
    id: 'slice',
    name: '切割错位',
    fl: HEAVY.concat('rubik-700', 'bebas-neue-400'),
    fc: HC,
    ok: two,
    keys: 'fg',
    cs: 'upper',
    opts: [
      [
        'kind',
        '切法',
        [
          ['shift', '切开错位'],
          ['gap', '一道缝'],
          ['diag', '斜切'],
        ],
      ],
    ],
    draw(c) {
      const r = run(c.f, c.t, c.track),
        H = cap(c.f),
        a = r.x0 - 5,
        b = r.x1 + 5,
        t = r.y0 - 5,
        d = r.y1 + 5,
        g = H * 0.035,
        k = c.kind === 'diag' ? H * 0.2 : 0,
        dx = c.kind === 'shift' ? H * 0.13 : c.kind === 'diag' ? H * 0.06 : 0;
      // 刀口两侧各看一条线：刀口处有笔画、往里 T 就没了的，是会剩下的细条
      const bot = CJK.test(c.t) ? r.y1 : Math.max(0, Math.min(r.y1, H * 0.06)),
        sl = (-2 * k) / (b - a),
        xm = (a + b) / 2,
        T = H * 0.1,
        key = [c.kind, c.t, c.track, turned].join('|'),
        memo = (loaded[c.f]._cut ||= {});
      const slivers = (y) =>
        [
          [y - g, -T],
          [y + g, T],
        ].map(([e, d]) =>
          minus(ink(r, e - d * 0.12, sl, xm), ink(r, e + d, sl, xm)).filter(
            ([l, q]) => q - l > H * 0.06,
          ),
        );
      const m = (memo[key] ??= (() => {
        let best = 1e9,
          at = 0;
        for (let i = 0; i <= 40; i++) {
          const q = 0.5 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.011,
            y = r.y0 + (bot - r.y0) * q,
            w =
              slivers(y)
                .flat()
                .reduce((n, [l, q]) => n + q - l, 0) +
              Math.abs(q - 0.5) * H * 2.5;
          if (w < best) (best = w), (at = y);
        }
        return at;
      })());
      // 躲不开的细条直接从刀口里挖掉
      const [up, low] = slivers(m),
        Y = (x, e) => e + sl * (x - xm),
        edge = (list, e, d) => [
          [a, Y(a, e)],
          ...list.flatMap(([l, q]) => [
            [l, Y(l, e)],
            [l, Y(l, e + d)],
            [q, Y(q, e + d)],
            [q, Y(q, e)],
          ]),
          [b, Y(b, e)],
        ];
      return [
        clip(pd([[b, t], [a, t], ...edge(up, m - g, -T)]), text(r, c.p.fg)) +
          `<g transform="translate(${n2(dx)} 0)">` +
          clip(pd([[b, d], [a, d], ...edge(low, m + g, T)]), text(r, c.p.fg)) +
          '</g>',
        [r.x0, r.y0, r.x1 + dx, r.y1],
      ];
    },
  },
  {
    id: 'overlap',
    name: '叠色字母',
    fl: ROUND.concat('fredoka-600', 'rubik-700', 'archivo-800'),
    fc: HC,
    ok: two,
    keys: 'c1,c2,c3',
    tri: 1,
    noTrack: 1,
    opts: [
      [
        'ov',
        '重叠',
        [
          ['.13', '少一点'],
          ['.22', '多一点'],
        ],
      ],
    ],
    draw(c) {
      const ends = new Set();
      let cnt = 0;
      const words = c.t.split(/\s+/);
      if (mirrored()) words.reverse();
      for (const w of words) ends.add((cnt += [...w].length) - 1); // 单词之间留空，不叠
      const r = run(c.f, c.t.replace(/\s/g, '')),
        H = cap(c.f),
        col = [c.p.c1, c.p.c2, c.p.c3],
        dark = isDark(c.p.bg);
      let x = 0,
        s = '',
        pd0 = '',
        pc;
      r.gl.forEach((g, i) => {
        const dx = x - g.x0,
          d = dOf(g, dx),
          cc = col[i % 3];
        s += `<path fill="${cc}" d="${d}"/>`;
        if (pd0 && !ends.has(i - 1))
          s += clip(pd0, `<path fill="${c.mono ? '#000' : mix(pc, cc, dark)}" d="${d}"/>`);
        pd0 = d;
        pc = cc;
        const w = g.x1 - g.x0,
          nx = r.gl[i + 1];
        x +=
          w -
          (nx && ends.has(i)
            ? H * -0.3
            : nx
              ? Math.min(H * +c.ov, w * 0.36, (nx.x1 - nx.x0) * 0.36)
              : 0);
      });
      return [s, [0, r.y0, x, r.y1]];
    },
  },
  {
    id: 'pixel',
    name: '像素字',
    fl: grp('pixel'),
    fc: grp('cjkpixel'),
    ok: () => 1,
    keys: 'fg,ac',
    lines: 1,
    opts: [
      [
        'cur',
        '光标',
        [
          ['none', '无'],
          ['under', '下划线'],
          ['block', '方块'],
        ],
      ],
    ],
    draw(c) {
      const r = name1(c),
        H = cap(c.f),
        b = bx(r);
      if (c.cur === 'none') return [text(r, c.p.fg), b];
      const w = H * 0.7,
        x = c.rtl ? r.end[0] - H * 0.2 - w : r.end[0] + H * 0.2,
        y = r.end[1],
        h = c.cur === 'under' ? H * 0.16 : H;
      return [
        text(r, c.p.fg) + rect(x, y - h, w, h, c.p.ac),
        [Math.min(b[0], x), b[1], Math.max(b[2], x + w), Math.max(y, b[3])],
      ];
    },
  },
  {
    id: 'stack',
    name: '堆叠方阵',
    fl: HEAVY.concat('rubik-700', 'space-grotesk-700'),
    fc: ALLC,
    ok: (t) =>
      len(t) >= 4 &&
      len(t) <= 12 &&
      !((CJK.test(t) && /[A-Za-z]/.test(t)) || (isRtl(t) && /[A-Za-z0-9]/.test(t))),
    keys: 'fg,ac,on',
    why: '名字要在 4 到 12 个字之间，不能中英混排',
    cs: 'upper',
    noTrack: 1,
    opts: [
      [
        'base',
        '底块',
        [
          ['none', '无'],
          ['fill', '有'],
        ],
      ],
      [
        'col',
        '颜色',
        [
          ['one', '单色'],
          ['alt', '逐行换色'],
        ],
      ],
    ],
    draw(c) {
      const r = run(c.f, c.L.replace(/\s/g, ''), 0, 1, 'each'),
        n = r.gl.length,
        H = cap(c.f),
        fill = c.base === 'fill';
      let N = 2,
        best = 1e9;
      for (let k = 2; k <= 6; k++) {
        const rows = Math.ceil(n / k);
        if (rows < 2) continue;
        const v = (rows * k - n) * 2 + Math.abs(k - rows * 1.1);
        if (v < best) (best = v), (N = k);
      }
      const W = Math.max(...r.gl.map((g) => g.x1 - g.x0)) * 1.1,
        L = Math.max(H, r.y1 - r.y0) * 1.2,
        rows = Math.ceil(n / N),
        p = fill ? H * 0.4 : 0;
      let s = '';
      r.gl.forEach((g, i) => {
        const y = Math.floor(i / N),
          alt = c.col === 'alt' && y % 2;
        s += text(
          { gl: [g] },
          fill ? (alt ? second(c) : c.p.on) : alt ? c.p.ac : c.p.fg,
          ((c.rtl ? N - 1 - (i % N) : i % N) + 0.5) * W - (g.x0 + g.x1) / 2,
          y * L,
        );
      });
      const b = [-p, r.y0 - p, N * W + p, (rows - 1) * L + r.y1 + p];
      return [(fill ? rect(b[0], b[1], b[2] - b[0], b[3] - b[1], c.p.ac) : '') + s, b];
    },
  },
  {
    id: 'combo',
    name: '徽标 + 名字',
    fl: grp('sans', 'serif'),
    fc: ALLC,
    ok: two,
    keys: 'fg,ac,on',
    lines: 1,
    opts: [
      [
        'shape',
        '徽标形状',
        [
          ['round', '圆角方形'],
          ['circle', '圆形'],
          ['square', '直角'],
          ['drop', '水滴'],
        ],
      ],
      [
        'n',
        '徽标字数',
        [
          ['1', '一个字'],
          ['2', '两个字'],
        ],
      ],
    ],
    draw(c) {
      const r = name1(c),
        H = cap(c.f),
        [b, bb] = STYLES.badge.draw(c),
        S = r.two ? (r.y1 - r.y0) * 1.05 : H * 1.95,
        k = S / bb[2],
        y = r.mid - S / 2,
        x = S + H * (r.two ? 0.55 : 0.42);
      return [
        `<g transform="translate(0 ${n2(y)}) scale(${k.toFixed(4)})">${b}</g>` +
          text(r, c.p.fg, x - r.x0),
        [0, Math.min(y, r.y0), x + r.x1 - r.x0, Math.max(y + S, r.y1)],
      ];
    },
  },
  {
    id: 'pattern',
    name: '名字生成图案',
    fl: SANS,
    fc: ALLC,
    ok: () => 1,
    keys: 'fg,ac',
    lines: 1,
    opts: [
      [
        'kind',
        '图案',
        [
          ['sq', '方格'],
          ['dot', '圆点'],
          ['arc', '扇形'],
        ],
      ],
      [
        'v',
        '换一个图案',
        [
          ['1', '图案 1'],
          ['2', '图案 2'],
          ['3', '图案 3'],
          ['4', '图案 4'],
        ],
      ],
      [
        'txt',
        '名字',
        [
          ['yes', '显示'],
          ['no', '只要图案'],
        ],
      ],
    ],
    draw(c) {
      const r = name1(c),
        H = cap(c.f),
        solo = c.txt === 'no',
        S = solo ? H * 3 : r.two ? (r.y1 - r.y0) * 1.08 : H * 2.1,
        y0 = r.mid - S / 2,
        x = S + H * (r.two ? 0.55 : 0.42);
      const [m, half] = pattern(c.t.toLowerCase() + '#' + c.v, c.kind),
        u = S / m;
      let A = '',
        B = '';
      half.forEach((q) => {
        for (const [cx, fl] of q.x === m - 1 - q.x
          ? [[q.x, 0]]
          : [
              [q.x, 0],
              [m - 1 - q.x, 1],
            ]) {
          const X = cx * u,
            Y = y0 + q.y * u;
          let d;
          if (c.kind === 'sq') d = `M${n2(X)} ${n2(Y)}H${n2(X + u)}V${n2(Y + u)}H${n2(X)}Z`;
          else if (c.kind === 'dot') {
            const R = u * 0.43;
            d = `M${n2(X + u / 2 - R)} ${n2(Y + u / 2)}a${n2(R)} ${n2(R)} 0 1 0 ${n2(2 * R)} 0a${n2(R)} ${n2(R)} 0 1 0 ${n2(-2 * R)} 0Z`;
          } else {
            const rot = fl ? [1, 0, 3, 2][q.rot] : q.rot,
              P = [
                [X, Y],
                [X + u, Y],
                [X + u, Y + u],
                [X, Y + u],
              ],
              o = P[rot],
              a = P[(rot + 1) % 4],
              b = P[(rot + 3) % 4];
            d = `M${o.map(n2).join(' ')}L${a.map(n2).join(' ')}A${n2(u)} ${n2(u)} 0 0 1 ${b.map(n2).join(' ')}Z`;
          }
          if (q.alt) B += d;
          else A += d;
        }
      });
      const g =
        (A ? `<path fill="${c.p.fg}" d="${A}"/>` : '') +
        (B ? `<path fill="${c.p.ac}" d="${B}"/>` : '');
      return solo
        ? [g, [0, y0, S, y0 + S]]
        : [
            g + text(r, c.p.fg, x - r.x0),
            [0, Math.min(y0, r.y0), x + r.x1 - r.x0, Math.max(y0 + S, r.y1)],
          ];
    },
  },
  {
    id: 'stripe',
    name: '条纹字',
    fl: HEAVY.concat('rubik-700', 'bebas-neue-400'),
    fc: HC,
    ok: two,
    keys: 'fg',
    cs: 'upper',
    lines: 1,
    opts: [
      [
        'dir',
        '方向',
        [
          ['h', '横条'],
          ['d', '斜条'],
        ],
      ],
      [
        'n',
        '疏密',
        [
          ['7', '细密'],
          ['5', '粗疏'],
        ],
      ],
    ],
    draw(c) {
      const r = name1(c),
        h = r.y1 - r.y0,
        n = +c.n * (r.two ? 2 : 1),
        g = h / (n * 2.6 + n - 1),
        t = g * 2.6;
      let d = '';
      if (c.dir === 'h')
        for (let i = 0; i < n; i++) {
          const y = r.y0 + i * (t + g);
          d += pd([
            [r.x0 - 1, y],
            [r.x1 + 1, y],
            [r.x1 + 1, y + t],
            [r.x0 - 1, y + t],
          ]);
        }
      else
        for (let x = r.x0 - h; x < r.x1 + h; x += (t + g) * 1.1)
          d += pd([
            [x + h * 0.5, r.y0],
            [x + h * 0.5 + t * 1.1, r.y0],
            [x + t * 1.1, r.y1],
            [x, r.y1],
          ]);
      return [clip(d, text(r, c.p.fg)), bx(r)];
    },
  },
  {
    id: 'hop',
    name: '跳动基线',
    fl: ROUND.concat('fredoka-600', 'rubik-700', 'archivo-800'),
    fc: ALLC,
    ok: (t) => len(t) >= 3,
    keys: 'fg',
    why: '名字至少要 3 个字',
    opts: [
      [
        'kind',
        '跳法',
        [
          ['updown', '一上一下'],
          ['arch', '拱形'],
          ['tilt', '左右歪'],
        ],
      ],
    ],
    draw(c) {
      const r = run(c.f, c.t, Math.max(c.track, 0.01)),
        H = cap(c.f),
        v = r.gl.filter((g) => !g.q.empty),
        n = v.length;
      let s = '',
        B = [1e9, 1e9, -1e9, -1e9];
      v.forEach((g, i) => {
        const u = n > 1 ? (i / (n - 1)) * 2 - 1 : 0,
          dy =
            c.kind === 'updown'
              ? (i % 2 ? -1 : 1) * H * 0.1
              : c.kind === 'arch'
                ? -(1 - u * u) * H * 0.38
                : 0,
          a = c.kind === 'tilt' ? (i % 2 ? 7 : -8) : c.kind === 'arch' ? u * 9 : 0,
          x = (g.x0 + g.x1) / 2,
          y = -H / 2,
          q = (a * Math.PI) / 180;
        s += `<path transform="translate(0 ${n2(dy)}) rotate(${n2(a)} ${n2(x)} ${n2(y)})" d="${dOf(g)}"/>`;
        for (const [X, Y] of [
          [g.x0, g.y0],
          [g.x1, g.y0],
          [g.x1, g.y1],
          [g.x0, g.y1],
        ]) {
          const px = x + (X - x) * Math.cos(q) - (Y - y) * Math.sin(q),
            py = y + (X - x) * Math.sin(q) + (Y - y) * Math.cos(q) + dy;
          B = [Math.min(B[0], px), Math.min(B[1], py), Math.max(B[2], px), Math.max(B[3], py)];
        }
      });
      return [`<g fill="${c.p.fg}">${s}</g>`, B];
    },
  },
  {
    id: 'shadow',
    name: '硬投影',
    fl: HEAVY.concat('fredoka-600', 'rubik-700'),
    fc: HC,
    ok: () => 1,
    keys: 'fg,ac,on',
    lines: 1,
    mono: (o) => (o.kind === 'text' ? { fg: '#000', ac: '#fff' } : { ac: '#000', on: '#fff' }),
    opts: [
      [
        'kind',
        '投影',
        [
          ['box', '方框'],
          ['text', '文字'],
          ['pill', '胶囊'],
        ],
      ],
    ],
    draw(c) {
      const r = name1(c.kind === 'text' ? { ...c, track: Math.max(c.track, 0.01) } : c, 1),
        H = cap(c.f),
        k = H * 0.16;
      if (c.kind === 'text') {
        const id = 's' + uid++,
          d = r.gl.map((g) => dOf(g)).join(''),
          N = 16;
        return [
          `<defs><path id="${id}" d="${d}"/></defs><g fill="${c.p.ac}">${Array.from({ length: N }, (_, i) => `<use href="#${id}" x="${n2((k * (N - i)) / N)}" y="${n2((k * (N - i)) / N)}"/>`).join('')}</g><path fill="${c.p.fg}" d="${d}"/>`,
          [r.x0, r.y0, r.x1 + k, r.y1 + k],
        ];
      }
      const p = H * 0.42,
        pill = c.kind === 'pill',
        y0 = Math.min(-H, r.y0) - p,
        y1 = Math.max(0, r.y1) + p,
        h = y1 - y0,
        px = pill ? h * 0.38 : H * 0.5,
        x0 = r.x0 - px,
        w = r.x1 - r.x0 + 2 * px,
        sw = H * 0.085,
        R0 = pill ? h / 2 : 0,
        o = sw / 2;
      return [
        rect(x0 + k - o, y0 + k - o, w + sw, h + sw, c.p.fg, R0 && R0 + o) +
          rect(x0, y0, w, h, c.p.ac, R0, ` stroke="${c.p.fg}" stroke-width="${n2(sw)}"`) +
          text(r, c.p.on),
        [x0 - o, y0 - o, x0 + w + k + o, y1 + k + o],
      ];
    },
  },
  {
    id: 'ring',
    name: '环形文字',
    fl: [
      'archivo-800',
      'montserrat-800',
      'outfit-700',
      'jost-500',
      'space-grotesk-700',
      'bebas-neue-400',
    ],
    fc: ALLC,
    ok: (t) => len(t) >= 3,
    keys: 'fg,ac',
    why: '名字至少要 3 个字',
    cs: 'upper',
    noTrack: 1,
    icon: 1,
    sq: 1,
    opts: [
      [
        'mid',
        '中间',
        [
          ['icon', '图标'],
          ['letter', '首字母'],
          ['none', '留空'],
        ],
      ],
      [
        'dot',
        '间隔点',
        [
          ['yes', '有'],
          ['no', '无'],
        ],
      ],
    ],
    draw(c) {
      const r = run(c.f, c.t, 0.1),
        H = cap(c.f),
        w = r.x1 - r.x0,
        gap = H * 1.5,
        Rm = H * 2.7,
        k = Math.max(1, Math.round((2 * Math.PI * Rm) / (w + gap))),
        Q = Math.max(Rm, (k * (w + gap)) / 2 / Math.PI),
        st = (2 * Math.PI) / k,
        sc = st / (w + gap);
      let s = '';
      for (let j = 0; j < k; j++) {
        for (const g of r.gl)
          if (!g.q.empty) {
            const m = (g.x0 + g.x1) / 2,
              a = j * st + (m - r.x0 - w / 2) * sc;
            s += `<path transform="translate(${n2(Q * Math.sin(a))} ${n2(-Q * Math.cos(a))}) rotate(${n2((a * 180) / Math.PI)})" d="${dOf(g, -m)}"/>`;
          }
      }
      s = `<g fill="${c.p.fg}">${s}</g>`;
      if (c.dot === 'yes')
        for (let j = 0; j < k; j++) {
          const a = (j + 0.5) * st,
            q = Q + H * 0.5;
          s += circ(q * Math.sin(a), -q * Math.cos(a), H * 0.13, c.p.ac);
        }
      if (c.mid === 'icon') {
        const z = (Q * 0.95) / 24;
        s += `<g transform="translate(${n2(-12 * z)} ${n2(-12 * z)}) scale(${n2(z)})" fill="none" color="${c.p.ac}" stroke="${c.p.ac}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${c.icon}</g>`;
      }
      if (c.mid === 'letter') {
        const t0 = run(c.f, initials(c.L, 1)),
          z = Math.min((Q * 0.85) / (t0.y1 - t0.y0), (Q * 0.95) / (t0.x1 - t0.x0)),
          t = run(c.f, initials(c.L, 1), 0, z);
        s += text(t, c.p.ac, -(t.x0 + t.x1) / 2, -(t.y0 + t.y1) / 2);
      }
      const e = Q + H * 1.06;
      return [s, [-e, -e, e, e]];
    },
  },
  {
    id: 'crop',
    name: '贴边裁切',
    fl: [
      'archivo-800',
      'montserrat-800',
      'outfit-700',
      'poppins-700',
      'rubik-700',
      'bebas-neue-400',
    ],
    fc: ['noto-sans-sc-900', 'zcool-qingke'],
    ok: two,
    keys: 'ac,on',
    cs: 'upper',
    opts: [
      [
        'kind',
        '切哪边',
        [
          ['bottom', '底部'],
          ['top', '顶部'],
          ['side', '左右'],
        ],
      ],
    ],
    draw(c) {
      const r = run(c.f, c.t, c.track),
        h = r.y1 - r.y0,
        k = h * 0.13,
        p = h * 0.3,
        side = c.kind === 'side',
        e = h * 0.1;
      const x0 = side ? r.x0 + e : r.x0 - p,
        x1 = side ? r.x1 - e : r.x1 + p,
        y0 = c.kind === 'top' ? r.y0 + k : r.y0 - p,
        y1 = c.kind === 'bottom' ? r.y1 - k : r.y1 + p,
        P = [
          [x0, y0],
          [x1, y0],
          [x1, y1],
          [x0, y1],
        ];
      return [poly(P, c.p.ac) + clip(pd(P), text(r, c.p.on)), [x0, y0, x1, y1]];
    },
  },
  {
    id: 'tag',
    name: '形状标签',
    fl: SANS,
    fc: ALLC,
    ok: () => 1,
    keys: 'ac,on',
    lines: 1,
    opts: [
      [
        'shape',
        '形状',
        [
          ['bubble', '气泡'],
          ['arrow', '箭头'],
          ['ticket', '票券'],
          ['flag', '旗帜'],
        ],
      ],
    ],
    draw(c) {
      const r = name1(c, 1),
        H = cap(c.f),
        p = H * 0.52,
        y0 = Math.min(-H, r.y0) - p,
        y1 = Math.max(0, r.y1) + p,
        h = y1 - y0,
        side = c.shape === 'ticket' ? h * 0.15 + H * 0.5 : H * 0.7,
        x0 = r.x0 - side,
        x1 = r.x1 + side,
        q = h * 0.34,
        N = n2;
      let d,
        X = x1;
      if (c.shape === 'bubble')
        d = `M${N(x0 + q)} ${N(y0)}H${N(x1 - q)}A${N(q)} ${N(q)} 0 0 1 ${N(x1)} ${N(y0 + q)}V${N(y1 - q)}A${N(q)} ${N(q)} 0 0 1 ${N(x1 - q)} ${N(y1)}H${N(x0)}V${N(y0 + q)}A${N(q)} ${N(q)} 0 0 1 ${N(x0 + q)} ${N(y0)}Z`;
      if (c.shape === 'arrow') {
        X = x1 + h * 0.3;
        d = pd([
          [x0, y0],
          [x1 - H * 0.1, y0],
          [X, (y0 + y1) / 2],
          [x1 - H * 0.1, y1],
          [x0, y1],
        ]);
      }
      if (c.shape === 'flag') {
        X = x1 + h * 0.24;
        d = pd([
          [x0, y0],
          [X, y0],
          [x1 + H * 0.05, (y0 + y1) / 2],
          [X, y1],
          [x0, y1],
        ]);
      }
      if (c.shape === 'ticket') {
        const o = h * 0.15,
          m = (y0 + y1) / 2;
        d = `M${N(x0)} ${N(y0)}H${N(x1)}V${N(m - o)}A${N(o)} ${N(o)} 0 0 0 ${N(x1)} ${N(m + o)}V${N(y1)}H${N(x0)}V${N(m + o)}A${N(o)} ${N(o)} 0 0 0 ${N(x0)} ${N(m - o)}Z`;
      }
      return [`<path fill="${c.p.ac}" d="${d}"/>` + text(r, c.p.on), [x0, y0, X, y1]];
    },
  },
  {
    id: 'sub',
    name: '主副标题',
    fl: grp('sans', 'serif', 'wide', 'script'),
    fc: ALLC,
    ok: (t, s) => !!s,
    keys: 'fg,ac',
    lines: 1,
    why: '填上副标题才会出现',
    opts: [
      [
        'kind',
        '排列',
        [
          ['below', '下方小字'],
          ['line', '中间细线'],
          ['side', '左右分隔'],
        ],
      ],
    ],
    draw(c) {
      const r = name1(c, c.kind !== 'side'),
        H = cap(c.f),
        W = r.x1 - r.x0,
        sf = subFont(c.sub),
        cj = CJK.test(c.sub);
      let v0 = r.two ? r.y0 : -H * 1.12,
        v1 = r.two ? r.y1 : H * 0.12;
      if (c.kind === 'side') {
        const words = c.sub.split(/\s+/),
          i = Math.ceil(words.length / 2),
          ls = words.length > 1 ? [words.slice(0, i).join(' '), words.slice(i).join(' ')] : [c.sub],
          k = (ls.length > 1 ? 0.42 : 0.5) * c.zs,
          R2 = ls.map((l) => run(sf, toVisual(l), 0.01, k, 'still')),
          sh = cap(sf) * k,
          lh = sh * 1.75,
          x = W + H * 0.42,
          w = H * 0.06,
          tx = x + w + H * 0.42,
          top = r.mid - (sh + lh * (ls.length - 1)) / 2;
        // 副标题调大以后，竖线跟着变长
        if (c.zs > 1) {
          v0 = Math.min(v0, top + sh + R2[0].y0);
          v1 = Math.max(v1, top + sh + (ls.length - 1) * lh + R2.at(-1).y1);
        }
        return [
          text(r, c.p.fg, -r.x0) +
            rect(x, v0, w, v1 - v0, c.p.ac) +
            R2.map((q, j) => text(q, c.p.fg, tx - q.x0, top + sh + j * lh)).join(''),
          [0, Math.min(r.y0, v0), tx + Math.max(...R2.map((q) => q.x1 - q.x0)), Math.max(r.y1, v1)],
        ];
      }
      // 泰文字母上下带符号，不能拉得太开
      const line1 = toVisual(cj ? c.sub : up(c.sub)),
        wideTrack = cj ? 0.2 : scriptsOf(c.sub).includes('t') ? 0.06 : 0.22;
      let k = 0.3,
        s = run(sf, line1, wideTrack, k, 'still');
      const sw = s.x1 - s.x0,
        mx = Math.max(W, H * 2.6);
      if (sw > mx) k *= mx / sw;
      s = run(sf, line1, wideTrack, k * c.zs, 'still');
      const w = s.x1 - s.x0,
        T = Math.max(W, w),
        line = c.kind === 'line',
        y = Math.max(0, r.y1) + H * (line ? 0.3 : 0.32),
        yy = y + (line ? H * 0.34 : 0) - s.y0;
      return [
        text(r, c.p.fg, (T - W) / 2 - r.x0) +
          (line ? rect(T / 2 - H * 0.6, y, H * 1.2, H * 0.05, c.p.ac) : '') +
          text(s, c.p.fg, (T - w) / 2 - s.x0, yy),
        [0, r.y0, T, yy + s.y1],
      ];
    },
  },
  {
    id: 'skew',
    name: '斜切色带',
    fl: HEAVY.concat('rubik-700', 'bebas-neue-400'),
    fc: HC,
    split: 1,
    ok: two,
    keys: 'bg,fg,ac,on',
    cs: 'upper',
    lines: 1,
    opts: [
      [
        'kind',
        '样式',
        [
          ['band', '一条色带'],
          ['two', '两段双色'],
          ['line', '斜体加底线'],
        ],
      ],
    ],
    draw(c) {
      const H = cap(c.f),
        K = Math.tan((13 * Math.PI) / 180),
        p = H * 0.4,
        px = H * 0.5;
      let s, b;
      if (c.kind === 'two') {
        const [a, z] = halves(c),
          [za, zb] = sizes(c),
          ra = run(c.f, a, c.track, za),
          rb = run(c.f, z, c.track, zb),
          y0 = Math.min(-H, ra.y0, rb.y0) - p,
          y1 = Math.max(0, ra.y1, rb.y1) + p,
          wa = ra.x1 - ra.x0 + 2 * px,
          wb = rb.x1 - rb.x0 + 2 * px,
          g = H * 0.1,
          lift = (z) => (-H * (1 - z)) / 2;
        s =
          rect(0, y0, wa, y1 - y0, c.p.fg) +
          rect(wa + g, y0, wb, y1 - y0, c.p.ac) +
          text(ra, c.p.bg, px - ra.x0, lift(za)) +
          text(rb, c.p.on, wa + g + px - rb.x0, lift(zb));
        b = [0, y0, wa + g + wb, y1];
      } else {
        const r = name1(c, 1);
        if (c.kind === 'band') {
          b = [r.x0 - px, Math.min(-H, r.y0) - p, r.x1 + px, Math.max(0, r.y1) + p];
          s = rect(b[0], b[1], b[2] - b[0], b[3] - b[1], c.p.ac) + text(r, c.p.on);
        } else {
          const y = Math.max(0, r.y1) + H * 0.17,
            h = H * 0.15;
          b = [r.x0, r.y0, r.x1, y + h];
          s = text(r, c.p.fg) + rect(r.x0, y, r.x1 - r.x0, h, c.p.ac);
        }
      }
      return [`<g transform="skewX(-13)">${s}</g>`, [b[0] - K * b[3], b[1], b[2] - K * b[1], b[3]]];
    },
  },
];
// 一段直接写，另一段压在圆角色块上。k 里的尺寸都按字高算，色块跟着自己那段的字号变：色块的左右和上下留白、圆角、两段之间的距离
function wordInBlock(c, k) {
  const H = cap(c.f),
    v = c.lay === 'v',
    side = v ? c.side : flip(c, 'side', 'first', 'last').side,
    z = sizes(c, v);
  const [a, b] = halves(c, v).map((t, i) => {
    const r = run(c.f, t, c.track, z[i]),
      box = (i === 0) === (side === 'first'),
      K = H * z[i];
    return {
      r,
      box,
      K,
      w: r.x1 - r.x0 + (box ? 2 * k.px * K : 0),
      top: box ? Math.min(-K, r.y0) - k.py * K : Math.min(-K, r.y0),
      bot: box ? Math.max(0, r.y1) + k.py * K : Math.max(0, r.y1),
    };
  });
  const part = (s, x, y, w) =>
    (s.box ? rect(x, y + s.top, w, s.bot - s.top, c.p.ac, s.K * k.r) : '') +
    text(s.r, s.box ? c.p.on : c.p.fg, x + (w - (s.r.x1 - s.r.x0)) / 2 - s.r.x0, y);
  if (v) {
    const W = Math.max(a.w, b.w),
      y = a.bot + H * k.row - b.top;
    return [part(a, 0, 0, W) + part(b, 0, y, W), [0, a.top, W, y + b.bot]];
  }
  const x = a.w + H * k.gap;
  return [
    part(a, 0, 0, a.w) + part(b, x, 0, b.w),
    [0, Math.min(a.top, b.top), x + b.w, Math.max(a.bot, b.bot)],
  ];
}
// 圆一点角的多边形
function roundPoly(p, q) {
  const toward = ([x, y], [u, v]) => {
    const l = Math.hypot(u - x, v - y),
      k = Math.min(q, l / 2) / l;
    return [x + (u - x) * k, y + (v - y) * k].map(n2).join(' ');
  };
  return (
    p
      .map((a, i) => {
        const before = p[(i + p.length - 1) % p.length],
          after = p[(i + 1) % p.length];
        return `${i ? 'L' : 'M'}${toward(a, before)}Q${a.map(n2).join(' ')} ${toward(a, after)}`;
      })
      .join('') + 'Z'
  );
}
// 朝右的三角形切成三块，或者换成三个箭头
function playShape(cut, W, S) {
  const g = S * 0.055;
  if (cut === 'step') {
    const t = (W - S * 0.42 - 2 * g) / 3;
    return [0, 1, 2].map((i) => {
      const x = i * (t + g),
        d = S * 0.42;
      return [
        [x, 0],
        [x + t, 0],
        [x + t + d, S / 2],
        [x + t, S],
        [x, S],
        [x + d, S / 2],
      ];
    });
  }
  if (cut === 'v') {
    const edge = (x) => (S / 2) * (x / W),
      slice = (a, b) => [
        [a, edge(a)],
        [b, edge(b)],
        [b, S - edge(b)],
        [a, S - edge(a)],
      ];
    return [
      slice(0, W * 0.25),
      slice(W * 0.25 + g, W * 0.54),
      [
        [W * 0.54 + g, edge(W * 0.54 + g)],
        [W, S / 2],
        [W * 0.54 + g, S - edge(W * 0.54 + g)],
      ],
    ];
  }
  const h = (S - 2 * g) / 3,
    x = (y) => W * (1 - Math.abs(1 - (2 * y) / S));
  return [
    [
      [0, 0],
      [x(h), h],
      [0, h],
    ],
    [
      [0, h + g],
      [x(h + g), h + g],
      [W, S / 2],
      [x(h + g), 2 * h + g],
      [0, 2 * h + g],
    ],
    [
      [0, S - h],
      [x(h), S - h],
      [0, S],
    ],
  ];
}
const HEARTS = {
  5: ['##.##', '#####', '#####', '.###.', '..#..'],
  7: ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'],
};
const subFont = (s) =>
  HANGUL.test(s)
    ? KOREAN_FOR['noto-sans-sc-500']
    : CJK.test(s)
      ? 'noto-sans-sc-500'
      : alphabetFont('jost-500', scriptsOf(s), 500);
// 由名字算出左右对称的图案；太满或太空就换一个种子重算
function pattern(key, kind) {
  const m = kind === 'arc' ? 4 : 5;
  for (let salt = 0; ; salt++) {
    let h = 2166136261;
    for (const ch of key + salt) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0;
    const R = () => {
        h = (h + 0x6d2b79f5) >>> 0;
        let t = Math.imul(h ^ (h >>> 15), 1 | h);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      },
      out = [];
    let n = 0;
    for (let y = 0; y < m; y++)
      for (let x = 0; x < Math.ceil(m / 2); x++) {
        const on = kind === 'arc' || R() < 0.62,
          alt = R() < 0.3,
          rot = Math.floor(R() * 4);
        if (on) {
          out.push({ x, y, alt, rot });
          n += x === m - 1 - x ? 1 : 2;
        }
      }
    if (salt > 40 || kind === 'arc' || (n >= 12 && n <= 18)) return [m, out];
  }
}
function bx(r) {
  return [r.x0, r.y0, r.x1, r.y1];
}
function circ(x, y, r, f) {
  return `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="${f}"/>`;
}
STYLES.forEach((s) => (STYLES[s.id] = s));

// 一款英文字体能写哪些文字。内置的几款文件里只有英文，看的是 Google 上完整的那份
const scriptsOfFont = (id) => (isG(id) && id[1] === 'f' && familyOf(id)?.scripts) || '';
// 名字里有英文以外的字母时，换成写得出来的字体：先找同一款的完整版，再按类别找替补。
// 要先等 library()，清单没到时先给一款常用的
function alphabetFont(id, scripts, weight) {
  if (!scripts) return id;
  const covers = (f) => f && [...scripts].every((key) => f.scripts.includes(key)),
    own = familyOf(id);
  if (covers(own)) return isG(id) ? id : `gf:${own.n}:${weightOf(id)}`;
  const group = isG(id) ? ['sans', 'serif', 'sans', 'script', 'mono'][own?.c] : info(id).group,
    list = (FALLBACKS[group] || FALLBACKS.sans).filter((x) => covers(GF.fams.get(x.split(':')[0]))),
    rest = [...FALLBACKS.sans, ...LAST_RESORT].filter((x) => covers(GF.fams.get(x.split(':')[0]))),
    pool = list.length ? list : rest.length ? rest : ['Rubik:700'];
  // 按原来的字体分配，同一款总是换成同一款
  let n = 0;
  for (const ch of id) n = (n * 31 + ch.codePointAt(0)) % 9973;
  const [family, w] = pool[n % pool.length].split(':'),
    ws = GF.fams.get(family)?.ws || [+w];
  return `gf:${family}:${weight ? ws.reduce((a, b) => (Math.abs(b - weight) < Math.abs(a - weight) ? b : a)) : w}`;
}
const koreanOf = (id) =>
  /^gh:/.test(id) ? id.split('#')[0] : KOREAN_FOR[id] || KOREAN_FOR[EXTF[0]];
// “粗细对比”的字体要有细体，像素字体要是像素的，不能随便换
function stylish(style, id, scripts) {
  if (!scripts) return id;
  const font = alphabetFont(style === 'pixel' && isG(id) ? 'vt323-400' : id, scripts);
  if (style !== 'weight' || familyOf(font)?.ws[0] <= 300) return font;
  const pool = FALLBACKS.sans.filter((x) => {
    const f = GF.fams.get(x.split(':')[0]);
    return f && f.ws[0] <= 300 && f.w >= 600 && [...scripts].every((k) => f.scripts.includes(k));
  });
  return 'gf:' + (pool[id.length % pool.length] || 'Rubik:700');
}

// 名字里有扩展字时只能用两款带扩展字的中文字体
function fontOf(cfg, name) {
  if (HANGUL.test(name)) return koreanOf(cfg.fc);
  if (!CJK.test(name)) return stylish(cfg.style, cfg.fl, scriptsOf(clean(name).t));
  if (/^gh:/.test(cfg.fc)) return EXTF[0];
  if (isG(cfg.fc)) return cfg.fc;
  if (!clean(name).ext.length || EXTF.includes(cfg.fc)) return cfg.fc;
  return cfg.fc === 'zcool-xiaowei' && STYLES[cfg.style]?.fc.includes(EXTF[1]) ? EXTF[1] : EXTF[0];
}
const fontsFor = (id, name) => {
  const s = STYLES[id],
    scripts = scriptsOf(clean(name).t);
  if (HANGUL.test(name)) return [...new Set(s.fc.map(koreanOf))];
  if (!CJK.test(name)) return [...new Set(s.fl.map((f) => stylish(id, f, scripts)))];
  return clean(name).ext.length ? s.fc.filter((f) => EXTF.includes(f)) : s.fc;
};
const PIXELS =
  /^(Pixelify|Press Start|VT323|Silkscreen|Tiny5|Jersey (10|15|20|25)$|Micro 5$|DotGothic|Bitcount|Sixtyfour|Workbench|Handjet|Jacquard|Geo$|Doto|Rubik Pixels)/;
// 全库里适合这个名字的字体；“粗细对比”只要有细体的
function libraryFor(id, name, it) {
  const q = clean(name).t,
    s = STYLES[id],
    chars = [...new Set(q)].filter((ch) => ch !== ' ');
  const scripts = scriptsOf(q);
  if (HANGUL.test(q))
    return s.thin || !s.fc.length || id === 'pixel'
      ? []
      : [...GF.korean.values()]
          .filter(
            (f) =>
              f.listed &&
              chars.every((ch) =>
                HANGUL.test(ch) ? f.full || hangulAt(ch) < COMMON_HANGUL : !f.lack.includes(ch),
              ),
          )
          .map((f) => ({ id: `gh:${f.n}:${f.w}`, name: f.n, c: -1 }));
  if (CJK.test(q))
    return s.thin || !s.fc.length || id === 'pixel'
      ? []
      : [...GF.cjk.values()]
          .filter((f) =>
            chars.every((ch) => (LAT.has(ch) ? !f.lack.includes(ch) : covers('gc:' + f.n, ch))),
          )
          .map((f) => ({ id: 'gc:' + f.n, name: f.n, c: -1 }));
  return GF.list
    .filter((f) => !it || f.it)
    .map((f) => [f, it ? f.it : f])
    .filter(
      ([f, v]) =>
        !(s.thin && (v.ws[0] > 300 || v.w < 600)) &&
        (id !== 'pixel' || PIXELS.test(f.n)) &&
        !(v.lack && chars.some((ch) => v.lack.includes(ch))) &&
        [...scripts].every((key) => f.scripts.includes(key)),
    )
    .map(([f, v]) => ({ id: `gf:${f.n}:${v.w}${it ? 'i' : ''}`, name: f.n, c: f.c }));
}
// 同一款字体的其他字重，内置的几款也认得出来
const familyOf = (id) => {
  const m = /^(.+)-(\d+)$/.exec(id);
  return isG(id) ? GF.fams.get(id.split(':')[1]) : m ? GF.slug.get(m[1]) : undefined;
};
const weightOf = (id) =>
  isG(id) ? parseInt(id.split(':')[2]) || 400 : +(/-(\d+)$/.exec(id)?.[1] || 400);
const weightId = (f, w, it) => {
  if (it) return `gf:${f.n}:${w}i`;
  const k = slugOf(f.n) + '-' + w;
  return FONTS[k] && FONTS[k].group !== 'part' ? k : `gf:${f.n}:${w}`;
};
const thinOf = (s, f) => {
  if (!s.thin) return;
  if (/^gh:/.test(f)) return KOREAN_FOR['noto-sans-sc-300'];
  if (s.thin[f]) return s.thin[f];
  const g = familyOf(f);
  const it = ital(f) && g?.it;
  return g
    ? weightId(
        g,
        (it || g).ws.reduce((a, b) => (Math.abs(b - 200) < Math.abs(a - 200) ? b : a)),
        it,
      )
    : 'outfit-200';
};
// 正体和斜体互换，字重取最接近的
const slant = (id, on) => {
  const g = familyOf(id),
    w = weightOf(id),
    ws = on ? g?.it?.ws : g?.ws;
  return ws
    ? weightId(
        g,
        ws.reduce((a, b) => (Math.abs(b - w) < Math.abs(a - w) ? b : a)),
        on,
      )
    : id;
};
// 不适合时返回原因，适合时返回空串
function why(id, name, sub) {
  const s = STYLES[id],
    q = clean(name);
  if (!q.t) return '名字里没有可用的字';
  if (CJK.test(q.t)) {
    if (id === 'swap') return '只支持英文';
    if (id === 'weight' && q.ext.length) return '繁体和生僻字没有细体';
    if (id === 'pixel' && (q.ext.length || q.px)) return '像素字体里缺少这些字';
  }
  // 没有泰文的像素字体
  if (id === 'pixel' && scriptsOf(q.t).includes('t')) return '像素字体里缺少这些字';
  return s.ok(q.t, clean(sub || '').t) ? '' : s.why || '名字太短';
}
const fits = (id, name, sub) => !why(id, name, sub);
function need(cfg, name) {
  const s = STYLES[cfg.style],
    f = fontOf(cfg, name),
    out = new Set(),
    add = (id, t) => {
      if (!id) return;
      out.add(id);
      const sw = swapLat(id, t);
      for (const ch of t) out.add(pick(id, ch, sw)[0]);
    };
  add(f, name);
  add(thinOf(s, f), name);
  add(s.sym, '');
  if (s.id === 'sub') add(subFont(cfg.sub), cfg.sub);
  return [...out];
}
const setup = (cfg, raw) => {
  const name = clean(raw).t,
    sub = clean(cfg.sub || '').t,
    s = STYLES[cfg.style],
    f = fontOf(cfg, name),
    F = info(f),
    cs = cfg.cs || s.cs || F.cs,
    L = setCase(name, cs),
    rtl = isRtl(L),
    // 两段的字号只有比例有用，大的那段算 1
    sz = [0, 1].map((i) => Math.min(Math.max(+cfg.sz?.[i] || 1, 0.2), 5)),
    top = Math.max(...sz),
    hasSub = s.id === 'sub';
  return {
    name,
    s,
    f,
    need: need({ ...cfg, sub }, name),
    c: {
      ...cfg.o,
      // L 是阅读顺序，t 是从左到右的显示顺序；只有希伯来文两者不同
      L,
      t: toVisual(L),
      rtl,
      f,
      th: thinOf(s, f),
      track: cfg.track ?? F.track,
      split: cfg.split,
      z: hasSub ? [1, 1] : sz.map((v) => v / top),
      zs: sz[1] / sz[0],
      sub,
      p: cfg.p,
    },
  };
};
const twoLines = (cfg, raw) => {
  const { s, c } = setup(cfg, raw);
  return s.lines &&
    c.txt !== 'no' &&
    !(s.id === 'frame' && c.kind !== 'line') &&
    !(s.id === 'skew' && c.kind === 'two')
    ? isTwo(c)
    : null;
}; // null：这个款式没有行数可选
// 能分开调字号的两段：halves 名字的前后两段（或两行），sub 名字和副标题
const sizeParts = (cfg, raw) => {
  const { s, c } = setup(cfg, raw);
  if (s.id === 'sub') return c.sub ? 'sub' : null;
  return (twoLines(cfg, raw) ?? (s.split && two(c.t))) ? 'halves' : null;
};
const turnOf = (cfg) => (TURNS.includes(cfg.flip) ? cfg.flip : '');
const wrap = (x, y, w, h, size, inner) => {
  const k = size ? size / Math.max(w, h) : 0;
  return {
    w,
    h,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${[x, y, w, h].map(n2).join(' ')}"${k ? ` width="${Math.round(w * k)}" height="${Math.round(h * k)}"` : ''}>${inner}</svg>`,
  };
};
// 单色：白色保留、黑色镂空；没有镂空的直接换色，有镂空的用蒙版
const INK = { fg: '#fff', ac: '#fff', on: '#000', bg: '#000', c1: '#fff', c2: '#fff', c3: '#fff' };
const tint = (svg, color, x, y, w, h) => {
  if (!svg.includes('#000')) return svg.replaceAll('#fff', color);
  const id = 'm' + uid++;
  return (
    `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}">${svg}</mask></defs>` +
    rect(x, y, w, h, color, 0, ` mask="url(#${id})"`)
  );
};
// 用到 Google 字体，或者名字里有英文、中文以外的字时，要先有清单才知道用哪款
const needsLibrary = (cfg, raw) =>
  isG(cfg.fl) ||
  isG(cfg.fc) ||
  /[^\0-\u017f\u2000-\u9fff]|[\u0100-\u017f]/.test(raw + (cfg.sub || ''));
// 画这张图要的字体都先下载、读好，不画
async function prepare(cfg, raw) {
  if (needsLibrary(cfg, raw)) await library();
  await ready(setup(cfg, raw).need);
}
// 完整渲染：pad 留白比例，bg 是否画底色，square 补成正方形，ratio 补成指定宽高比，mono 单色
async function render(
  cfg,
  raw,
  icon,
  { pad = 0, bg = false, square = false, ratio = square ? 1 : 0, size = 0, mono = '' } = {},
) {
  if (needsLibrary(cfg, raw)) await library();
  const { s, need: fonts, c } = setup(cfg, raw);
  await ready(fonts);
  turned = turnOf(cfg);
  const [svg, b] = s.draw({ ...c, icon, ...(mono && { mono: 1, p: { ...INK, ...s.mono?.(c) } }) });
  let w = b[2] - b[0],
    h = b[3] - b[1],
    q = Math.max(Math.min(w, h * 4), h) * pad,
    x = b[0] - q,
    y = b[1] - q;
  w += 2 * q;
  h += 2 * q;
  if (ratio) {
    const W = Math.max(w, h * ratio),
      H = W / ratio;
    x -= (W - w) / 2;
    y -= (H - h) / 2;
    w = W;
    h = H;
  }
  return wrap(
    x,
    y,
    w,
    h,
    size,
    (bg ? rect(x, y, w, h, c.p.bg) : '') + (mono ? tint(svg, mono, x, y, w, h) : svg),
  );
}
// 小图标：从当前设计里取首字母、图标或图案，做成方形。full 铺满（App 图标、头像），否则带圆角
async function mark(cfg, raw, icon, { full = false, size = 0 } = {}) {
  if (needsLibrary(cfg, raw)) await library();
  const { s, f, need: fonts, c, name } = setup(cfg, raw),
    p = c.p,
    S = 100,
    id = s.id,
    n = cfg.mk || (/^(badge|combo)$/.test(id) ? c.n : '1');
  await ready(fonts);
  turned = turnOf(cfg);
  const it = STYLES.swap === s && !/o/i.test(name) ? c.t.toUpperCase() : name,
    txt = toVisual(initials(it, +n));
  const filled =
    id === 'icon'
      ? c.base === 'fill'
      : id === 'stack'
        ? c.base === 'fill'
        : id === 'skew'
          ? c.kind !== 'line'
          : id === 'shadow'
            ? c.kind !== 'text'
            : id === 'tiles'
              ? false
              : s.keys.split(',').includes('on');
  const [tile, inkc] =
    id === 'tiles'
      ? [p.fg, p.bg]
      : id === 'heart'
        ? [p.bg, p.ac]
        : filled
          ? [p.ac, p.on]
          : [p.bg, s.tri ? p.c1 : p.fg];
  const shape = full ? 'square' : /^(badge|combo)$/.test(id) ? c.shape : 'round',
    q = S / 2;
  const base =
    shape === 'drop'
      ? `<path fill="${tile}" d="M${q} 0A${q} ${q} 0 0 0 0 ${q}A${q} ${q} 0 0 0 ${q} ${S}H${S}V${q}A${q} ${q} 0 0 0 ${q} 0Z"/>`
      : rect(0, 0, S, S, tile, shape === 'round' ? 22 : shape === 'circle' ? q : 0);
  const glyphs = (r, W, H) => {
    const k = Math.min(W / (r.x1 - r.x0), H / (r.y1 - r.y0));
    return [
      k,
      `translate(${n2(q - (k * (r.x0 + r.x1)) / 2)} ${n2(q - (k * (r.y0 + r.y1)) / 2)}) scale(${k.toFixed(4)})`,
    ];
  };
  const small = shape === 'circle' || shape === 'drop' ? 0.88 : 1;
  let g = '';
  const pic = (col, z = 58) =>
    `<g transform="translate(${n2(q - z / 2)} ${n2(q - z / 2)}) scale(${n2(z / 24)})" fill="none" color="${col}" stroke="${col}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">${icon}</g>`;
  if (id === 'icon') g = pic(filled ? p.on : c.base === 'color' ? p.ac : p.fg);
  else if (id === 'ring' && c.mid === 'icon') g = pic(p.ac);
  else if (id === 'pattern' || id === 'play' || id === 'heart') {
    // 爱心缩小以后看不清字，只留方块
    const [svg, b] = s.draw({ ...c, txt: 'no', ...(id === 'heart' && { plain: 1, n: 5 }) });
    g = `<g transform="${glyphs({ x0: b[0], y0: b[1], x1: b[2], y1: b[3] }, 62, 62)[1]}">${svg}</g>`;
  } else if (id === 'overlap' && len(name) > 1) {
    const [svg, b] = s.draw({
      ...c,
      t: toVisual([...c.L.replace(/\s/g, '')].slice(0, 2).join('')),
    });
    g = `<g transform="${glyphs({ x0: b[0], y0: b[1], x1: b[2], y1: b[3] }, 70, 56)[1]}">${svg}</g>`;
  } else {
    const r = run(f, txt, -0.05),
      one = [...txt].length === 1,
      cj = CJK.test(txt),
      [k, T] = glyphs(r, (one ? 58 : 66) * small, (one ? (cj ? 58 : 50) : 44) * small),
      col = id === 'ring' && c.mid === 'letter' ? p.ac : inkc;
    const place = (d, cl) => `<g transform="${T}">${text(r, cl)}</g>`;
    if (id === 'split') {
      const B =
        c.dir === 'h'
          ? [
              [0, q],
              [S, q],
              [S, S],
              [0, S],
            ]
          : c.dir === 'd'
            ? [
                [66, 0],
                [S, 0],
                [S, S],
                [34, S],
              ]
            : [
                [q, 0],
                [S, 0],
                [S, S],
                [q, S],
              ];
      const all =
        rect(0, 0, S, S, p.fg) + place(0, p.bg) + poly(B, p.ac) + clip(pd(B), place(0, p.on));
      return wrap(
        0,
        0,
        S,
        S,
        size,
        full
          ? all
          : clip(
              'M22 0H78A22 22 0 0 1 100 22V78A22 22 0 0 1 78 100H22A22 22 0 0 1 0 78V22A22 22 0 0 1 22 0Z',
              all,
            ),
      );
    }
    g = place(0, col);
    const xr = q + (k * (r.x1 - r.x0)) / 2,
      yb = q + (k * (r.y1 - r.y0)) / 2;
    if (one && (id === 'accent' || id === 'swap') && !cj)
      g = `<g transform="translate(-6 0)">${g}${circ(xr + 9, yb - 5.5, 5.5, p.ac)}</g>`;
    if (one && !cj && ((id === 'pixel' && c.cur !== 'none') || id === 'code'))
      g = `<g transform="translate(-7 0)">${g}${rect(xr + 4, yb - 7, 16, 7, p.ac)}</g>`;
  }
  return wrap(0, 0, S, S, size, base + g);
}
// 彩色版在浅色、深色背景上各需要一套颜色：直接压在背景上的颜色看不清时换掉
function onGround(cfg, dark) {
  const g = dark ? '#111113' : '#ffffff',
    p = { ...cfg.p, bg: g },
    o = cfg.p,
    s = STYLES[cfg.style];
  if (o.fg && contrast(o.fg, g) < 3)
    p.fg = contrast(o.bg, g) >= 4.5 ? o.bg : dark ? '#ffffff' : '#111113';
  const bare =
    !s.keys.includes('on') ||
    (s.id === 'icon' && cfg.o.base !== 'fill') ||
    (s.id === 'stack' && cfg.o.base !== 'fill') ||
    (s.id === 'skew' && cfg.o.kind === 'line');
  if (o.ac && bare && contrast(o.ac, g) < 1.5) p.ac = p.fg;
  // 整颗爱心都是色块，和背景一个颜色就看不见了
  if (s.id === 'heart' && contrast(o.ac, g) < 1.5) [p.ac, p.on] = [p.fg, g];
  return { ...cfg, p };
}

export {
  autoSplit,
  CJK,
  clean,
  contrast,
  FONTS,
  familyOf,
  fits,
  fontOf,
  fontsFor,
  GF,
  info,
  isDark,
  ital,
  len,
  library,
  libraryFor,
  lineSplit,
  load,
  loaded,
  mark,
  memory,
  needsLibrary,
  onGround,
  prepare,
  render,
  STYLES,
  sizeParts,
  slant,
  stat,
  subFont,
  twoLines,
  weightId,
  weightOf,
  why,
};
