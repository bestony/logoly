import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Design } from '~/lib/draw';

const design = (name: string, more: Partial<Design> = {}): Design => ({
  style: 'split',
  fl: 'inter-700',
  fc: 'noto-sans-sc-900',
  p: { fg: '#111111', bg: '#ffffff', ac: '#ff9900', on: '#000000' },
  o: { dir: 'h' },
  name,
  ...more,
});
/** 剪裁和蒙版的编号每画一次都往后数，两边各数各的 */
const plain = ({ svg, ...size }: { svg: string }) => ({
  ...size,
  svg: svg.replace(/"[cm]\d+"|#[cm]\d+/g, '#'),
});

/** 真的跑一遍 worker.ts，用自己的一份引擎，和页面来回传的都是复制品，和浏览器里一样 */
class FakeWorker {
  static all: FakeWorker[] = [];
  onmessage: ((event: { data: unknown }) => void) | null = null;
  onerror: ((event: { preventDefault: () => void }) => void) | null = null;
  asked: unknown[][] = [];
  closed = false;
  private ready: Promise<{ onmessage: (event: { data: unknown }) => void }>;
  constructor() {
    FakeWorker.all.push(this);
    this.ready = this.start();
  }
  private async start() {
    vi.resetModules();
    const scope = {
      onmessage: (_: { data: unknown }) => {},
      postMessage: (data: unknown) => {
        const copy = structuredClone(data);
        setTimeout(() => this.closed || this.onmessage?.({ data: copy }));
      },
    };
    vi.stubGlobal('self', scope);
    await import('~/engine/worker');
    vi.stubGlobal('self', globalThis);
    return scope;
  }
  async postMessage(data: { work: unknown[] }) {
    const copy = structuredClone(data);
    this.asked.push(copy.work);
    (await this.ready).onmessage({ data: copy });
  }
  terminate() {
    this.closed = true;
  }
}

/** 开不起来：文件没下载成，或者浏览器读不懂 */
class BrokenWorker extends FakeWorker {
  async postMessage(data: { work: unknown[] }) {
    this.asked.push(data.work);
    setTimeout(() => this.closed || this.onerror?.({ preventDefault() {} }));
  }
}

beforeEach(() => {
  vi.resetModules();
  FakeWorker.all = [];
});
afterEach(() => {
  vi.stubGlobal('Worker', undefined);
});

describe('后台线程', () => {
  it('画出来的和在页面里画的一样，页面里不读字体', async () => {
    vi.stubGlobal('Worker', FakeWorker);
    const background = await import('~/engine/background');
    const here = await import('~/engine/engine.js');
    const jobs = ['Logoly', '山野咖啡'].map((name) => design(name));
    const there = [];
    for (const spec of jobs) {
      await background.prepare(spec, spec.name);
      there.push(await background.render(spec, spec.name, undefined, { mono: '#000000' }));
      there.push(await background.mark(spec, spec.name, undefined, { full: true, size: 64 }));
    }
    expect(background.inBackground()).toBe(true);
    expect(FakeWorker.all).toHaveLength(1);
    expect(Object.keys(here.loaded)).toEqual([]);
    const direct = [];
    for (const spec of jobs) {
      direct.push(await here.render(spec, spec.name, undefined, { mono: '#000000' }));
      direct.push(await here.mark(spec, spec.name, undefined, { full: true, size: 64 }));
    }
    expect(there.map(plain)).toEqual(direct.map(plain));
  });

  it('要先查清单的名字，页面上也有清单', async () => {
    vi.stubGlobal('Worker', FakeWorker);
    const { prepare } = await import('~/engine/background');
    // 要在后台线程开起来之前拿，之后拿到的是它那一份
    const { GF } = await import('~/engine/engine.js');
    await prepare(design('Logoly'), 'Logoly');
    expect(GF.list).toHaveLength(0);
    await prepare(design('Καφές'), 'Καφές');
    expect(GF.list.length).toBeGreaterThan(0);
  });

  it('画不出来时说明原因，后面的照画', async () => {
    vi.stubGlobal('Worker', FakeWorker);
    const { render } = await import('~/engine/background');
    const missing = design('Logoly', { fl: 'gf:没有这款:400' });
    await expect(render(missing, 'Logoly')).rejects.toThrow('没有这款字体');
    expect((await render(design('Logoly'), 'Logoly')).svg).toContain('<svg');
  });

  it('报告后台线程里的下载进度，停了就不报', async () => {
    vi.stubGlobal('Worker', FakeWorker);
    const { prepare, watchFonts } = await import('~/engine/background');
    const seen: number[] = [];
    const stop = watchFonts(({ todo }) => seen.push(todo));
    await prepare(design('Logoly'), 'Logoly');
    await vi.waitFor(() => expect(seen.at(-1)).toBe(0));
    expect(Math.max(...seen)).toBeGreaterThan(0);
    stop();
    seen.length = 0;
    await prepare(design('Logoly', { fl: 'outfit-700' }), 'Logoly');
    expect(seen).toEqual([]);
  });

  it.each([
    ['开不起来', BrokenWorker],
    [
      '不让开',
      class {
        constructor() {
          throw new Error('blocked');
        }
      },
    ],
    ['没有后台线程', undefined],
  ])('%s时，在页面里画，已经交过去的也不丢', async (_, broken) => {
    vi.stubGlobal('Worker', broken);
    const { inBackground, render } = await import('~/engine/background');
    const names = ['One', 'Two', 'Three'];
    const drawings = await Promise.all(names.map((name) => render(design(name), name)));
    expect(new Set(drawings.map(({ svg }) => svg)).size).toBe(3);
    expect(inBackground()).toBe(false);
    expect((await render(design('Four'), 'Four')).svg).toContain('<svg');
    expect(FakeWorker.all.length).toBeLessThanOrEqual(1);
  });
});

describe('排队交给后台线程', () => {
  it('一次只交几张，还没交的可以不要，看得见的先交', async () => {
    vi.stubGlobal('Worker', FakeWorker);
    const { draw } = await import('~/lib/draw');
    const names = Array.from({ length: 12 }, (_, i) => `Name ${i}`);
    // 字体先读好，这样所有的图一起排上队
    await draw(design('Start'));
    const control = new AbortController();
    const drawn = () =>
      FakeWorker.all[0].asked.filter(([job]) => job === 'render').map(([, , name]) => name);
    const jobs = names.map((name, i) =>
      draw(design(name), {
        visible: () => i > 8,
        signal: i === 8 ? control.signal : undefined,
      }).catch(() => 'dropped'),
    );
    await Promise.race(jobs);
    expect(drawn().length).toBeLessThan(8);
    control.abort();
    const results = await Promise.all(jobs);
    expect(results.filter((result) => result === 'dropped')).toHaveLength(1);
    expect(drawn()).not.toContain('Name 8');
    // 前几张可能在别的排上队之前就交出去了，之后先轮到看得见的
    expect(drawn().indexOf('Name 11')).toBeLessThan(drawn().indexOf('Name 7'));
  });
});
