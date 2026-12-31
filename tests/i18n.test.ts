import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FONTS, STYLES } from '~/engine/engine.js';
import { ICONS } from '~/engine/icons.js';
import { FIELDS_EN, FONTS_EN, REASONS_EN, STYLES_EN } from '~/i18n/engine-en';
import { MESSAGES } from '~/i18n/messages';

const CHINESE = /[\u4e00-\u9fff]/;

describe('引擎里的中文都有英文', () => {
  it('风格、选项和选项值', () => {
    for (const { id, opts } of STYLES) {
      expect(STYLES_EN[id]?.name, id).toBeTruthy();
      for (const [key, , values] of opts) {
        const [label, names] = STYLES_EN[id].opts?.[key] ?? [];
        expect(label, `${id}.${key}`).toBeTruthy();
        for (const [value] of values) expect(names?.[value], `${id}.${key}.${value}`).toBeTruthy();
      }
    }
  });

  it('不适合的原因', () => {
    const source = readFileSync('src/engine/engine.js', 'utf8');
    const start = source.indexOf('function why(');
    const inWhy = source.slice(start, source.indexOf('const fits', start)).match(/'[^']+'/g) ?? [];
    const reasons = [...inWhy.map((s) => s.slice(1, -1)), ...STYLES.map((style) => style.why)];
    for (const reason of reasons) {
      if (reason && CHINESE.test(reason)) expect(REASONS_EN[reason], reason).toBeTruthy();
    }
  });

  it('字体和行业', () => {
    for (const [id, { name }] of Object.entries(FONTS)) {
      if (CHINESE.test(name)) expect(FONTS_EN[id], id).toBeTruthy();
    }
    for (const field of Object.keys(ICONS)) expect(FIELDS_EN[field], field).toBeTruthy();
  });
});

it('英文界面里没有漏翻的中文', () => {
  const { otherLanguage, ...rest } = MESSAGES.en;
  expect(otherLanguage).toBe('中文');
  expect(JSON.stringify(rest)).not.toMatch(CHINESE);
});
