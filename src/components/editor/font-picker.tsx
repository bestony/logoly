import { type UIEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CJK,
  familyOf,
  fontOf,
  fontsFor,
  GF,
  info,
  ital,
  library,
  libraryFor,
  render,
  STYLES,
  slant,
  weightId,
  weightOf,
} from '~/engine/engine.js';
import type { FontId, FullSpec } from '~/engine/types';
import { fontName } from '~/i18n/engine-labels';
import { useI18n } from '~/i18n/use-i18n';
import { useDebounced } from '~/lib/use-debounced';
import { Markup, useDrawing } from '../logo-svg';
import { TextInput } from '../text-input';
import { Choices, Section } from './fields';
import type { ChangeDraft } from './use-draft';

/** 列表先放这么多款，快滚到底时再接着放 */
const PAGE = 60;
/** 停在画面里这么久才去下载，快速滚过去的不下载 */
const SETTLE = 120;
/** 改名字时停下来这么久再换列表 */
const NAME_SETTLE = 300;
/** “粗细对比”自己配细体：粗的那部分不能太细，配的细体也要够细 */
const THIN_STYLE = { lightest: 500, thinnest: 300, boldest: 600 };

interface Props {
  spec: FullSpec;
  /** 去掉没有字形的字符以后的名字 */
  name: string;
  change: ChangeDraft;
}

/** 选字体和字重。推荐的几款在前，后面接 Google Fonts 全库 */
export function FontPicker({ spec, name: typedName, change }: Props) {
  const { t } = useI18n();
  const style = STYLES[spec.style];
  const name = useDebounced(typedName, NAME_SETTLE);
  const recommended = fontsFor(style.id, name);
  const chinese = CJK.test(name);
  const font = fontOf(spec, name);
  const { state, retry } = useLibrary();
  if (recommended.length < 2) return null;

  const family = chinese ? undefined : familyOf(font);
  const italic = Boolean(family?.it) && ital(font);
  const weights = ((italic ? family?.it?.ws : family?.ws) ?? []).filter(
    (w) => !style.thin || w >= THIN_STYLE.lightest,
  );
  const hasItalic =
    family?.it &&
    !(style.thin && (family.it.ws[0] > THIN_STYLE.thinnest || family.it.w < THIN_STYLE.boldest));
  return (
    <>
      <Section label={t.font}>
        <FontList
          // 换了名字或风格，能用的字体就变了，从头列起
          key={`${style.id} ${name} ${state}`}
          style={style.id}
          name={name}
          font={font}
          recommended={recommended}
          onChange={(id) =>
            change(`font${id}`, () => ({
              [chinese ? 'fc' : 'fl']: id,
              track: undefined,
              cs: undefined,
            }))
          }
        />
        {state === 'loading' && (
          <p className="font-note" role="status">
            {t.loadingLibrary}
          </p>
        )}
        {state === 'failed' && (
          <p className="font-note" role="status">
            {t.libraryFailed}
            <button type="button" className="link" onClick={retry}>
              {t.retry}
            </button>
          </p>
        )}
      </Section>
      {family && weights.length > 1 && (
        <Section label={t.weight}>
          <Choices
            value={String(weightOf(font))}
            items={weights.map((w) => [String(w), t.weights[w] ?? String(w)])}
            onChange={(w) =>
              change(`weight${w}`, () => ({ fl: weightId(family, Number(w), italic) }))
            }
          />
        </Section>
      )}
      {(hasItalic || italic) && (
        <Section label={t.slant}>
          <Choices
            value={italic ? 'italic' : 'upright'}
            items={Object.entries(t.slants)}
            onChange={(value) =>
              change(`slant${value}`, () => ({ fl: slant(font, value === 'italic') }))
            }
          />
        </Section>
      )}
    </>
  );
}

/** Google Fonts 的清单，打开微调时才下载 */
function useLibrary() {
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>(
    GF.list.length ? 'ready' : 'loading',
  );
  const load = useCallback(() => {
    setState('loading');
    library().then(
      () => setState('ready'),
      (error) => {
        console.error(error);
        setState('failed');
      },
    );
  }, []);
  useEffect(() => {
    if (!GF.list.length) load();
  }, [load]);
  return { state, retry: load };
}

interface FontItem {
  id: FontId;
  label: string;
  /** 分类，对应 GF.cats 的下标。中文字体不分类 */
  category: number | undefined;
  recommended: boolean;
}

const RECOMMENDED = 'recommended';
const ITALIC = 'italic';
/** 搜索时不管大小写、空格和连字符 */
const squash = (text: string) => text.toLowerCase().replace(/[\s-]+/g, '');

interface FontListProps {
  style: string;
  name: string;
  font: FontId;
  recommended: FontId[];
  onChange: (id: FontId) => void;
}

function FontList({ style, name, font, recommended, onChange }: FontListProps) {
  const { locale, t } = useI18n();
  const chinese = CJK.test(name);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const search = squash(useDebounced(query, 150));

  const italics = category === ITALIC;
  // biome-ignore lint/correctness/useExhaustiveDependencies: 推荐的字体由风格和名字决定
  const all = useMemo<FontItem[]>(() => {
    if (italics) {
      return libraryFor(style, name, true).map((item) => ({
        id: item.id,
        label: item.name,
        category: item.c,
        recommended: false,
      }));
    }
    const names = new Set(recommended.map((id) => familyOf(id)?.n));
    return [
      ...recommended.map((id) => ({
        id,
        label: fontName(locale, id),
        category: familyOf(id)?.c,
        recommended: true,
      })),
      ...libraryFor(style, name)
        .filter((item) => !names.has(item.name))
        .map((item) => ({
          id: item.id,
          label: fontName(locale, item.id),
          category: item.c,
          recommended: false,
        })),
    ];
  }, [style, name, locale, italics]);
  const shown = useMemo(
    () =>
      all.filter(
        (item) =>
          (!search || squash(`${item.label} ${info(item.id).name}`).includes(search)) &&
          (!category ||
            italics ||
            (category === RECOMMENDED
              ? item.recommended
              : GF.cats[item.category ?? -1] === category)),
      ),
    [all, search, category, italics],
  );

  const family = familyOf(font);
  let selected = shown.findIndex(({ id }) => id === font);
  if (selected < 0 && family) selected = shown.findIndex(({ id }) => familyOf(id) === family);

  // 正在用的字体排得很后面时，也要让它在列表里
  const [limit, setLimit] = useState(() => Math.max(PAGE, selected + PAGE / 2));
  const list = useRef<HTMLDivElement>(null);
  const startAt = useRef(selected);
  useEffect(() => {
    const button = list.current?.children[startAt.current] as HTMLElement | undefined;
    if (button) list.current?.scrollTo(0, Math.max(0, button.offsetTop - button.offsetHeight));
  }, []);
  const backToTop = () => {
    setLimit(PAGE);
    list.current?.scrollTo(0, 0);
  };
  const onScroll = ({ currentTarget: el }: UIEvent) => {
    if (limit < shown.length && el.scrollHeight - el.scrollTop < el.clientHeight * 3) {
      setLimit(limit + PAGE);
    }
  };

  return (
    <>
      <div className="font-filter">
        <TextInput
          initial=""
          maxLength={40}
          placeholder={t.searchFonts}
          aria-label={t.searchFonts}
          onCommit={(value) => {
            setQuery(value);
            backToTop();
          }}
        />
        {!chinese && (
          <select
            aria-label={t.fontCategory}
            value={category}
            onChange={(event) => {
              setCategory(event.target.value);
              backToTop();
            }}
          >
            <option value="">{t.allFonts}</option>
            <option value={RECOMMENDED}>{t.recommendedFonts}</option>
            {GF.cats.map((key) => (
              <option key={key} value={key}>
                {t.fontCategories[key]}
              </option>
            ))}
            <option value={ITALIC}>{t.italicFonts}</option>
          </select>
        )}
      </div>
      <div className="fonts" ref={list} onScroll={onScroll}>
        {shown.slice(0, limit).map(({ id, label }, index) => (
          <FontButton
            key={id}
            id={id}
            label={label}
            name={name}
            pressed={index === selected}
            onPress={() => onChange(id)}
          />
        ))}
      </div>
      {GF.list.length > 0 && (
        <p className="font-note" role="status">
          {shown.length ? t.fontCount(shown.length) : t.noFont}
        </p>
      )}
    </>
  );
}

interface FontButtonProps {
  id: FontId;
  label: string;
  name: string;
  pressed: boolean;
  onPress: () => void;
}

/** 直接用这款字体写出名字，滚到哪里才画到哪里 */
function FontButton({ id, label, name, pressed, onPress }: FontButtonProps) {
  const button = useRef<HTMLButtonElement>(null);
  const seen = useSeen(button);
  const draw = useCallback(
    async () =>
      seen
        ? render(
            {
              style: 'word',
              fl: id,
              fc: id,
              p: { fg: 'currentColor', bg: '#ffffff' },
              o: { ln: '1' },
            },
            name,
          )
        : undefined,
    [seen, id, name],
  );
  const { value } = useDrawing(draw);
  return (
    <button
      ref={button}
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      onClick={onPress}
    >
      <Markup svg={value?.svg} />
      <small>{label}</small>
    </button>
  );
}

function useSeen(target: { current: Element | null }) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const element = target.current;
    if (seen || !element) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.isIntersecting) timer = setTimeout(() => setSeen(true), SETTLE);
      },
      { root: element.parentElement, rootMargin: '160px 0px' },
    );
    observer.observe(element);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [seen, target]);
  return seen;
}
