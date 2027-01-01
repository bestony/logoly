import type { Locale } from './locales';

interface StylePageText {
  /** 制作页的标题，用大家搜索时的说法，代替“风格名 + Logo 生成器” */
  title: string;
  /** 制作页在搜索结果里的简介。不写就用通用的 */
  description?: string;
  /** 制作页上通往说明页的链接 */
  guide: string;
}

/**
 * 有些风格的名字和大家搜索时的说法不一样，在这里单独写。
 * 没写的语言和风格用 makeTitle、makeDescription。
 * 写在这里的风格，要有同一种语言的说明页，见 src/content/styles。
 */
const STYLE_PAGES: Partial<Record<Locale, Record<string, StylePageText>>> = {
  en: {
    pornhub: {
      title: 'PornHub style logo generator',
      guide: 'How to make a PornHub style logo',
    },
    pixel: {
      title: 'Pixel logo maker',
      description:
        'Type a name and get a pixel logo right away, in arcade and terminal fonts, with or without a cursor. Change the colors, then download SVG, PDF or PNG. Free, also for commercial use.',
      guide: 'Pixel logo ideas and tips',
    },
    ring: {
      title: 'Circle text logo maker',
      description:
        'Type a name and see it set around a circle, with an icon or a letter in the center. Change the font and colors, then download SVG, PDF or PNG. Free, also for commercial use.',
      guide: 'How to make a circle text logo',
    },
    code: {
      title: 'Programmer logo maker',
      description:
        'Put your project name in a tag, in brackets, in a path or after a terminal prompt. Change the font and colors, then download SVG, PDF or PNG. Free, also for commercial use.',
      guide: 'Developer logo ideas with code symbols',
    },
    badge: {
      title: 'Initial logo maker',
      description:
        'Type a name and get a logo from its first letter or two, on a circle, square or drop. Change the font and colors, then download SVG, PNG or a favicon. Free, also for commercial use.',
      guide: 'Initial logo ideas and tips',
    },
  },
  zh: {
    pornhub: {
      title: 'PornHub 风格 Logo 生成器',
      guide: '怎么做一个 PornHub 风格的 Logo',
    },
    pixel: {
      title: '像素字 Logo 生成器',
      description:
        '输入名字，直接看到像素字 Logo，街机和终端风格的字体都有，还能加光标。中文也支持。换配色，再下载 SVG、PDF 或 PNG。免费，可商用。',
      guide: '像素字 Logo 的灵感和做法',
    },
    ring: {
      title: '环形文字 Logo 生成器',
      description:
        '输入名字，让文字绕成一圈，中间放图标或首字母。换字体和配色，再下载 SVG、PDF 或 PNG。免费，可商用。',
      guide: '怎么做环形文字 Logo',
    },
    code: {
      title: '程序员 Logo 生成器',
      description:
        '把项目名放进标签、方括号、路径或命令行里，做一个代码风格的 Logo。换字体和配色，再下载 SVG、PDF 或 PNG。免费，可商用。',
      guide: '用代码符号做 Logo 的灵感',
    },
    badge: {
      title: '首字母 Logo 生成器',
      description:
        '输入名字，用前一两个字做成 Logo，圆形、方形、水滴都有。换字体和配色，再下载 SVG、PNG 或网站图标。免费，可商用。',
      guide: '首字母 Logo 的灵感和做法',
    },
  },
};

export const stylePageText = (locale: Locale, style: string): StylePageText | undefined =>
  STYLE_PAGES[locale]?.[style];
