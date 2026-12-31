import { Link } from '@tanstack/react-router';
import { useSelector } from '@tanstack/react-store';
import { useEffect, useMemo } from 'react';
import { fits } from '~/engine/engine.js';
import type { FullSpec } from '~/engine/types';
import { styleName } from '~/i18n/engine-labels';
import { localeParam } from '~/i18n/locales';
import { fill } from '~/i18n/messages';
import { useI18n } from '~/i18n/use-i18n';
import { parseMarkdown } from '~/lib/markdown';
import { resolveSpec } from '~/lib/specs';
import { briefOf, DEFAULT_NAME, ensureEnough, generatorStore } from '~/stores/generator';
import { cardClass, cardColors } from './logo-card';
import { Markup, useLogo } from './logo-svg';
import { Blocks } from './markdown';

const SAMPLES = 6;
const SAMPLE_TAGLINE = 'coffee and bread';

/** 某一种风格：几个样子、去做一个的按钮，还有写好的说明 */
export function StylePage({ style, text }: { style: string; text: string }) {
  const { locale, t } = useI18n();
  const { name, sub, field, specs, revision } = useSelector(generatorStore, (state) => state);
  // biome-ignore lint/correctness/useExhaustiveDependencies: 读出上次的内容之后也要补够
  useEffect(() => ensureEnough(style), [style, revision]);

  const samples = useMemo(() => {
    const own = briefOf({ name, sub, field });
    // 用正在做的名字；不适合这种风格时用默认的
    const brief = fits(style, own.name, own.sub)
      ? own
      : { ...own, name: DEFAULT_NAME, sub: SAMPLE_TAGLINE };
    return specs
      .filter((spec) => spec.style === style)
      .slice(0, SAMPLES)
      .map((spec) => resolveSpec(spec, brief));
  }, [specs, style, name, sub, field]);

  const label = styleName(t, style);
  const { title, blocks } = parseMarkdown(text);
  const params = { locale: localeParam(locale), style };
  return (
    <main className="article wrap">
      <h1>{title || label}</h1>
      <Link
        to="/{-$locale}/$style/make"
        params={params}
        className="samples"
        aria-label={fill(t.makeTitle, { style: label })}
      >
        {samples.map((spec) => (
          <Sample key={spec.id} spec={spec} />
        ))}
      </Link>
      <Link to="/{-$locale}/$style/make" params={params} className="main">
        {t.makeOne}
      </Link>
      {text && <Blocks blocks={blocks} />}
    </main>
  );
}

function Sample({ spec }: { spec: FullSpec }) {
  const { value } = useLogo(spec);
  return (
    <span className={cardClass(spec, value)} style={cardColors(spec)}>
      <span className="open">
        <Markup svg={value?.svg} />
      </span>
    </span>
  );
}
