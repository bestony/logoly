import { createFileRoute, useLocation } from '@tanstack/react-router';
import { useEffect } from 'react';
import { isStyle } from '~/lib/content';
import { pageHead, siteData } from '~/lib/seo';

export interface HomeSearch {
  /** fav 是只看收藏。以前也用来筛选风格，现在会转到那种风格自己的网址 */
  view?: string;
}

export const Route = createFileRoute('/{-$locale}/_wall/')({
  validateSearch: ({ view }: Record<string, unknown>): HomeSearch =>
    view === 'fav' || isStyle(view) ? { view } : {},
  head: ({ match }) => {
    const { locale, t } = match.context;
    const description = t.homeDescription;
    const head = pageHead({ locale, path: '/', title: t.homeTitle, description });
    return { ...head, meta: [...head.meta, siteData(locale, description)] };
  },
  component: OldAddress,
});

/** ?view=pixel 转到 /pixel/make，#questions 转到 /faq。静态托管看不到参数，所以在页面里转 */
function OldAddress() {
  const { view } = Route.useSearch();
  const navigate = Route.useNavigate();
  const hash = useLocation({ select: (location) => location.hash });
  useEffect(() => {
    if (isStyle(view)) {
      navigate({ to: '/{-$locale}/$style/make', params: { style: view }, replace: true });
    } else if (hash === 'questions') {
      navigate({ to: '/{-$locale}/faq', replace: true });
    }
  }, [view, hash, navigate]);
  return null;
}
