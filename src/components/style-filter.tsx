import { Link, useNavigate } from '@tanstack/react-router';
import { type ReactNode, useCallback, useEffect, useRef } from 'react';
import { STYLES } from '~/engine/engine.js';
import { styleName } from '~/i18n/engine-labels';
import { localeParam } from '~/i18n/locales';
import { useI18n } from '~/i18n/use-i18n';
import { matches } from '~/lib/search-text';
import { STYLE_GROUPS } from '~/lib/style-groups';
import { SearchWindow } from './search-window';

interface Props {
  /** 正在看的风格；空的是全部 */
  style: string | undefined;
  showingFavorites: boolean;
  /** 用不在这个名字上的风格 -> 原因 */
  hidden: Map<string, string>;
}

/** 按风格筛选：一行小图，左右滑；最后的按钮打开全部风格的窗口 */
export function StyleFilter({ style, showingFavorites, hidden }: Props) {
  const { locale, t } = useI18n();
  const row = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLElement>(null);

  /** 哪一头还有没露出来的，哪一头就淡出 */
  const measure = useCallback(() => {
    const box = scroller.current;
    if (!box || !row.current) return;
    // 希伯来文从右往左，scrollLeft 是负的
    const before = Math.abs(box.scrollLeft);
    row.current.toggleAttribute('data-before', before > 1);
    row.current.toggleAttribute(
      'data-after',
      before + box.clientWidth < box.scrollWidth - 1 || !box.scrollWidth,
    );
  }, []);
  useEffect(() => {
    const observer = new ResizeObserver(measure);
    if (scroller.current) observer.observe(scroller.current);
    return () => observer.disconnect();
  }, [measure]);

  // 选中的可能在画面外，滑过去让它看得见
  // biome-ignore lint/correctness/useExhaustiveDependencies: 换了风格，或者名字让风格变多变少，就再看一次
  useEffect(() => {
    const box = scroller.current;
    const chosen = box?.querySelector('.on');
    if (box && chosen) {
      const [outer, inner] = [box.getBoundingClientRect(), chosen.getBoundingClientRect()];
      if (inner.left < outer.left || inner.right > outer.right) {
        box.scrollLeft += inner.left + inner.width / 2 - outer.left - outer.width / 2;
      }
    }
    measure();
  }, [style, hidden, measure]);

  const slide = (way: 1 | -1) => {
    const box = scroller.current;
    const rtl = box && getComputedStyle(box).direction === 'rtl';
    box?.scrollBy({ left: way * (rtl ? -1 : 1) * box.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <div className="style-filter wrap">
      <div className="style-row" ref={row} data-after="">
        <nav aria-label={t.filterLabel} ref={scroller} onScroll={measure}>
          <Link
            to="/{-$locale}"
            params={{ locale: localeParam(locale) }}
            search={{}}
            resetScroll={false}
            activeOptions={{ exact: true }}
            className={style || showingFavorites ? 'style' : 'style on'}
          >
            <span className="picture all">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span>{t.all}</span>
          </Link>
          {STYLES.filter(({ id }) => id === style || !hidden.has(id)).map(({ id }) => (
            <StyleLink key={id} id={id} chosen={id === style} />
          ))}
        </nav>
        {/* 给鼠标用的。键盘和读屏软件直接走到每种风格 */}
        {([-1, 1] as const).map((way) => (
          <button
            key={way}
            type="button"
            className={way < 0 ? 'slide back' : 'slide'}
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => slide(way)}
          >
            <svg className="glyph" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
        ))}
      </div>
      <StyleWindow style={style} hidden={hidden} />
    </div>
  );
}

interface StyleLinkProps {
  id: string;
  chosen: boolean;
  className?: string;
  onClick?: () => void;
  /** 名字下面的小字 */
  children?: ReactNode;
}

/** 一种风格：小图和名字。小图是事先画好的，见 scripts/style-pictures.mjs */
function StyleLink({ id, chosen, className = 'style', onClick, children }: StyleLinkProps) {
  const { locale, t } = useI18n();
  return (
    <Link
      to="/{-$locale}/$style/make"
      params={{ locale: localeParam(locale), style: id }}
      resetScroll={false}
      activeOptions={{ exact: true, includeSearch: false }}
      className={chosen ? `${className} on` : className}
      onClick={onClick}
    >
      <span className="picture">
        <img src={`/pictures/${id}.svg`} alt="" width={56} height={40} loading="lazy" />
      </span>
      <span>
        {styleName(t, id)}
        {children}
      </span>
    </Link>
  );
}

const GROUPS = Object.entries(STYLE_GROUPS) as [keyof typeof STYLE_GROUPS, readonly string[]][];
const IN_ORDER = GROUPS.flatMap(([, styles]) => styles);

function StyleWindow({ style, hidden }: Pick<Props, 'style' | 'hidden'>) {
  const { locale, t } = useI18n();
  const navigate = useNavigate();
  return (
    <SearchWindow
      trigger={
        <button type="button" className="style more-styles">
          <span className="picture">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h.01M12 12h.01M19 12h.01" />
            </svg>
          </span>
          <span>{t.moreStyles}</span>
        </button>
      }
      className="styles"
      title={t.allStyles}
      searchLabel={t.searchStyles}
      none={t.noStyle}
      find={(query) =>
        // 中文名和编号（英文）在哪种语言里都能搜
        IN_ORDER.filter((id) => matches(query, [styleName(t, id), STYLES[id].name, id]))
      }
      onChoose={(id) =>
        navigate({
          to: '/{-$locale}/$style/make',
          params: { locale: localeParam(locale), style: id },
          resetScroll: false,
        })
      }
    >
      {(found, close) => {
        const unfit = found.filter((id) => hidden.has(id));
        return (
          <>
            {GROUPS.map(([group, styles]) => {
              const shown = styles.filter((id) => found.includes(id) && !hidden.has(id));
              return (
                shown.length > 0 && (
                  <section key={group}>
                    <h3>{t.styleGroups[group]}</h3>
                    <div className="style-grid">
                      {shown.map((id) => (
                        <StyleLink key={id} id={id} chosen={id === style} onClick={close} />
                      ))}
                    </div>
                  </section>
                )
              );
            })}
            {unfit.length > 0 && (
              <section>
                <h3>{t.styleGroups.hidden}</h3>
                <div className="unfit-grid">
                  {unfit.map((id) => (
                    <StyleLink
                      key={id}
                      id={id}
                      chosen={id === style}
                      className="style unfit"
                      onClick={close}
                    >
                      <small>{hidden.get(id)}</small>
                    </StyleLink>
                  ))}
                </div>
              </section>
            )}
          </>
        );
      }}
    </SearchWindow>
  );
}
