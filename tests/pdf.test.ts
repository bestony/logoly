import { describe, expect, it } from 'vitest';
import { fits, mark, render } from '~/engine/engine.js';
import { ICONS } from '~/engine/icons.js';
import { pdfBlob } from '~/lib/pdf';
import { createSpecs, iconMarkup, resolveSpec } from '~/lib/specs';

const read = (blob: Blob) =>
  new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.readAsText(blob);
  });
const convert = (inner: string) =>
  read(
    pdfBlob({ svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 36">${inner}</svg>` }),
  );

describe('PDF', () => {
  it('目录记的位置都对，长边 720 点', async () => {
    const pdf = await convert('<rect x="1" y="2" width="3" height="4" fill="#ff9900"/>');
    expect(pdf).toContain('/MediaBox [0 0 720 360]');
    expect(pdf).toContain('1 0.6 0 rg\n1 2 3 4 re\nf');
    const table = Number(pdf.match(/startxref\n(\d+)/)?.[1]);
    expect(pdf.slice(table, table + 4)).toBe('xref');
    [...pdf.matchAll(/^(\d{10}) 00000 n/gm)].forEach(([, offset], i) => {
      expect(pdf.slice(Number(offset)).startsWith(`${i + 1} 0 obj`)).toBe(true);
    });
  });

  it('看得懂相对坐标、二次曲线和连写的弧线', async () => {
    const pdf = await convert('<path d="M10 10h5v5l-1-1z"/><path d="M0 0Q3 0 3 3a3 3 0 01-3 3"/>');
    expect(pdf).toContain('10 10 m\n15 10 l\n15 15 l\n14 14 l\nh');
    expect(pdf).toContain('0 0 m\n2 0 3 1 3 3 c\n3 4.6569 1.6569 6 0 6 c');
  });

  it('没画过的东西直接报错，不悄悄漏掉', () => {
    const svg = (inner: string) => ({
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9">${inner}</svg>`,
    });
    expect(() => pdfBlob(svg('<text>a</text>'))).toThrow('unsupported element text');
    expect(() => pdfBlob(svg('<rect fill="red" width="1" height="1"/>'))).toThrow('color red');
  });

  it.each(['Logoly', '山野咖啡'])('每种风格的彩色、单色和小图标都能转：%s', async (name) => {
    const specs = createSpecs(7, 3)
      .filter((spec) => fits(spec.style, name, 'coffee'))
      .map((spec) => resolveSpec(spec, { name, sub: 'coffee', field: '' }));
    for (const spec of specs) {
      const icon = iconMarkup(spec.icon);
      const drawings = [
        await render(spec, name, icon, { bg: true, pad: 0.2 }),
        await render(spec, name, icon, { mono: '#000000' }),
        await mark(spec, name, icon),
      ];
      for (const drawing of drawings) {
        const pdf = await read(pdfBlob(drawing));
        // 单色版用蒙版镂空，其余都是直接画的路径。不该有字体和图片
        expect(pdf.includes('/SMask'), spec.style).toBe(drawing.svg.includes('<mask'));
        expect(pdf).not.toMatch(/\/Font|\/Image/);
      }
    }
  });

  it('图标都能转', async () => {
    const icons = Object.values(ICONS)
      .flatMap((set) => Object.values(set))
      .flat();
    expect(icons.length).toBeGreaterThan(50);
    for (const markup of icons) {
      if (String(markup).startsWith('<')) await convert(`<g stroke="#000">${markup}</g>`);
    }
  });
});
