import { Link, useNavigate, useRouter } from '@tanstack/react-router';
import { useSelector } from '@tanstack/react-store';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { watchFonts } from '~/engine/background';
import { clean, fits, STYLES } from '~/engine/engine.js';
import { ICONS } from '~/engine/icons.js';
import type { FullSpec, Spec } from '~/engine/types';
import { fieldName, styleName, styleReason } from '~/i18n/engine-labels';
import { localeParam } from '~/i18n/locales';
import { fill } from '~/i18n/messages';
import { stylePageText } from '~/i18n/style-pages';
import { useI18n } from '~/i18n/use-i18n';
import { type Brief, iconKey, resolveSpec, specKey } from '~/lib/specs';
import { useDebounced } from '~/lib/use-debounced';
import type { useEditing } from '~/lib/use-editing';
import {
  briefOf,
  ensureEnough,
  favoriteKeys,
  findSpec,
  generatorStore,
  loadMore,
  regenerate,
  setBrief,
  toggleFavorite,
} from '~/stores/generator';
import { LogoCard } from './logo-card';
import { SelectBox } from './select-box';
import { StyleFilter } from './style-filter';
import { TextInput } from './text-input';

interface Props {
  /** 只看这种风格；不传就是全部 */
  style: string | undefined;
  showingFavorites: boolean;
  /** 上下排的放在前面 */
  stackedFirst: boolean;
  /** 正在微调时，墙藏起来 */
  editing: ReturnType<typeof useEditing>['editing'];
}

/** 输入停下来再重画，免得每敲一个字母都画几十个 Logo */
const TYPING_DELAY = 140;

export function HomePage({ style, showingFavorites, stackedFirst, editing }: Props) {
  const navigate = useNavigate();
  const router = useRouter();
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
  const [Editor, loadEditor] = useEditor(Boolean(editing));

  const { t: usableName, bad } = clean(brief.name);

  // biome-ignore lint/correctness/useExhaustiveDependencies: 换一批、重新读取之后也要补够
  useEffect(() => {
    if (style) ensureEnough(style);
  }, [style, page, revision]);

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
    return ordered.map((spec) => resolveOnce(spec, brief));
  }, [showingFavorites, favorites, specs, style, stackedFirst, brief]);
  const saved = useMemo(() => favoriteKeys(favorites, brief), [favorites, brief]);

  const params = { locale: localeParam(locale) };
  const own = style ? stylePageText(locale, style) : undefined;
  const leaveFavorites = () => {
    if (!showingFavorites) return;
    navigate({ to: '/{-$locale}', params, search: {}, replace: true, resetScroll: false });
  };
  const onType = (patch: { name?: string; sub?: string }) => {
    setBrief(patch);
    leaveFavorites();
  };
  /** 点开时才读墙上的顺序，这样 open 不用跟着墙变，别的卡片也就不用更新 */
  const order = useRef(visible);
  useEffect(() => {
    order.current = visible;
  }, [visible]);
  const open = useCallback(
    ({ id: logo, style }: FullSpec) => {
      loadEditor();
      navigate({
        to: '/{-$locale}/$style/make',
        params: { locale: localeParam(locale), style },
        state: { editing: { logo, ids: order.current.map(({ id }) => id) } },
      });
    },
    [loadEditor, navigate, locale],
  );

  // 读过保存的内容才知道有哪些方案。刷新之后找不到的，就留在墙上
  // biome-ignore lint/correctness/useExhaustiveDependencies: 打开时找一次，之后换到哪张由 Editor 管
  const opened = useMemo(
    () => (editing && revision ? findSpec(editing.logo) : undefined),
    [editing?.entry, revision],
  );
  const step = (spec: Spec) =>
    navigate({
      to: '/{-$locale}/$style/make',
      params: { locale: localeParam(locale), style: spec.style },
      state: (previous) => ({
        editing: previous.editing && { ...previous.editing, logo: spec.id },
      }),
      replace: true,
      resetScroll: false,
    });
  /** 点“返回”时正在看哪一张，回到墙上之后焦点放在它上面 */
  const returning = useRef<string>(undefined);
  const close = (spec: Spec) => {
    returning.current = spec.id;
    if (!editing?.moved) return router.history.back();
    navigate({
      to: '/{-$locale}/$style/make',
      params: { locale: localeParam(locale), style: spec.style },
      replace: true,
    });
  };
  const wall = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (editing || !returning.current) return;
    wall.current
      ?.querySelector<HTMLElement>(`[data-logo="${returning.current}"]`)
      ?.focus({ preventScroll: true });
    returning.current = undefined;
  }, [editing]);
  const toggle = useCallback(
    (spec: FullSpec) => toggleFavorite(spec, showingFavorites ? spec.id : undefined),
    [showingFavorites],
  );

  // 名字里一个能用的字都没有时，问题不在风格上
  const hidden = useMemo(
    () =>
      new Map(
        (usableName ? STYLES : [])
          .map(({ id }) => [id, styleReason(t, id, brief.name, brief.sub)] as const)
          .filter(([, why]) => why),
      ),
    [usableName, t, brief.name, brief.sub],
  );
  const note = !showingFavorites && bad.length > 0 && fill(t.missingNote, { chars: bad.join(' ') });

  const emptyNote = () => {
    if (showingFavorites) return t.noFavorites;
    if (!usableName) return t.noUsableName;
    const why = style && styleReason(t, style, brief.name, brief.sub);
    return why ? fill(t.notFit, { name: brief.name, style: styleName(t, style), why }) : t.noMatch;
  };

  const showEditor = editing && opened && Editor;
  return (
    <>
      {showEditor && (
        <Editor
          key={editing.entry}
          opened={opened}
          ids={editing.ids}
          onStep={step}
          onClose={close}
        />
      )}
      <main hidden={Boolean(showEditor)}>
        <div className="wrap">
          <h1>
            {style
              ? (own?.title ?? fill(t.makeTitle, { style: styleName(t, style) }))
              : t.pageTitle}
          </h1>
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
                ...Object.keys(ICONS).map((key) => ({ value: key, label: fieldName(t, key) })),
              ]}
              onChange={(value) => setBrief({ field: value })}
            />
            <button
              type="button"
              className="main again"
              onClick={() => {
                leaveFavorites();
                regenerate(style);
              }}
            >
              {t.again}
            </button>
          </div>
        </div>

        <StyleFilter style={style} showingFavorites={showingFavorites} hidden={hidden} />
        <FontProgress />
        <p className="note wrap" role="status" data-clarity-mask="true">
          {note}
        </p>

        <div className="wall wrap" ref={wall}>
          {visible.map((spec) => (
            <LogoCard
              key={spec.id}
              spec={spec}
              favorite={saved.has(specKey(spec))}
              onOpen={open}
              onAim={loadEditor}
              onToggleFavorite={toggle}
            />
          ))}
          {visible.length === 0 && (
            <p className="empty" data-clarity-mask="true">
              {emptyNote()}
            </p>
          )}
        </div>
        {!showingFavorites && visible.length > 0 && (
          <div className="more wrap">
            <button type="button" className="main" onClick={() => loadMore(style)}>
              {t.more}
            </button>
          </div>
        )}
        {style && own && (
          <p className="guide wrap">
            <Link
              to="/{-$locale}/$style"
              params={{ ...params, style }}
              activeOptions={{ exact: true }}
            >
              {own.guide}
            </Link>
          </p>
        )}
      </main>
    </>
  );
}

const resolved = new WeakMap<Spec, FullSpec>();

/** 内容没变就返回上次那个对象，点爱心、再来一些的时候，没变的卡片不用更新 */
function resolveOnce(spec: Spec, brief: Brief): FullSpec {
  const last = resolved.get(spec);
  if (
    last &&
    last.name === (spec.name || brief.name) &&
    last.sub === (spec.sub ?? brief.sub) &&
    last.icon === iconKey(spec, brief.field)
  ) {
    return last;
  }
  const full = resolveSpec(spec, brief);
  resolved.set(spec, full);
  return full;
}

/** 先让开头几屏的字体下载，过这么久再找空闲 */
const EDITOR_DELAY = 2000;

/** 微调用得到的代码不少，等浏览器空下来，或者快要点开时再下载。没下载成的话，下次再试 */
function useEditor(editing: boolean) {
  const [Editor, setEditor] = useState<typeof import('./editor/editor').Editor>();
  const load = useCallback(
    () =>
      import('./editor/editor').then(
        (module) => setEditor(() => module.Editor),
        (error) => console.error(error),
      ),
    [],
  );
  // 刷新时正在微调，页面要靠它才打得开，不能等
  useEffect(() => {
    if (editing) {
      load();
      return;
    }
    let idle = 0;
    const timer = setTimeout(() => {
      // Safari 没有 requestIdleCallback
      if ('requestIdleCallback' in window) idle = requestIdleCallback(load);
      else load();
    }, EDITOR_DELAY);
    return () => {
      clearTimeout(timer);
      window.cancelIdleCallback?.(idle);
    };
  }, [editing, load]);
  return [Editor, load] as const;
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
    const stop = watchFonts(({ todo, bytes }) => {
      if (!todo) {
        clearTimeout(timer);
        timer = undefined;
        setVisible(false);
        return;
      }
      timer ??= setTimeout(() => setVisible(true), SHOW_PROGRESS_AFTER);
      setMegabytes(bytes > 1e5 ? (bytes / MEGABYTE).toFixed(1) : '');
    });
    return () => {
      clearTimeout(timer);
      stop();
    };
  }, []);
  if (!visible) return null;
  return (
    <p className="progress wrap">
      {t.loadingFonts}
      <span aria-hidden="true">{megabytes && fill(t.loadedSize, { size: megabytes })}</span>
    </p>
  );
}
