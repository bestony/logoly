import { useCallback, useRef, useState } from 'react';
import type { FullSpec } from '~/engine/types';
import { sameSpec } from '~/lib/specs';

/** 连续拖动同一个滑块、连续打字，在这段时间内只算一步 */
const SAME_STEP = 900;

interface Draft {
  spec: FullSpec;
  original: FullSpec;
  history: FullSpec[];
  /** 从外面换掉内容（撤销、还原、换一张）时加一，让输入框跟着换 */
  revision: number;
}

/** 正在微调的副本，带撤销 */
export function useDraft(initial: FullSpec) {
  const [draft, setDraft] = useState<Draft>({
    spec: initial,
    original: initial,
    history: [],
    revision: 0,
  });
  const lastStep = useRef({ key: '', at: 0 });

  /** key 说明在改什么，同一个 key 连续改只留一步撤销 */
  const change = useCallback((key: string, patch: (spec: FullSpec) => Partial<FullSpec>) => {
    const now = Date.now();
    const newStep = key !== lastStep.current.key || now - lastStep.current.at > SAME_STEP;
    lastStep.current = { key, at: now };
    setDraft((d) => ({
      ...d,
      spec: { ...d.spec, ...patch(d.spec) },
      history: newStep ? [...d.history, d.spec] : d.history,
    }));
  }, []);

  const replace = useCallback((update: (draft: Draft) => Draft) => {
    lastStep.current = { key: '', at: 0 };
    setDraft((d) => ({ ...update(d), revision: d.revision + 1 }));
  }, []);

  const undo = useCallback(
    () =>
      replace((d) => ({
        ...d,
        spec: d.history.at(-1) ?? d.spec,
        history: d.history.slice(0, -1),
      })),
    [replace],
  );
  const reset = useCallback(
    () => replace((d) => ({ ...d, spec: d.original, history: [...d.history, d.spec] })),
    [replace],
  );
  const start = useCallback(
    (spec: FullSpec) => replace((d) => ({ ...d, spec, original: spec, history: [] })),
    [replace],
  );

  return {
    spec: draft.spec,
    revision: draft.revision,
    changed: !sameSpec(draft.spec, draft.original),
    canUndo: draft.history.length > 0,
    change,
    undo,
    reset,
    start,
  };
}

export type ChangeDraft = ReturnType<typeof useDraft>['change'];
