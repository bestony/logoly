import { SITE_URL } from './site';

/** Google Analytics 4，和旧版网站是同一个媒体资源 */
export const GA_ID = 'G-YX7X8HWGB1';
/** Microsoft Clarity 的项目 */
export const CLARITY_ID = 'u8y08eermc';

const { hostname } = new URL(SITE_URL);
const ROOT_DOMAIN = hostname.replace(/^www\./, '');
const OFFICIAL_HOSTS = [ROOT_DOMAIN, `www.${ROOT_DOMAIN}`];

/** 只在正式网址上统计和放广告，本地和预览网址都不加载 */
export const isOfficialHost = (host: string) => OFFICIAL_HOSTS.includes(host);

const CLARITY_GRANTED = { ad_Storage: 'denied', analytics_Storage: 'granted' };
const CLARITY_DENIED = { ad_Storage: 'denied', analytics_Storage: 'denied' };

type Queue = ((...args: unknown[]) => void) & { q?: unknown[] };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: Queue;
    [disable: `ga-disable-${string}`]: boolean | undefined;
  }
}

/**
 * 什么时候可以启动由 stores/consent.ts 决定，别的地方不要直接调用。
 * consented 表示访客明确同意过；不需要询问的地方不带它，两个统计按各自的默认方式运行。
 */
export function startAnalytics(host = window.location.hostname, consented = false) {
  if (!isOfficialHost(host)) return;
  startGoogleAnalytics(consented);
  startClarity(consented);
}

/** 访客改主意时调用。返回统计是不是正在运行 */
export function stopAnalytics() {
  const running = Boolean(window.gtag || window.clarity);
  if (running) {
    window[`ga-disable-${GA_ID}`] = true;
    window.clarity?.('consentv2', CLARITY_DENIED);
  }
  clearCookies();
  return running;
}

/** 两个统计在本站留下的 Cookie，旧版网站留下的 GA Cookie 也在内 */
const COOKIES = /^(_ga|_gid|_gat|_clck|_clsk)(_|$)/;

export function clearCookies() {
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (!COOKIES.test(name)) continue;
    // 删除时域名要和设置时一样，两个统计都设在主域名上
    for (const domain of ['', `; domain=${ROOT_DOMAIN}`]) {
      // biome-ignore lint/suspicious/noDocumentCookie: Cookie Store API 还不是每个浏览器都有
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}

function load(src: string) {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.append(script);
}

/** 换页不用自己上报：GA 的“增强型衡量”会按浏览器历史记录计一次浏览，这里再报就重复了 */
function startGoogleAnalytics(consented: boolean) {
  // 没重新打开页面就改回同意时，把停用取消
  window[`ga-disable-${GA_ID}`] = false;
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  // gtag.js 只认 arguments 对象，不能换成数组
  window.gtag = function gtag() {
    // biome-ignore lint/complexity/noArguments: 见上
    window.dataLayer?.push(arguments);
  };
  if (consented) {
    // 只问了统计，没问广告
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  load(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
}

/**
 * Clarity 会录下访客在页面上的操作。凡是出现名字的地方都要加 data-clarity-mask="true"，
 * 而且名字不能写进它不遮的地方：SVG 路径、aria-label、标题和网址。tests/privacy.test.tsx 会检查。
 */
function startClarity(consented: boolean) {
  if (window.clarity) {
    if (consented) window.clarity('consentv2', CLARITY_GRANTED);
    return;
  }
  // 脚本还没下载完时先排队，和官方的代码片段一样
  const queue: unknown[] = [];
  const clarity: Queue = function clarity() {
    // biome-ignore lint/complexity/noArguments: 官方的脚本读的是 arguments
    queue.push(arguments);
  };
  clarity.q = queue;
  window.clarity = clarity;
  // 在欧洲，Clarity 收到这个信号才会设置 Cookie，把同一位访客的几页连起来
  if (consented) clarity('consentv2', CLARITY_GRANTED);
  load(`https://www.clarity.ms/tag/${CLARITY_ID}`);
}

/** 只报文件格式。用户输入的名字和文件名都不发出去 */
export function trackDownload(format: 'zip' | 'png' | 'gif' | 'svg' | 'pdf' | 'ico' | 'icons') {
  window.gtag?.('event', 'download', { format });
}
