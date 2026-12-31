/** 页面文字用的一小部分 Markdown：标题、段落、列表、链接和加粗 */
export type Inline = string | { bold: string } | { text: string; href: string };
export type Block =
  { type: 'h2' | 'h3' | 'p'; content: Inline[] } | { type: 'ul' | 'ol'; items: Inline[][] };

export interface Article {
  title: string;
  blocks: Block[];
}

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function parseInline(text: string): Inline[] {
  const parts: Inline[] = [];
  let at = 0;
  for (const match of text.matchAll(INLINE)) {
    if (match.index > at) parts.push(text.slice(at, match.index));
    const [all, bold, label, href] = match;
    parts.push(bold ? { bold } : { text: label, href });
    at = match.index + all.length;
  }
  if (at < text.length) parts.push(text.slice(at));
  return parts;
}

/** 第一个 # 是页面标题，其余的按空行分段 */
export function parseMarkdown(source: string): Article {
  let title = '';
  const blocks: Block[] = [];
  for (const chunk of source
    .replace(/\r\n/g, '\n')
    .trim()
    .split(/\n\s*\n/)) {
    const lines = chunk.split('\n').map((line) => line.trim());
    const heading = lines[0].match(/^(#{1,3}) +(.+)$/);
    if (heading) {
      const [, { length: level }, text] = heading;
      if (level === 1) title = text;
      else blocks.push({ type: level === 2 ? 'h2' : 'h3', content: parseInline(text) });
      lines.shift();
      if (!lines.length) continue;
    }
    const list = /^[-*] +/.test(lines[0]) ? 'ul' : /^\d+\. +/.test(lines[0]) ? 'ol' : undefined;
    if (list) {
      const items: string[] = [];
      for (const line of lines) {
        const item = line.match(/^(?:[-*]|\d+\.) +(.+)$/);
        if (item) items.push(item[1]);
        else items[items.length - 1] += ` ${line}`;
      }
      blocks.push({ type: list, items: items.map(parseInline) });
    } else {
      blocks.push({ type: 'p', content: parseInline(lines.join(' ')) });
    }
  }
  return { title, blocks };
}

export const plainText = (content: Inline[]) =>
  content
    .map((part) => (typeof part === 'string' ? part : 'bold' in part ? part.bold : part.text))
    .join('');

/** 第一段，用作搜索结果里的简介 */
export function firstParagraph({ blocks }: Article) {
  const first = blocks.find((block) => block.type === 'p');
  return first && 'content' in first ? plainText(first.content) : '';
}
