import { createFileRoute } from '@tanstack/react-router';
import { StylePage } from '~/components/style-page';
import { styleName } from '~/i18n/engine-labels';
import { isStyle, loadStyleText, styleLocales } from '~/lib/content';
import { firstParagraph, parseMarkdown } from '~/lib/markdown';
import { pageHead } from '~/lib/seo';

/** 介绍某一种风格，例如 /zh/overlap。文字写在 src/content/styles，写了才让搜索引擎收录 */
export const Route = createFileRoute('/{-$locale}/$style/')({
  params: { parse: ({ style }) => (isStyle(style) ? { style } : false) },
  loader: ({ params, context }) => loadStyleText(params.style, context.locale),
  head: ({ match, params, loaderData: text }) => {
    const { locale, t } = match.context;
    const article = text ? parseMarkdown(text) : undefined;
    return pageHead({
      locale,
      path: `/${params.style}`,
      title: `${article?.title || styleName(t, params.style)} · Logoly`,
      description: article && firstParagraph(article),
      locales: styleLocales(params.style),
    });
  },
  component: StyleRoute,
});

function StyleRoute() {
  const { style } = Route.useParams();
  return <StylePage style={style} text={Route.useLoaderData()} />;
}
