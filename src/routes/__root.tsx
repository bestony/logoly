import { DirectionProvider } from '@base-ui/react/direction-provider';
import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { useEffect } from 'react';
import { SiteFrame } from '~/components/site-frame';
import { languageOf, splitPath } from '~/i18n/locales';
import { loadMessages } from '~/i18n/messages';
import { useI18n } from '~/i18n/use-i18n';
import { ADSENSE_ID } from '~/lib/ads';
import { initConsent } from '~/stores/consent';
import { restore } from '~/stores/generator';
import appCss from '~/styles/app.css?url';

export const Route = createRootRoute({
  beforeLoad: async ({ location }) => {
    const { locale } = splitPath(location.pathname);
    return { locale, t: await loadMessages(locale) };
  },
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'color-scheme', content: 'light dark' },
      // AdSense 靠它确认网站是谁的，放在哪个网址上都不会加载广告
      { name: 'google-adsense-account', content: ADSENSE_ID },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
  }),
  component: Root,
});

function Root() {
  const { locale } = useI18n();
  const { lang, rtl } = languageOf(locale);
  const direction = rtl ? 'rtl' : 'ltr';
  useEffect(restore, []);
  useEffect(() => {
    initConsent();
  }, []);
  return (
    <html lang={lang} dir={direction}>
      <head>
        {/* 同名的 meta 在 head() 里只留得下一个，所以写在这里 */}
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#111113" />
        <script dangerouslySetInnerHTML={{ __html: "(() => {\n  const E = [], M = [], G = [];\n  new PerformanceObserver((l) => { for (const e of l.getEntries()) E.push([e.startTime, e.duration]); }).observe({ type: 'longtask', buffered: true });\n  let last = performance.now();\n  (function f() { const n = performance.now(); if (n - last > 34) G.push([last, n - last]); last = n; requestAnimationFrame(f); })();\n  const seen = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0; };\n  new MutationObserver((rs) => {\n    const t = performance.now();\n    for (const r of rs) {\n      const list = r.type === 'attributes' ? [r.target] : [...r.addedNodes].flatMap((n) => n.nodeType === 1 ? (n.tagName === 'IMG' ? [n] : [...n.querySelectorAll('img')]) : []);\n      for (const n of list) if (n.tagName === 'IMG' && n.closest('.wall')) M.push([t, seen(n)]);\n    }\n  }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] });\n  const wait = (ms) => new Promise((r) => setTimeout(r, ms));\n  const out = [];\n  const box = document.createElement('pre');\n  box.id = 'measure';\n  box.style.cssText = 'position:fixed;left:0;bottom:0;z-index:99999;background:#fff;color:#000;font:12px monospace;margin:0;padding:6px;border:1px solid';\n  const show = () => { box.textContent = out.join('\\n'); };\n  async function phase(name, act) {\n    const s = name === 'open' ? 0 : performance.now();\n    await act?.();\n    await wait(1500);\n    while (performance.now() - Math.max(s, M.at(-1)?.[0] ?? 0, E.at(-1)?.[0] ?? 0) < 1500) await wait(200);\n    const e = E.filter(([t]) => t >= s - 5), m = M.filter(([t]) => t >= s), g = G.filter(([t]) => t >= s - 20);\n    const sum = (a) => Math.round(a.reduce((n, v) => n + v, 0));\n    const top = Math.max(0, ...m.filter(([, v]) => v).map(([t]) => t)) - s;\n    out.push([name.padEnd(9), 'tasks', e.length, 'total', sum(e.map((x) => x[1])), 'longest', Math.round(Math.max(0, ...e.map((x) => x[1]))), 'over50', sum(e.map((x) => Math.max(0, x[1] - 50))), 'frame', Math.round(Math.max(0, ...g.map((x) => x[1]))), 'seen', Math.round(top), 'all', Math.round(Math.max(0, ...m.map(([t]) => t)) - s), 'imgs', m.length].join(' '));\n    show();\n  }\n  const input = () => document.querySelector('label.name input');\n  const set = (v) => { const el = input(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, v); el.dispatchEvent(new InputEvent('input', { bubbles: true, data: v, inputType: 'insertText' })); };\n  const typing = (word) => async () => { for (let i = 1; i <= word.length; i++) { set(word.slice(0, i)); await wait(180); } };\n  addEventListener('load', async () => {\n    await wait(300);\n    document.body.append(box);\n    await phase('open');\n    await phase('rename', () => set('Harbor'));\n    await phase('back', () => set('Logoly'));\n    await phase('typing', typing('Lantern'));\n    await phase('heart', () => document.querySelectorAll('.card .fav')[2].click());\n    await phase('more', () => document.querySelector('.more button').click());\n    scrollTo(0, document.querySelector('.wall').offsetTop + 2500);\n    await wait(500);\n    await phase('renameLow', () => set('Meadow'));\n    await phase('chinese', () => set('\u5c71\u91ce\u5496\u5561'));\n    out.push('DONE ' + document.querySelectorAll('.card').length + ' cards, cores ' + navigator.hardwareConcurrency + ', window ' + innerWidth + 'x' + innerHeight + ' ' + document.visibilityState);\n    show();\n  });\n})();\n" }} />
        <HeadContent />
      </head>
      <body className="google-anno-skip">
        <DirectionProvider direction={direction}>
          <SiteFrame>
            <Outlet />
          </SiteFrame>
        </DirectionProvider>
        <Scripts />
      </body>
    </html>
  );
}
