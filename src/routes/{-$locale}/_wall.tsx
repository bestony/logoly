import { createFileRoute, Outlet, useParams } from '@tanstack/react-router';
import { HomePage } from '~/components/home-page';
import { useShowingFavorites, useStackedFirst } from '~/lib/use-search';

/** 首页和每种风格的 /make 用同一面墙，换风格时墙不重新挂载，正在输入的内容和位置都还在 */
export const Route = createFileRoute('/{-$locale}/_wall')({
  component: Wall,
});

function Wall() {
  const { style } = useParams({ strict: false });
  return (
    <>
      <HomePage
        style={style}
        showingFavorites={useShowingFavorites()}
        stackedFirst={useStackedFirst()}
      />
      <Outlet />
    </>
  );
}
