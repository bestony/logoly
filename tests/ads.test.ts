import { afterEach, describe, expect, it, vi } from 'vitest';
import { measureAnchors, startAds } from '~/lib/ads';

afterEach(() => {
  for (const ad of document.querySelectorAll('ins, script[src*="googlesyndication"]')) ad.remove();
  measureAnchors();
});

/** 屏幕高 768，AdSense 的锚定广告从 top 到 bottom */
function anchor(top: number, bottom: number) {
  const ad = document.createElement('ins');
  ad.className = 'adsbygoogle';
  ad.dataset.anchorStatus = 'displayed';
  ad.getBoundingClientRect = () => ({ top, bottom }) as DOMRect;
  document.body.append(ad);
  return ad;
}
const room = () =>
  ['top', 'bottom'].map((side) => document.documentElement.style.getPropertyValue(`--ad-${side}`));

describe('广告', () => {
  it.each(['localhost', 'logoly-abc.vercel.app', 'test.logoly.pro'])('%s 上不加载', (host) => {
    startAds(host);
    expect(document.querySelector('script[src*="googlesyndication"]')).toBeNull();
  });

  it.each([
    ['在底部', 668, 768, ['', '100px']],
    ['在顶部', 0, 90.4, ['91px', '']],
    ['收起来了', 768, 868, ['', '']],
    ['还在屏幕上面', -100, 0, ['', '']],
  ])('锚定广告%s时，编辑器让出它的高度', (_, top, bottom, expected) => {
    anchor(top, bottom);
    measureAnchors();
    expect(room()).toEqual(expected);
  });

  it('广告出现和收起时自动重新量', async () => {
    startAds('logoly.pro');
    const ad = anchor(668, 768);
    await vi.waitFor(() => expect(room()).toEqual(['', '100px']));
    ad.getBoundingClientRect = () => ({ top: 768, bottom: 868 }) as DOMRect;
    ad.dataset.anchorStatus = 'dismissed';
    await vi.waitFor(() => expect(room()).toEqual(['', '']));
  });
});
