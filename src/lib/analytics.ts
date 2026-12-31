import { SITE_URL } from './site';

/** Google Analytics 4，和旧版网站是同一个媒体资源 */
export const GA_ID = 'G-YX7X8HWGB1';
/** Microsoft Clarity 的项目 */
export const CLARITY_ID = 'u8y08eermc';

const { hostname } = new URL(SITE_URL);
const OFFICIAL_HOSTS = [hostname, `www.${hostname}`];

/** 只在正式网址上统计，本地和预览网址都不加载 */
export const isOfficialHost = (host: string) => OFFICIAL_HOSTS.includes(host);

type Queue = ((...args: unknown[]) => void) & { q?: unknown[] };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: Queue;
  }
}

export function startAnalytics(host = window.location.hostname) {
  if (!isOfficialHost(host)) return;
  startGoogleAnalytics();
  startClarity();
}

function load(src: string) {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.append(script);
}

/** 换页不用自己上报：GA 的“增强型衡量”会按浏览器历史记录计一次浏览，这里再报就重复了 */
function startGoogleAnalytics() {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  // gtag.js 只认 arguments 对象，不能换成数组
  window.gtag = function gtag() {
    // biome-ignore lint/complexity/noArguments: 见上
    window.dataLayer?.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  load(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
}

/**
 * Clarity 会录下访客在页面上的操作。凡是出现名字的地方都要加 data-clarity-mask="true"，
 * 而且名字不能写进它不遮的地方：SVG 路径、aria-label、标题和网址。tests/privacy.test.tsx 会检查。
 */
function startClarity() {
  if (window.clarity) return;
  // 脚本还没下载完时先排队，和官方的代码片段一样
  const queue: unknown[] = [];
  const clarity: Queue = function clarity() {
    // biome-ignore lint/complexity/noArguments: 官方的脚本读的是 arguments
    queue.push(arguments);
  };
  clarity.q = queue;
  window.clarity = clarity;
  load(`https://www.clarity.ms/tag/${CLARITY_ID}`);
}

/** 只报文件格式。用户输入的名字和文件名都不发出去 */
export function trackDownload(format: 'zip' | 'png' | 'svg' | 'pdf') {
  window.gtag?.('event', 'download', { format });
}
