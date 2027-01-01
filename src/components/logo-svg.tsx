import {
  type CSSProperties,
  type Ref,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { FullSpec } from '~/engine/types';
import { type DrawOptions, draw } from '~/lib/draw';

export interface AsyncResult<T> {
  value: T | undefined;
  failed: boolean;
  retry: () => void;
  /** 交给 Markup，不在画面里的就排到后面画。不交就当作看得见 */
  ref?: Ref<HTMLElement>;
}

/**
 * 异步画图，run 要用 useCallback 包好，把收到的 queue 传给 lib/draw 的 draw：内容换掉或者组件不在了，
 * 排着队的就不画了。换内容时先留着旧图，新图好了再换，避免闪一下空白。
 *
 * follow：拖滑块时内容换得比画得快，每次都不画旧的，图就一直不动。这时最早要的那张照画照换，只跳过中间的
 */
export function useDrawing<T>(
  run: (queue: Pick<DrawOptions, 'signal' | 'visible'>) => Promise<T>,
  { follow = false } = {},
): AsyncResult<T> {
  const [result, setResult] = useState<{ value: T | undefined; failed: boolean }>({
    value: undefined,
    failed: false,
  });
  const [attempt, setAttempt] = useState(0);
  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  const element = useRef<HTMLElement>(null);
  const ref = useCallback((current: HTMLElement | null) => {
    element.current = current;
    const stop = current && watch(current);
    return () => {
      element.current = null;
      stop?.();
    };
  }, []);
  /** 还没画好的，从早到晚 */
  const waiting = useRef<AbortController[]>([]);
  // biome-ignore lint/correctness/useExhaustiveDependencies: attempt 变了就再画一次
  useEffect(() => {
    const control = new AbortController();
    const { signal } = control;
    const list = waiting.current;
    for (const old of list.splice(follow ? 1 : 0)) old.abort();
    list.push(control);
    /** 这张有结果了，比它早的就不要了。返回它是不是最新的 */
    const arrive = () => {
      for (const old of list.splice(0, list.indexOf(control) + 1)) if (old !== control) old.abort();
      return !list.length;
    };
    const visible = () => !element.current || !offScreen.has(element.current);
    run({ signal, visible }).then(
      (value) => {
        if (signal.aborted) return;
        arrive();
        setResult({ value, failed: false });
      },
      (error) => {
        if (signal.aborted) return;
        console.error(error);
        if (arrive()) setResult({ value: undefined, failed: true });
      },
    );
  }, [run, follow, attempt]);
  useEffect(() => {
    const list = waiting.current;
    return () => {
      for (const old of list.splice(0)) old.abort();
    };
  }, []);
  return { ...result, retry, ref };
}

export const useLogo = (spec: FullSpec) =>
  useDrawing(useCallback((queue) => draw(spec, queue), [spec]));

const offScreen = new WeakSet<Element>();
let observer: IntersectionObserver | undefined;

/** 记下元素在不在画面里，返回停止的办法 */
function watch(element: Element) {
  observer ??= new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) offScreen.delete(target);
      else offScreen.add(target);
    }
  });
  observer.observe(element);
  return () => observer?.unobserve(element);
}

interface MarkupProps {
  svg: string | undefined;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLElement>;
}

/**
 * 放在 img 里，而不是直接写进页面：Clarity 会录下页面里 SVG 的路径，等于录下名字。
 * 图片加上 data-clarity-mask 之后，它只留一个空框。
 */
export function Markup({ svg, className, style, ref }: MarkupProps) {
  // 一张图有好几 KB，换算成地址要时间，只在换图时算一次
  const src = useMemo(() => svg && `data:image/svg+xml,${encodeURIComponent(svg)}`, [svg]);
  return (
    <span
      ref={ref}
      className={className ? `art ${className}` : 'art'}
      style={style}
      data-clarity-mask="true"
    >
      {src && <img src={src} alt="" />}
    </span>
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
