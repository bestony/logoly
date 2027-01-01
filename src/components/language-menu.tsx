import { useRouter } from '@tanstack/react-router';
import { LOCALES, languageOf, localePath, splitPath } from '~/i18n/locales';
import { useI18n } from '~/i18n/use-i18n';
import { SelectBox } from './select-box';

const items = LOCALES.map((value) => {
  const { name, lang } = languageOf(value);
  return { value, label: name, lang };
});

/** 换语言，还停在同一个页面 */
export function LanguageMenu() {
  const { locale, t } = useI18n();
  const router = useRouter();
  return (
    <SelectBox
      className="language"
      label={t.language}
      hideLabel
      value={locale}
      items={items}
      onChange={(next) => {
        const { pathname, searchStr, state } = router.state.location;
        const href = localePath(next, splitPath(pathname).path) + searchStr;
        // 正在微调时接着调，不算新的一步
        if (state.editing) {
          const editing = { ...state.editing, moved: true };
          router.navigate({ href, state: { editing }, replace: true, resetScroll: false });
        } else router.navigate({ href });
      }}
    />
  );
}
