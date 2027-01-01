import { readFile } from 'node:fs/promises';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// 字体直接从 public 目录读。Google 上的字体不联网取，用一款内置的代替
vi.stubGlobal('fetch', async (url: string) => {
  const path = url.startsWith('https://fonts.gstatic.com/') ? '/fonts/inter-700.woff' : url;
  const file = await readFile(`${process.cwd()}/public${path}`);
  const bytes = new Uint8Array(file);
  return { ok: true, arrayBuffer: async () => bytes.buffer };
});

// jsdom 没有实现的浏览器功能
window.scrollTo = () => {};
window.IntersectionObserver = class {
  constructor(private report: (entries: { target: Element; isIntersecting: boolean }[]) => void) {}
  observe(target: Element) {
    this.report([{ target, isIntersecting: true }]);
  }
  unobserve() {}
  disconnect() {}
} as unknown as typeof IntersectionObserver;
window.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
Element.prototype.scrollTo = () => {};
Element.prototype.scrollIntoView = () => {};
afterEach(() => {
  cleanup();
  localStorage.clear();
});
