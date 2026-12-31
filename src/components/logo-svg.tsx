import { type CSSProperties, useCallback, useEffect, useState } from 'react';
import { render } from '~/engine/engine.js';
import type { FullSpec } from '~/engine/types';
import { iconMarkup } from '~/lib/specs';

export interface AsyncResult<T> {
  value: T | undefined;
  failed: boolean;
  retry: () => void;
}

/** 异步画图，draw 要用 useCallback 包好。换内容时先留着旧图，新图好了再换，避免闪一下空白 */
export function useDrawing<T>(draw: () => Promise<T>): AsyncResult<T> {
  const [result, setResult] = useState<{ value: T | undefined; failed: boolean }>({
    value: undefined,
    failed: false,
  });
  const [attempt, setAttempt] = useState(0);
  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  // biome-ignore lint/correctness/useExhaustiveDependencies: attempt 变了就再画一次
  useEffect(() => {
    let stale = false;
    draw().then(
      (value) => {
        if (!stale) setResult({ value, failed: false });
      },
      (error) => {
        console.error(error);
        if (!stale) setResult({ value: undefined, failed: true });
      },
    );
    return () => {
      stale = true;
    };
  }, [draw, attempt]);
  return { ...result, retry };
}

export const useLogo = (spec: FullSpec) =>
  useDrawing(useCallback(() => render(spec, spec.name, iconMarkup(spec.icon)), [spec]));

interface MarkupProps {
  svg: string | undefined;
  className?: string;
  style?: CSSProperties;
}

export function Markup({ svg = '', className, style }: MarkupProps) {
  return (
    <span
      className={className ? `art ${className}` : 'art'}
      style={style}
      aria-hidden="true"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: 只来自引擎，文字已经转成路径，不含输入的原文
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

/** Lucide 图标，内容来自 engine/icons.js */
export function IconGlyph({ markup }: { markup: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: 内容来自仓库里的图标文件
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
