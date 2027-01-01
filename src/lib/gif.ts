import { encodeText } from './zip';

const MAX_COLORS = 256;
/** 用得最多的颜色是 Logo 自己的颜色，原样保留，只合并边缘上过渡用的颜色 */
const EXACT_COLORS = 48;
const TRANSPARENT = -1;
const EMPTY = -1;

/** GIF 只有透明和不透明两种，半透明的边缘按一半分界 */
const colorAt = (rgba: Uint8ClampedArray, i: number) =>
  rgba[i + 3] < 128 ? TRANSPARENT : (rgba[i] << 16) | (rgba[i + 1] << 8) | rgba[i + 2];

function countColors(rgba: Uint8ClampedArray) {
  const counts = new Map<number, number>();
  for (let i = 0; i < rgba.length; ) {
    const start = i;
    const color = colorAt(rgba, i);
    do i += 4;
    while (i < rgba.length && colorAt(rgba, i) === color);
    counts.set(color, (counts.get(color) ?? 0) + (i - start) / 4);
  }
  return counts;
}

/** 把相近的颜色并到一起取平均，从很细的分法开始，放得下为止 */
function merge(colors: [color: number, count: number][], room: number): number[] {
  for (let drop = 2; ; drop++) {
    const mask = ((0xff >> drop) << drop) * 0x010101;
    const groups = new Map<number, [red: number, green: number, blue: number, count: number]>();
    for (const [color, count] of colors) {
      const sum = groups.get(color & mask) ?? [0, 0, 0, 0];
      sum[0] += (color >> 16) * count;
      sum[1] += ((color >> 8) & 255) * count;
      sum[2] += (color & 255) * count;
      sum[3] += count;
      groups.set(color & mask, sum);
    }
    if (groups.size > room) continue;
    return [...groups.values()].map(([red, green, blue, count]) => {
      const mean = (sum: number) => Math.round(sum / count);
      return (mean(red) << 16) | (mean(green) << 8) | mean(blue);
    });
  }
}

function nearest(color: number, palette: number[]) {
  let best = 0;
  let least = Number.POSITIVE_INFINITY;
  palette.forEach((other, i) => {
    if (other === TRANSPARENT) return;
    const red = (color >> 16) - (other >> 16);
    const green = ((color >> 8) & 255) - ((other >> 8) & 255);
    const blue = (color & 255) - (other & 255);
    const distance = red * red + green * green + blue * blue;
    if (distance < least) {
      least = distance;
      best = i;
    }
  });
  return best;
}

/** 颜色表，和每种颜色在表里的位置。有透明时透明排第一个 */
function makePalette(counts: Map<number, number>) {
  const clear = counts.has(TRANSPARENT) ? [TRANSPARENT] : [];
  const colors = [...counts]
    .filter(([color]) => color !== TRANSPARENT)
    .sort(([, a], [, b]) => b - a);
  const room = MAX_COLORS - clear.length;
  const exact = colors.length > room ? EXACT_COLORS : colors.length;
  const palette = [...clear, ...colors.slice(0, exact).map(([color]) => color)];
  const index = new Map(palette.map((color, i) => [color, i]));
  const rest = colors.slice(exact);
  if (rest.length) {
    palette.push(...merge(rest, room - exact));
    for (const [color] of rest) index.set(color, nearest(color, palette));
  }
  return { palette, index };
}

/** GIF 用的 LZW 压缩，结果已经分成每块最多 255 字节 */
function compress(pixels: Uint8Array, depth: number): Uint8Array<ArrayBuffer> {
  const CLEAR = 1 << depth;
  const END = CLEAR + 1;
  const LIMIT = 4096;
  /** 2 的 14 次方，和下面散列时留下的位数一致 */
  const SLOTS = 1 << 14;

  let out = new Uint8Array(1 << 16);
  let length = 0;
  let block = 0;
  const push = (byte: number) => {
    if (length + 2 > out.length) {
      const larger = new Uint8Array(out.length * 2);
      larger.set(out);
      out = larger;
    }
    if (length === block) length++;
    out[length++] = byte;
    out[block] = length - block - 1;
    if (out[block] === 255) block = length;
  };

  let bits = 0;
  let waiting = 0;
  let width = depth + 1;
  const emit = (code: number) => {
    bits |= code << waiting;
    waiting += width;
    while (waiting >= 8) {
      push(bits & 255);
      bits >>>= 8;
      waiting -= 8;
    }
  };

  // 已经见过的“前一段 + 下一个像素”，放在一张散列表里
  const keys = new Int32Array(SLOTS).fill(EMPTY);
  const codes = new Int32Array(SLOTS);
  let next = END + 1;

  emit(CLEAR);
  let prefix = pixels[0];
  for (let i = 1; i < pixels.length; i++) {
    const key = (prefix << 8) | pixels[i];
    let slot = Math.imul(key, 0x9e3779b1) >>> 18;
    while (keys[slot] !== EMPTY && keys[slot] !== key) slot = (slot + 1) & (SLOTS - 1);
    if (keys[slot] === key) {
      prefix = codes[slot];
      continue;
    }
    emit(prefix);
    prefix = pixels[i];
    if (next === LIMIT) {
      emit(CLEAR);
      keys.fill(EMPTY);
      next = END + 1;
      width = depth + 1;
    } else {
      if (next >= 1 << width) width++;
      keys[slot] = key;
      codes[slot] = next++;
    }
  }
  emit(prefix);
  // 解码的一方读完上一个编号会再记一条，位数可能刚好要加一
  if (next >= 1 << width && width < 12) width++;
  emit(END);
  if (waiting > 0) push(bits & 255);
  // 长度 0 的一块表示结束
  const result = new Uint8Array(length + 1);
  result.set(out.subarray(0, length));
  return result;
}

const uint16 = (value: number) => [value & 255, value >> 8];

/** 一张不会动的 GIF。rgba 是画布里的像素 */
export function gif(rgba: Uint8ClampedArray, width: number, height: number): Blob {
  const { palette, index } = makePalette(countColors(rgba));
  const depth = Math.max(2, Math.ceil(Math.log2(palette.length)));

  const pixels = new Uint8Array(width * height);
  let last = Number.NaN;
  let lastIndex = 0;
  for (let i = 0; i < pixels.length; i++) {
    const color = colorAt(rgba, i * 4);
    if (color !== last) {
      last = color;
      lastIndex = index.get(color) ?? 0;
    }
    pixels[i] = lastIndex;
  }

  const table = new Uint8Array(3 << depth);
  palette.forEach((color, i) => {
    if (color !== TRANSPARENT) table.set([color >> 16, (color >> 8) & 255, color & 255], i * 3);
  });
  const size = [...uint16(width), ...uint16(height)];
  const clear = palette[0] === TRANSPARENT ? [0x21, 0xf9, 4, 1, 0, 0, 0, 0] : [];

  return new Blob(
    [
      encodeText('GIF89a'),
      new Uint8Array([...size, 0xf0 | (depth - 1), 0, 0]),
      table,
      new Uint8Array([...clear, 0x2c, 0, 0, 0, 0, ...size, 0, depth]),
      compress(pixels, depth),
      new Uint8Array([0x3b]),
    ],
    { type: 'image/gif' },
  );
}
