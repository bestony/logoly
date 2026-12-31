import { Link } from '@tanstack/react-router';
import { localeParam } from '~/i18n/locales';
import { useI18n } from '~/i18n/use-i18n';

export function NotFound() {
  const { locale, t } = useI18n();
  return (
    <main className="message wrap">
      <h1>{t.notFoundTitle}</h1>
      <Link to="/{-$locale}" params={{ locale: localeParam(locale) }} className="main">
        {t.backHome}
      </Link>
    </main>
  );
}

/** 连文字都没下载成时用 */
const CRASH = {
  crashTitle: 'Something went wrong',
  crashText: 'Refreshing usually helps. If it keeps happening, please tell us on GitHub.',
};

export function Crash() {
  const t = useI18n().t ?? CRASH;
  return (
    <main className="message wrap">
      <h1>{t.crashTitle}</h1>
      <p>{t.crashText}</p>
    </main>
  );
}
