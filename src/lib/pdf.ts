/**
 * 把引擎画的 SVG 写成一页矢量 PDF。
 *
 * 引擎只用到很少几种 SVG 元素，文字也已经是路径，所以直接翻译成 PDF 的绘图指令：
 * 不嵌字体，也不把图转成像素。遇到不认识的元素或写法就报错，不悄悄漏画。
 */

type Matrix = [number, number, number, number, number, number];

interface Style {
  fill: string;
  stroke: string;
  /** currentColor 指的颜色 */
  color: string;
  width: number;
  cap: string;
  join: string;
}

const START: Style = {
  fill: '#000000',
  stroke: 'none',
  color: '#000000',
  width: 1,
  cap: 'butt',
  join: 'miter',
};

/** 页面长边，单位是点。矢量图放大不会糊，10 英寸只是打开时的大小 */
const LONG_SIDE = 720;
const CAPS = ['butt', 'round', 'square'];
const JOINS = ['miter', 'round', 'bevel'];
/** 用三次曲线画四分之一圆时，控制点到端点的距离 */
const KAPPA = 0.5522847498;

const n = (value: number) => {
  if (!Number.isFinite(value)) throw new Error('bad number in svg');
  return String(Math.round(value * 1e4) / 1e4 || 0);
};
const op = (name: string, ...values: number[]) => [...values.map(n), name].join(' ');
const numbers = (text: string) =>
  (text.match(/[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) ?? []).map(Number);

export function pdfBlob({ svg }: { svg: string }): Blob {
  const root = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement;
  const [x, y, w, h] = numbers(root.getAttribute('viewBox') ?? '');
  const scale = LONG_SIDE / Math.max(w, h);
  const page = `[0 0 ${n(w * scale)} ${n(h * scale)}]`;
  const masks: string[] = [];

  const byId = (reference: string | null) => {
    const id = reference?.match(/#([^)]+)/)?.[1];
    const target = [...root.querySelectorAll('[id]')].find((node) => node.id === id);
    if (!target) throw new Error(`missing ${reference}`);
    return target;
  };

  const draw = (node: Element, inherited: Style): string => {
    const tag = node.localName;
    if (tag === 'defs') return '';
    const style = readStyle(node, inherited);
    const inner: string[] = [];

    const clip = node.getAttribute('clip-path');
    if (clip) for (const shape of byId(clip).children) inner.push(outline(shape), 'W n');
    const mask = node.getAttribute('mask');
    if (mask) {
      const content = [...byId(mask).children].map((child) => draw(child, START)).join('\n');
      inner.push(`/M${masks.push(content) - 1} gs`);
    }

    if (tag === 'g' || tag === 'svg') {
      for (const child of node.children) inner.push(draw(child, style));
    } else if (tag === 'use') {
      inner.push(op('cm', 1, 0, 0, 1, number(node, 'x'), number(node, 'y')));
      inner.push(draw(byId(node.getAttribute('href')), style));
    } else {
      inner.push(paint(outline(node), style));
    }

    const matrix = transform(node.getAttribute('transform'));
    if (matrix) inner.unshift(op('cm', ...matrix));
    return matrix || clip || mask || tag === 'use' ? `q\n${inner.join('\n')}\nQ` : inner.join('\n');
  };

  // PDF 的 y 轴朝上，翻过来。4 M 是 SVG 默认的尖角限制
  const place = op('cm', scale, 0, 0, -scale, -x * scale, (y + h) * scale);
  const content = `${place}\n4 M\n${draw(root, START)}`;

  // 蒙版按亮度算：白的地方显示，黑的地方镂空。蒙版在页面坐标里解释，所以自己也要翻一次
  const FIRST_MASK = 5;
  const states = masks.map(
    (_, i) => `/M${i} << /SMask << /S /Luminosity /G ${FIRST_MASK + i} 0 R >> >>`,
  );
  const group = '/Group << /S /Transparency /CS /DeviceRGB >>';
  return file([
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    `<< /Type /Page /Parent 2 0 R /MediaBox ${page} ${group} /Contents 4 0 R /Resources << /ExtGState << ${states.join(' ')} >> >> >>`,
    stream('', content),
    ...masks.map((mask) =>
      stream(
        `/Type /XObject /Subtype /Form /BBox [${[x, y, x + w, y + h].map(n).join(' ')}] ${group}`,
        `4 M\n${mask}`,
      ),
    ),
  ]);
}

const stream = (entries: string, content: string) =>
  `<< ${entries} /Length ${content.length} >>\nstream\n${content}\nendstream`;

/** 全是 ASCII，字符数就是字节数，可以直接用来记每个对象的位置 */
function file(objects: string[]): Blob {
  let out = '%PDF-1.4\n';
  const offsets = objects.map((object, i) => {
    const offset = out.length;
    out += `${i + 1} 0 obj\n${object}\nendobj\n`;
    return `${String(offset).padStart(10, '0')} 00000 n \n`;
  });
  const start = out.length;
  const size = objects.length + 1;
  out += `xref\n0 ${size}\n0000000000 65535 f \n${offsets.join('')}`;
  out += `trailer\n<< /Size ${size} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`;
  return new Blob([out], { type: 'application/pdf' });
}

function readStyle(node: Element, base: Style): Style {
  const read = (name: string, inherited: string) => node.getAttribute(name) ?? inherited;
  const color = read('color', base.color);
  const paintColor = (name: string, inherited: string) => {
    const value = read(name, inherited);
    return value === 'currentColor' ? color : value;
  };
  return {
    color,
    fill: paintColor('fill', base.fill),
    stroke: paintColor('stroke', base.stroke),
    width: Number(read('stroke-width', String(base.width))),
    cap: read('stroke-linecap', base.cap),
    join: read('stroke-linejoin', base.join),
  };
}

function paint(path: string, { fill, stroke, width, cap, join }: Style): string {
  const filled = fill !== 'none';
  const stroked = stroke !== 'none' && width > 0;
  if (!path || (!filled && !stroked)) return '';
  const out: string[] = [];
  if (filled) out.push(op('rg', ...rgb(fill)));
  if (stroked) {
    out.push(op('RG', ...rgb(stroke)), op('w', width));
    out.push(op('J', CAPS.indexOf(cap)), op('j', JOINS.indexOf(join)));
  }
  out.push(path, filled && stroked ? 'B' : filled ? 'f' : 'S');
  return out.join('\n');
}

function rgb(color: string): number[] {
  const hex = /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(color) ? color.slice(1) : '';
  if (!hex) throw new Error(`unsupported color ${color}`);
  const pairs = hex.length === 3 ? [...hex].map((digit) => digit + digit) : hex.match(/../g);
  return (pairs ?? []).map((pair) => Number.parseInt(pair, 16) / 255);
}

/** 几个变换从左到右依次套上 */
function transform(text: string | null): Matrix | undefined {
  if (!text) return undefined;
  let result: Matrix = [1, 0, 0, 1, 0, 0];
  for (const [, name, values] of text.matchAll(/(\w+)\(([^)]*)\)/g)) {
    const [a, b, c] = numbers(values);
    const rad = (a * Math.PI) / 180;
    const [sin, cos] = [Math.sin(rad), Math.cos(rad)];
    if (name === 'translate') result = multiply(result, [1, 0, 0, 1, a, b ?? 0]);
    else if (name === 'scale') result = multiply(result, [a, 0, 0, b ?? a, 0, 0]);
    else if (name === 'skewX') result = multiply(result, [1, 0, Math.tan(rad), 1, 0, 0]);
    else if (name === 'rotate') {
      const [x, y] = [b ?? 0, c ?? 0];
      result = multiply(result, [
        cos,
        sin,
        -sin,
        cos,
        x - cos * x + sin * y,
        y - sin * x - cos * y,
      ]);
    } else throw new Error(`unsupported transform ${name}`);
  }
  return result;
}

const multiply = (m: Matrix, k: Matrix): Matrix => [
  m[0] * k[0] + m[2] * k[1],
  m[1] * k[0] + m[3] * k[1],
  m[0] * k[2] + m[2] * k[3],
  m[1] * k[2] + m[3] * k[3],
  m[0] * k[4] + m[2] * k[5] + m[4],
  m[1] * k[4] + m[3] * k[5] + m[5],
];

const number = (node: Element, name: string) => Number(node.getAttribute(name) ?? 0);

/** 一个图形的轮廓 */
function outline(node: Element): string {
  const get = (name: string) => number(node, name);
  switch (node.localName) {
    case 'path':
      return path(node.getAttribute('d') ?? '');
    case 'circle':
      return ellipse(get('cx'), get('cy'), get('r'), get('r'));
    case 'ellipse':
      return ellipse(get('cx'), get('cy'), get('rx'), get('ry'));
    case 'rect': {
      const [x, y, w, h] = ['x', 'y', 'width', 'height'].map(get);
      const radius = Number(node.getAttribute('rx') ?? node.getAttribute('ry') ?? 0);
      return roundedRect(x, y, w, h, Math.min(radius, w / 2), Math.min(radius, h / 2));
    }
    case 'line':
      return path(`M${get('x1')} ${get('y1')}L${get('x2')} ${get('y2')}`);
    case 'polyline':
      return path(`M${node.getAttribute('points')}`);
    case 'polygon':
      return path(`M${node.getAttribute('points')}Z`);
    default:
      throw new Error(`unsupported element ${node.localName}`);
  }
}

const ellipse = (x: number, y: number, rx: number, ry: number) =>
  roundedRect(x - rx, y - ry, 2 * rx, 2 * ry, rx, ry);

function roundedRect(x: number, y: number, w: number, h: number, rx: number, ry: number): string {
  if (!rx || !ry) return op('re', x, y, w, h);
  const [r, b, kx, ky] = [x + w, y + h, rx * (1 - KAPPA), ry * (1 - KAPPA)];
  return [
    op('m', x + rx, y),
    op('l', r - rx, y),
    op('c', r - kx, y, r, y + ky, r, y + ry),
    op('l', r, b - ry),
    op('c', r, b - ky, r - kx, b, r - rx, b),
    op('l', x + rx, b),
    op('c', x + kx, b, x, b - ky, x, b - ry),
    op('l', x, y + ry),
    op('c', x, y + ky, x + kx, y, x + rx, y),
    'h',
  ].join('\n');
}

/** 每个命令带几个数 */
const ARGUMENTS: Record<string, number> = {
  M: 2,
  L: 2,
  H: 1,
  V: 1,
  C: 6,
  S: 4,
  Q: 4,
  T: 2,
  A: 7,
  Z: 0,
};

const NUMBER = String.raw`([-+]?(?:\d+\.?\d*|\.\d+))[\s,]*`;
/** 弧线的两个开关可以和后面的数连着写，例如 a1 1 0 01.5.5，不能当普通数字拆 */
const ARC = new RegExp(
  `${NUMBER.repeat(3)}${String.raw`([01])[\s,]*`.repeat(2)}${NUMBER.repeat(2)}`,
  'g',
);

function path(d: string): string {
  const out: string[] = [];
  let [x, y, startX, startY] = [0, 0, 0, 0];
  /** 上一段曲线的控制点，S 和 T 要用它的镜像 */
  let handle: { type: string; x: number; y: number } | undefined;
  const cubic = (x1: number, y1: number, x2: number, y2: number, toX: number, toY: number) => {
    out.push(op('c', x1, y1, x2, y2, toX, toY));
    [x, y] = [toX, toY];
  };

  for (const [, letter, text] of d.matchAll(/([a-z])([^a-df-z]*)/gi)) {
    let command = letter.toUpperCase();
    const count = ARGUMENTS[command];
    if (count === undefined) throw new Error(`unsupported path command ${letter}`);
    const values = command === 'A' ? arcNumbers(text) : numbers(text);
    if (count ? values.length % count || !values.length : values.length)
      throw new Error(`bad path ${letter}${text}`);
    const relative = letter !== command;

    for (let i = 0; i === 0 || i < values.length; i += count) {
      const [ox, oy] = relative ? [x, y] : [0, 0];
      // 依次是 x、y、x、y……，加上起点就都成了绝对坐标
      const v = values.slice(i, i + count).map((value, k) => value + (k % 2 ? oy : ox));
      let next: typeof handle;
      const mirror = (type: string) =>
        handle?.type === type ? [2 * x - handle.x, 2 * y - handle.y] : [x, y];
      switch (command) {
        case 'M':
          [x, y, startX, startY] = [v[0], v[1], v[0], v[1]];
          out.push(op('m', x, y));
          // 后面还有坐标的话，是接着画直线
          command = 'L';
          break;
        case 'L':
          [x, y] = v;
          out.push(op('l', x, y));
          break;
        case 'H':
          x = v[0];
          out.push(op('l', x, y));
          break;
        case 'V':
          y = values[i] + oy;
          out.push(op('l', x, y));
          break;
        case 'S':
        case 'C': {
          const [x1, y1, x2, y2, toX, toY] = command === 'C' ? v : [...mirror('C'), ...v];
          cubic(x1, y1, x2, y2, toX, toY);
          next = { type: 'C', x: x2, y: y2 };
          break;
        }
        case 'T':
        case 'Q': {
          const [cx, cy, toX, toY] = command === 'Q' ? v : [...mirror('Q'), ...v];
          const near = (from: number, control: number) => from + (2 / 3) * (control - from);
          cubic(near(x, cx), near(y, cy), near(toX, cx), near(toY, cy), toX, toY);
          next = { type: 'Q', x: cx, y: cy };
          break;
        }
        case 'A': {
          const [rx, ry, angle, large, sweep, toX, toY] = values.slice(i, i + count);
          for (const curve of arc(x, y, rx, ry, angle, large, sweep, toX + ox, toY + oy))
            cubic(...curve);
          break;
        }
        case 'Z':
          out.push('h');
          [x, y] = [startX, startY];
          break;
      }
      handle = next;
      if (!count) break;
    }
  }
  return out.join('\n');
}

function arcNumbers(text: string): number[] {
  const arcs = [...text.matchAll(ARC)];
  if (text.replace(ARC, '').trim()) throw new Error(`bad arc ${text}`);
  return arcs.flatMap(([, ...values]) => values.map(Number));
}

type Curve = [number, number, number, number, number, number];

/** 椭圆弧换成几段三次曲线，算法见 SVG 规范附录 B.2.4 */
function arc(
  x1: number,
  y1: number,
  radiusX: number,
  radiusY: number,
  angle: number,
  large: number,
  sweep: number,
  x2: number,
  y2: number,
): Curve[] {
  let [rx, ry] = [Math.abs(radiusX), Math.abs(radiusY)];
  if (x1 === x2 && y1 === y2) return [];
  if (!rx || !ry) return [[x1, y1, x2, y2, x2, y2]];
  const phi = (angle * Math.PI) / 180;
  const [sin, cos] = [Math.sin(phi), Math.cos(phi)];
  const [dx, dy] = [(x1 - x2) / 2, (y1 - y2) / 2];
  const [px, py] = [cos * dx + sin * dy, cos * dy - sin * dx];
  // 半径太小够不到终点时，按规范放大
  const grow = Math.sqrt(Math.max(1, (px / rx) ** 2 + (py / ry) ** 2));
  [rx, ry] = [rx * grow, ry * grow];
  const square = (rx * py) ** 2 + (ry * px) ** 2;
  const factor =
    Math.sqrt(Math.max(0, ((rx * ry) ** 2 - square) / square)) * (large === sweep ? -1 : 1);
  const [qx, qy] = [(factor * rx * py) / ry, (-factor * ry * px) / rx];
  const [cx, cy] = [cos * qx - sin * qy + (x1 + x2) / 2, sin * qx + cos * qy + (y1 + y2) / 2];

  const from = Math.atan2((py - qy) / ry, (px - qx) / rx);
  let turn = Math.atan2((-py - qy) / ry, (-px - qx) / rx) - from;
  if (sweep && turn < 0) turn += 2 * Math.PI;
  if (!sweep && turn > 0) turn -= 2 * Math.PI;

  const pieces = Math.ceil(Math.abs(turn) / (Math.PI / 2) - 1e-9) || 1;
  const step = turn / pieces;
  const k = (4 / 3) * Math.tan(step / 4);
  const point = (u: number, v: number): [number, number] => [
    cx + cos * rx * u - sin * ry * v,
    cy + sin * rx * u + cos * ry * v,
  ];
  return Array.from({ length: pieces }, (_, i) => {
    const [a, b] = [from + i * step, from + (i + 1) * step];
    return [
      ...point(Math.cos(a) - k * Math.sin(a), Math.sin(a) + k * Math.cos(a)),
      ...point(Math.cos(b) + k * Math.sin(b), Math.sin(b) - k * Math.cos(b)),
      ...point(Math.cos(b), Math.sin(b)),
    ];
  });
}
