import { Combobox } from '@base-ui/react/combobox';
import {
  type Ref,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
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
  STYLES,
  slant,
  weightId,
  weightOf,
} from '~/engine/engine.js';
import type { FontId, FullSpec } from '~/engine/types';
import { fontName } from '~/i18n/engine-labels';
import { languageOf } from '~/i18n/locales';
import { fillPlural, type Messages } from '~/i18n/messages';
import { useI18n } from '~/i18n/use-i18n';
import { draw } from '~/lib/draw';
import { useDebounced } from '~/lib/use-debounced';
import { Markup, useDrawing } from '../logo-svg';
import { Caret, Check, SelectBox } from '../select-box';
import { Choices, Section } from './fields';
import type { ChangeDraft } from './use-draft';

/** 停在画面里这么久才去下载，快速滚过去的不下载 */
const SETTLE = 120;
/** 改名字时停下来这么久再换列表 */
const NAME_SETTLE = 300;
/** “粗细对比”自己配细体：粗的那部分不能太细，配的细体也要够细 */
const THIN_STYLE = { lightest: 500, thinnest: 300, boldest: 600 };

type FontCategory = keyof Messages['fontCategories'];
type FontWeight = keyof Messages['weights'];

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
          key={`${style.id} ${name}`}
          style={style.id}
          name={name}
          font={font}
          recommended={recommended}
          loaded={state === 'ready'}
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
        <Section>
          <SelectBox
            label={t.weight}
            value={String(weightOf(font))}
            items={weights.map((w) => ({
              value: String(w),
              label: t.weights[w as FontWeight] ?? String(w),
            }))}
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
  /** 全库的清单到了没有，到了要重新列 */
  loaded: boolean;
  onChange: (id: FontId) => void;
}

/** 点开是能搜索的长列表。一千多款字体只画看得见的几行 */
function FontList({ style, name, font, recommended, loaded, onChange }: FontListProps) {
  const { locale, t } = useI18n();
  const chinese = CJK.test(name);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const list = useRef<FontRowsHandle>(null);
  const search = squash(query);

  const italics = category === ITALIC;
  // biome-ignore lint/correctness/useExhaustiveDependencies: 推荐的字体由风格和名字决定，清单到了要重算
  const all = useMemo<FontItem[]>(() => {
    if (italics) {
      return libraryFor(style, name, true).map((item) => ({
        id: item.id,
        label: item.name,
        category: item.c,
        recommended: false,
      }));
    }
    const names = new Set(recommended.map((id) => familyOf(id)?.n ?? info(id).name));
    return [
      ...recommended.map((id) => ({
        id,
        label: fontName(t, id),
        category: familyOf(id)?.c,
        recommended: true,
      })),
      ...libraryFor(style, name)
        .filter((item) => !names.has(item.name))
        .map((item) => ({
          id: item.id,
          label: fontName(t, item.id),
          category: item.c,
          recommended: false,
        })),
    ];
  }, [style, name, t, italics, loaded]);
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

  // 换过字重的，也算选中了那款字体
  const family = familyOf(font);
  const isCurrent = ({ id }: FontItem) =>
    id === font || (family !== undefined && familyOf(id) === family);
  const current = shown.find(isCurrent) ?? {
    id: font,
    label: fontName(t, font),
    category: family?.c,
    recommended: false,
  };

  const categories: [string, string][] = [
    ['', t.allFonts],
    [RECOMMENDED, t.recommendedFonts],
    ...GF.cats.map((key): [string, string] => [key, t.fontCategories[key as FontCategory]]),
    [ITALIC, t.italicFonts],
  ];

  return (
    <Combobox.Root
      virtualized
      autoHighlight
      items={all}
      filteredItems={shown}
      value={current}
      isItemEqualToValue={(item: FontItem, value: FontItem) => item.id === value.id}
      itemToStringLabel={(item: FontItem) => item.label}
      onValueChange={(item: FontItem | null) => {
        if (item) onChange(item.id);
      }}
      inputValue={query}
      onInputValueChange={(value) => {
        setQuery(value);
        list.current?.scrollTo(0);
      }}
      open={open}
      onOpenChange={(next, details) => {
        // 用鼠标或手指点选时不收起来，方便连着试好几款；按回车选中就收起来
        if (!next && details.reason === 'item-press' && !(details.event instanceof KeyboardEvent)) {
          details.cancel();
          return;
        }
        setOpen(next);
      }}
      onItemHighlighted={(_, { reason, index }) => {
        if (reason !== 'pointer' && index >= 0) list.current?.reveal(index);
      }}
    >
      <Combobox.Trigger className="font-trigger" aria-label={`${t.font}: ${current.label}`}>
        <FontSample id={font} name={name} />
        <small>{current.label}</small>
        <Caret />
      </Combobox.Trigger>
      <Combobox.Portal>
        <Combobox.Positioner
          className="popup-layer"
          sideOffset={4}
          align="start"
          {...(window.innerWidth <= 860 && BELOW_LOGO)}
        >
          <Combobox.Popup className="popup font-popup" aria-label={t.font}>
            <Combobox.Input
              className="font-search"
              placeholder={t.searchFonts}
              aria-label={t.searchFonts}
            />
            {!chinese && (
              // biome-ignore lint/a11y/useSemanticElements: 只是一排筛选按钮，不是表单的一组
              <div className="font-categories" role="group" aria-label={t.fontCategory}>
                {categories.map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={key === category}
                    onClick={() => {
                      setCategory(key);
                      list.current?.scrollTo(0);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
            <Combobox.Status className="font-note">
              {shown.length
                ? fillPlural(languageOf(locale).lang, t.fontCount, shown.length)
                : t.noFont}
            </Combobox.Status>
            <Combobox.List className="font-list">
              <FontRows
                key={category}
                ref={list}
                items={shown}
                name={name}
                start={Math.max(0, shown.findIndex(isCurrent))}
              />
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}

/** 手机上列表不翻到上面去，往上挪也不盖住 Logo，换字体时看得到变化 */
const BELOW_LOGO = {
  collisionAvoidance: { side: 'shift', align: 'shift' },
  collisionPadding: { top: 0, bottom: 8, left: 8, right: 8 },
} as const;

/** 每行的高度，和样式表里的 .font-item 一致 */
const ROW = 60;
/** 上下多画几行，滚动时不露白 */
const EXTRA_ROWS = 4;

interface FontRowsHandle {
  scrollTo: (index: number) => void;
  /** 不在画面里才滚过去 */
  reveal: (index: number) => void;
}

interface FontRowsProps {
  ref: Ref<FontRowsHandle>;
  items: FontItem[];
  name: string;
  /** 打开时停在这一行 */
  start: number;
}

function FontRows({ ref, items, name, start }: FontRowsProps) {
  const box = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ top: 0, height: ROW * 8 });
  const measure = useCallback(() => {
    const el = box.current;
    if (el) setView({ top: el.scrollTop, height: el.clientHeight });
  }, []);
  const startAt = useRef(start);
  useLayoutEffect(() => {
    // 前面留一行，看得出上面还有
    box.current?.scrollTo(0, Math.max(0, startAt.current - 1) * ROW);
    measure();
  }, [measure]);
  useImperativeHandle(ref, () => ({
    scrollTo: (index) => box.current?.scrollTo(0, index * ROW),
    reveal: (index) => {
      const el = box.current;
      if (!el) return;
      const top = index * ROW;
      if (top < el.scrollTop) el.scrollTo(0, top);
      else if (top + ROW > el.scrollTop + el.clientHeight)
        el.scrollTo(0, top + ROW - el.clientHeight);
    },
  }));

  const first = Math.max(0, Math.floor(view.top / ROW) - EXTRA_ROWS);
  const last = Math.min(items.length, Math.ceil((view.top + view.height) / ROW) + EXTRA_ROWS);
  return (
    <div className="font-rows" role="presentation" ref={box} onScroll={measure}>
      <div role="presentation" style={{ height: items.length * ROW }}>
        {items.slice(first, last).map((item, i) => (
          <Combobox.Item
            key={item.id}
            className="font-item"
            index={first + i}
            value={item}
            aria-label={item.label}
            aria-setsize={items.length}
            aria-posinset={first + i + 1}
            style={{ top: (first + i) * ROW }}
          >
            <FontSample id={item.id} name={name} settle={SETTLE} />
            <small>{item.label}</small>
            <Combobox.ItemIndicator className="select-check">
              <Check />
            </Combobox.ItemIndicator>
          </Combobox.Item>
        ))}
      </div>
    </div>
  );
}

interface FontSampleProps {
  id: FontId;
  name: string;
  /** 停在画面里这么久才去下载，快速滚过去的不下载 */
  settle?: number;
}

/** 直接用这款字体写出名字 */
function FontSample({ id, name, settle = 0 }: FontSampleProps) {
  const [ready, setReady] = useState(settle === 0);
  useEffect(() => {
    if (ready) return;
    const timer = setTimeout(() => setReady(true), settle);
    return () => clearTimeout(timer);
  }, [ready, settle]);
  const { value } = useDrawing(
    useCallback(
      async (queue) =>
        ready
          ? draw(
              {
                style: 'word',
                fl: id,
                fc: id,
                p: { fg: '#000000', bg: '#ffffff' },
                o: { ln: '1' },
                name,
              },
              queue,
            )
          : undefined,
      [ready, id, name],
    ),
  );
  return <Markup className="font-sample" svg={value?.svg} />;
}
