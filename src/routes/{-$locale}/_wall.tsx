import { createFileRoute, Outlet, useParams } from '@tanstack/react-router';
import { useRef } from 'react';
import { HomePage } from '~/components/home-page';
import { useEditing } from '~/lib/use-editing';
import { useShowingFavorites, useStackedFirst } from '~/lib/use-search';

/**
 * 首页和每种风格的 /make 用同一面墙，换风格时墙不重新挂载，正在输入的内容和位置都还在。
 * 微调也在这里：墙先藏起来，保持原样，回来时还在原处。
 */
export const Route = createFileRoute('/{-$locale}/_wall')({
  component: Wall,
});

function Wall() {
  const { style } = useParams({ strict: false });
  const { editing, settling } = useEditing();
  const view = {
    style,
    showingFavorites: useShowingFavorites(),
    stackedFirst: useStackedFirst(),
  };
  const shown = useRef(view);
  if (!editing && !settling) shown.current = view;
  return (
    <>
      <HomePage {...shown.current} editing={editing} />
      <Outlet />
    </>
  );
}
