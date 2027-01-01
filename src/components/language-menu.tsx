import { useRouter, useRouterState } from '@tanstack/react-router';
import type { MouseEvent } from 'react';
import { findLanguages } from '~/i18n/find-languages';
import { hrefLangOf, type Locale, languageOf, localePath, splitPath } from '~/i18n/locales';
import { useI18n } from '~/i18n/use-i18n';
import { SearchWindow } from './search-window';
import { Caret } from './select-box';

/** 换语言，还停在同一个页面。每种语言是一个真链接，也能在新标签页里打开 */
export function LanguageMenu() {
  const { locale, t } = useI18n();
  const router = useRouter();
  const path = usePathInAnyLanguage();
  const { name } = languageOf(locale);

  const go = (next: Locale) => {
    const { searchStr, state } = router.state.location;
    const href = localePath(next, path) + searchStr;
    // 正在微调时接着调，不算新的一步
    if (state.editing) {
      const editing = { ...state.editing, moved: true };
      router.navigate({ href, state: { editing }, replace: true, resetScroll: false });
    } else router.navigate({ href });
  };

  return (
    <SearchWindow
      trigger={
        <button type="button" className="language" aria-label={`${name}, ${t.language}`}>
          <span>{name}</span>
          <Caret />
        </button>
      }
      className="languages"
      title={t.chooseLanguage}
      searchLabel={t.searchLanguages}
      none={t.noLanguage}
      find={(query) => findLanguages(query, locale)}
      onChoose={go}
    >
      {(found, close) => (
        <div className="language-grid">
          {found.map((value) => {
            const { name, lang } = languageOf(value);
            const onClick = (event: MouseEvent) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              close();
              go(value);
            };
            return (
              <a
                key={value}
                href={localePath(value, path)}
                lang={lang}
                hrefLang={hrefLangOf(value)}
                aria-current={value === locale || undefined}
                onClick={onClick}
              >
                {name}
              </a>
            );
          })}
        </div>
      )}
    </SearchWindow>
  );
}

/** 现在的页面不带语言的路径。找不到的页面在别的语言里也没有，去首页 */
function usePathInAnyLanguage() {
  const router = useRouter();
  return useRouterState({
    select: ({ location, matches }) => {
      const last = matches.at(-1)?.routeId;
      // 停在中间一层，说明没有页面和网址对得上
      const missing = !last || last === '/404' || router.routesById[last].children;
      return missing ? '/' : splitPath(location.pathname).path;
    },
  });
}
