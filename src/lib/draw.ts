import type { Drawing, RenderOptions } from '~/engine/engine.js';
import { fontOf, library, load, mark, render } from '~/engine/engine.js';
import type { FullSpec } from '~/engine/types';
import { iconMarkup } from './specs';

/**
 * 页面上的 Logo 都在这里排队画，用 draw(spec, { signal, visible, ...怎么画 })。
 *
 * - 一张图画起来要几毫秒，几十张连着画会卡住页面。这里画满 SLICE 毫秒或 BATCH 张，就让浏览器先做别的。
 * - 看得见的先画，其余按先来后到。
 * - 不要了就 abort：还没轮到的直接扔掉，字体到了也不画。已经在画的停不下来，画完留着备用。
 * - 画过的留着，内容一样就不再画。同一张图同时有几处要，也只画一次。
 *
 * 下载不走这里，直接调引擎，不用等墙画完（见 export.ts）。
 * 以后要搬进 Web Worker，换掉 paint 就行，外面不用改。
 */
export function draw(spec: Design, { signal, visible, ...how }: DrawOptions = {}) {
  return new Promise<Drawing>((resolve, reject) => {
    signal?.throwIfAborted();
    const key = keyOf(spec, how);
    const done = drawings.get(key);
    // 画过但看不见的也排队：几十张一起换上去，页面同样会卡
    if (done && (!visible || visible())) {
      keep(key, done);
      resolve(done);
      return;
    }

    const job = jobs.get(key) ?? enqueue(key, spec, how);
    const waiter: Waiter = { resolve, reject, visible };
    job.waiting.add(waiter);
    signal?.addEventListener(
      'abort',
      () => {
        job.waiting.delete(waiter);
        if (!job.waiting.size) forget(job);
        reject(signal.reason);
      },
      { once: true },
    );
  });
}

/** 方案里影响画图的部分。id 和 ik 不影响，可以不给 */
export type Design = Omit<FullSpec, Loose> & Partial<Pick<FullSpec, Loose>>;
type Loose = 'id' | 'ik' | 'sub';

/** 怎么画。mark 是方形小图标，full 是铺满的小图标，其余见引擎的 render */
export interface DrawStyle extends RenderOptions {
  mark?: boolean;
  full?: boolean;
}

export interface DrawOptions extends DrawStyle {
  signal?: AbortSignal;
  /** 现在看得见吗，每次挑下一张时问。不给就算看得见 */
  visible?: () => boolean;
}

interface Waiter {
  resolve: (drawing: Drawing) => void;
  reject: (error: unknown) => void;
  visible: (() => boolean) | undefined;
}

interface Job {
  key: string;
  spec: Design;
  how: DrawStyle;
  /** 名字用的那款字体。已经画过的不用管字体，是空的 */
  font: string;
  /** 在等这张图的地方，空了就不用画 */
  waiting: Set<Waiter>;
}

/** 连着画这么久就停一下。一帧是 16 毫秒，留一半给页面 */
const SLICE = 8;
/** 一次最多交出这么多张。图换到页面上也要时间，一张大约半毫秒，不算在 SLICE 里 */
const BATCH = 12;
/** 留着的图一共这么多字符，够几百张 */
const KEEP = 6_000_000;

const drawings = new Map<string, Drawing>();
let kept = 0;
/** 还没画好的 */
const jobs = new Map<string, Job>();
/** 字体到了，等着画的 */
const ready = new Set<Job>();
/** 还差别的字体文件的那几款字体，见 run */
const held = new Set<string>();
let running = false;

/** 整个方案都算进去，引擎以后多认一个字段也不会拿错图。副标题只有“主副标题”用得到 */
function keyOf(spec: Design, how: DrawStyle) {
  const { id: _, ik: __, sub, ...look } = spec as FullSpec;
  return JSON.stringify([look, spec.style === 'sub' ? sub : '', how]);
}

function paint({ spec, how: { mark: small, full, ...options } }: Job) {
  const icon = iconMarkup(spec.icon);
  return small
    ? mark(spec, spec.name, icon, { full, size: options.size })
    : render(spec, spec.name, icon, options);
}

/** 有这些文字时，先有 Google 字体的清单才知道用哪款字体，和引擎里的 needsLibrary 一致 */
const NEEDS_LIBRARY = /[^\0-\xff\u2000-\u9fff]/;

function enqueue(key: string, spec: Design, how: DrawStyle) {
  const job: Job = { key, spec, how, font: '', waiting: new Set() };
  jobs.set(key, job);
  prepare(job);
  return job;
}

/** 扔掉之后，同一张图可能又有人要，那是另一个 job */
function forget(job: Job) {
  if (jobs.get(job.key) === job) jobs.delete(job.key);
}

/** 先把字体拿到再排队，免得同一款字体一到，等它的图一口气全画了 */
async function prepare(job: Job) {
  try {
    if (!drawings.has(job.key)) {
      if (NEEDS_LIBRARY.test(job.spec.name)) await library();
      job.font = fontOf(job.spec, job.spec.name);
      await load(job.font);
    }
  } catch (error) {
    settle(job, ({ reject }) => reject(error));
    return;
  }
  ready.add(job);
  run();
}

function settle(job: Job, tell: (waiter: Waiter) => void) {
  forget(job);
  for (const waiter of job.waiting) tell(waiter);
}

async function run() {
  if (running) return;
  running = true;
  await nextTask();
  let pauseAt = performance.now() + SLICE;
  let count = 0;
  for (let job = next(); job; job = next()) {
    const { font } = job;
    const painted = finish(job);
    // 字体都在的话马上就画好了。不然是还差细体、生僻字之类的文件：
    // 让它自己等，同一款字体的别的图也先不画，免得文件一到又一起画
    if (!(await Promise.race([painted, nextTask().then(() => false)]))) {
      held.add(font);
      painted.then(() => {
        held.delete(font);
        run();
      });
    }
    if (++count >= BATCH || performance.now() >= pauseAt) {
      await nextTask();
      pauseAt = performance.now() + SLICE;
      count = 0;
    }
  }
  running = false;
}

/** 画好一张，交给要它的地方 */
async function finish(job: Job) {
  try {
    const drawing = drawings.get(job.key) ?? (await paint(job));
    keep(job.key, drawing);
    settle(job, ({ resolve }) => resolve(drawing));
  } catch (error) {
    settle(job, ({ reject }) => reject(error));
  }
  return true;
}

function next() {
  let first: Job | undefined;
  for (const job of ready) {
    if (!job.waiting.size) ready.delete(job);
    else if (!held.has(job.font)) {
      first ??= job;
      if ([...job.waiting].some(({ visible }) => !visible || visible())) {
        first = job;
        break;
      }
    }
  }
  if (first) ready.delete(first);
  return first;
}

/** 留着备用。刚用过的排到最后，先清掉最久没用的 */
function keep(key: string, drawing: Drawing) {
  const known = drawings.get(key);
  if (known) {
    drawings.delete(key);
    kept -= sizeOf(key, known);
  }
  drawings.set(key, drawing);
  kept += sizeOf(key, drawing);
  for (const [oldest, old] of drawings) {
    if (kept <= KEEP) break;
    drawings.delete(oldest);
    kept -= sizeOf(oldest, old);
  }
}

const sizeOf = (key: string, { svg }: Drawing) => key.length + svg.length;

/**
 * 让浏览器先处理点击、滚动和刷新画面，再接着做。
 * 用 MessageChannel，因为 setTimeout 连着用几次以后，每次至少要等 4 毫秒
 */
function nextTask() {
  return new Promise<void>((resolve) => {
    tasks.push(resolve);
    if (!channel) {
      channel = new MessageChannel();
      channel.port1.onmessage = () => tasks.shift()?.();
    }
    channel.port2.postMessage(0);
  });
}
const tasks: (() => void)[] = [];
/** 用到才建：在 Node 里建了会让进程退不出来，而构建时只读这个文件，不画图 */
let channel: MessageChannel | undefined;
