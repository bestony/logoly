import { Dialog } from '@base-ui/react/dialog';
import { useRouter, useRouterState } from '@tanstack/react-router';
import { type KeyboardEvent, type MouseEvent, type RefObject, useRef, useState } from 'react';
import { findLanguages } from '~/i18n/find-languages';
import { hrefLangOf, type Locale, languageOf, localePath, splitPath } from '~/i18n/locales';
import { useI18n } from '~/i18n/use-i18n';
import { Caret } from './select-box';

/** 换语言，还停在同一个页面 */
export function LanguageMenu() {
  const { locale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const popup = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const { name } = languageOf(locale);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="language" aria-label={`${name}, ${t.language}`}>
        <span>{name}</span>
        <Caret />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="dialog-backdrop" />
        <Dialog.Viewport className="dialog-layer">
          <Dialog.Popup
            className="dialog languages"
            ref={popup}
            // 手机上先不弹出键盘，免得挡住下面的语言
            initialFocus={(type) => (type === 'touch' ? popup.current : search.current)}
          >
            <div className="dialog-head">
              <Dialog.Title>{t.chooseLanguage}</Dialog.Title>
              <Dialog.Close className="plain" aria-label={t.close}>
                <svg className="glyph" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </Dialog.Close>
            </div>
            <Languages search={search} onChoose={() => setOpen(false)} />
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

interface Props {
  search: RefObject<HTMLInputElement | null>;
  onChoose: () => void;
}

/** 搜索框和语言格子。每种语言是一个真链接，也能在新标签页里打开 */
function Languages({ search, onChoose }: Props) {
  const { locale, t } = useI18n();
  const router = useRouter();
  const path = usePathInAnyLanguage();
  const [query, setQuery] = useState('');
  const grid = useRef<HTMLDivElement>(null);
  const found = findLanguages(query, locale);

  const go = (next: Locale) => {
    onChoose();
    const { searchStr, state } = router.state.location;
    const href = localePath(next, path) + searchStr;
    // 正在微调时接着调，不算新的一步
    if (state.editing) {
      const editing = { ...state.editing, moved: true };
      router.navigate({ href, state: { editing }, replace: true, resetScroll: false });
    } else router.navigate({ href });
  };
  const onClick = (event: MouseEvent, next: Locale) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    go(next);
  };

  /** 方向键在格子之间走。第一排再往上回到搜索框 */
  const onKeyDown = (event: KeyboardEvent) => {
    if (!grid.current) return;
    const links = [...grid.current.querySelectorAll('a')];
    const at = links.indexOf(event.target as HTMLAnchorElement);
    const columns = getComputedStyle(grid.current).gridTemplateColumns.split(' ').length;
    const forward = languageOf(locale).rtl ? -1 : 1;
    const step = {
      ArrowDown: columns,
      ArrowUp: -columns,
      ArrowRight: forward,
      ArrowLeft: -forward,
    }[event.key];
    if (!step) return;
    // 在搜索框里，左右键归光标用
    if (at < 0 && event.key !== 'ArrowDown') return;
    event.preventDefault();
    const next = at < 0 ? 0 : at + step;
    if (next < 0 && event.key === 'ArrowUp') search.current?.focus();
    else links[next]?.focus();
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: 只是替里面的链接和搜索框听方向键
    <div className="languages-body" onKeyDown={onKeyDown}>
      <form
        className="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (found.length === 1) go(found[0]);
        }}
      >
        <svg className="glyph" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM20 20l-4.8-4.8" />
        </svg>
        <input
          type="text"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="go"
          aria-label={t.searchLanguages}
          placeholder={t.searchLanguages}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          ref={search}
        />
      </form>
      <div className="language-grid" ref={grid}>
        {found.map((value) => {
          const { name, lang } = languageOf(value);
          return (
            <a
              key={value}
              href={localePath(value, path)}
              lang={lang}
              hrefLang={hrefLangOf(value)}
              aria-current={value === locale || undefined}
              onClick={(event) => onClick(event, value)}
            >
              {name}
            </a>
          );
        })}
      </div>
      <p className="empty-note" role="status">
        {found.length === 0 && t.noLanguage}
      </p>
    </div>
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
