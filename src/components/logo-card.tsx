import { type CSSProperties, memo } from 'react';
import { isDark } from '~/engine/engine.js';
import type { FullSpec } from '~/engine/types';
import { styleName } from '~/i18n/engine-labels';
import { fill } from '~/i18n/messages';
import { useI18n } from '~/i18n/use-i18n';
import { isSquare } from '~/lib/specs';
import { Markup, useLogo } from './logo-svg';

export const cardClass = (spec: FullSpec, ready: unknown) =>
  ['card', isSquare(spec) && 'sq', !ready && 'wait'].filter(Boolean).join(' ');

/** 卡片底色，和压在上面看得清的字色 */
export const cardColors = ({ p }: FullSpec) =>
  ({ '--b': p.bg, '--f': isDark(p.bg) ? '#ffffff' : '#111113' }) as CSSProperties;

interface Props {
  spec: FullSpec;
  /** 墙上第几张 */
  index: number;
  favorite: boolean;
  onOpen: (index: number) => void;
  onToggleFavorite: (spec: FullSpec) => void;
}

export const LogoCard = memo(function LogoCard({
  spec,
  index,
  favorite,
  onOpen,
  onToggleFavorite,
}: Props) {
  const { t } = useI18n();
  const { value: drawing, failed, ref } = useLogo(spec);
  const label = styleName(t, spec.style);
  return (
    <div className={cardClass(spec, drawing || failed)} style={cardColors(spec)}>
      <button
        type="button"
        className="open"
        data-logo={spec.id}
        aria-label={fill(t.openCard, { style: label })}
        onClick={() => onOpen(index)}
      >
        {failed ? <span className="failed">{t.fontFailed}</span> : <Markup ref={ref} svg={drawing?.svg} />}
      </button>
      <button
        type="button"
        className="fav"
        aria-label={t.save}
        aria-pressed={favorite}
        onClick={() => onToggleFavorite(spec)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20s-7.5-4.6-9.3-9A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9.3 5c-1.8 4.4-9.3 9-9.3 9z" />
        </svg>
      </button>
      <small>{label}</small>
    </div>
  );
});
