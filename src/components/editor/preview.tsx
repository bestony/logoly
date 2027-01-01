import { createContext, type ReactNode, useCallback, useContext } from 'react';
import { clean, isDark } from '~/engine/engine.js';
import type { FullSpec } from '~/engine/types';
import { useI18n } from '~/i18n/use-i18n';
import { type DrawOptions, draw } from '~/lib/draw';
import { isSquare } from '~/lib/specs';
import { type AsyncResult, Markup, useDrawing } from '../logo-svg';

const BLACK = '#000000';
const WHITE = '#ffffff';

/** 制作页上要摆出来的图，都是 SVG */
interface Drawings {
  logo: string;
  small: string;
  black: string;
  white: string;
}

/**
 * 制作页每改一下，要画的都在这里。
 * 主图不能换色变成单色版：单色版另有一套黑白配色。黑版和白版只差最后填的颜色，画一次就够。
 */
export async function drawForEditor(spec: FullSpec, queue: DrawOptions = {}): Promise<Drawings> {
  const [logo, small, black] = await Promise.all([
    draw(spec, queue),
    draw(spec, { ...queue, mark: true }),
    draw(spec, { ...queue, mono: BLACK }),
  ]);
  return {
    logo: logo.svg,
    small: small.svg,
    black: black.svg,
    white: black.svg.replaceAll(BLACK, WHITE),
  };
}

const DrawingsContext = createContext<AsyncResult<Drawings | undefined>>({
  value: undefined,
  failed: false,
  retry: () => {},
});
export const useEditorDrawings = () => useContext(DrawingsContext);

interface EditorDrawingsProps {
  spec: FullSpec;
  /** 名字适合这种风格。不适合时不画 */
  usable: boolean;
  children: ReactNode;
}

/** 预览和下载栏共用一份图。放在 context 里，图画好时只更新用到图的地方，不带着整个制作页再渲染一遍 */
export function EditorDrawings({ spec, usable, children }: EditorDrawingsProps) {
  const drawings = useDrawing(
    useCallback(async (queue) => (usable ? drawForEditor(spec, queue) : undefined), [spec, usable]),
    { follow: true },
  );
  return <DrawingsContext value={drawings}>{children}</DrawingsContext>;
}

interface Props {
  spec: FullSpec;
  onStep: ((direction: 1 | -1) => void) | undefined;
}

export function Preview({ spec, onStep }: Props) {
  const { t } = useI18n();
  const { value, failed, retry } = useEditorDrawings();

  const { bg, fg } = spec.p;
  return (
    <div className="stage">
      <div
        className={isSquare(spec) ? 'big sq' : 'big'}
        style={{ background: bg, color: isDark(bg) ? '#ffffff' : '#111113' }}
      >
        {failed ? (
          <p className="empty">
            {t.fontRetry}
            <button type="button" className="link" onClick={retry}>
              {t.retry}
            </button>
          </p>
        ) : (
          <Markup svg={value?.logo} />
        )}
        {onStep && (
          <>
            <button
              type="button"
              className="step previous"
              aria-label={t.previous}
              onClick={() => onStep(-1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m15 5-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              className="step next"
              aria-label={t.next}
              onClick={() => onStep(1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m9 5 7 7-7 7" />
              </svg>
            </button>
          </>
        )}
      </div>
      <div className="mocks">
        <div>
          <div className="mock-nav" style={{ background: bg, color: fg }}>
            <Markup svg={value?.logo} />
            <i />
            <i />
            <i />
          </div>
          <p className="label">{t.mockNav}</p>
        </div>
        <div>
          <div className="mock-tab">
            <Markup svg={value?.small} />
            <b data-clarity-mask="true">{clean(spec.name).text}</b>
          </div>
          <p className="label">{t.mockTab}</p>
        </div>
        <div>
          <Markup className="mock-app" svg={value?.small} />
          <p className="label">{t.mockApp}</p>
        </div>
        <div>
          <div className="mock-mono">
            <Markup svg={value?.black} />
            <Markup svg={value?.white} />
          </div>
          <p className="label">{t.mockMono}</p>
        </div>
      </div>
    </div>
  );
}
