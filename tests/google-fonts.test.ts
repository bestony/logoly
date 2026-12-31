import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  familyOf,
  GF,
  info,
  library,
  libraryFor,
  mark,
  render,
  slant,
  weightId,
} from '~/engine/engine.js';
import { withoutLigatures } from '~/engine/font-file.js';
import { CHINESE_CHUNK, LATIN_CHUNK } from '~/engine/google-fonts-layout.js';
import { CHARS } from '../src/engine/chars.js';

const read = (name: string) =>
  JSON.parse(readFileSync(`${process.cwd()}/public/fonts/google/${name}.json`, 'utf8'));
/** 单款文件和按字裁出来的文件，都在 fonts.gstatic.com 上 */
const FONT_PATH = /^(s\/|l\/font\?kit=)/;

describe('Google Fonts', () => {
  it('清单里的每个字重和斜体都有文件网址', async () => {
    await library();
    expect(GF.list.length).toBeGreaterThan(1600);
    for (const [index, { n, ws, it: italic }] of GF.list.entries()) {
      const urls = files(`latin-${Math.floor(index / LATIN_CHUNK)}`);
      const keys = [...ws, ...(italic?.ws.map((w) => `${w}i`) ?? [])];
      for (const key of keys) expect(urls[`${n}:${key}`], `${n} ${key}`).toMatch(FONT_PATH);
    }
  });

  it('中文字体每段都有文件网址，没有字的段是空的', () => {
    const han = [...CHARS.BASE, ...CHARS.EXT.join('')];
    for (const [index, [name, , coverage]] of read('index').cjk.entries()) {
      const bits = Buffer.from(coverage, 'base64');
      const [latin, ...parts] = read(`chinese-${index}`);
      expect(latin, name).toMatch(FONT_PATH);
      expect(parts, name).toHaveLength(Math.ceil(han.length / CHINESE_CHUNK));
      for (const [part, url] of parts.entries()) {
        const start = part * CHINESE_CHUNK;
        const covered = han
          .slice(start, start + CHINESE_CHUNK)
          .some((_, i) => bits[(start + i) >> 3] & (1 << ((start + i) & 7)));
        if (covered) expect(url, `${name} ${part}`).toMatch(FONT_PATH);
        else expect(url, `${name} ${part}`).toBe('');
      }
    }
  });

  it('缺字的字体不列出来', async () => {
    await library();
    const all = libraryFor('word', 'Logoly').length;
    expect(libraryFor('word', 'Çağ½').length).toBeLessThan(all);
    expect(libraryFor('word', 'Logoly', true).every(({ id }) => id.endsWith('i'))).toBe(true);
  });

  it('字重和斜体互相换', async () => {
    await library();
    const family = familyOf('inter-700');
    if (!family) throw new Error('Inter is missing');
    expect(weightId(family, 700)).toBe('inter-700');
    expect(weightId(family, 900)).toBe('gf:Inter:900');
    expect(slant('inter-700', true)).toBe('gf:Inter:700i');
    expect(slant('gf:Inter:700i', false)).toBe('inter-700');
  });

  it('用全库的字体画 Logo 和小图标', async () => {
    const spec = {
      style: 'word',
      fl: 'gf:Ubuntu:700i',
      fc: 'noto-sans-sc-900',
      p: { bg: '#fff', fg: '#111' },
      o: { ln: '1' },
    };
    for (const { svg } of await Promise.all([render(spec, 'Logoly'), mark(spec, 'Logoly')])) {
      expect(svg).toContain('<path');
      expect(svg).not.toMatch(/NaN|undefined/);
    }
    expect(info('gf:Ubuntu:700i').lic).toBe(2);
  });

  it('去掉 GSUB，其他表不动', () => {
    const font = (tag: string) => {
      const bytes = new Uint8Array(12 + 32);
      bytes.set([0, 1, 0, 0, 0, 2]);
      bytes.set(new TextEncoder().encode(tag), 12);
      bytes.set(new TextEncoder().encode('GPOS'), 28);
      return bytes.buffer;
    };
    const tags = new TextDecoder().decode(withoutLigatures(font('GSUB')));
    expect(tags).not.toContain('GSUB');
    expect(tags).toContain('GPOS');
    expect(withoutLigatures(font('glyf'))).toEqual(font('glyf'));
  });
});

const cache = new Map<string, Record<string, string>>();
function files(name: string) {
  let list = cache.get(name);
  if (!list) {
    list = read(name) as Record<string, string>;
    cache.set(name, list);
  }
  return list;
}
