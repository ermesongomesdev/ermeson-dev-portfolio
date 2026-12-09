import { personStructuredData } from '@/lib/seo';

export default function PersonStructuredData() {
  const jsonLd = JSON.stringify(personStructuredData).replace(/</g, '\\u003c');

  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: jsonLd }}
    />
  );
}
