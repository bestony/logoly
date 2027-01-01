import { describe, expect, it } from 'vitest';
import { gif } from '~/lib/gif';

const bytesOf = (blob: Blob) =>
  new Promise<Uint8Array>((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(new Uint8Array(reader.result as ArrayBuffer));
    reader.readAsArrayBuffer(blob);
  });

/** 按规范一步步读回来，返回尺寸、颜色数和每个像素的颜色，透明是 null */
async function decode(blob: Blob) {
  const bytes = await bytesOf(blob);
  const u16 = (at: number) => bytes[at] | (bytes[at + 1] << 8);
  expect(String.fromCharCode(...bytes.subarray(0, 6))).toBe('GIF89a');
  const tableSize = 2 << (bytes[10] & 7);
  const color = (i: number) =>
    [...bytes.subarray(13 + i * 3, 16 + i * 3)]
      .map((part) => part.toString(16).padStart(2, '0'))
      .join('');
  let at = 13 + tableSize * 3;
  let clear = -1;
  if (bytes[at] === 0x21) {
    expect(bytes[at + 1]).toBe(0xf9);
    if (bytes[at + 3] & 1) clear = bytes[at + 6];
    at += 8;
  }
  expect(bytes[at]).toBe(0x2c);
  const [width, height] = [u16(at + 5), u16(at + 7)];
  expect([u16(6), u16(8)]).toEqual([width, height]);
  const depth = bytes[at + 10];
  const data: number[] = [];
  for (at += 11; bytes[at]; at += bytes[at] + 1) {
    for (let i = 1; i <= bytes[at]; i++) data.push(bytes[at + i]);
  }
  // 只有一帧，后面直接是结束标记
  expect([...bytes.subarray(at)]).toEqual([0, 0x3b]);

  const CLEAR = 1 << depth;
  let size = depth + 1;
  let bit = 0;
  const read = () => {
    let code = 0;
    for (let i = 0; i < size; i++, bit++) code |= ((data[bit >> 3] >> (bit & 7)) & 1) << i;
    return code;
  };
  const roots = Array.from({ length: CLEAR + 2 }, (_, i) => [i]);
  let table = [...roots];
  let before: number[] | undefined;
  const pixels: number[] = [];
  for (let code = read(); code !== CLEAR + 1; code = read()) {
    if (code === CLEAR) {
      table = [...roots];
      size = depth + 1;
      before = undefined;
      continue;
    }
    const run = table[code] ?? [...(before as number[]), (before as number[])[0]];
    for (const pixel of run) pixels.push(pixel);
    if (before && table.length < 4096) {
      table.push([...before, run[0]]);
      if (table.length === 1 << size && size < 12) size++;
    }
    before = run;
  }
  expect(Math.ceil(bit / 8)).toBe(data.length);
  return {
    width,
    height,
    used: new Set(pixels).size,
    pixels: pixels.map((i) => (i === clear ? null : color(i))),
  };
}

/** draw 返回一个像素的颜色，[红, 绿, 蓝, 不透明度] */
function picture(
  width: number,
  height: number,
  draw: (x: number, y: number) => [number, number, number, number],
) {
  const rgba = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i++) rgba.set(draw(i % width, Math.floor(i / width)), i * 4);
  return gif(rgba, width, height);
}
const hex = (...parts: number[]) =>
  parts.map((part) => part.toString(16).padStart(2, '0')).join('');

describe('GIF', () => {
  it('颜色不多时一点不差', async () => {
    const { width, height, pixels } = await decode(
      picture(7, 3, (x) => (x < 3 ? [255, 153, 0, 255] : [0, 0, 0, 255])),
    );
    expect([width, height]).toEqual([7, 3]);
    expect(pixels).toEqual(Array.from({ length: 21 }, (_, i) => (i % 7 < 3 ? 'ff9900' : '000000')));
  });

  it.each([1, 2, 3, 5, 17, 129, 255, 256])('%i 种颜色，编号表写满重来也读得回来', async (count) => {
    let seed = 1;
    const wanted: string[] = [];
    const { pixels } = await decode(
      picture(150, 130, () => {
        seed = (seed * 48271) % 2147483647;
        const color = [seed % count, 7, 200];
        wanted.push(hex(...color));
        return [color[0], color[1], color[2], 255];
      }),
    );
    expect(pixels).toEqual(wanted);
  });

  it('任何长度都能正确收尾', async () => {
    for (let length = 1; length < 300; length++) {
      const { pixels } = await decode(picture(length, 1, (x) => [(x * x) % 4, 0, 0, 255]));
      expect(pixels).toHaveLength(length);
    }
  });

  it('透明的地方还是透明，半透明的边缘按一半分界', async () => {
    const { pixels } = await decode(picture(4, 1, (x) => [9, 9, 9, [0, 127, 128, 255][x]]));
    expect(pixels).toEqual([null, null, '090909', '090909']);
  });

  it('过渡色太多时合并，Logo 自己的颜色不变，别的只差一点', async () => {
    const wanted: number[][] = [];
    const { pixels, used } = await decode(
      picture(200, 100, (x, y) => {
        const color = y < 50 ? [255, 153, 0] : [x, 255 - x, (x * y) % 256];
        wanted.push(color);
        return [color[0], color[1], color[2], x === 0 ? 0 : 255];
      }),
    );
    expect(used).toBeLessThanOrEqual(256);
    for (const [i, pixel] of pixels.entries()) {
      if (i % 200 === 0 || i < 200 * 50) {
        expect(pixel).toBe(i % 200 === 0 ? null : 'ff9900');
        continue;
      }
      const got = [0, 2, 4].map((at) => Number.parseInt((pixel as string).slice(at, at + 2), 16));
      const gap = Math.max(...got.map((part, at) => Math.abs(part - wanted[i][at])));
      expect(gap).toBeLessThan(64);
    }
  });
});
