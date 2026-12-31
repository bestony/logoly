import { Link, useNavigate } from '@tanstack/react-router';
import { useSelector } from '@tanstack/react-store';
import { useMemo } from 'react';
import { fits, STYLES } from '~/engine/engine.js';
import type { FullSpec } from '~/engine/types';
import { styleName } from '~/i18n/engine-labels';
import { localeParam } from '~/i18n/locales';
import { useI18n } from '~/i18n/use-i18n';
import { SHOWCASE } from '~/lib/showcase';
import { resolveSpec } from '~/lib/specs';
import { useDebounced } from '~/lib/use-debounced';
import { briefOf, generatorStore, setBrief } from '~/stores/generator';
import { cardClass, cardColors } from './logo-card';
import { Markup, useLogo } from './logo-svg';
import { TextInput } from './text-input';

export function HomePage() {
  const { locale, t } = useI18n();
  const navigate = useNavigate();
  const params = { locale: localeParam(locale) };
  const name = useSelector(generatorStore, (state) => state.name);
  const revision = useSelector(generatorStore, (state) => state.revision);
  const typed = useDebounced(name, 140);
  const samples = useMemo(() => {
    const brief = briefOf({ name: typed, sub: '', field: '' });
    return SHOWCASE.filter((spec) => fits(spec.style, brief.name)).map((spec) =>
      resolveSpec(spec, brief),
    );
  }, [typed]);

  return (
    <main className="home">
      <section className="wrap">
        <h1>{t.heroTitle}</h1>
        <p className="lead">{t.heroText(STYLES.length)}</p>
        <form
          className="start"
          onSubmit={(event) => {
            event.preventDefault();
            navigate({ to: '/{-$locale}/make', params });
          }}
        >
          <label className="name">
            <span>{t.name}</span>
            <TextInput
              key={revision}
              initial={name}
              onCommit={(value) => setBrief({ name: value })}
              maxLength={24}
              placeholder={t.namePlaceholder}
            />
          </label>
          <button type="submit" className="main">
            {t.heroButton}
          </button>
        </form>
      </section>

      <section className="wrap" aria-label={t.showcase}>
        <div className="wall">
          {samples.map((spec) => (
            <Sample key={spec.style} spec={spec} />
          ))}
        </div>
        <p className="more">
          <Link to="/{-$locale}/make" params={params} className="main">
            {t.allStyles(STYLES.length)}
          </Link>
        </p>
      </section>

      <section className="wrap split">
        <h2>{t.stepsTitle}</h2>
        <ol className="steps">
          {t.steps.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap split">
        <h2>{t.faqTitle}</h2>
        <dl className="faq">
          {t.faq.map(([question, answer]) => (
            <div key={question}>
              <dt>{question}</dt>
              <dd>{answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}

/** 点一个样子，就去挑选页看同一种风格的更多方案 */
function Sample({ spec }: { spec: FullSpec }) {
  const { locale } = useI18n();
  const { value: drawing, failed } = useLogo(spec);
  return (
    <div className={cardClass(spec, drawing || failed)} style={cardColors(spec)}>
      <Link
        to="/{-$locale}/make"
        params={{ locale: localeParam(locale) }}
        search={{ view: spec.style }}
        className="open"
        aria-label={styleName(locale, spec.style)}
      >
        <Markup svg={drawing?.svg} />
      </Link>
      <small>{styleName(locale, spec.style)}</small>
    </div>
  );
}
