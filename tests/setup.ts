import { readFile } from 'node:fs/promises';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// 字体直接从 public 目录读
vi.stubGlobal('fetch', async (url: string) => {
  const file = await readFile(`${process.cwd()}/public${url}`);
  const bytes = new Uint8Array(file);
  return { ok: true, arrayBuffer: async () => bytes.buffer };
});

// jsdom 没有实现的浏览器功能
window.scrollTo = () => {};
Element.prototype.scrollTo = () => {};
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new Event('close'));
  };
}

afterEach(() => {
  cleanup();
  localStorage.clear();
});
