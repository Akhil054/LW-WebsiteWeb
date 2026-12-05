import { Fragment } from 'react';
import { parseInline, parseMarkdown, type MarkdownBlock } from '@/utils/markdown';
import { EXTERNAL_LINK_PROPS, isExternalHref } from '@/utils/links';

const HEADING_CLASSES = {
  2: 'mt-12 text-h3 font-bold text-text first:mt-0',
  3: 'mt-8 text-xl font-bold text-text',
  4: 'mt-6 text-lg font-semibold text-text',
} as const;

const Inline = ({ text }: { text: string }) => (
  <>
    {parseInline(text).map((token, index) => {
      switch (token.type) {
        case 'strong':
          return (
            <strong key={index} className="font-semibold text-text">
              {token.value}
            </strong>
          );
        case 'em':
          return <em key={index}>{token.value}</em>;
        case 'link':
          return (
            <a
              key={index}
              href={token.href}
              className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover"
              {...(isExternalHref(token.href) ? EXTERNAL_LINK_PROPS : {})}
            >
              {token.value}
            </a>
          );
        case 'text':
          return <Fragment key={index}>{token.value}</Fragment>;
      }
    })}
  </>
);

const Block = ({ block }: { block: MarkdownBlock }) => {
  switch (block.type) {
    case 'heading': {
      const Heading = `h${block.level}` as const;
      return (
        <Heading className={HEADING_CLASSES[block.level]}>
          <Inline text={block.text} />
        </Heading>
      );
    }
    case 'paragraph':
      return (
        <p className="mt-4">
          <Inline text={block.text} />
        </p>
      );
    case 'list': {
      const List = block.ordered ? 'ol' : 'ul';
      return (
        <List className={`mt-4 space-y-2 pl-6 ${block.ordered ? 'list-decimal' : 'list-disc'}`}>
          {block.items.map((item, index) => (
            <li key={index}>
              <Inline text={item} />
            </li>
          ))}
        </List>
      );
    }
    case 'rule':
      return <hr className="my-10 border-border" />;
  }
};

interface PolicyContentProps {
  source: string;
}

export const PolicyContent = ({ source }: PolicyContentProps) => (
  <div className="max-w-3xl text-body-lg text-text-secondary">
    {parseMarkdown(source).map((block, index) => (
      <Block key={index} block={block} />
    ))}
  </div>
);
