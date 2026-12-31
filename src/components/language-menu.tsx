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
        const { pathname, searchStr } = router.state.location;
        router.navigate({ href: localePath(next, splitPath(pathname).path) + searchStr });
      }}
    />
  );
}
