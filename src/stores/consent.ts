import { createStore } from '@tanstack/react-store';
import { startAds } from '~/lib/ads';
import { clearCookies, isOfficialHost, startAnalytics, stopAnalytics } from '~/lib/analytics';
import { mustAskConsent } from '~/lib/region';

export type Answer = 'agreed' | 'declined';

const STORAGE_KEY = 'logoly-stats';
/** 法国 CNIL 建议同意和拒绝都记六个月，之后再问一次 */
const VALID_FOR = 1000 * 60 * 60 * 24 * 183;

interface ConsentState {
  /** 正在显示询问条 */
  asking: boolean;
  /** 从页脚点开的，要把焦点移过去 */
  opened: boolean;
}

export const consentStore = createStore<ConsentState>({ asking: false, opened: false });

interface Saved {
  answer: Answer;
  at: number;
}

/** 浏览器禁用存储时，至少在这次打开期间记得 */
let current: Saved | undefined;

function read(): Saved | undefined {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (['agreed', 'declined'].includes(saved?.answer) && typeof saved.at === 'number') {
      return saved;
    }
  } catch {
    // 存储被禁用或者内容坏了，当作没回答过
  }
  return current;
}

/** 返回有没有存下来 */
function write(answer: Answer) {
  current = { answer, at: Date.now() };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    return true;
  } catch {
    return false;
  }
}

const apply = ({ answer }: Saved, host: string) => {
  if (answer === 'agreed') startAnalytics(host, true);
  else clearCookies();
};

/**
 * 打开网站时调用。没有同意之前，需要询问的地方一个统计脚本也不加载。
 *
 * 广告只在明确知道访客不在这些地方时加载：在欧洲放广告要用 Google 认证的同意工具，这里的询问条
 * 只问统计，不能代替它。在别处拒绝过的访客也不放。
 */
export async function initConsent(host = window.location.hostname) {
  if (!isOfficialHost(host)) return;
  // 在另一个标签页拒绝时，这一页也停下
  window.addEventListener('storage', ({ key }) => {
    if (key === STORAGE_KEY && read()?.answer === 'declined') stopAnalytics();
  });
  const saved = read();
  const valid = saved && Date.now() - saved.at < VALID_FOR;
  if (valid) apply(saved, host);
  if (valid && saved.answer === 'declined') return;

  const mustAsk = await mustAskConsent();
  if (!mustAsk && read()?.answer !== 'declined') startAds(host);
  // 等结果时可能已经从页脚回答过了
  if (valid || read()?.at !== saved?.at) return;
  if (mustAsk) consentStore.setState(() => ({ asking: true, opened: false }));
  else if (saved?.answer === 'declined') apply(saved, host);
  else startAnalytics(host);
}

/** 页脚的入口，在哪里、在什么网址都能打开 */
export const openConsent = () => consentStore.setState(() => ({ asking: true, opened: true }));

export function answerConsent(
  answer: Answer,
  host = window.location.hostname,
  reload = () => window.location.reload(),
) {
  const saved = write(answer);
  consentStore.setState(() => ({ asking: false, opened: false }));
  if (answer === 'agreed') startAnalytics(host, true);
  // 已经在跑的脚本卸不掉，停下之后重新打开页面，这次就不会加载了
  else if (stopAnalytics() && saved) reload();
}

/** 测试用 */
export function resetConsent() {
  current = undefined;
  consentStore.setState(() => ({ asking: false, opened: false }));
}
