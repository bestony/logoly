import { createFileRoute } from '@tanstack/react-router';
import { MakePage } from '~/components/make-page';
import { STYLES } from '~/engine/engine.js';
import { pageHead } from '~/lib/seo';
import { useView } from '~/lib/use-view';

export interface MakeSearch {
  /** 只看某一种风格，或只看收藏（fav）；不写就是全部 */
  view?: string;
}

export const Route = createFileRoute('/{-$locale}/make')({
  validateSearch: ({ view }: Record<string, unknown>): MakeSearch =>
    typeof view === 'string' && (view === 'fav' || STYLES.some((style) => style.id === view))
      ? { view }
      : {},
  head: ({ match }) => pageHead(match.context.locale, '/make'),
  component: MakeRoute,
});

function MakeRoute() {
  const view = useView();
  const navigate = Route.useNavigate();
  return (
    <MakePage
      view={view}
      onViewChange={(next) =>
        navigate({ search: next ? { view: next } : {}, replace: true, resetScroll: false })
      }
    />
  );
}
