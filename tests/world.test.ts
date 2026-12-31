import { describe, expect, it } from 'vitest';
import {
  autoSplit,
  clean,
  fontOf,
  fontsFor,
  GF,
  library,
  libraryFor,
  why,
} from '~/engine/engine.js';
import { ALPHABETS, hangulOrder } from '~/engine/scripts.js';
import {
  FALLBACKS,
  initialLetters,
  isRtl,
  joinMarks,
  KOREAN_FOR,
  LAST_RESORT,
  splitMarks,
  toVisual,
  upperOf,
} from '~/engine/world.js';

const FONT = { style: 'word', fl: 'outfit-700', fc: 'noto-sans-sc-900' };

describe('英文和中文以外的名字', () => {
  it.each(['Kovářství Žďár', 'Кофейня', 'Καφές', 'קפה תל אביב', 'กาแฟน้ำผึ้ง', '커피향기', 'さくら'])(
    '认得 %s 里的每个字',
    (name) => {
      expect(clean(name)).toMatchObject({ text: name, bad: [] });
      expect(why('word', name)).toBe('');
    },
  );

  it('不认识的文字还是去掉，并列出来', () => {
    expect(clean('Logo مرحبا').text).toBe('Logo');
    expect(clean('Logo مرحبا').bad).toHaveLength(5);
  });

  it('泰文的元音和声调跟着辅音算一个字', () => {
    const joined = joinMarks('น้ำผึ้ง');
    expect([...joined]).toHaveLength(3);
    expect(splitMarks(joined)).toBe('น้ำผึ้ง');
    expect(initialLetters(joinMarks('เปิ้ล'))[0]).toBe('ป');
  });

  it('希伯来文按从右往左显示，数字和英文不倒过来', () => {
    expect(toVisual('קפה 24')).toBe('24 הפק');
    expect(toVisual('Cafe קפה טוב')).toBe('Cafe בוט הפק');
    expect(toVisual('Logoly')).toBe('Logoly');
    expect(isRtl('24 קפה')).toBe(true);
    expect(isRtl('Cafe קפה')).toBe(false);
  });

  it('希腊文大写不带重音，按大小写拆词也认得', () => {
    expect([...'Αθήνα'].map(upperOf).join('')).toBe('ΑΘΗΝΑ');
    expect(autoSplit('ΚαφέςΝερό')).toBe(5);
  });

  it('换成写得出来的字体', async () => {
    await library();
    expect(fontOf(FONT, 'Logoly')).toBe('outfit-700');
    expect(fontOf(FONT, 'Žďár')).toBe('gf:Outfit:700');
    expect(fontOf({ ...FONT, fl: 'montserrat-800' }, 'Кофе')).toBe('gf:Montserrat:800');
    expect(fontOf(FONT, '커피')).toBe('gh:Noto Sans KR:900');
    expect(fontOf({ ...FONT, fc: 'gh:Jua:400' }, '山野')).toBe('noto-sans-sc-900');
    for (const [name, script] of [
      ['Кофе', 'c'],
      ['Καφές', 'g'],
      ['קפה', 'h'],
      ['กาแฟ', 't'],
    ]) {
      for (const id of fontsFor('word', name)) {
        expect(GF.fams.get(id.split(':')[1])?.scripts, `${name} ${id}`).toContain(script);
      }
      expect(libraryFor('word', name).length, name).toBeGreaterThan(20);
      expect(fontsFor('word', name).length, name).toBeGreaterThan(3);
    }
    expect(libraryFor('word', '커피').length).toBeGreaterThan(30);
    // 少见的韩文字只有一部分字体有
    expect(libraryFor('word', '뷁').length).toBeLessThan(libraryFor('word', '커피').length);
    expect(why('pixel', '커피')).not.toBe('');
    expect(why('pixel', 'กาแฟ')).not.toBe('');
  });

  it('替补字体都在清单里', async () => {
    await library();
    for (const id of [...Object.values(FALLBACKS).flat(), ...LAST_RESORT]) {
      const [name, weight] = id.split(':');
      expect(GF.fams.get(name)?.ws, id).toContain(Number(weight));
    }
    for (const id of Object.values(KOREAN_FOR)) expect(GF.korean.has(id.slice(3)), id).toBe(true);
    expect(new Set(hangulOrder()).size).toBe(11172);
    const letters = Object.values(ALPHABETS).join('');
    expect(new Set(letters).size).toBe([...letters].length);
  });
});
