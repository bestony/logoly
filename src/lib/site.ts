export const SITE_URL = 'https://logoly.pro';
export const REPO_URL = 'https://github.com/bestony/logoly';
export const AUTHOR_URL = 'https://www.ixiqin.com';

/** 网站的运营者，写在页脚、隐私政策、服务条款和关于页里 */
export const OPERATOR = 'Bestony';
export const CONTACT_EMAIL = 'xiqingongzi+logoly@gmail.com';

/** 介绍网站和条款的页面，文字在 src/content/pages。顺序就是页脚里的顺序 */
export const PAGES = ['about', 'contact', 'privacy', 'terms', 'licenses'] as const;
export type PageId = (typeof PAGES)[number];
export const isPage = (value: string): value is PageId =>
  (PAGES as readonly string[]).includes(value);

/** 隐私政策和服务条款上写的日期，改了内容就更新它 */
export const POLICY_DATE = '2027-01-01';
