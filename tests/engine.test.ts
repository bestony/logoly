import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { clean, fits, loaded, mark, memory, render, STYLES, sizeParts } from '~/engine/engine.js';
import type { FullSpec } from '~/engine/types';
import { OWN_PALETTES, PALETTES, PORNHUB_PALETTE, parseColor } from '~/lib/palettes';
import { pdfBlob } from '~/lib/pdf';
import { createSpecs, iconMarkup, resolveSpec } from '~/lib/specs';

const drawAll = async (name: string, sub: string) => {
  const specs = createSpecs(7, 2)
    .filter((spec) => fits(spec.style, name, sub))
    .map((spec) => resolveSpec(spec, { name, sub, field: '' }));
  const drawings = await Promise.all(
    specs.map(async (spec: FullSpec) => {
      const icon = iconMarkup(spec.icon);
      return {
        style: spec.style,
        parts: await Promise.all([
          render(spec, name, icon, { bg: true, pad: 0.2, size: 1024 }),
          render(spec, name, icon, { mono: '#000000' }),
          mark(spec, name, icon, { size: 64 }),
        ]),
      };
    }),
  );
  return drawings;
};

it('认得各种写法的色号', () => {
  for (const text of ['#F90', 'f90', ' ff9900 ', '#FF9900', '＃ＦＦ９９００'])
    expect(parseColor(text), text).toBe('#ff9900');
  for (const text of ['', '#', '#ff99', '#ff99001', 'orange', '#gg0000'])
    expect(parseColor(text), text).toBeUndefined();
});

describe('engine', () => {
  it.each([
    ['Logoly', 'coffee and bread'],
    ['Blue Bottle Coffee', 'since 2002'],
    ['山野咖啡', '好豆慢烘'],
    ['龍門書店', ''],
    ['さくら', ''],
  ])('每种适合的风格都能画出 %s', async (name, sub) => {
    const drawings = await drawAll(name, sub);
    expect(drawings.length).toBeGreaterThan(20);
    for (const { style, parts } of drawings) {
      for (const { svg, w, h } of parts) {
        expect(svg, style).not.toMatch(/NaN|undefined|Infinity/);
        expect(w, style).toBeGreaterThan(0);
        expect(h, style).toBeGreaterThan(0);
      }
    }
  });

  it.each(['Hi', 'Logoly', 'International Coffee Lab', '山野', '山野咖啡和面包'])(
    'PornHub 风格的每种排法都能画出 %s',
    async (name) => {
      for (const lay of ['h', 'v']) {
        for (const side of ['first', 'last']) {
          const spec = {
            style: 'pornhub',
            fl: 'inter-700',
            fc: 'noto-sans-sc-900',
            o: { lay, side },
          };
          const { svg, w, h } = await render({ ...spec, p: PORNHUB_PALETTE }, name);
          expect(svg).not.toMatch(/NaN|undefined/);
          expect(svg.match(/#ff9900/g)).toHaveLength(1);
          expect(h).toBeGreaterThan(0);
          if (lay === 'h') expect(w).toBeGreaterThan(h * 0.8);
        }
      }
    },
  );

  it.each([
    ['Logoly Cat', 'coffee and bread'],
    ['山野咖啡', '好豆慢烘'],
  ])('每种风格的文字都能翻转，小图标也跟着翻：%s', async (name, sub) => {
    const specs = createSpecs(7, 3)
      .filter((spec) => fits(spec.style, name, sub) && spec.o.txt !== 'no')
      .map((spec) => resolveSpec(spec, { name, sub, field: '' }));
    for (const spec of specs) {
      const icon = iconMarkup(spec.icon);
      const plain = await render(spec, name, icon);
      for (const flip of ['h', 'v', 'r'] as const) {
        const { svg, w } = await render({ ...spec, flip }, name, icon);
        expect(svg, spec.style).not.toMatch(/NaN|undefined|Infinity/);
        expect(svg, `${spec.style} ${flip}`).not.toBe(plain.svg);
        // 左右翻只动字，整个 Logo 一样大
        if (flip === 'h') expect(w, spec.style).toBeCloseTo(plain.w, 0);
      }
    }
    const pornhub = { style: 'pornhub', fl: 'inter-700', fc: 'noto-sans-sc-900' };
    const small = (flip?: 'r') =>
      mark({ ...pornhub, o: { lay: 'h', side: 'last' }, p: PORNHUB_PALETTE, flip }, name);
    expect((await small('r')).svg).not.toBe((await small()).svg);
  });

  /** 一种颜色的字最左、最右、最上、最下到哪里 */
  const edges = (svg: string, color: string) => {
    const d = new RegExp(`<path fill="${color}" d="([^"]+)"`).exec(svg)?.[1] ?? '';
    const numbers = (d.match(/-?\d*\.?\d+/g) ?? []).map(Number);
    const xs = numbers.filter((_, i) => i % 2 === 0);
    const ys = numbers.filter((_, i) => i % 2 === 1);
    return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  };
  const word = {
    style: 'word',
    fl: 'outfit-700',
    fc: 'noto-sans-sc-900',
    o: {},
    p: { bg: '#ffffff', fg: '#123456' },
  };

  it('上下翻以后，往下伸的笔画朝上', async () => {
    const [, , top, bottom] = edges((await render(word, 'py')).svg, '#123456');
    const turned = edges((await render({ ...word, flip: 'v' }, 'py')).svg, '#123456');
    expect(turned[3] - turned[2]).toBeCloseTo(bottom - top, 0);
    expect(bottom).toBeGreaterThan(5);
    expect(turned[3]).toBeLessThan(0);
  });

  /** 每画一次，裁切用的编号都不同 */
  const withoutIds = (svg: string) => svg.replace(/\b[csm]\d+(?=[")])/g, 'id');

  it('前后两段的字号分开调，只看比例；有两段的风格都管用', async () => {
    const names = ['EditMe', '山野咖啡'];
    for (const name of names) {
      for (const spec of createSpecs(7, 6).filter((item) => fits(item.style, name, 'x'))) {
        const draw = async (sz?: [number, number]) =>
          withoutIds((await render({ ...spec, sub: 'x', sz }, name)).svg);
        const plain = await draw();
        expect(await draw([1, 1]), spec.style).toBe(plain);
        if (sizeParts({ ...spec, sub: 'x' }, name)) {
          const less = await draw([1, 0.5]);
          expect(less, `${spec.style} ${name}`).not.toBe(plain);
          expect(less).not.toMatch(/NaN|undefined/);
          expect(await draw([1.6, 0.8]), spec.style).toBe(less);
        } else expect(await draw([1, 0.5]), spec.style).toBe(plain);
      }
    }
  });

  it('PornHub 风格：后半段调小，还在同一条基线上，色块跟着变小', async () => {
    const spec = {
      style: 'pornhub',
      fl: 'inter-700',
      fc: 'noto-sans-sc-900',
      o: { lay: 'h', side: 'last' },
      p: PORNHUB_PALETTE,
    };
    const draw = async (sz?: [number, number]) => {
      const { svg } = await render({ ...spec, sz }, 'EditMe');
      const [, , top, bottom] = edges(svg, '#000000');
      return { height: bottom - top, bottom, box: Number(/height="([\d.]+)"/.exec(svg)?.[1]) };
    };
    const [plain, small] = [await draw(), await draw([1, 0.5])];
    expect(small.height).toBeCloseTo(plain.height / 2, 0);
    expect(small.box).toBeCloseTo(plain.box / 2, 0);
    expect(small.bottom).toBeCloseTo(plain.bottom / 2, 0);
  });

  it('保存的内容坏了也画得出来', async () => {
    const plain = (await render(word, 'Logoly')).svg;
    for (const broken of [{ sz: null, flip: null }, { sz: 'big', flip: 'x' }, { sz: [{}, -1] }]) {
      const spec = { ...word, ...broken } as unknown as typeof word;
      expect((await render(spec, 'Logoly')).svg).toBe(plain);
    }
  });

  it.each(['h', 'v'])('YouTube 风格：色块里的后半段调小，色块跟着变小：%s', async (lay) => {
    const spec = { style: 'youtube', fl: 'oswald-700', fc: 'noto-sans-sc-900' };
    const p = { bg: '#ffffff', fg: '#111111', ac: '#ff0000', on: '#fffffe' };
    const draw = async (sz?: [number, number]) => {
      const { svg } = await render({ ...spec, o: { lay, side: 'last' }, p, sz }, 'EditMe');
      const [, , top, bottom] = edges(svg, '#fffffe');
      return { text: bottom - top, box: Number(/height="([\d.]+)"/.exec(svg)?.[1]) };
    };
    const [plain, small] = [await draw(), await draw([1, 0.5])];
    expect(small.text).toBeCloseTo(plain.text / 2, 0);
    expect(small.box).toBeCloseTo(plain.box / 2, 0);
  });

  it('优酷风格：两段字号不同还在同一条基线上，从右往左读时也跟着自己那段', async () => {
    const spec = { style: 'youku', fl: 'outfit-700', fc: 'noto-sans-sc-900', o: { lay: 'h' } };
    const p = { bg: '#ffffff', fg: '#111111', ac: '#ff0000' };
    const height = async (name: string, color: string, sz?: [number, number]) => {
      const [, , top, bottom] = edges((await render({ ...spec, p, sz }, name)).svg, color);
      return { tall: bottom - top, bottom };
    };
    for (const name of ['EditMe', 'שלום קפה']) {
      const [first, last] = [await height(name, '#111111'), await height(name, '#ff0000')];
      const sz: [number, number] = [1, 0.5];
      expect((await height(name, '#111111', sz)).tall, name).toBeCloseTo(first.tall, 0);
      const less = await height(name, '#ff0000', sz);
      expect(less.tall, name).toBeCloseTo(last.tall / 2, 0);
      expect(less.bottom, name).toBeCloseTo(last.bottom / 2, 0);
    }
  });

  it('拼字爱心：18 格放不下的名字换成 27 格，每个字都在', async () => {
    const spec = { style: 'heart', fl: 'inter-700', fc: 'noto-sans-sc-900' };
    const o = { kind: 'tile', n: '5', txt: 'no' };
    const p = { bg: '#ffffff', fg: '#111111', ac: '#ff0000', on: '#ffffff' };
    const cells = async (name: string) =>
      (await render({ ...spec, o, p }, name)).svg.match(/<rect[^>]*#ff0000/g)?.length;
    expect(await cells('Edit Me Right Now Plea')).toBe(18);
    expect(await cells('Edit Me Right Now Please')).toBe(27);
    expect(await cells('abcdefghijklmnopqrstuvwx')).toBe(27);
  });

  it('拼字爱心：翻转只动格子里的字，次序和大小不变', async () => {
    const spec = { style: 'heart', fl: 'inter-700', fc: 'noto-sans-sc-900' };
    const o = { kind: 'tile', n: '5', txt: 'no' };
    const p = { bg: '#ffffff', fg: '#111111', ac: '#ff0000', on: '#ffffff' };
    const plain = await render({ ...spec, o, p }, 'EditMe');
    for (const flip of ['h', 'v', 'r'] as const) {
      const turned = await render({ ...spec, o, p, flip }, 'EditMe');
      expect(turned.svg, flip).not.toBe(plain.svg);
      expect([turned.w, turned.h]).toEqual([plain.w, plain.h]);
    }
  });

  /** 一种风格的所有选项搭配 */
  const allOptions = (style: string) =>
    STYLES[style].opts.reduce<Record<string, string>[]>(
      (sofar, [key, , values]) =>
        sofar.flatMap((o) => values.map(([value]) => ({ ...o, [key]: value }))),
      [{}],
    );

  it.each(['youtube', 'iqiyi', 'youku', 'picas', 'play', 'heart'])(
    '%s 的每种选项都能画，小图标、单色和 PDF 也行',
    async (style) => {
      const { fl, fc } = STYLES[style];
      const p = { ...PALETTES[0], c1: '#ff0000', c2: '#00ff00', c3: '#0000ff' };
      for (const name of ['Hi', 'Logoly', 'International Coffee', '山野咖啡', '龍門Cafe']) {
        for (const [i, o] of allOptions(style).entries()) {
          const spec = { style, fl: fl[i % fl.length], fc: fc[i % fc.length], p, o };
          const where = `${style} ${name} ${JSON.stringify(o)}`;
          for (const drawing of [
            await render(spec, name, '', { bg: true }),
            await render(spec, name, '', { mono: '#123456' }),
            await mark(spec, name),
          ]) {
            expect(drawing.svg, where).not.toMatch(/NaN|undefined|Infinity/);
            expect(drawing.w, where).toBeGreaterThan(0);
            expect(pdfBlob(drawing).size, where).toBeGreaterThan(0);
          }
        }
      }
    },
  );

  it('仿某种排版的风格，第一张用它常见的颜色', () => {
    const specs = createSpecs(7, 3);
    for (const [style, palette] of Object.entries(OWN_PALETTES)) {
      expect(specs.find((spec) => spec.style === style)?.p, style).toEqual(palette);
    }
  });

  it('优酷风格前后两段颜色不同；从右往左读的名字，前半段在右边', async () => {
    const spec = { style: 'youku', fl: 'outfit-700', fc: 'zcool-kuaile', o: { lay: 'h' } };
    const p = { bg: '#ffffff', fg: '#ff0000', ac: '#0000ff' };
    const colors = async (name: string) =>
      [...(await render({ ...spec, p }, name)).svg.matchAll(/fill="(#\w+)"/g)].map((m) => m[1]);
    expect(await colors('Logoly')).toEqual(['#ff0000', '#0000ff']);
    expect(await colors('שלום')).toEqual(['#0000ff', '#ff0000']);
  });

  it('爱心每一块都有一个字，按名字的顺序一直排下去', async () => {
    const spec = { style: 'heart', fl: 'archivo-800', fc: 'zcool-qingke', p: OWN_PALETTES.heart };
    for (const [n, count] of [
      ['5', 18],
      ['7', 27],
    ] as const) {
      const { svg } = await render({ ...spec, o: { kind: 'tile', n, txt: 'no' } }, 'Logoly');
      expect(svg.match(/<rect /g)).toHaveLength(count);
      expect(svg.match(/<path /g)).toHaveLength(count);
    }
    // 名字比格子多也不会出错
    const long = await render({ ...spec, o: { kind: 'tile', n: '5', txt: 'yes' } }, 'A'.repeat(24));
    expect(long.svg).not.toMatch(/NaN/);
  });

  it('画出来的 SVG 只有路径，不带输入的文字', async () => {
    const [{ parts }] = await drawAll('Logoly', '');
    expect(parts[0].svg).not.toContain('<text');
    expect(parts[0].svg).not.toContain('Logoly');
  });

  it('去掉没有字形的字符', () => {
    expect(clean('Hi🙂 there')).toMatchObject({ t: 'Hi there', bad: ['🙂'] });
    expect(STYLES.every(({ id }) => !fits(id, '🙂', ''))).toBe(true);
  });
});

describe('字体占用的内存', () => {
  const { limit } = memory;
  const fonts = () => Object.keys(loaded);
  /** 清字体排在画完以后的下一个任务 */
  const settle = () => new Promise((done) => setTimeout(done));
  const word = (fl: string, name = 'Logoly') =>
    render({ style: 'word', fl, fc: fl, o: {}, p: { bg: '#ffffff', fg: '#111111' } }, name);
  const serve = globalThis.fetch;
  /** 这段时间里取了哪些字体。名字符合 slow 的，等 until 好了才给 */
  const watch = (slow?: RegExp, until?: Promise<unknown>) => {
    const asked: string[] = [];
    vi.stubGlobal('fetch', async (url: string) => {
      const id = /fonts\/([\w-]+)\.woff/.exec(url)?.[1] ?? url;
      asked.push(id);
      if (slow?.test(id)) await until;
      return serve(url);
    });
    return asked;
  };

  beforeEach(async () => {
    // 先把前面的测试留下的全部清掉
    memory.limit = 0;
    await word('inter-700');
    await settle();
    expect(fonts()).toEqual([]);
    expect(memory.used).toBe(0);
    memory.limit = limit;
  });
  afterEach(() => {
    memory.limit = limit;
    vi.stubGlobal('fetch', serve);
  });

  it('超过上限就放掉，再用到时自己回来，画得一样', async () => {
    const asked = watch();
    const first = await word('outfit-700');
    await settle();
    expect(fonts()).toEqual(['outfit-700']);
    memory.limit = 0;
    await word('poppins-700');
    await settle();
    expect(fonts()).toEqual([]);
    expect(await word('outfit-700')).toEqual(first);
    expect(asked).toEqual(['outfit-700', 'poppins-700', 'outfit-700']);
  });

  it('先放掉最久没用的', async () => {
    for (const id of ['outfit-700', 'poppins-700', 'rubik-700', 'outfit-700']) {
      await word(id);
      await settle();
    }
    memory.limit = memory.used;
    await word('lexend-600');
    await settle();
    expect(fonts()).not.toContain('poppins-700');
    expect(fonts()).toEqual(expect.arrayContaining(['outfit-700', 'lexend-600']));
    expect(memory.used).toBeLessThanOrEqual(memory.limit);
  });

  it('还有图在等的字体不放', async () => {
    let arrive = () => {};
    const asked = watch(
      /-x\d$/,
      new Promise<void>((done) => {
        arrive = done;
      }),
    );
    memory.limit = 0;
    // 这张图的第一款字体到了，第二款还在路上；同时别的图画完，开始清
    const waiting = word('noto-sans-sc-900', '山龍');
    await vi.waitFor(() => expect(fonts()).toContain('noto-sans-sc-900'));
    await word('poppins-700');
    await settle();
    expect(fonts()).toEqual(['noto-sans-sc-900']);
    arrive();
    expect((await waiting).svg).toContain('<path');
    await settle();
    expect(fonts()).toEqual([]);
    expect(asked.filter((id) => id === 'noto-sans-sc-900')).toHaveLength(1);
  });

  it('下载失败以后再画一次就好', async () => {
    const asked = watch(/outfit/, Promise.reject(new Error('offline')));
    await expect(word('outfit-700')).rejects.toThrow('offline');
    vi.stubGlobal('fetch', serve);
    expect((await word('outfit-700')).svg).toContain('<path');
    expect(asked).toHaveLength(1);
  });

  it.each([
    ['Logoly', 'coffee and bread'],
    ['山野咖啡', '好豆慢烘'],
    ['龍門書店', '好豆慢烘'],
  ])('首页一面墙用的字体放得下，再画一遍不重新取：%s', async (name, sub) => {
    await drawAll(name, sub);
    await settle();
    expect(memory.used).toBeLessThan(memory.limit * 0.75);
    const asked = watch();
    await drawAll(name, sub);
    expect(asked).toEqual([]);
  });
});
