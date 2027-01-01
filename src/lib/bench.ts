/** 只用来量，量完就删 */
const bench = { draws: 0, renders: 0, tasks: [] as number[], start: 0, last: 0, editor: 0 };
export const countDraw = () => {
  bench.draws++;
  bench.last = performance.now();
};
export const countCard = () => {
  bench.renders++;
};
if (typeof window !== 'undefined') {
  const reset = () => {
    Object.assign(bench, { draws: 0, renders: 0, tasks: [], start: performance.now(), last: 0 });
  };
  new PerformanceObserver((list) => {
    for (const { duration } of list.getEntries()) bench.tasks.push(Math.round(duration));
  }).observe({ type: 'longtask', buffered: true });
  addEventListener('load', () => {
    const box = document.createElement('div');
    box.style.cssText =
      'position:fixed;left:0;bottom:0;z-index:99;background:#ff0;color:#000;font:14px monospace;padding:6px';
    const text = document.createElement('output');
    const button = document.createElement('button');
    button.textContent = 'bench reset';
    button.onclick = reset;
    box.append(text, button);
    setTimeout(() => document.body.append(box), 1500);
    setInterval(() => {
      const sum = bench.tasks.reduce((a, b) => a + b, 0);
      const over = bench.tasks.reduce((a, b) => a + b - 50, 0);
      const editor = performance.getEntriesByType('resource').find((r) => /editor-/.test(r.name));
      const fonts = performance.getEntriesByType('resource').filter((r) => /woff/.test(r.name));
      text.textContent = `BENCH draws=${bench.draws} cards=${bench.renders} long=${bench.tasks.length} max=${Math.max(0, ...bench.tasks)} sum=${sum} over50=${over} last=${Math.round(bench.last - bench.start)} editorAt=${editor ? Math.round(editor.startTime) : 'no'} fonts=${fonts.length} imgs=${document.querySelectorAll('.wall img').length} `;
    }, 300);
  });
}
