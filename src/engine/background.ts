import * as engine from './engine.js';
import type { Answer, Job, Question, Work } from './worker';

/**
 * 在后台线程（Web Worker）里读字体和画图，参数和结果同引擎里的 render、mark。读一款中文字体
 * 要一百多毫秒，放在页面的线程里，这段时间点什么都没反应。
 *
 * 字体只在那边读，页面这边的引擎只用来查清单、判断名字合不合适，不留字体。
 * 浏览器没有后台线程，或者它开不起来时，改在页面里做，画出来的一样。
 */
export const render = (...args: Parameters<typeof engine.render>) =>
  ask(['render', ...args]) as Promise<engine.Drawing>;
export const mark = (...args: Parameters<typeof engine.mark>) =>
  ask(['mark', ...args]) as Promise<engine.Drawing>;

/** 画这张图要的字体都先拿到、读好，之后画就不用等 */
export async function prepare(...args: Parameters<typeof engine.prepare>) {
  await Promise.all([
    ask(['prepare', ...args]),
    // 页面上也要按清单判断这个名字实际用的是哪款字体
    engine.needsLibrary(...args) && engine.library(),
  ]);
}

/** 画图是不是在后台线程里 */
export const inBackground = () => Boolean(worker);

/** 字体下载进度，页面和后台线程加在一起。返回停止的办法 */
export function watchFonts(report: (progress: { todo: number; bytes: number }) => void) {
  const tell = () =>
    report({ todo: engine.stat.todo + there.todo, bytes: engine.stat.bytes + there.bytes });
  engine.stat.on = tell;
  onProgress = tell;
  return () => {
    engine.stat.on = null;
    onProgress = undefined;
  };
}

interface Asked {
  work: Work;
  resolve: (value: unknown) => void;
  reject: (error: unknown) => void;
}

/** 第一次用到才开。开不起来就是 null，以后都在页面里做 */
let worker: Worker | null | undefined;
const asked = new Map<number, Asked>();
let count = 0;
let there = { todo: 0, bytes: 0 };
let onProgress: (() => void) | undefined;

function ask(work: Work): Promise<unknown> {
  if (worker === undefined) worker = open();
  if (!worker) return here(work);
  const question: Question = { id: count++, work };
  worker.postMessage(question);
  return new Promise((resolve, reject) => asked.set(question.id, { work, resolve, reject }));
}

function here(work: Work): Promise<unknown> {
  const [job, ...args] = work;
  const { prepare, render, mark } = engine;
  return ({ prepare, render, mark }[job] as Job)(...args);
}

/** 只在预览里量，不上线：地址带 #measure-page 就在页面里画 */
const inPage = typeof location !== 'undefined' && location.hash === '#measure-page';

function open() {
  if (inPage) return null;
  if (typeof Worker === 'undefined') return null;
  try {
    const opened = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    opened.onmessage = ({ data }: MessageEvent<Answer>) => receive(data);
    // 画图出的错会当作回答送回来。到这里的是文件没下载成，或者浏览器读不懂
    opened.onerror = (event) => {
      event.preventDefault();
      opened.terminate();
      giveUp();
    };
    return opened;
  } catch {
    return null;
  }
}

function receive(answer: Answer) {
  if (!('id' in answer)) {
    there = answer;
    onProgress?.();
    return;
  }
  const waiting = asked.get(answer.id);
  asked.delete(answer.id);
  if ('error' in answer) waiting?.reject(new Error(answer.error));
  else waiting?.resolve(answer.value);
}

/** 还没回答的，改在页面里做 */
function giveUp() {
  worker = null;
  there = { todo: 0, bytes: 0 };
  onProgress?.();
  const rest = [...asked.values()];
  asked.clear();
  for (const { work, resolve, reject } of rest) here(work).then(resolve, reject);
}
