import {
  type Drawing,
  fontOf,
  info,
  isDark,
  mark,
  onGround,
  render,
  STYLES,
} from '~/engine/engine.js';
import type { ColorKey, FullSpec } from '~/engine/types';
import { fontName, styleName } from '~/i18n/engine-labels';
import { fill, type Messages } from '~/i18n/messages';
import { colorKeys } from './palettes';
import { pdfBlob } from './pdf';
import { iconMarkup } from './specs';
import { encodeText, ico, type PackedFile, zip } from './zip';

export const PNG_SIZES = [512, 1024, 2048, 4096];

export interface ExportOptions {
  size: number;
  background: boolean;
  square: boolean;
}

export const drawForExport = (spec: FullSpec, { size, background, square }: ExportOptions) =>
  render(spec, spec.name, iconMarkup(spec.icon), {
    size,
    bg: background,
    square,
    // 有底色或正方形时四周留白，否则只留一点边，避免贴着裁掉
    pad: background || square ? 0.22 : 0.02,
  });

export const fileName = (name: string, extension: string) =>
  `${name.replace(/[\\/:*?"<>|\s]+/g, '-')}-logo.${extension}`;

export const svgBlob = (svg: string) => new Blob([svg], { type: 'image/svg+xml' });

/** size 是长边的像素 */
export async function pngBlob({ svg, w, h }: Drawing, size: number): Promise<Blob> {
  const url = URL.createObjectURL(svgBlob(svg));
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = size / Math.max(w, h);
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('canvas 2d context unavailable');
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return await new Promise((resolve, reject) =>
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error('png encoding failed'))),
        'image/png',
      ),
    );
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function download(name: string, blob: Blob) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 5000);
}

interface KitItem {
  path: string;
  size: number;
  draw: () => Promise<Drawing>;
  /** 除了 PNG，再放一份 SVG 和 PDF */
  vector?: boolean;
  /** PNG 另起名字 */
  pngPath?: string;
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
  const smallIcon = (path: string, size: number, full: boolean): KitItem => ({
    path,
    size,
    draw: () => mark(spec, name, icon, { full, size }),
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
    smallIcon('social/avatar-800', 800, true),
    { ...smallIcon('icon/icon', 512, false), vector: true, pngPath: 'icon/icon-512' },
    smallIcon('icon/icon-192', 192, false),
    smallIcon('icon/apple-touch-icon', 180, true),
    smallIcon('icon/app-icon-1024', 1024, true),
  ];
}

/** 下标是字体清单里的许可编号 */
const FONT_LICENSES = ['SIL OFL 1.1', 'Apache 2.0', 'Ubuntu Font Licence 1.0'];

const FAVICON_TAGS = [
  '<link rel="icon" href="/favicon.ico" sizes="32x32">',
  '<link rel="icon" href="/icon.svg" type="image/svg+xml">',
  '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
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
    kit.siteIcons,
    '',
    ...FAVICON_TAGS,
    '',
    kit.trademark,
  ];
  // 开头的 BOM 让 Windows 记事本认出 UTF-8
  return [kit.fileName, encodeText(`\ufeff${lines.join('\r\n')}\r\n`)];
}

/** 一个设计的整套文件：各种底色和单色的 Logo、头像、网站和 App 图标、说明 */
export async function buildKit(
  spec: FullSpec,
  t: Messages,
  onStep: (step: number, total: number) => void,
): Promise<Blob> {
  const toBytes = async (blob: Blob) => new Uint8Array(await blob.arrayBuffer());
  const items = kitItems(spec);
  const files: PackedFile[] = [readme(spec, t)];
  const total = items.length + 1;

  for (const [index, { path, size, draw, vector, pngPath }] of items.entries()) {
    onStep(index + 1, total);
    const drawing = await draw();
    if (vector) {
      files.push([`${path}.svg`, encodeText(drawing.svg)]);
      files.push([`${path}.pdf`, await toBytes(pdfBlob(drawing))]);
    }
    files.push([`${pngPath ?? path}.png`, await toBytes(await pngBlob(drawing, size))]);
  }

  onStep(total, total);
  const favicons: [number, Uint8Array<ArrayBuffer>][] = [];
  for (const size of [16, 32, 48]) {
    const drawing = await mark(spec, spec.name, iconMarkup(spec.icon), { size });
    const png = await toBytes(await pngBlob(drawing, size));
    favicons.push([size, png]);
    files.push([`icon/favicon-${size}.png`, png]);
  }
  files.push(['icon/favicon.ico', ico(favicons)]);
  return zip(files);
}
