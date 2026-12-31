import { useRouteContext } from '@tanstack/react-router';

/** 当前语言由网址决定：/ 是默认语言，/zh 是中文。文字在根路由里载入 */
export const useI18n = () => useRouteContext({ from: '__root__' });
