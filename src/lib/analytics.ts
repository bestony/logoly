import { SITE_URL } from './site';

/** Google Analytics 4，和旧版网站是同一个媒体资源 */
export const GA_ID = 'G-YX7X8HWGB1';

const SITE_HOST = new URL(SITE_URL).hostname;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * 只在正式网址上统计，本地和预览网址都不加载。
 * 换页不用自己上报：GA 的“增强型衡量”会按浏览器历史记录计一次浏览，这里再报就重复了。
 */
export function startAnalytics(host = window.location.hostname) {
  if (window.gtag || (host !== SITE_HOST && host !== `www.${SITE_HOST}`)) return;
  window.dataLayer = window.dataLayer || [];
  // gtag.js 只认 arguments 对象，不能换成数组
  window.gtag = function gtag() {
    // biome-ignore lint/complexity/noArguments: 见上
    window.dataLayer?.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

/** 只报文件格式。用户输入的名字和文件名都不发出去 */
export function trackDownload(format: 'zip' | 'png' | 'svg' | 'pdf') {
  window.gtag?.('event', 'download', { format });
}
