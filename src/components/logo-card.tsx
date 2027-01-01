import { type CSSProperties, memo, useState } from 'react';
import { isDark } from '~/engine/engine.js';
import type { FullSpec } from '~/engine/types';
import { styleName } from '~/i18n/engine-labels';
import { fill } from '~/i18n/messages';
import { countCard } from '~/lib/bench';
import { useI18n } from '~/i18n/use-i18n';
import { isSquare, specKey } from '~/lib/specs';
import { useNearViewport } from '~/lib/use-near-viewport';
import { Markup, useLogo } from './logo-svg';

export const cardClass = (spec: FullSpec) => (isSquare(spec) ? 'card sq' : 'card');

/** 卡片底色，和压在上面看得清的字色 */
export const cardColors = ({ p }: FullSpec) =>
  ({ '--b': p.bg, '--f': isDark(p.bg) ? '#ffffff' : '#111113' }) as CSSProperties;

/** 快滚到才画，画过的留着。滚远了或者墙藏起来时内容变了，等再滚到才重画；画出来一样的不重画 */
function useDrawn(spec: FullSpec, near: boolean) {
  const [drawn, setDrawn] = useState<FullSpec>();
  if (near && drawn !== spec && !(drawn && specKey(drawn) === specKey(spec))) setDrawn(spec);
  return drawn;
}

interface Props {
  /** 内容没变时要传同一个对象，卡片才不用跟着更新 */
  spec: FullSpec;
  favorite: boolean;
  onOpen: (spec: FullSpec) => void;
  /** 鼠标移上来，或者焦点到了，可能马上要打开 */
  onAim: () => void;
  onToggleFavorite: (spec: FullSpec) => void;
}

export const LogoCard = memo(function LogoCard({
  spec,
  favorite,
  onOpen,
  onAim,
  onToggleFavorite,
}: Props) {
  countCard();
  const { t } = useI18n();
  const [ref, near] = useNearViewport<HTMLDivElement>();
  const drawn = useDrawn(spec, near);
  const label = styleName(t, spec.style);
  return (
    <div className={cardClass(spec)} style={cardColors(spec)} ref={ref}>
      <button
        type="button"
        className="open"
        data-logo={spec.id}
        aria-label={fill(t.openCard, { style: label })}
        onPointerEnter={onAim}
        onFocus={onAim}
        onClick={() => onOpen(spec)}
      >
        {drawn ? <Drawing spec={drawn} /> : <Markup svg={undefined} />}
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

function Drawing({ spec }: { spec: FullSpec }) {
  const { t } = useI18n();
  const { value: drawing, failed } = useLogo(spec);
  return failed ? <span className="failed">{t.fontFailed}</span> : <Markup svg={drawing?.svg} />;
}
