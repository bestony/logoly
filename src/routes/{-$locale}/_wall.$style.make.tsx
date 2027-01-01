import { createFileRoute } from '@tanstack/react-router';
import { styleName } from '~/i18n/engine-labels';
import { fill } from '~/i18n/messages';
import { stylePageText } from '~/i18n/style-pages';
import { isStyle } from '~/lib/content';
import { pageHead } from '~/lib/seo';

export interface MakeSearch {
  /** 上下排的放在前面。旧网址 /vertical-ph 会带着它跳过来 */
  layout?: 'stacked';
}

/** 用某一种风格做 Logo，例如 /zh/overlap/make */
export const Route = createFileRoute('/{-$locale}/_wall/$style/make')({
  params: { parse: ({ style }) => (isStyle(style) ? { style } : false) },
  validateSearch: ({ layout }: Record<string, unknown>): MakeSearch =>
    layout === 'stacked' ? { layout } : {},
  head: ({ match, params }) => {
    const { locale, t } = match.context;
    const style = styleName(t, params.style);
    const own = stylePageText(locale, params.style);
    return pageHead({
      locale,
      path: `/${params.style}/make`,
      title: `${own?.title ?? fill(t.makeTitle, { style })} · Logoly`,
      // 很多人是搜着这种风格来的，它有自己的简介
      description:
        own?.description ??
        (params.style === 'pornhub' ? t.pornhubDescription : fill(t.makeDescription, { style })),
    });
  },
});
