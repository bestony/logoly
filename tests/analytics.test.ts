import { afterEach, describe, expect, it } from 'vitest';
import { GA_ID, startAnalytics, trackDownload } from '~/lib/analytics';

const scripts = () => document.querySelectorAll('script[src*="googletagmanager.com"]');
const sent = () => (window.dataLayer ?? []).map((entry) => [...(entry as IArguments)]);

afterEach(() => {
  for (const script of scripts()) script.remove();
  delete window.gtag;
  delete window.dataLayer;
});

describe('统计', () => {
  it('本地和预览网址不加载，也不上报', () => {
    for (const host of ['localhost', 'logoly-abc-team.vercel.app', 'logoly.pro.example.com']) {
      startAnalytics(host);
      trackDownload('png');
    }
    expect(scripts()).toHaveLength(0);
    expect(window.dataLayer).toBeUndefined();
  });

  it('正式网址只加载一次', () => {
    startAnalytics('logoly.pro');
    startAnalytics('logoly.pro');
    expect(scripts()).toHaveLength(1);
    expect(sent().map((entry) => entry.slice(0, 2))).toEqual([
      ['js', expect.any(Date)],
      ['config', GA_ID],
    ]);
  });

  it('www 也算正式网址', () => {
    startAnalytics('www.logoly.pro');
    expect(scripts()).toHaveLength(1);
  });

  it('下载只上报格式', () => {
    startAnalytics('logoly.pro');
    trackDownload('zip');
    expect(sent().at(-1)).toEqual(['event', 'download', { format: 'zip' }]);
  });
});
