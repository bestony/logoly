import { beforeEach, describe, expect, it, vi } from 'vitest';
import zh from '~/i18n/languages/zh';
import { buildFavicon, buildIconPack, buildKit, FAVICON_SIZES } from '~/lib/export';
import { createSpecs, resolveSpec } from '~/lib/specs';

const NAME = '山野 "咖啡"';
const spec = resolveSpec(createSpecs(1, 1)[0], { name: NAME, sub: '', field: '' });

/** jsdom 不会画图。这里的“PNG”只有文件头，记着画布的宽和高，正好用来核对尺寸 */
beforeEach(() => {
  URL.createObjectURL = () => 'blob:test';
  URL.revokeObjectURL = () => {};
  HTMLImageElement.prototype.decode = async () => {};
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
    drawImage() {},
  } as unknown as CanvasRenderingContext2D);
  vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation(function (
    this: HTMLCanvasElement,
    done,
  ) {
    const view = new DataView(new ArrayBuffer(24));
    view.setUint32(0, 0x89504e47);
    view.setUint32(16, this.width);
    view.setUint32(20, this.height);
    done(new Blob([view.buffer]));
  });
});

const pngSize = (bytes: Uint8Array) => {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  expect(view.getUint32(0)).toBe(0x89504e47);
  expect(view.getUint32(16)).toBe(view.getUint32(20));
  return view.getUint32(16);
};

/** 我们的 zip 不压缩，从目录里就能把文件取出来 */
async function unzip(blob: Blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  const view = new DataView(bytes.buffer);
  const files = new Map<string, Uint8Array>();
  let at = view.getUint32(bytes.length - 6, true);
  while (view.getUint32(at, true) === 0x02014b50) {
    const size = view.getUint32(at + 24, true);
    const nameLength = view.getUint16(at + 28, true);
    const name = new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + nameLength));
    const start = view.getUint32(at + 42, true) + 30 + nameLength;
    files.set(name, bytes.subarray(start, start + size));
    at += 46 + nameLength;
  }
  return files;
}
const text = (bytes: Uint8Array | undefined) => new TextDecoder().decode(bytes);

describe('网站图标', () => {
  it('favicon.ico 里有几种尺寸，标的和实际的一样大', async () => {
    const blob = await buildFavicon(spec);
    expect(blob.type).toBe('image/x-icon');
    const bytes = new Uint8Array(await blob.arrayBuffer());
    const view = new DataView(bytes.buffer);
    expect(view.getUint16(4, true)).toBe(FAVICON_SIZES.length);
    FAVICON_SIZES.forEach((size, i) => {
      const entry = 6 + 16 * i;
      const start = view.getUint32(entry + 12, true);
      expect(view.getUint8(entry)).toBe(size);
      expect(pngSize(bytes.slice(start, start + view.getUint32(entry + 8, true)))).toBe(size);
    });
  });

  it('图标包里，说明、网页标签和清单提到的文件都在，尺寸对得上', async () => {
    const files = await unzip(await buildIconPack(spec, zh));
    const readme = text(files.get('说明.txt'));
    const hrefs = [...readme.matchAll(/href="\/([^"]+)"/g)].map((match) => match[1]);
    expect(hrefs).toEqual(['favicon.ico', 'icon.svg', 'apple-touch-icon.png', 'site.webmanifest']);
    const listed = [...readme.matchAll(/^ {2}(\S+)\r$/gm)].map((match) => match[1]);
    expect(listed).toEqual(expect.arrayContaining(hrefs));

    const { name, icons } = JSON.parse(text(files.get('site.webmanifest')));
    expect(name).toBe(NAME);
    for (const { src, sizes } of icons) {
      expect(listed).toContain(src);
      expect(`${pngSize(files.get(src) as Uint8Array)}`).toBe(sizes.split('x')[0]);
    }
    for (const file of listed) expect([...files.keys()]).toContain(file);
    for (const size of FAVICON_SIZES) {
      expect(pngSize(files.get(`favicon-${size}.png`) as Uint8Array)).toBe(size);
    }
    expect(pngSize(files.get('apple-touch-icon.png') as Uint8Array)).toBe(180);
    expect(text(files.get('icon.svg'))).toMatch(/^<svg /);
  });

  it('整套里的图标和图标包是同一份', async () => {
    const pack = await unzip(await buildIconPack(spec, zh));
    const kit = await unzip(await buildKit(spec, zh, () => {}));
    for (const [path, bytes] of pack) {
      if (path !== '说明.txt') expect(kit.get(`icon/${path}`), path).toEqual(bytes);
    }
    expect([...kit.keys()].filter((path) => path.startsWith('icon/')).sort()).toEqual(
      [...pack.keys()]
        .filter((path) => path !== '说明.txt')
        .concat('app-icon-1024.png', 'icon.pdf')
        .map((path) => `icon/${path}`)
        .sort(),
    );
  });
});
