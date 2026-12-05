import type { JsonLdData } from '@/utils/jsonLd';

const serialize = (data: JsonLdData | JsonLdData[]): string =>
  JSON.stringify(data).replace(/</g, '\\u003c');

interface JsonLdProps {
  data: JsonLdData | JsonLdData[];
}

export const JsonLd = ({ data }: JsonLdProps) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialize(data) }} />
);
