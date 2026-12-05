import { LinkButton } from './LinkButton';

interface ArrowLinkProps {
  href: string;
  label: string;
}

export const ArrowLink = ({ href, label }: ArrowLinkProps) => (
  <LinkButton href={href} variant="link" icon="arrowRight">
    {label}
  </LinkButton>
);
