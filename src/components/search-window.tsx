import { Dialog } from '@base-ui/react/dialog';
import { type KeyboardEvent, type ReactElement, type ReactNode, useRef, useState } from 'react';
import { languageOf } from '~/i18n/locales';
import { useI18n } from '~/i18n/use-i18n';

interface Props<T> {
  /** 打开窗口的按钮 */
  trigger: ReactElement;
  className: string;
  title: string;
  searchLabel: string;
  /** 一个都没找到时说什么 */
  none: string;
  find: (query: string) => readonly T[];
  /** 只剩一个时，在搜索框里回车就选它 */
  onChoose: (item: T) => void;
  /** 找到的都画成链接，点了以后调用 close */
  children: (found: readonly T[], close: () => void) => ReactNode;
}

/** 居中的窗口：上面是搜索框，下面是一格一格的链接。语言和风格都用它选 */
export function SearchWindow<T>({ trigger, className, title, ...body }: Props<T>) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const popup = useRef<HTMLDivElement>(null);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger render={trigger} />
      <Dialog.Portal>
        <Dialog.Backdrop className="dialog-backdrop" />
        <Dialog.Viewport className="dialog-layer">
          <Dialog.Popup
            className={`dialog ${className}`}
            ref={popup}
            // 手机上先不弹出键盘，免得挡住下面的格子
            initialFocus={(type) =>
              type === 'touch' ? popup.current : popup.current?.querySelector('input')
            }
          >
            <div className="dialog-head">
              <Dialog.Title>{title}</Dialog.Title>
              <Dialog.Close className="plain" aria-label={t.close}>
                <svg className="glyph" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </Dialog.Close>
            </div>
            <SearchBody {...body} close={() => setOpen(false)} />
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

type BodyProps<T> = Pick<Props<T>, 'searchLabel' | 'none' | 'find' | 'onChoose' | 'children'> & {
  close: () => void;
};

function SearchBody<T>({ searchLabel, none, find, onChoose, children, close }: BodyProps<T>) {
  const { locale } = useI18n();
  const [query, setQuery] = useState('');
  const search = useRef<HTMLInputElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const found = find(query);

  /** 方向键在格子之间走。第一排再往上回到搜索框 */
  const onKeyDown = (event: KeyboardEvent) => {
    if (!event.key.startsWith('Arrow') || !grid.current) return;
    const links = [...grid.current.querySelectorAll('a')];
    const at = links.indexOf(event.target as HTMLAnchorElement);
    // 在搜索框里，左右键归光标用
    if (at < 0 && event.key !== 'ArrowDown') return;
    event.preventDefault();
    if (at < 0) return links[0]?.focus();
    if (event.key === 'ArrowDown') return above(links, links[at], -1)?.focus();
    if (event.key === 'ArrowUp') return (above(links, links[at], 1) ?? search.current)?.focus();
    const forward = languageOf(locale).rtl ? 'ArrowLeft' : 'ArrowRight';
    links[at + (event.key === forward ? 1 : -1)]?.focus();
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: 只是替里面的链接和搜索框听方向键
    <div className="search-body" onKeyDown={onKeyDown}>
      <form
        className="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (found.length !== 1) return;
          close();
          onChoose(found[0]);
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
          aria-label={searchLabel}
          placeholder={searchLabel}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          ref={search}
        />
      </form>
      <div className="search-found" ref={grid}>
        {children(found, close)}
      </div>
      <p className="empty-note" role="status">
        {found.length === 0 && none}
      </p>
    </div>
  );
}

/** 上一排（way 是 1）或下一排（-1）里离得最近的一格。各组的格子数不一样，所以按位置找 */
function above(links: HTMLElement[], from: HTMLElement, way: 1 | -1) {
  const start = from.getBoundingClientRect();
  const places = links
    .map((link) => ({ link, box: link.getBoundingClientRect() }))
    .map(({ link, box }) => ({
      link,
      up: way * (start.top - box.top),
      aside: Math.abs(box.left + box.width / 2 - start.left - start.width / 2),
    }))
    .filter(({ up }) => up > 1);
  const nearest = Math.min(...places.map(({ up }) => up));
  return places.filter(({ up }) => up - nearest < 1).sort((a, b) => a.aside - b.aside)[0]?.link;
}
