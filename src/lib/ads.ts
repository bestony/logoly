import { isOfficialHost } from './analytics';

/** Google AdSense 的发布商编号，和旧版网站、public/ads.txt 里的是同一个 */
export const ADSENSE_ID = 'ca-pub-9877802927933140';

const SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`;

/**
 * 自动广告：放在哪里、放几条由 AdSense 后台决定，页面上没有固定的广告位。
 * 什么时候可以启动由 stores/consent.ts 决定，别的地方不要直接调用。
 *
 * <body> 上的 google-anno-skip 让 Google 不改页面里的文字（“广告意图”会把词变成链接）：
 * 这些文字由 React 管着，被改过再更新会出错。
 */
export function startAds(host = window.location.hostname) {
  if (!isOfficialHost(host) || document.querySelector(`script[src="${SRC}"]`)) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = SRC;
  script.crossOrigin = 'anonymous';
  document.head.append(script);
  makeRoomForAnchors();
}

/**
 * 锚定广告固定在屏幕的顶部或底部，盖在所有东西上面，手机上的下载栏也在底部。
 * 量出它占了多高，编辑器和提示条让开，见 editor.css 和 base.css。
 */
function makeRoomForAnchors() {
  let frame = 0;
  const update = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(measureAnchors);
  };
  // 广告是滑进来的，动画结束再量一次
  document.addEventListener('transitionend', ({ target }) => {
    if (target instanceof Element && target.matches(ANCHOR)) update();
  });
  window.addEventListener('resize', update);
  new MutationObserver(update).observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['data-anchor-status'],
  });
}

const ANCHOR = 'ins.adsbygoogle[data-anchor-status]';

export function measureAnchors() {
  const height = window.innerHeight;
  const room = { top: 0, bottom: 0 };
  for (const ad of document.querySelectorAll(ANCHOR)) {
    const { top, bottom } = ad.getBoundingClientRect();
    // 收起来或者还没展开的在屏幕外面
    if (bottom <= 0 || top >= height || top === bottom) continue;
    if (top + bottom < height) room.top = Math.max(room.top, bottom);
    else room.bottom = Math.max(room.bottom, height - top);
  }
  const { style } = document.documentElement;
  for (const [side, size] of Object.entries(room)) {
    if (size) style.setProperty(`--ad-${side}`, `${Math.ceil(size)}px`);
    else style.removeProperty(`--ad-${side}`);
  }
}
