import { NavigationMenu } from '@base-ui/react/navigation-menu';
import { Popover } from '@base-ui/react/popover';
import { Link } from '@tanstack/react-router';
import { type ReactNode, useState } from 'react';
import { STYLES } from '~/engine/engine.js';
import { styleName } from '~/i18n/engine-labels';
import { localeParam } from '~/i18n/locales';
import { useI18n } from '~/i18n/use-i18n';
import { Caret } from './select-box';

/** 引流的风格，在菜单里单独排第一个 */
const LEAD_STYLE = 'pornhub';

/** 页头的菜单。宽屏横着排，窄屏收成一个按钮 */
export function SiteMenu() {
  const { locale, t } = useI18n();
  const params = { locale: localeParam(locale) };
  const makePage = (style: string) => (
    <Link to="/{-$locale}/$style/make" params={{ ...params, style }}>
      {styleName(t, style)}
    </Link>
  );
  const questions = (
    <Link
      to="/{-$locale}"
      params={params}
      hash="questions"
      activeOptions={{ exact: true, includeHash: true }}
    >
      {t.faqTitle}
    </Link>
  );
  const about = (
    <Link to="/{-$locale}/$page" params={{ ...params, page: 'about' }}>
      {t.pages.about}
    </Link>
  );

  return (
    <>
      <NavigationMenu.Root className="menu" aria-label={t.menu}>
        <NavigationMenu.List className="menu-list">
          <NavigationMenu.Item>
            <NavigationMenu.Link className="menu-item" render={makePage(LEAD_STYLE)} />
          </NavigationMenu.Item>
          <NavigationMenu.Item>
            <NavigationMenu.Trigger className="menu-item">
              {t.allStyles}
              <NavigationMenu.Icon className="menu-icon">
                <Caret />
              </NavigationMenu.Icon>
            </NavigationMenu.Trigger>
            {/* 没打开时也在 HTML 里，搜索引擎顺着它找到每种风格 */}
            <NavigationMenu.Content keepMounted>
              <ul className="menu-styles">
                {STYLES.map(({ id }) => (
                  <li key={id}>
                    <NavigationMenu.Link closeOnClick className="menu-item" render={makePage(id)} />
                  </li>
                ))}
              </ul>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
          <NavigationMenu.Item>
            <NavigationMenu.Link className="menu-item" render={questions} />
          </NavigationMenu.Item>
          <NavigationMenu.Item>
            <NavigationMenu.Link className="menu-item" render={about} />
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Portal>
          <NavigationMenu.Positioner className="popup-layer" sideOffset={6} align="start">
            <NavigationMenu.Popup className="popup menu-popup">
              <NavigationMenu.Viewport />
            </NavigationMenu.Popup>
          </NavigationMenu.Positioner>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>
      <SmallMenu>
        {makePage(LEAD_STYLE)}
        {questions}
        {about}
        <h2 className="label">{t.allStyles}</h2>
        <ul className="menu-styles">
          {STYLES.map(({ id }) => (
            <li key={id}>{makePage(id)}</li>
          ))}
        </ul>
      </SmallMenu>
    </>
  );
}

function SmallMenu({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger className="plain menu-button" aria-label={t.menu}>
        <svg className="glyph" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          className="popup-layer"
          sideOffset={6}
          align="end"
          collisionPadding={12}
        >
          <Popover.Popup
            className="popup small-menu"
            aria-label={t.menu}
            render={<nav />}
            // 点了里面的链接就收起来
            onClick={(event) => {
              if ((event.target as Element).closest('a')) setOpen(false);
            }}
          >
            {children}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
