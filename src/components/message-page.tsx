import { Link } from '@tanstack/react-router';
import { localeParam } from '~/i18n/locales';
import { useI18n } from '~/i18n/use-i18n';

export function NotFound() {
  const { locale, t } = useI18n();
  return (
    <main className="message wrap">
      <h1>{t.notFoundTitle}</h1>
      <p>{t.notFoundText}</p>
      <Link to="/{-$locale}" params={{ locale: localeParam(locale) }} className="main">
        {t.backHome}
      </Link>
    </main>
  );
}

export function Crash() {
  const { t } = useI18n();
  return (
    <main className="message wrap">
      <h1>{t.crashTitle}</h1>
      <p>{t.crashText}</p>
    </main>
  );
}
