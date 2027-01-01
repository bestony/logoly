import { mark, prepare, render, stat } from './engine.js';

/** 要做的事和它的参数，和引擎里的同名函数一样 */
export type Work =
  | ['prepare', ...Parameters<typeof prepare>]
  | ['render', ...Parameters<typeof render>]
  | ['mark', ...Parameters<typeof mark>];
/** 三件事的参数各不相同，Work 里已经配好了，调用时不用再分 */
export type Job = (...args: unknown[]) => Promise<unknown>;
export type Question = { id: number; work: Work };
export type Answer =
  { id: number; value: unknown } | { id: number; error: string } | { todo: number; bytes: number };

/** 下载进度最多隔这么久报一次，开始和结束马上报 */
const REPORT_EVERY = 100;

const thread = self;
const tell = (answer: Answer) => thread.postMessage(answer);
const jobs = { prepare, render, mark };

let reportedAt = 0;
let reported = 0;
stat.on = ({ todo, bytes }) => {
  const now = performance.now();
  if (todo === reported && now - reportedAt < REPORT_EVERY) return;
  reported = todo;
  reportedAt = now;
  tell({ todo, bytes });
};

thread.onmessage = async ({ data: { id, work } }: MessageEvent<Question>) => {
  const [job, ...args] = work;
  try {
    tell({ id, value: await (jobs[job] as Job)(...args) });
  } catch (error) {
    tell({ id, error: error instanceof Error ? error.message : String(error) });
  }
};
