import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { localePath } from '~/i18n/locales';
import { useI18n } from '~/i18n/use-i18n';
import type { Block, Inline } from '~/lib/markdown';

export function Text({ content }: { content: Inline[] }) {
  const { locale } = useI18n();
  return content.map((part, index): ReactNode => {
    if (typeof part === 'string') return part;
    // biome-ignore-start lint/suspicious/noArrayIndexKey: 文字不会重新排序
    if ('bold' in part) return <strong key={index}>{part.bold}</strong>;
    if (part.href.startsWith('/')) {
      return (
        <Link key={index} to={localePath(locale, part.href)}>
          {part.text}
        </Link>
      );
    }
    return (
      <a key={index} href={part.href}>
        {part.text}
      </a>
    );
    // biome-ignore-end lint/suspicious/noArrayIndexKey: 同上
  });
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, index) => {
    // biome-ignore-start lint/suspicious/noArrayIndexKey: 文字不会重新排序
    if ('items' in block) {
      return (
        <block.type key={index}>
          {block.items.map((item, i) => (
            <li key={i}>
              <Text content={item} />
            </li>
          ))}
        </block.type>
      );
    }
    return (
      <block.type key={index}>
        <Text content={block.content} />
      </block.type>
    );
    // biome-ignore-end lint/suspicious/noArrayIndexKey: 同上
  });
}
