import { useCallback } from 'react';
import { clean, isDark, mark, render } from '~/engine/engine.js';
import type { FullSpec } from '~/engine/types';
import { useI18n } from '~/i18n/use-i18n';
import { iconMarkup, isSquare } from '~/lib/specs';
import { Markup, useDrawing } from '../logo-svg';

interface Props {
  spec: FullSpec;
  /** 名字适合这种风格。不适合时保留上一次画好的样子 */
  usable: boolean;
  onStep: ((direction: 1 | -1) => void) | undefined;
}

export function Preview({ spec, usable, onStep }: Props) {
  const { t } = useI18n();
  const draw = useCallback(async () => {
    if (!usable) return undefined;
    const icon = iconMarkup(spec.icon);
    const [logo, small, black, white] = await Promise.all([
      render(spec, spec.name, icon),
      mark(spec, spec.name, icon),
      render(spec, spec.name, icon, { mono: '#000000' }),
      render(spec, spec.name, icon, { mono: '#ffffff' }),
    ]);
    return { logo: logo.svg, small: small.svg, black: black.svg, white: white.svg };
  }, [spec, usable]);
  const { value, failed, retry } = useDrawing(draw);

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
