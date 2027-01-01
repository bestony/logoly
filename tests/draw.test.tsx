import { act, render as mount } from '@testing-library/react';
import { useCallback } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Markup, useDrawing, useLogo } from '~/components/logo-svg';
import * as engine from '~/engine/engine.js';
import type { FullSpec } from '~/engine/types';
import { type Design, type DrawOptions, draw } from '~/lib/draw';

vi.mock('~/engine/engine.js', async (original) => {
  const real = await original<typeof engine>();
  return { ...real, load: vi.fn(real.load), render: vi.fn(real.render), mark: vi.fn(real.mark) };
});
const { load, render, mark } = vi.mocked(engine);

// Node 的 MessageChannel 会一口气处理完排着的消息，浏览器是一条算一个任务。这里照浏览器的来
vi.stubGlobal(
  'MessageChannel',
  class {
    port1 = { onmessage: () => {} };
    port2 = { postMessage: () => setTimeout(() => this.port1.onmessage()) };
  },
);

/** 每条测试用自己的名字，不然前面画过的会直接拿来用 */
let count = 0;
const design = (more: Partial<Design> = {}): Design => ({
  style: 'word',
  fl: 'inter-700',
  fc: 'noto-sans-sc-900',
  p: { fg: '#111111', bg: '#ffffff' },
  o: { ln: '1' },
  name: `Name ${count++}`,
  ...more,
});
const names = () => render.mock.calls.map(([, name]) => name);
/** 画一张要这么久 */
const slow = (ms: number) =>
  render.mockImplementation(async () => {
    const end = performance.now() + ms;
    while (performance.now() < end);
    return { w: 1, h: 1, svg: '<svg/>' };
  });

/** 蒙版的编号每画一次都不同 */
const plain = async (drawing: Promise<engine.Drawing>) => {
  const { svg, ...size } = await drawing;
  return { ...size, svg: svg.replace(/"m\d+"|#m\d+/g, 'm') };
};

let real: typeof engine;
beforeEach(async () => {
  real = await vi.importActual<typeof engine>('~/engine/engine.js');
  await real.load('inter-700');
});
afterEach(() => {
  for (const [mock, original] of [
    [load, real.load],
    [render, real.render],
    [mark, real.mark],
  ] as const) {
    mock.mockReset();
    mock.mockImplementation(original as never);
  }
});

describe('排队画图', () => {
  it('和直接调引擎画的一样', async () => {
    const spec = design({ style: 'icon', o: { base: 'fill' }, icon: 'coffee' });
    const { iconMarkup } = await import('~/lib/specs');
    const icon = iconMarkup('coffee');
    expect(icon).toBeTruthy();
    const { name } = spec;
    for (const [how, expected] of [
      [{}, real.render(spec, name, icon)],
      [{ mono: '#000000', pad: 0.1 }, real.render(spec, name, icon, { mono: '#000000', pad: 0.1 })],
      [{ mark: true }, real.mark(spec, name, icon)],
      [
        { mark: true, full: true, size: 180 },
        real.mark(spec, name, icon, { full: true, size: 180 }),
      ],
    ] as const) {
      expect(await plain(draw(spec, how))).toEqual(await plain(expected));
    }
  });

  it('画一会儿就停一下，让页面先做别的', async () => {
    slow(5);
    let turns = 0;
    const other = setInterval(() => turns++);
    await Promise.all(Array.from({ length: 12 }, () => draw(design())));
    clearInterval(other);
    // 一共 60 毫秒，每次最多连着画两三张
    expect(turns).toBeGreaterThanOrEqual(4);
  });

  it('不要了的不画，其余照画', async () => {
    const control = new AbortController();
    const [a, b, c] = [design(), design(), design()];
    const first = draw(a);
    const dropped = draw(b, { signal: control.signal });
    const last = draw(c);
    control.abort();
    await expect(dropped).rejects.toBe(control.signal.reason);
    await Promise.all([first, last]);
    expect(names()).toEqual([a.name, c.name]);
    await expect(draw(b, { signal: control.signal })).rejects.toBe(control.signal.reason);
  });

  it('字体下载回来时已经不要了，就不画', async () => {
    let arrive = () => {};
    load.mockImplementation(
      () =>
        new Promise((resolve) => {
          arrive = () => resolve(undefined);
        }),
    );
    const control = new AbortController();
    const dropped = draw(design(), { signal: control.signal });
    await vi.waitFor(() => expect(load).toHaveBeenCalled());
    control.abort();
    await expect(dropped).rejects.toBeTruthy();
    arrive();
    load.mockImplementation(real.load);
    const wanted = design();
    await draw(wanted);
    expect(names()).toEqual([wanted.name]);
  });

  it('看得见的先画，开始之后才看得见的也算', async () => {
    slow(10);
    const [a, b, c, d] = [design(), design(), design(), design()];
    let scrolled = false;
    const jobs = [
      draw(a, { visible: () => false }),
      draw(b, { visible: () => scrolled }),
      draw(c),
      draw(d, { visible: () => false }),
    ];
    jobs[2].then(() => {
      scrolled = true;
    });
    await Promise.all(jobs);
    expect(names()).toEqual([c.name, b.name, a.name, d.name]);
  });

  it('画过的不再画，几处同时要也只画一次', async () => {
    const spec = { ...design(), id: 'one', ik: 1, sub: 'coffee' };
    const control = new AbortController();
    const quit = draw(spec, { signal: control.signal });
    const [one, two] = [draw(spec), draw({ ...spec, id: 'two', ik: 2, sub: 'tea' })];
    // 一处不要了，不影响别处
    control.abort();
    await expect(quit).rejects.toBeTruthy();
    expect(await one).toBe(await two);
    expect(await draw(spec)).toBe(await one);
    expect(render).toHaveBeenCalledTimes(1);
    await draw({ ...spec, track: 0.2 });
    await draw(spec, { pad: 0.1 });
    expect(render).toHaveBeenCalledTimes(3);
  });

  it('画过但看不见的，分几次交出去，也不重画', async () => {
    const specs = Array.from({ length: 30 }, () => design());
    await Promise.all(specs.map((spec) => draw(spec)));
    render.mockClear();
    let turns = 0;
    const turnOf = async (drawing: Promise<unknown>) => {
      await drawing;
      return turns;
    };
    const other = setInterval(() => turns++);
    const seen = turnOf(draw(specs[0], { visible: () => true }));
    const rest = await Promise.all(
      specs.map((spec) => turnOf(draw(spec, { visible: () => false }))),
    );
    clearInterval(other);
    expect(await seen).toBe(0);
    expect(new Set(rest).size).toBeGreaterThanOrEqual(2);
    expect(render).not.toHaveBeenCalled();
  });

  it('留着的有上限，先清掉最久没用的', async () => {
    const big = { w: 1, h: 1, svg: 'x'.repeat(2_500_000) };
    render.mockResolvedValue(big);
    const [a, b, c] = [design(), design(), design()];
    await draw(a);
    await draw(b);
    await draw(a);
    await draw(c);
    await draw(a);
    expect(names()).toEqual([a.name, b.name, c.name]);
    await draw(b);
    expect(names()).toEqual([a.name, b.name, c.name, b.name]);
  });

  it('副标题只在用得到的风格里算不一样', async () => {
    const spec = design({ style: 'sub', o: {}, sub: 'coffee' });
    const tea = await draw({ ...spec, sub: 'tea house' });
    expect((await draw(spec)).svg).not.toBe(tea.svg);
  });

  it('画不出来就报错，不影响后面的，再试一次会重画', async () => {
    const spec = design();
    render.mockRejectedValueOnce(new Error('画坏了'));
    const [broken, fine] = [draw(spec), draw(design())];
    await expect(broken).rejects.toThrow('画坏了');
    expect((await fine).svg).toContain('<svg');
    expect((await draw(spec)).svg).toContain('<svg');
    load.mockRejectedValueOnce(new Error('没下载成'));
    await expect(draw(design())).rejects.toThrow('没下载成');
  });

  it('还差别的字体文件时，不挡住别的字体，同款字体的先等着', async () => {
    let arrive = () => {};
    const [a, b, c] = [design(), design(), design({ fl: 'outfit-700' })];
    render.mockImplementationOnce(
      (...args) =>
        new Promise((resolve) => {
          arrive = () => resolve(real.render(...args));
        }),
    );
    const waiting = draw(a);
    const same = draw(b);
    await draw(c);
    expect(names()).toEqual([a.name, c.name]);
    arrive();
    await Promise.all([waiting, same]);
    expect(names()).toEqual([a.name, c.name, b.name]);
  });
});

function Logo({ spec }: { spec: FullSpec }) {
  const { value, ref } = useLogo(spec);
  return <Markup ref={ref} svg={value?.svg} />;
}

/** 每个 name 当作滑块停在一个位置，arrive 里是还在画的 */
const slides = { shown: [] as string[], arrive: new Map<string, () => void>() };
function Follow({ name }: { name: string }) {
  const { shown, arrive } = slides;
  const run = useCallback(
    ({ signal }: DrawOptions) => {
      signal?.addEventListener('abort', () => arrive.delete(name));
      return new Promise<string>((resolve, reject) => {
        arrive.set(name, () => (name === 'bad' ? reject(new Error(name)) : resolve(name)));
      });
    },
    [name, arrive],
  );
  const { value, failed } = useDrawing(run, { follow: true });
  const now = failed ? 'failed' : value;
  if (now && now !== shown.at(-1)) shown.push(now);
  return null;
}

describe('useLogo', () => {
  const full = (): FullSpec => ({ ...design(), id: 'x', ik: 0, sub: '' });
  const image = () => document.querySelector('.art img')?.getAttribute('src');

  it('换得太快时，中间的不画，旧图留到新图画好', async () => {
    const [a, b, c] = [full(), full(), full()];
    const { rerender } = mount(<Logo spec={a} />);
    await vi.waitFor(() => expect(image()).toBeTruthy());
    const before = image();
    rerender(<Logo spec={b} />);
    rerender(<Logo spec={c} />);
    expect(image()).toBe(before);
    await vi.waitFor(() => expect(image()).not.toBe(before));
    expect(names()).toEqual([a.name, c.name]);
  });

  it('拖滑块时画得再慢，图也跟着动，只跳过中间的', async () => {
    const { shown, arrive } = slides;
    const finish = (name: string) => act(async () => arrive.get(name)?.());
    const { rerender, unmount } = mount(<Follow name="1" />);
    for (const name of ['2', '3', '4']) rerender(<Follow name={name} />);
    expect([...arrive.keys()]).toEqual(['1', '4']);
    await finish('1');
    for (const name of ['5', '6']) rerender(<Follow name={name} />);
    expect([...arrive.keys()]).toEqual(['1', '4', '6']);
    // 新的先好，旧的就不要了
    await finish('6');
    await finish('4');
    expect(shown).toEqual(['1', '6']);

    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    rerender(<Follow name="bad" />);
    rerender(<Follow name="7" />);
    await finish('bad');
    expect(shown).toEqual(['1', '6']);
    await finish('7');
    rerender(<Follow name="bad" />);
    await finish('bad');
    expect(shown).toEqual(['1', '6', '7', 'failed']);
    log.mockRestore();
    rerender(<Follow name="8" />);
    unmount();
    expect(arrive.has('8')).toBe(false);
  });

  it('不在了就不画，也不报错', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { unmount } = mount(<Logo spec={full()} />);
    unmount();
    await act(() => draw(design()).then(() => {}));
    expect(render).toHaveBeenCalledTimes(1);
    expect(log).not.toHaveBeenCalled();
    log.mockRestore();
  });
});
