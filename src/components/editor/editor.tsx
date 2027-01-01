import { useSelector } from '@tanstack/react-store';
import { type KeyboardEvent, useEffect, useMemo, useRef } from 'react';
import type { Spec } from '~/engine/types';
import { styleName, styleReason } from '~/i18n/engine-labels';
import { languageOf } from '~/i18n/locales';
import { fill } from '~/i18n/messages';
import { useI18n } from '~/i18n/use-i18n';
import { resolveSpec, specKey } from '~/lib/specs';
import {
  briefOf,
  favoriteKeys,
  findSpec,
  generatorStore,
  saveEdit,
  toggleFavorite,
} from '~/stores/generator';
import { Controls } from './controls';
import { ExportBar } from './export-bar';
import { EditorDrawings, Preview } from './preview';
import { useDraft } from './use-draft';

interface Props {
  opened: Spec;
  /** 打开时墙上（或收藏里）的顺序，上一个、下一个按它走 */
  ids: string[];
  /** 换到了另一张 */
  onStep: (spec: Spec) => void;
  onClose: (spec: Spec) => void;
}

/** 微调一张 Logo。在页头和页脚之间，和别的页面一样 */
export function Editor({ opened, ids, onStep, onClose }: Props) {
  const { locale, t } = useI18n();
  const { name, sub, field, favorites } = useSelector(generatorStore, (state) => state);
  const brief = useMemo(() => briefOf({ name, sub, field }), [name, sub, field]);
  const page = useRef<HTMLElement>(null);
  // 从墙上点进来时，读屏软件从这里念起。手机上也不会一打开就弹出键盘
  useEffect(() => page.current?.focus({ preventScroll: true }), []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: 打开时定下来，之后由 start 切换
  const initial = useMemo(() => resolveSpec(opened, brief), []);
  const { spec, revision, changed, canUndo, change, undo, reset, start } = useDraft(initial);

  const saved = useMemo(() => favoriteKeys(favorites, brief), [favorites, brief]);
  const ownFavorite = favorites.some((item) => item.id === spec.id);

  // 点返回、后退、从页头去别的页面，都会留下改动
  const keepChanges = useRef(() => {});
  useEffect(() => {
    keepChanges.current = () => {
      if (changed) saveEdit(spec.id, spec);
    };
  });
  useEffect(() => () => keepChanges.current(), []);

  const step = (direction: 1 | -1) => {
    const at = ids.indexOf(spec.id);
    // 取消收藏后就不在列表里了，跳过去
    for (let i = 1; i < ids.length; i++) {
      const target = findSpec(ids[(at + direction * i + ids.length) % ids.length]);
      if (!target) continue;
      keepChanges.current();
      start(resolveSpec(target, brief));
      onStep(target);
      return;
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement;
    // 下拉框的浮层不在这里面，按键归它自己管
    if (!event.currentTarget.contains(target)) return;
    if ((event.metaKey || event.ctrlKey) && event.key === 'z' && !event.shiftKey) {
      // 文字框里的撤销交给浏览器
      if (target.matches('input[type=text]')) return;
      event.preventDefault();
      if (canUndo) undo();
      return;
    }
    if (event.metaKey || event.ctrlKey || event.altKey || target.matches('input')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      // 从右往左的语言里，下一个在左边
      const next = languageOf(locale).rtl ? 'ArrowLeft' : 'ArrowRight';
      step(event.key === next ? 1 : -1);
    }
  };

  const problem = styleReason(t, spec.style, spec.name, spec.sub);

  return (
    <main className="editor" aria-label={t.editor} onKeyDown={onKeyDown} ref={page} tabIndex={-1}>
      <h1 className="only-read">{fill(t.makeTitle, { style: styleName(t, spec.style) })}</h1>
      <EditorDrawings spec={spec} usable={!problem}>
        <div className="editor-grid">
          <Preview spec={spec} onStep={ids.length > 1 ? step : undefined} />
          <div className="side">
            <div className="bar">
              <button type="button" className="plain back" onClick={() => onClose(spec)}>
                {t.back}
              </button>
              <button type="button" className="plain" disabled={!canUndo} onClick={undo}>
                {t.undo}
              </button>
              <button type="button" className="plain" disabled={!changed} onClick={reset}>
                {t.reset}
              </button>
              <button
                type="button"
                className="plain"
                aria-pressed={ownFavorite || saved.has(specKey(spec))}
                onClick={() => toggleFavorite(spec, ownFavorite ? spec.id : undefined)}
              >
                {t.save}
              </button>
            </div>
            <div className="controls">
              <Controls spec={spec} revision={revision} fallbackName={brief.name} change={change} />
            </div>
            <ExportBar spec={spec} problem={problem} />
          </div>
        </div>
      </EditorDrawings>
    </main>
  );
}
