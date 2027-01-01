import { mark, render } from '~/engine/background';
import { type Drawing, fontOf, info, isDark, onGround, STYLES } from '~/engine/engine.js';
import type { ColorKey, FullSpec } from '~/engine/types';
import { fontName, styleName } from '~/i18n/engine-labels';
import { fill, type Messages } from '~/i18n/messages';
import { gif } from './gif';
import { colorKeys } from './palettes';
import { pdfBlob } from './pdf';
import { iconMarkup } from './specs';
import { encodeText, ico, type PackedFile, zip } from './zip';

export const SIZES = [512, 1024, 2048, 4096];
/** 自己填的宽和高。4096 见方是 iPhone 上画布的上限 */
export const SIZE_LIMIT = { min: 16, max: 4096 };

/** 一个数是长边的像素；宽和高只给一个时，另一个按比例算 */
export type ExportSize = number | { width?: number; height?: number };

export interface ExportOptions {
  size: ExportSize;
  background: boolean;
  square: boolean;
}

/** 这张图导出来的宽和高，单位是像素 */
export function pixelSize({ w, h }: Pick<Drawing, 'w' | 'h'>, size: ExportSize) {
  const { width, height } =
    typeof size === 'number' ? (w < h ? { height: size } : { width: size }) : size;
  const scale = width ? width / w : height ? height / h : 1;
  return {
    width: width || Math.max(1, Math.round(w * scale)),
    height: height || Math.max(1, Math.round(h * scale)),
  };
}

/** 宽和高都填了就是固定的画布，Logo 放在正中间 */
export async function drawForExport(
  spec: FullSpec,
  { size, background, square }: ExportOptions,
): Promise<Drawing> {
  const { width, height } = typeof size === 'number' ? {} : size;
  const fixed = Boolean(width && height);
  const draw = (length?: number) =>
    render(spec, spec.name, iconMarkup(spec.icon), {
      size: length,
      bg: background,
      square,
      ratio: width && height ? width / height : undefined,
      // 有底色或正方形时四周留白，否则只留一点边，避免贴着裁掉
      pad: background || (square && !fixed) ? 0.22 : 0.02,
    });
  if (typeof size === 'number') return draw(size);
  const pixels = pixelSize(await draw(), size);
  return draw(Math.max(pixels.width, pixels.height));
}

export const fileName = (name: string, extension: string, kind = 'logo') =>
  `${name.replace(/[\\/:*?"<>|\s]+/g, '-')}-${kind}.${extension}`;

export const svgBlob = (svg: string) => new Blob([svg], { type: 'image/svg+xml' });

/** 画成像素。宽和高取整以后比例会差一点点，铺满画布，不在边上留出半透明的缝 */
async function paint(drawing: Drawing, size: ExportSize) {
  const url = URL.createObjectURL(
    svgBlob(drawing.svg.replace('<svg ', '<svg preserveAspectRatio="none" ')),
  );
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const { width, height } = pixelSize(drawing, size);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('canvas 2d context unavailable');
    context.drawImage(image, 0, 0, width, height);
    return { canvas, context };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function pngBlob(drawing: Drawing, size: ExportSize): Promise<Blob> {
  const { canvas } = await paint(drawing, size);
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('png encoding failed'))),
      'image/png',
    ),
  );
}

export async function gifBlob(drawing: Drawing, size: ExportSize): Promise<Blob> {
  const { canvas, context } = await paint(drawing, size);
  const { width, height } = canvas;
  return gif(context.getImageData(0, 0, width, height).data, width, height);
}

export function download(name: string, blob: Blob) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 5000);
}

const toBytes = async (blob: Blob) => new Uint8Array(await blob.arrayBuffer());

/** 网站图标，都用小图标那张图。full 铺满，给会自己裁圆角的地方用 */
const drawIcon = (spec: FullSpec, size: number, full = false) =>
  mark(spec, spec.name, iconMarkup(spec.icon), { size, full });

const iconPng = async (spec: FullSpec, size: number, full?: boolean) =>
  toBytes(await pngBlob(await drawIcon(spec, size, full), size));

/** favicon.ico 里的几种尺寸 */
export const FAVICON_SIZES = [16, 32, 48];

async function faviconImages(spec: FullSpec) {
  const images: [size: number, png: Uint8Array<ArrayBuffer>][] = [];
  for (const size of FAVICON_SIZES) images.push([size, await iconPng(spec, size)]);
  return images;
}

export const buildFavicon = async (spec: FullSpec) =>
  new Blob([ico(await faviconImages(spec))], { type: 'image/x-icon' });

/** 地址相对于这个文件自己。不写 display，免得网站因此变成可以安装的 App */
const manifest = (name: string) => {
  const icon = (src: string, size: number, purpose?: string) => ({
    src,
    sizes: `${size}x${size}`,
    type: 'image/png',
    purpose,
  });
  const icons = [
    icon('icon-192.png', 192),
    icon('icon-512.png', 512),
    icon('icon-maskable-512.png', 512, 'maskable'),
  ];
  return `${JSON.stringify({ name, icons }, null, 2)}\n`;
};

/** 放进网站根目录的全部图标。图标包和整套里的是同一份 */
async function siteIconFiles(spec: FullSpec): Promise<PackedFile[]> {
  const favicons = await faviconImages(spec);
  return [
    ['favicon.ico', ico(favicons)],
    ['icon.svg', encodeText((await drawIcon(spec, 512)).svg)],
    ['apple-touch-icon.png', await iconPng(spec, 180, true)],
    ['icon-192.png', await iconPng(spec, 192)],
    ['icon-512.png', await iconPng(spec, 512)],
    ['icon-maskable-512.png', await iconPng(spec, 512, true)],
    ['site.webmanifest', encodeText(manifest(spec.name))],
    ...favicons.map(([size, png]): PackedFile => [`favicon-${size}.png`, png]),
  ];
}

interface KitItem {
  path: string;
  size: number;
  draw: () => Promise<Drawing>;
  /** 除了 PNG，再放一份 SVG 和 PDF */
  vector?: boolean;
}

const LARGE = 2048;

function kitItems(spec: FullSpec): KitItem[] {
  const { name } = spec;
  const icon = iconMarkup(spec.icon);
  const logo = (
    path: string,
    source: FullSpec,
    options: Parameters<typeof render>[3],
  ): KitItem => ({
    path: `logo/${path}`,
    size: LARGE,
    vector: true,
    draw: () => render(source, name, icon, { pad: 0.02, size: LARGE, ...options }),
  });
  const fullIcon = (path: string, size: number): KitItem => ({
    path,
    size,
    draw: () => drawIcon(spec, size, true),
  });
  return [
    logo('logo-with-background', spec, { bg: true, pad: 0.22 }),
    logo('logo-on-light', onGround(spec, false), {}),
    logo('logo-on-dark', onGround(spec, true), {}),
    logo('logo-black', spec, { mono: '#000000' }),
    logo('logo-white', spec, { mono: '#ffffff' }),
    {
      path: 'social/logo-square-1200',
      size: 1200,
      draw: () => render(spec, name, icon, { bg: true, pad: 0.22, square: true, size: 1200 }),
    },
    {
      path: 'social/share-1200x630',
      size: 1200,
      draw: () => render(spec, name, icon, { bg: true, pad: 0.5, ratio: 1200 / 630, size: 1200 }),
    },
    fullIcon('social/avatar-800', 800),
    fullIcon('icon/app-icon-1024', 1024),
  ];
}

/** 下标是字体清单里的许可编号 */
const FONT_LICENSES = ['SIL OFL 1.1', 'Apache 2.0', 'Ubuntu Font Licence 1.0'];

/** 网页标签里用到的，加上清单里用到的。另外几张 favicon PNG 留给要单张图片的地方 */
const ROOT_FILES = [
  'favicon.ico',
  'icon.svg',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'site.webmanifest',
];

const FAVICON_TAGS = [
  '<link rel="icon" href="/favicon.ico" sizes="32x32">',
  '<link rel="icon" href="/icon.svg" type="image/svg+xml">',
  '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
  '<link rel="manifest" href="/site.webmanifest">',
];

const siteIconLines = ({ kit }: Messages) => [
  kit.siteRoot,
  ...ROOT_FILES.map((file) => `  ${file}`),
  '',
  kit.siteHead,
  '',
  ...FAVICON_TAGS,
];

/** 开头的 BOM 让 Windows 记事本认出 UTF-8 */
const textFile = (name: string, lines: string[]): PackedFile => [
  name,
  encodeText(`\ufeff${lines.join('\r\n')}\r\n`),
];

function readme(spec: FullSpec, t: Messages): PackedFile {
  const { kit } = t;
  const font = fontOf(spec, spec.name);
  const style = STYLES[spec.style];
  const dark = isDark(spec.p.bg);
  const lines = [
    fill(kit.title, { name: spec.name }),
    '',
    fill(kit.style, { style: styleName(t, spec.style) }),
    fill(kit.font, { font: fontName(t, font), license: FONT_LICENSES[info(font).lic ?? 0] }),
    ...(style.icon ? [kit.icons] : []),
    '',
    kit.colors,
    ...colorKeys(style).map(
      (key: ColorKey) => `  ${t.colors[key]}  ${(spec.p[key] ?? '').toUpperCase()}`,
    ),
    '',
    kit.logoFolder,
    `  logo-with-background  ${kit.withBackground}`,
    `  logo-on-light         ${kit.onLight}${dark ? kit.adjusted : ''}`,
    `  logo-on-dark          ${kit.onDark}${dark ? '' : kit.adjusted}`,
    `  logo-black / white    ${kit.oneColor}`,
    '',
    kit.socialFolder,
    '',
    kit.iconFolder,
    '',
    ...siteIconLines(t),
    '',
    kit.trademark,
  ];
  return textFile(kit.fileName, lines);
}

/** 只要网站图标时用的包：图标、清单和要贴进网页的几行 */
export async function buildIconPack(spec: FullSpec, t: Messages): Promise<Blob> {
  const { kit } = t;
  const lines = [fill(kit.title, { name: spec.name }), '', ...siteIconLines(t), '', kit.trademark];
  return zip([textFile(kit.fileName, lines), ...(await siteIconFiles(spec))]);
}

/** 一个设计的整套文件：各种底色和单色的 Logo、头像、网站和 App 图标、说明 */
export async function buildKit(
  spec: FullSpec,
  t: Messages,
  onStep: (step: number, total: number) => void,
): Promise<Blob> {
  const items = kitItems(spec);
  const files: PackedFile[] = [readme(spec, t)];
  const total = items.length + 1;

  for (const [index, { path, size, draw, vector }] of items.entries()) {
    onStep(index + 1, total);
    const drawing = await draw();
    if (vector) {
      files.push([`${path}.svg`, encodeText(drawing.svg)]);
      files.push([`${path}.pdf`, await toBytes(pdfBlob(drawing))]);
    }
    files.push([`${path}.png`, await toBytes(await pngBlob(drawing, size))]);
  }

  onStep(total, total);
  for (const [path, bytes] of await siteIconFiles(spec)) files.push([`icon/${path}`, bytes]);
  files.push(['icon/icon.pdf', await toBytes(pdfBlob(await drawIcon(spec, 512)))]);
  return zip(files);
}
