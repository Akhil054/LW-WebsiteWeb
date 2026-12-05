import { parseInline, parseMarkdown } from '@/utils/markdown';

describe('parseMarkdown', () => {
  it('maps the shallowest heading level to h2 and keeps order', () => {
    const blocks = parseMarkdown('## Intro\n\ntext\n\n### Detail\n\n#### Deep');
    expect(blocks.filter((block) => block.type === 'heading')).toEqual([
      { type: 'heading', level: 2, text: 'Intro' },
      { type: 'heading', level: 3, text: 'Detail' },
      { type: 'heading', level: 4, text: 'Deep' },
    ]);
  });

  it('joins wrapped lines into one paragraph', () => {
    expect(parseMarkdown('line one\nline two\n\nnext')).toEqual([
      { type: 'paragraph', text: 'line one line two' },
      { type: 'paragraph', text: 'next' },
    ]);
  });

  it('parses ordered and unordered lists separately', () => {
    expect(parseMarkdown('- a\n- b\n1. one\n2. two')).toEqual([
      { type: 'list', ordered: false, items: ['a', 'b'] },
      { type: 'list', ordered: true, items: ['one', 'two'] },
    ]);
  });

  it('appends indented continuation lines to the last list item', () => {
    expect(parseMarkdown('- first\n  continued')).toEqual([
      { type: 'list', ordered: false, items: ['first continued'] },
    ]);
  });

  it('recognises horizontal rules and Windows line endings', () => {
    expect(parseMarkdown('a\r\n\r\n---\r\nb')).toEqual([
      { type: 'paragraph', text: 'a' },
      { type: 'rule' },
      { type: 'paragraph', text: 'b' },
    ]);
  });
});

describe('parseInline', () => {
  it('parses bold, italic, links, URLs and emails', () => {
    expect(
      parseInline('**Bold** and *em*, [site](https://x.com), https://y.com and a@b.co')
    ).toEqual([
      { type: 'strong', value: 'Bold' },
      { type: 'text', value: ' and ' },
      { type: 'em', value: 'em' },
      { type: 'text', value: ', ' },
      { type: 'link', value: 'site', href: 'https://x.com' },
      { type: 'text', value: ', ' },
      { type: 'link', value: 'https://y.com', href: 'https://y.com' },
      { type: 'text', value: ' and ' },
      { type: 'link', value: 'a@b.co', href: 'mailto:a@b.co' },
    ]);
  });

  it.each(['javascript:alert(1)', 'javascript:void0', 'data:text/html,x', '//evil.com'])(
    'never produces a link for unsafe target %s',
    (href) => {
      const tokens = parseInline(`[click](${href})`);
      expect(tokens.some((token) => token.type === 'link')).toBe(false);
      expect(tokens[0]).toEqual({ type: 'text', value: 'click' });
    }
  );

  it('allows relative, mailto and tel links', () => {
    expect(parseInline('[a](/privacy-policy)')[0]).toMatchObject({ type: 'link' });
    expect(parseInline('[b](tel:+918805551680)')[0]).toMatchObject({ type: 'link' });
  });

  it('does not include trailing punctuation in bare URLs', () => {
    expect(parseInline('see https://x.com.')).toEqual([
      { type: 'text', value: 'see ' },
      { type: 'link', value: 'https://x.com', href: 'https://x.com' },
      { type: 'text', value: '.' },
    ]);
  });
});
