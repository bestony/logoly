import { Link } from '@tanstack/react-router';
import { useSelector } from '@tanstack/react-store';
import { useEffect, useRef } from 'react';
import { localeParam } from '~/i18n/locales';
import { useI18n } from '~/i18n/use-i18n';
import { type Answer, answerConsent, consentStore } from '~/stores/consent';

/** 问访客同不同意统计。不是弹窗，不回答也能照常用网站 */
export function ConsentNotice() {
  const asking = useSelector(consentStore, (state) => state.asking);
  // 外层一直在，读屏软件才会把新出现的内容念出来
  return (
    <div className="notice-slot" aria-live="polite">
      {asking && <Notice />}
    </div>
  );
}

function Notice() {
  const { locale, t } = useI18n();
  const opened = useSelector(consentStore, (state) => state.opened);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (opened) heading.current?.focus({ preventScroll: true });
  }, [opened]);

  // 询问条贴在底部，告诉编辑器的下载栏要让开多高
  const notice = useRef<HTMLElement>(null);
  useEffect(() => {
    const { style } = document.documentElement;
    const observer = new ResizeObserver(() => {
      style.setProperty('--notice', `${notice.current?.offsetHeight ?? 0}px`);
    });
    if (notice.current) observer.observe(notice.current);
    return () => {
      observer.disconnect();
      style.removeProperty('--notice');
    };
  }, []);

  const answer = (value: Answer) => {
    answerConsent(value);
    if (opened) document.getElementById('stats-choice')?.focus({ preventScroll: true });
  };

  return (
    <section className="notice" aria-labelledby="stats-title" ref={notice}>
      <div className="notice-row wrap">
        <div>
          <h2 id="stats-title" ref={heading} tabIndex={-1}>
            {t.stats.title}
          </h2>
          <p>
            {t.stats.text}{' '}
            <Link to="/{-$locale}/$page" params={{ locale: localeParam(locale), page: 'privacy' }}>
              {t.pages.privacy}
            </Link>
          </p>
        </div>
        <div className="notice-answers">
          <button type="button" className="plain" onClick={() => answer('declined')}>
            {t.stats.decline}
          </button>
          <button type="button" className="plain" onClick={() => answer('agreed')}>
            {t.stats.agree}
          </button>
        </div>
      </div>
    </section>
  );
}
