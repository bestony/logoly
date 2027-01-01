import { Link } from '@tanstack/react-router';
import { useSelector } from '@tanstack/react-store';
import type { ReactNode } from 'react';
import { localeParam } from '~/i18n/locales';
import { useI18n } from '~/i18n/use-i18n';
import { AUTHOR_URL, OPERATOR, PAGES, REPO_URL } from '~/lib/site';
import { useShowingFavorites } from '~/lib/use-search';
import { openConsent } from '~/stores/consent';
import { generatorStore } from '~/stores/generator';
import { ConsentNotice } from './consent-notice';
import { LanguageMenu } from './language-menu';
import { SiteMenu } from './site-menu';
import { Toasts } from './toast';

export function SiteFrame({ children }: { children: ReactNode }) {
  const { locale, t } = useI18n();
  const favorites = useSelector(generatorStore, (state) => state.favorites.length);
  const showingFavorites = useShowingFavorites();
  const params = { locale: localeParam(locale) };

  return (
    <div className="app">
      <ConsentNotice />
      <div>
        <header className="site-header wrap">
          <Link
            to="/{-$locale}"
            params={params}
            className="brand"
            activeOptions={{ exact: true }}
            dir="ltr"
            aria-label={`Logoly, ${t.home}`}
          >
            Logo<b>ly</b>
          </Link>
          <SiteMenu />
          <div className="site-tools">
            <LanguageMenu />
            <Link
              to="/{-$locale}"
              params={params}
              search={showingFavorites ? {} : { view: 'fav' }}
              className={showingFavorites ? 'plain favorites on' : 'plain favorites'}
            >
              <svg className="glyph" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20s-7.5-4.6-9.3-9A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9.3 5c-1.8 4.4-9.3 9-9.3 9z" />
              </svg>
              <span className="favorites-word">{t.favorites}</span> {favorites}
            </Link>
          </div>
        </header>
        {children}
        <footer className="site-footer wrap">
          <nav aria-label="Logoly">
            <Link to="/{-$locale}/faq" params={params}>
              {t.faqTitle}
            </Link>
            {PAGES.map((page) => (
              <Link key={page} to="/{-$locale}/$page" params={{ ...params, page }}>
                {t.pages[page]}
              </Link>
            ))}
            <button type="button" id="stats-choice" className="text-button" onClick={openConsent}>
              {t.stats.choice}
            </button>
            <a href={REPO_URL}>{t.source}</a>
            <a href={AUTHOR_URL}>© {OPERATOR}</a>
          </nav>
          <p>{t.notAffiliated}</p>
        </footer>
      </div>
      <Toasts />
    </div>
  );
}
