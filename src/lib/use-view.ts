import { useHydrated, useRouterState } from '@tanstack/react-router';

/** 网址里的 ?view=。预先生成的 HTML 不带参数，所以等页面接管之后才生效 */
export function useView(): string | undefined {
  const view = useRouterState({
    select: (state) => (state.location.search as { view?: string }).view,
  });
  return useHydrated() ? view : undefined;
}
