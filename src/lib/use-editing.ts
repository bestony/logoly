import { useRouterState } from '@tanstack/react-router';

/**
 * 正在微调哪一张，记在浏览器的历史记录里：打开是往前走一步，后退就回到墙上。
 * 不写进网址，因为方案是按这台设备上的种子生成的，网址发给别人会看到另一张。
 */
export interface Editing {
  /** 哪一张 */
  logo: string;
  /** 打开时墙上（或收藏里）的顺序，上一个、下一个按它走 */
  ids: string[];
  /** 打开之后换过语言，上一条历史记录还是原来的语言 */
  moved?: boolean;
}

declare module '@tanstack/history' {
  interface HistoryState {
    editing?: Editing;
  }
}

/**
 * 换页还没完成时，新旧两边有一边在微调就算在微调，免得墙按换了一半的网址重排。
 * entry 是第几条历史记录，换一条就是重新打开一次。
 */
export function useEditing(): (Editing & { entry: number }) | undefined {
  const state = useRouterState({
    select: ({ location, resolvedLocation }) =>
      location.state.editing ? location.state : resolvedLocation?.state,
  });
  return state?.editing && { ...state.editing, entry: state.__TSR_index ?? 0 };
}
