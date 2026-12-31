import type en from './languages/en';
import type { Locale } from './locales';

/** 随数量变化的文字，键是各语言自己的复数形式，见 Intl.PluralRules */
export type Plural = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

type English = typeof en;
/** 引擎自带中文名，所以中文可以不写这几项 */
type EngineNames = 'styles' | 'fields' | 'reasons';

export type Messages = {
  [K in Exclude<keyof English, EngineNames>]: English[K] extends { other: string }
    ? Plural
    : English[K];
} & {
  [K in EngineNames]?: English[K];
} & {
  /** 引擎里的字体名 -> 这种语言里的叫法，不写就用原名 */
  fonts?: Record<string, string>;
};

const files = import.meta.glob<{ default: Messages }>('./languages/*.ts');

/** 只下载正在用的语言 */
export const loadMessages = async (locale: Locale): Promise<Messages> =>
  (await files[`./languages/${locale}.ts`]()).default;

/** 把 {name} 这样的位置换成实际的内容 */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (all, key) => String(values[key] ?? all));

/** 按数量选复数形式，再填上内容 */
export const fillPlural = (
  lang: string,
  forms: Plural,
  count: number,
  values: Record<string, string | number> = {},
) =>
  fill(forms[new Intl.PluralRules(lang).select(count)] ?? forms.other, {
    count,
    ...values,
  });
