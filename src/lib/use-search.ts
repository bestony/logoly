import { useHydrated, useRouterState } from '@tanstack/react-router';

/** 网址里的参数。预先生成的 HTML 不带参数，所以等页面接管之后才生效 */
function useSearchValue(key: 'view' | 'layout'): string | undefined {
  const value = useRouterState({
    select: ({ location }) => (location.search as Record<string, string | undefined>)[key],
  });
  return useHydrated() ? value : undefined;
}

export const useShowingFavorites = () => useSearchValue('view') === 'fav';
export const useStackedFirst = () => useSearchValue('layout') === 'stacked';
