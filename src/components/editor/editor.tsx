import { useSelector } from '@tanstack/react-store';
import { type KeyboardEvent, useEffect, useMemo, useRef } from 'react';
import { styleReason } from '~/i18n/engine-labels';
import { useI18n } from '~/i18n/use-i18n';
import { type Brief, resolveSpec, specKey } from '~/lib/specs';
import { favoriteKeys, generatorStore, saveEdit, toggleFavorite } from '~/stores/generator';
import { Toast } from '../toast';
import { Controls } from './controls';
import { ExportBar } from './export-bar';
import { Preview } from './preview';
import { useDraft } from './use-draft';

interface Props {
  /** 打开时墙上（或收藏里）的顺序，上一个、下一个按它走 */
  ids: string[];
  index: number;
  brief: Brief;
  onClose: () => void;
}

const findSpec = (id: string) => {
  const { favorites, specs } = generatorStore.state;
  return favorites.find((spec) => spec.id === id) ?? specs.find((spec) => spec.id === id);
};

export function Editor({ ids, index, brief, onClose }: Props) {
  const { locale, t } = useI18n();
  const dialog = useRef<HTMLDialogElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const at = useRef(index);
  // biome-ignore lint/correctness/useExhaustiveDependencies: 打开时定下来，之后由 start 切换
  const initial = useMemo(() => {
    const spec = findSpec(ids[index]);
    if (!spec) throw new Error('logo not found');
    return resolveSpec(spec, brief);
  }, []);
  const { spec, revision, changed, canUndo, change, undo, reset, start } = useDraft(initial);

  const favorites = useSelector(generatorStore, (state) => state.favorites);
  const saved = useMemo(() => favoriteKeys(favorites, brief), [favorites, brief]);
  const ownFavorite = favorites.some((item) => item.id === spec.id);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  const keepChanges = () => {
    if (changed) saveEdit(spec.id, spec);
  };

  const step = (direction: 1 | -1) => {
    // 取消收藏后就不在列表里了，跳过去
    for (let i = 1; i < ids.length; i++) {
      const next = (at.current + direction * i + ids.length) % ids.length;
      const target = findSpec(ids[next]);
      if (!target) continue;
      keepChanges();
      at.current = next;
      start(resolveSpec(target, brief));
      controls.current?.scrollTo(0, 0);
      return;
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement;
    if ((event.metaKey || event.ctrlKey) && event.key === 'z' && !event.shiftKey) {
      // 文字框里的撤销交给浏览器
      if (target.matches('input[type=text]')) return;
      event.preventDefault();
      if (canUndo) undo();
      return;
    }
    if (event.metaKey || event.ctrlKey || event.altKey || target.matches('input, select')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  };

  const problem = styleReason(locale, spec.style, spec.name, spec.sub);

  return (
    <dialog
      ref={dialog}
      className="editor"
      aria-label={t.editor}
      onKeyDown={onKeyDown}
      onClose={() => {
        keepChanges();
        onClose();
      }}
    >
      <div className="editor-grid">
        <Preview spec={spec} usable={!problem} onStep={ids.length > 1 ? step : undefined} />
        <div className="side">
          <div className="bar">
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
              {t.favorites}
            </button>
            <button type="button" className="plain close" onClick={() => dialog.current?.close()}>
              {t.close}
            </button>
          </div>
          <div className="controls" ref={controls}>
            <Controls spec={spec} revision={revision} fallbackName={brief.name} change={change} />
          </div>
          <ExportBar spec={spec} problem={problem} />
        </div>
      </div>
      <Toast />
    </dialog>
  );
}
