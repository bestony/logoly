import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FONTS, STYLES } from '~/engine/engine.js';
import { ICONS } from '~/engine/icons.js';
import { FIELDS, FONTS_EN, REASONS, styleName } from '~/i18n/engine-labels';
import en from '~/i18n/languages/en';
import { LOCALES, languageOf, splitPath } from '~/i18n/locales';
import { fill, fillPlural, loadMessages } from '~/i18n/messages';
import { type Inline, parseMarkdown } from '~/lib/markdown';
import { isPage, PAGES } from '~/lib/site';

const CHINESE = /[\u4e00-\u9fff]/;
/** 有自己文字的语言，界面里大部分内容要用这种文字 */
const SCRIPTS: Record<string, RegExp> = {
  zh: /\p{Script=Han}/u,
  'zh-tw': /\p{Script=Han}/u,
  ja: /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u,
  ko: /\p{Script=Hangul}/u,
  ru: /\p{Script=Cyrillic}/u,
  el: /\p{Script=Greek}/u,
  he: /\p{Script=Hebrew}/u,
  th: /\p{Script=Thai}/u,
};
const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
const isPlural = (value: object) => 'other' in value;

/** 把嵌套的文字摊平成 路径 -> 文字，复数形式单独留着 */
function flatten(value: unknown, path = ''): [string, string | Record<string, string>][] {
  if (typeof value === 'string') return [[path, value]];
  if (typeof value !== 'object' || value === null) return [];
  if (isPlural(value)) return [[path, value as Record<string, string>]];
  return Object.entries(value).flatMap(([key, child]) =>
    flatten(child, path ? `${path}.${key}` : key),
  );
}
const english = new Map(flatten(en));
/** 简体中文直接用引擎里的名字 */
const FROM_ENGINE = /^(styles|fields|reasons)\./;

describe.each(LOCALES)('%s 的文字', (locale) => {
  const load = async () => new Map(flatten(await loadMessages(locale)));

  it('一条都不缺，也没有多余的', async () => {
    const texts = await load();
    const wanted = [...english.keys()].filter((key) => locale !== 'zh' || !FROM_ENGINE.test(key));
    expect([...texts.keys()].filter((key) => !key.startsWith('fonts.')).sort()).toEqual(
      wanted.sort(),
    );
    for (const [key, text] of texts) {
      for (const form of typeof text === 'string' ? [text] : Object.values(text)) {
        expect(form.trim(), key).not.toBe('');
      }
    }
  });

  it('{} 里的位置和英文一样，复数形式齐全', async () => {
    const { pluralCategories } = new Intl.PluralRules(languageOf(locale).lang).resolvedOptions();
    for (const [key, text] of await load()) {
      const model = english.get(key);
      if (model === undefined) continue;
      if (typeof text === 'string') {
        expect(placeholders(text), key).toEqual(placeholders(model as string));
        continue;
      }
      expect(Object.keys(text).sort(), key).toEqual([...pluralCategories].sort());
      for (const form of Object.values(text)) {
        // 数量是一的时候可以直接写“一款”
        expect(placeholders(`${form}{count}`), key).toEqual(
          expect.arrayContaining(placeholders((model as Record<string, string>).other)),
        );
      }
    }
  });

  it('没有漏翻的', async () => {
    if (locale === 'en') return;
    const same: string[] = [];
    let own = 0;
    let all = 0;
    for (const [key, text] of await load()) {
      const forms = typeof text === 'string' ? [text] : Object.values(text);
      for (const form of forms) {
        if (!['zh', 'zh-tw', 'ja'].includes(locale)) expect(form, key).not.toMatch(CHINESE);
        all++;
        if (!SCRIPTS[locale] || SCRIPTS[locale].test(form)) own++;
        // 三个词以上还和英文一模一样，就是没翻
        if (form === english.get(key) && form.split(' ').length > 2) same.push(key);
      }
    }
    expect(same).toEqual([]);
    expect(own / all).toBeGreaterThan(0.9);
  });

  it('风格名里提到的品牌，页脚和条款里都说明没有关系', async () => {
    const brands = /pornhub|youtube|iqiyi|爱奇艺|愛奇藝|youku|优酷|優酷|picas/gi;
    const t = await loadMessages(locale);
    const names = STYLES.map(({ id }) => styleName(t, id)).join(' ');
    const mentioned = [...names.matchAll(brands)].map(([brand]) => brand.toLowerCase());
    expect(new Set(mentioned).size).toBe(5);
    const terms = readFileSync(`src/content/pages/terms/${locale}.md`, 'utf8').toLowerCase();
    for (const brand of mentioned) {
      expect(t.notAffiliated.toLowerCase()).toContain(brand);
      expect(terms).toContain(brand);
    }
  });

  it.each(PAGES)('%s 页的结构和链接与英文一样', (page) => {
    const read = (l: string) => readFileSync(`src/content/pages/${page}/${l}.md`, 'utf8');
    const outline = (source: string) => {
      const { title, blocks } = parseMarkdown(source);
      const links = (parts: Inline[]) =>
        parts.flatMap((part) => (typeof part === 'object' && 'href' in part ? [part.href] : []));
      expect(title).toBeTruthy();
      return blocks.map((block) => [
        block.type,
        'items' in block ? block.items.length : 1,
        ...('items' in block ? block.items.flatMap(links) : links(block.content)).sort(),
      ]);
    };
    const text = read(locale);
    expect(outline(text)).toEqual(outline(read('en')));
    expect(placeholders(text)).toEqual(placeholders(read('en')));
    if (locale !== 'en') expect(text).not.toBe(read('en'));
    if (SCRIPTS[locale]) expect(text).toMatch(SCRIPTS[locale]);
  });
});

describe('引擎里的中文都有译文的键', () => {
  it('风格、选项和选项值', () => {
    const styles: Record<string, { opts?: Record<string, [string, object]> }> = Object(en.styles);
    expect(Object.keys(styles)).toEqual(STYLES.map((style) => style.id));
    for (const { id, opts } of STYLES) {
      const names = Object.entries(styles[id].opts ?? {}).map(([key, [, values]]) => [
        key,
        Object.keys(values).sort(),
      ]);
      expect(Object.fromEntries(names), id).toEqual(
        Object.fromEntries(opts.map(([key, , values]) => [key, values.map(([v]) => v).sort()])),
      );
    }
  });

  it('不适合的原因', () => {
    const source = readFileSync('src/engine/engine.js', 'utf8');
    const start = source.indexOf('function why(');
    const inWhy = source.slice(start, source.indexOf('const fits', start)).match(/'[^']+'/g) ?? [];
    const reasons = [...inWhy.map((s) => s.slice(1, -1)), ...STYLES.map((style) => style.why)];
    for (const reason of reasons) {
      if (reason && CHINESE.test(reason)) expect(en.reasons[REASONS[reason]], reason).toBeTruthy();
    }
  });

  it('字体和行业', () => {
    for (const [id, { name }] of Object.entries(FONTS)) {
      if (CHINESE.test(name)) expect(FONTS_EN[id], id).toBeTruthy();
    }
    for (const field of Object.keys(ICONS)) expect(en.fields[FIELDS[field]], field).toBeTruthy();
  });
});

describe('网址', () => {
  it('风格名不会和语言、页面的网址撞上', () => {
    for (const { id } of STYLES) {
      expect(LOCALES).not.toContain(id);
      expect(isPage(id)).toBe(false);
      expect(['make', '404', 'assets', 'fonts']).not.toContain(id);
    }
  });

  it('拆出语言', () => {
    expect(splitPath('/pt-br/overlap/make')).toEqual({ locale: 'pt-br', path: '/overlap/make' });
    expect(splitPath('/zh')).toEqual({ locale: 'zh', path: '/' });
    expect(splitPath('/overlap')).toEqual({ locale: 'en', path: '/overlap' });
  });

  it('没有多余的语言文件', () => {
    expect(readdirSync('src/i18n/languages').sort()).toEqual(LOCALES.map((l) => `${l}.ts`).sort());
  });
});

it('按数量选对俄文的复数', () => {
  const forms = {
    one: '{count} шрифт',
    few: '{count} шрифта',
    many: '{count} шрифтов',
    other: '-',
  };
  expect([1, 3, 5, 21].map((n) => fillPlural('ru', forms, n))).toEqual([
    '1 шрифт',
    '3 шрифта',
    '5 шрифтов',
    '21 шрифт',
  ]);
  expect(fill('{a} {b}', { a: 1 })).toBe('1 {b}');
});
