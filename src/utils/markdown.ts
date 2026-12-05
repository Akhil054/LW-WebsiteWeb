export type InlineToken =
  | { type: 'text'; value: string }
  | { type: 'strong'; value: string }
  | { type: 'em'; value: string }
  | { type: 'link'; value: string; href: string };

export type HeadingLevel = 2 | 3 | 4;

export type MarkdownBlock =
  | { type: 'heading'; level: HeadingLevel; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'rule' };

const HEADING = /^(#{1,6})\s+(.*)$/;
const UNORDERED_ITEM = /^\s*[-*+]\s+(.*)$/;
const ORDERED_ITEM = /^\s*\d+[.)]\s+(.*)$/;
const RULE = /^\s*(-{3,}|\*{3,}|_{3,})\s*$/;

const INLINE_PATTERN =
  /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)\s]+\)|https?:\/\/[^\s<>)]+[^\s<>).,;:]|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi;
const LINK_PATTERN = /^\[([^\]]+)\]\(([^)\s]+)\)$/;
const EMAIL_PATTERN = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
const SAFE_HREF = /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i;

const toToken = (part: string): InlineToken => {
  if (part.startsWith('**') && part.endsWith('**'))
    return { type: 'strong', value: part.slice(2, -2) };
  const link = LINK_PATTERN.exec(part);
  if (link) {
    const [, label = '', href = ''] = link;
    return SAFE_HREF.test(href)
      ? { type: 'link', value: label, href }
      : { type: 'text', value: label };
  }
  if (/^https?:\/\//i.test(part)) return { type: 'link', value: part, href: part };
  if (EMAIL_PATTERN.test(part)) return { type: 'link', value: part, href: `mailto:${part}` };
  if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
    return { type: 'em', value: part.slice(1, -1) };
  }
  return { type: 'text', value: part };
};

export const parseInline = (text: string): InlineToken[] =>
  text
    .split(INLINE_PATTERN)
    .filter((part) => part !== '')
    .map(toToken);

const normaliseHeadingLevels = (blocks: MarkdownBlock[], rawLevels: number[]): MarkdownBlock[] => {
  const minLevel = rawLevels.length > 0 ? Math.min(...rawLevels) : 1;
  let headingIndex = 0;
  return blocks.map((block) => {
    if (block.type !== 'heading') return block;
    const raw = rawLevels[headingIndex++] ?? minLevel;
    return { ...block, level: Math.min(raw - minLevel + 2, 4) as HeadingLevel };
  });
};

export const parseMarkdown = (source: string): MarkdownBlock[] => {
  const blocks: MarkdownBlock[] = [];
  const headingLevels: number[] = [];
  let paragraph: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;

  const flushParagraph = () => {
    if (paragraph.length > 0) blocks.push({ type: 'paragraph', text: paragraph.join(' ') });
    paragraph = [];
  };
  const flushList = () => {
    if (list) blocks.push({ type: 'list', ...list });
    list = null;
  };

  for (const rawLine of source.replace(/\r\n?/g, '\n').split('\n')) {
    const line = rawLine.trimEnd();
    const heading = HEADING.exec(line);
    const unordered = UNORDERED_ITEM.exec(line);
    const ordered = ORDERED_ITEM.exec(line);

    if (line.trim() === '') {
      flushParagraph();
      flushList();
    } else if (RULE.test(line)) {
      flushParagraph();
      flushList();
      blocks.push({ type: 'rule' });
    } else if (heading) {
      flushParagraph();
      flushList();
      headingLevels.push(heading[1]?.length ?? 1);
      blocks.push({ type: 'heading', level: 2, text: (heading[2] ?? '').trim() });
    } else if (unordered || ordered) {
      flushParagraph();
      const isOrdered = Boolean(ordered && !unordered);
      const item = ((unordered ?? ordered)?.[1] ?? '').trim();
      if (!list || list.ordered !== isOrdered) {
        flushList();
        list = { ordered: isOrdered, items: [] };
      }
      list.items.push(item);
    } else if (list && /^\s{2,}\S/.test(rawLine)) {
      const items: string[] = list.items;
      items[items.length - 1] = `${items[items.length - 1] ?? ''} ${line.trim()}`;
    } else {
      flushList();
      paragraph.push(line.trim());
    }
  }
  flushParagraph();
  flushList();

  return normaliseHeadingLevels(blocks, headingLevels);
};
