import { useSelector } from '@tanstack/react-store';
import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import { clean, fits, STYLES, stat } from '~/engine/engine.js';
import { ICONS } from '~/engine/icons.js';
import type { Spec } from '~/engine/types';
import { fieldName, styleName, styleReason } from '~/i18n/engine-labels';
import { useI18n } from '~/i18n/use-i18n';
import { resolveSpec, specKey } from '~/lib/specs';
import { useDebounced } from '~/lib/use-debounced';
import {
  briefOf,
  ensureEnough,
  favoriteKeys,
  generatorStore,
  loadMore,
  regenerate,
  setBrief,
  toggleFavorite,
} from '~/stores/generator';
import { LogoCard } from './logo-card';
import { SelectBox } from './select-box';
import { TextInput } from './text-input';

interface Props {
  /** 风格的 id，或 fav；不传就是全部 */
  view: string | undefined;
  /** 上下排的放在前面 */
  stackedFirst?: boolean;
  onViewChange: (view: string | undefined) => void;
}

/** 输入停下来再重画，免得每敲一个字母都画几十个 Logo */
const TYPING_DELAY = 140;

export function HomePage({ view, stackedFirst, onViewChange }: Props) {
  const { locale, t } = useI18n();
  const { name, sub, field, specs, favorites, page, revision } = useSelector(
    generatorStore,
    (state) => state,
  );
  const settledName = useDebounced(name, TYPING_DELAY);
  const settledSub = useDebounced(sub, TYPING_DELAY);
  const brief = useMemo(
    () => briefOf({ name: settledName, sub: settledSub, field }),
    [settledName, settledSub, field],
  );
  /** 打开微调时墙上的顺序，和正在改第几张 */
  const [Editor, loadEditor] = useEditor();
  const [editing, setEditing] = useState<{ ids: string[]; index: number } | null>(null);

  const showingFavorites = view === 'fav';
  const style = showingFavorites ? undefined : view;
  const { t: usableName, bad } = clean(brief.name);

  // biome-ignore lint/correctness/useExhaustiveDependencies: 换一批、重新读取之后也要补够
  useEffect(() => {
    if (style) ensureEnough(style);
  }, [style, page, revision]);

  // 名字改得不再适合当前风格时，回到全部
  const styleFits = !style || fits(style, brief.name, brief.sub);
  useEffect(() => {
    if (!styleFits) onViewChange(undefined);
  }, [styleFits, onViewChange]);

  const visible = useMemo(() => {
    const list = showingFavorites
      ? favorites
      : specs.filter(
          (spec) =>
            (!style || spec.style === style) &&
            fits(spec.style, spec.name || brief.name, spec.sub ?? brief.sub),
        );
    const stacked = (spec: Spec) => spec.o.lay === 'v';
    const ordered =
      stackedFirst && style
        ? [...list.filter(stacked), ...list.filter((spec) => !stacked(spec))]
        : list;
    return ordered.map((spec) => resolveSpec(spec, brief));
  }, [showingFavorites, favorites, specs, style, stackedFirst, brief]);
  const saved = useMemo(() => favoriteKeys(favorites, brief), [favorites, brief]);

  const onType = (patch: { name?: string; sub?: string }) => {
    setBrief(patch);
    if (showingFavorites) onViewChange(undefined);
  };
  const open = useCallback(
    (index: number) => {
      loadEditor();
      setEditing({ ids: visible.map((spec) => spec.id), index });
    },
    [visible, loadEditor],
  );
  const toggle = useCallback(
    (spec: (typeof visible)[number]) =>
      toggleFavorite(spec, showingFavorites ? spec.id : undefined),
    [showingFavorites],
  );

  const available = STYLES.filter(({ id }) => fits(id, brief.name, brief.sub));
  const hidden = usableName ? STYLES.filter((item) => !available.includes(item)) : [];
  const note = showingFavorites
    ? ''
    : [
        bad.length > 0 && t.missingNote(bad),
        hidden.length > 0 &&
          t.hiddenNote(
            hidden.map(({ id }) => ({
              name: styleName(locale, id),
              why: styleReason(locale, id, brief.name, brief.sub),
            })),
          ),
      ]
        .filter(Boolean)
        .join(' ');

  return (
    <main>
      <div className="wrap">
        <h1>{t.pageTitle}</h1>
        <div className="form">
          <label className="name">
            <span>{t.name}</span>
            <TextInput
              key={revision}
              initial={name}
              onCommit={(value) => onType({ name: value })}
              maxLength={24}
              placeholder={t.namePlaceholder}
            />
          </label>
          <label>
            <span>{t.sub}</span>
            <TextInput
              key={revision}
              initial={sub}
              onCommit={(value) => onType({ sub: value })}
              maxLength={40}
              placeholder={t.subPlaceholder}
            />
          </label>
          <SelectBox
            label={t.field}
            value={field}
            items={[
              { value: '', label: t.anyField },
              ...Object.keys(ICONS).map((key) => ({ value: key, label: fieldName(locale, key) })),
            ]}
            onChange={(value) => setBrief({ field: value })}
          />
          <button
            type="button"
            className="main again"
            onClick={() => {
              if (showingFavorites) onViewChange(undefined);
              regenerate(style);
            }}
          >
            {t.again}
          </button>
        </div>
      </div>

      <nav className="tabs wrap" aria-label={t.filterLabel}>
        <Tab pressed={!view} onPress={() => onViewChange(undefined)}>
          {t.all}
        </Tab>
        {available.map(({ id }) => (
          <Tab key={id} pressed={view === id} onPress={() => onViewChange(id)}>
            {styleName(locale, id)}
          </Tab>
        ))}
      </nav>
      <FontProgress />
      <p className="note wrap" role="status">
        {note}
      </p>

      <div className="wall wrap">
        {visible.map((spec, index) => (
          <LogoCard
            key={spec.id}
            spec={spec}
            index={index}
            favorite={saved.has(specKey(spec))}
            onOpen={open}
            onToggleFavorite={toggle}
          />
        ))}
        {visible.length === 0 && (
          <p className="empty">
            {showingFavorites ? t.noFavorites : usableName ? t.noMatch : t.noUsableName}
          </p>
        )}
      </div>
      {!showingFavorites && usableName && (
        <div className="more wrap">
          <button type="button" className="main" onClick={() => loadMore(style)}>
            {t.more}
          </button>
        </div>
      )}

      <section className="questions wrap">
        <h2>{t.faqTitle}</h2>
        <dl>
          {t.faq.map(([question, answer]) => (
            <div key={question}>
              <dt>{question}</dt>
              <dd>{answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      {editing && Editor && (
        <Editor
          ids={editing.ids}
          index={editing.index}
          brief={brief}
          onClose={() => setEditing(null)}
        />
      )}
    </main>
  );
}

/** 微调用得到的代码不少，等 Logo 墙出来了再下载。没下载成的话，点开时再试 */
function useEditor() {
  const [Editor, setEditor] = useState<typeof import('./editor/editor').Editor>();
  const load = useCallback(
    () =>
      import('./editor/editor').then(
        (module) => setEditor(() => module.Editor),
        (error) => console.error(error),
      ),
    [],
  );
  useEffect(() => {
    load();
  }, [load]);
  return [Editor, load] as const;
}

interface TabProps {
  pressed: boolean;
  onPress: () => void;
  children: ReactNode;
}

function Tab({ pressed, onPress, children }: TabProps) {
  return (
    <button type="button" aria-pressed={pressed} onClick={onPress}>
      {children}
    </button>
  );
}

const SHOW_PROGRESS_AFTER = 500;
const MEGABYTE = 1048576;

/** 中文字体有好几 MB，下载超过半秒就告诉用户在等什么 */
function FontProgress() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);
  const [megabytes, setMegabytes] = useState('');
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    stat.on = ({ todo, bytes }) => {
      if (!todo) {
        clearTimeout(timer);
        timer = undefined;
        setVisible(false);
        return;
      }
      timer ??= setTimeout(() => setVisible(true), SHOW_PROGRESS_AFTER);
      setMegabytes(bytes > 1e5 ? (bytes / MEGABYTE).toFixed(1) : '');
    };
    return () => {
      clearTimeout(timer);
      stat.on = null;
    };
  }, []);
  if (!visible) return null;
  return (
    <p className="progress wrap">
      {t.loadingFonts}
      <span aria-hidden="true">{megabytes && t.loadedSize(megabytes)}</span>
    </p>
  );
}
