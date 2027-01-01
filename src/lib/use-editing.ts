import { useRouterState } from '@tanstack/react-router';
import { splitPath } from '~/i18n/locales';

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

const isWall = (pathname: string) => /^\/$|\/make$/.test(splitPath(pathname).path);

/** entry 是第几条历史记录，换一条就是重新打开一次 */
export function useEditing() {
  const { location, resolvedLocation } = useRouterState({
    select: ({ location, resolvedLocation }) => ({ location, resolvedLocation }),
    structuralSharing: true,
  });
  const last = resolvedLocation?.state;
  // 去别的页面时，等那一页准备好再收起来；回到墙上就马上收起，路由要在墙露出来之后恢复滚动位置
  const state = location.state.editing || isWall(location.pathname) ? location.state : last;
  return {
    editing: state?.editing && { ...state.editing, entry: state.__TSR_index ?? 0 },
    /** 换页还没完成，网址换了一半，墙先别跟着重排 */
    settling: Boolean(last?.editing),
  };
}
