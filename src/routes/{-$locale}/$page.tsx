import { createFileRoute } from '@tanstack/react-router';
import { TextPage } from '~/components/text-page';
import { loadPage } from '~/lib/content';
import { firstParagraph, parseMarkdown } from '~/lib/markdown';
import { pageHead } from '~/lib/seo';
import { isPage } from '~/lib/site';

/** 关于、联系、隐私政策、服务条款、字体和图标许可。文字在 src/content/pages */
export const Route = createFileRoute('/{-$locale}/$page')({
  params: { parse: ({ page }) => (isPage(page) ? { page } : false) },
  loader: ({ params, context }) => loadPage(params.page, context.locale),
  head: ({ match, params, loaderData: text }) => {
    const article = parseMarkdown(text ?? '');
    return pageHead({
      locale: match.context.locale,
      path: `/${params.page}`,
      title: `${article.title} · Logoly`,
      description: firstParagraph(article),
    });
  },
  component: PageRoute,
});

function PageRoute() {
  const { page } = Route.useParams();
  return <TextPage page={page} text={Route.useLoaderData()} />;
}
