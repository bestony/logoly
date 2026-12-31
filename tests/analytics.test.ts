import { afterEach, describe, expect, it } from 'vitest';
import { CLARITY_ID, GA_ID, startAnalytics, trackDownload } from '~/lib/analytics';

const scripts = () => [
  ...document.querySelectorAll<HTMLScriptElement>(
    'script[src*="googletagmanager.com"], script[src*="clarity.ms"]',
  ),
];
const BOTH = [
  `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`,
  `https://www.clarity.ms/tag/${CLARITY_ID}`,
];
const sent = () => (window.dataLayer ?? []).map((entry) => [...(entry as IArguments)]);

afterEach(() => {
  for (const script of scripts()) script.remove();
  delete window.gtag;
  delete window.dataLayer;
  delete window.clarity;
});

describe('统计', () => {
  it.each([
    'localhost',
    '127.0.0.1',
    'logoly-abc-team.vercel.app',
    'logoly.pro.example.com',
    'test.logoly.pro',
  ])('%s 上两个统计都不启动', (host) => {
    startAnalytics(host);
    trackDownload('png');
    expect(scripts()).toHaveLength(0);
    expect(window.dataLayer).toBeUndefined();
    expect(window.clarity).toBeUndefined();
  });

  it.each(['logoly.pro', 'www.logoly.pro'])('%s 上两个统计各启动一次', (host) => {
    startAnalytics(host);
    startAnalytics(host);
    expect(scripts().map((script) => script.src)).toEqual(BOTH);
    expect(sent().map((entry) => entry.slice(0, 2))).toEqual([
      ['js', expect.any(Date)],
      ['config', GA_ID],
    ]);
  });

  it('Clarity 的脚本到之前，调用先排队', () => {
    startAnalytics('logoly.pro');
    window.clarity?.('set', 'a', 'b');
    expect(Array.from((window.clarity?.q?.[0] ?? []) as ArrayLike<string>)).toEqual([
      'set',
      'a',
      'b',
    ]);
  });

  it('下载只上报格式', () => {
    startAnalytics('logoly.pro');
    trackDownload('zip');
    expect(sent().at(-1)).toEqual(['event', 'download', { format: 'zip' }]);
  });
});
