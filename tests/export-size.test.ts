import { describe, expect, it } from 'vitest';
import { drawForExport, type ExportSize, pixelSize } from '~/lib/export';
import { createSpecs, resolveSpec } from '~/lib/specs';

const spec = resolveSpec(
  createSpecs(1, 1).find(({ style }) => style === 'word') ?? createSpecs(1, 1)[0],
  { name: 'Logoly', sub: '', field: '' },
);
const draw = async (size: ExportSize, background = true, square = false) => {
  const drawing = await drawForExport(spec, { size, background, square });
  const root = new DOMParser().parseFromString(drawing.svg, 'image/svg+xml').documentElement;
  const [x, y, w, h] = (root.getAttribute('viewBox') ?? '').split(' ').map(Number);
  return {
    ...pixelSize(drawing, size),
    svg: [Number(root.getAttribute('width')), Number(root.getAttribute('height'))],
    box: { x, y, w, h },
  };
};

describe('导出的尺寸', () => {
  it('一个数是长边', () => {
    expect(pixelSize({ w: 40, h: 10 }, 1024)).toEqual({ width: 1024, height: 256 });
    expect(pixelSize({ w: 10, h: 40 }, 1024)).toEqual({ width: 256, height: 1024 });
  });

  it('只给一边，另一边按比例，至少一个像素', () => {
    expect(pixelSize({ w: 40, h: 10 }, { width: 200 })).toEqual({ width: 200, height: 50 });
    expect(pixelSize({ w: 40, h: 10 }, { height: 200 })).toEqual({ width: 800, height: 200 });
    expect(pixelSize({ w: 4000, h: 10 }, { width: 16 })).toEqual({ width: 16, height: 1 });
  });

  it.each([
    [200, 200],
    [1500, 500],
    [333, 1000],
    [4096, 16],
  ])('宽和高都给了就正好是 %i × %i，Logo 在正中间，SVG 也写这个尺寸', async (width, height) => {
    const plain = await draw(1024);
    for (const square of [false, true]) {
      const made = await draw({ width, height }, true, square);
      expect([made.width, made.height]).toEqual([width, height]);
      expect(made.svg).toEqual([width, height]);
      expect(made.box.w).toBeGreaterThanOrEqual(plain.box.w - 0.1);
      expect(made.box.h).toBeGreaterThanOrEqual(plain.box.h - 0.1);
      expect(made.box.x + made.box.w / 2).toBeCloseTo(plain.box.x + plain.box.w / 2, 0);
      expect(made.box.y + made.box.h / 2).toBeCloseTo(plain.box.y + plain.box.h / 2, 0);
    }
  });

  it('只给一边时，SVG 的尺寸和 PNG 一样；正方形的两边相等', async () => {
    for (const size of [{ width: 300 }, { height: 300 }]) {
      const made = await draw(size, false);
      expect(made.svg).toEqual([made.width, made.height]);
      const square = await draw(size, false, true);
      expect(square.svg).toEqual([300, 300]);
    }
  });
});
