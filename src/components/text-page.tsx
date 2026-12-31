import { FONTS } from '~/engine/engine.js';
import { fontName } from '~/i18n/engine-labels';
import { DEFAULT_LOCALE, localePath } from '~/i18n/locales';
import { fill } from '~/i18n/messages';
import { useI18n } from '~/i18n/use-i18n';
import { policyDate } from '~/lib/content';
import { parseInline, parseMarkdown } from '~/lib/markdown';
import type { PageId } from '~/lib/site';
import { Blocks, Text } from './markdown';

export function TextPage({ page, text }: { page: PageId; text: string }) {
  const { locale, t } = useI18n();
  const { title, blocks } = parseMarkdown(text);
  const legal = page === 'privacy' || page === 'terms';
  return (
    <main className="article wrap">
      <h1>{title}</h1>
      {legal && (
        <p className="small">
          <span suppressHydrationWarning>{fill(t.updated, { date: policyDate(locale) })}</span>
        </p>
      )}
      {legal && locale !== DEFAULT_LOCALE && (
        <p className="small">
          {/* 英文版的地址不带语言前缀 */}
          <EnglishFirst text={t.translated} href={localePath(DEFAULT_LOCALE, `/${page}`)} />
        </p>
      )}
      <Blocks blocks={blocks} />
      {page === 'licenses' && <SiteFonts />}
    </main>
  );
}

function EnglishFirst({ text, href }: { text: string; href: string }) {
  return parseInline(fill(text, { english: href })).map((part) =>
    typeof part === 'object' && 'href' in part ? (
      <a key={part.href} href={part.href} hrefLang="en">
        {part.text}
      </a>
    ) : (
      <Text key={String(part)} content={[part]} />
    ),
  );
}

/** 放在本站的字体，每款连到自己的许可全文 */
function SiteFonts() {
  const { t } = useI18n();
  const families = new Map<string, string>();
  for (const id of Object.keys(FONTS)) {
    const family = id.replace(/-\d+$/, '');
    // 同一款字体的几个字重只列一次
    const label = fontName(t, id).replace(/ (Black|Medium|Light|粗|中|细|細)$/, '');
    if (!families.has(family)) families.set(family, label);
  }
  return (
    <ul className="columns">
      {[...families].map(([family, label]) => (
        <li key={family}>
          <a href={`/fonts/licenses/${family}.txt`}>{label}</a>
        </li>
      ))}
    </ul>
  );
}
