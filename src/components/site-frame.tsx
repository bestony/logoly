import { Link, useRouterState } from '@tanstack/react-router';
import { useSelector } from '@tanstack/react-store';
import type { ReactNode } from 'react';
import { localeParam } from '~/i18n/locales';
import { useI18n } from '~/i18n/use-i18n';
import { AUTHOR_URL, REPO_URL } from '~/lib/site';
import { useView } from '~/lib/use-view';
import { generatorStore } from '~/stores/generator';

export function SiteFrame({ children }: { children: ReactNode }) {
  const { locale, t } = useI18n();
  const favorites = useSelector(generatorStore, (state) => state.favorites.length);
  const view = useView();
  const onMake = useRouterState({
    select: (state) => state.location.pathname.replace(/\/$/, '').endsWith('/make'),
  });
  const params = { locale: localeParam(locale) };
  const otherParams = { locale: localeParam(locale === 'en' ? 'zh' : 'en') };
  const showingFavorites = onMake && view === 'fav';

  return (
    <>
      <header className="site-header wrap">
        <Link
          to="/{-$locale}"
          params={params}
          className="brand"
          activeOptions={{ exact: true }}
          aria-label={`Logoly, ${t.home}`}
        >
          Logo<b>ly</b>
        </Link>
        <nav className="site-nav" aria-label="Logoly">
          <Link
            to={onMake ? '/{-$locale}/make' : '/{-$locale}'}
            params={otherParams}
            search={onMake && view ? { view } : {}}
            className="quiet"
            lang={locale === 'en' ? 'zh-CN' : 'en'}
          >
            {t.otherLanguage}
          </Link>
          <Link
            to="/{-$locale}/make"
            params={params}
            search={showingFavorites ? {} : { view: 'fav' }}
            className={showingFavorites ? 'plain on' : 'plain'}
          >
            {t.favorites} {favorites}
          </Link>
        </nav>
      </header>
      {children}
      <footer className="site-footer wrap">
        <p>{t.footer}</p>
        <p>{t.notAffiliated}</p>
        <p>
          <a href={REPO_URL}>{t.source}</a>
          <a href={AUTHOR_URL}>© Bestony</a>
        </p>
      </footer>
    </>
  );
}
