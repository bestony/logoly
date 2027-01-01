import { createFileRoute } from '@tanstack/react-router';
import { useI18n } from '~/i18n/use-i18n';
import { pageHead } from '~/lib/seo';

/** 常见问题。文字在 src/i18n/languages 的 faq 里 */
export const Route = createFileRoute('/{-$locale}/faq')({
  head: ({ match }) => {
    const { locale, t } = match.context;
    return pageHead({
      locale,
      path: '/faq',
      title: `${t.faqTitle} · Logoly`,
      // 列出问了什么，在搜索结果里一眼看得出有没有要找的
      description: t.faq.map(([question]) => question).join(' '),
    });
  },
  component: FaqPage,
});

function FaqPage() {
  const { t } = useI18n();
  return (
    <main className="article wrap">
      <h1>{t.faqTitle}</h1>
      {t.faq.map(([question, answer]) => (
        <section key={question}>
          <h2>{question}</h2>
          <p>{answer}</p>
        </section>
      ))}
    </main>
  );
}
