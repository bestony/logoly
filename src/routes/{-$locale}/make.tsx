import { createFileRoute } from '@tanstack/react-router';
import { MakePage } from '~/components/make-page';
import { STYLES } from '~/engine/engine.js';
import { pageHead } from '~/lib/seo';
import { useView } from '~/lib/use-view';

export interface MakeSearch {
  /** 只看某一种风格，或只看收藏（fav）；不写就是全部 */
  view?: string;
  /** 上下排的放在前面。旧网址 /vertical-ph 会带着它跳过来 */
  layout?: 'stacked';
}

export const Route = createFileRoute('/{-$locale}/make')({
  validateSearch: ({ view, layout }: Record<string, unknown>): MakeSearch => {
    if (typeof view !== 'string') return {};
    if (view !== 'fav' && !STYLES.some((style) => style.id === view)) return {};
    return layout === 'stacked' ? { view, layout } : { view };
  },
  head: ({ match }) => pageHead(match.context.locale, '/make'),
  component: MakeRoute,
});

function MakeRoute() {
  const view = useView();
  const { layout } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <MakePage
      view={view}
      stackedFirst={layout === 'stacked'}
      onViewChange={(next) =>
        navigate({ search: next ? { view: next } : {}, replace: true, resetScroll: false })
      }
    />
  );
}
