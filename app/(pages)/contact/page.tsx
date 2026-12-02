import ContactSection from './_components/contact-client';
import FAQsSection from '@/components/faqs';
import SectionHeading from '@/components/section-heading';
import { ICONS } from '@/components/icons';

import { createMetadata } from '@/lib/seo';
import { createBreadcrumbSchema, createWebPageSchema } from '@/lib/json-ld';
import { JsonLd } from '@/components/json-ld';

export const metadata = createMetadata({
  title: 'Contato',
  description:
    'Entre em contato com Ermeson Dev para projetos, desenvolvimento web, parcerias e novas oportunidades.',
  path: '/contact',
});

export default function ContactPage() {
  const schema = createWebPageSchema({
    name: 'Contato | Ermeson Dev',
    description:
      'Entre em contato com Ermeson Dev para desenvolvimento web e oportunidades de colaboração.',
    path: '/contact',
    type: 'ContactPage',
  });
  return (
    <>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbSchema} />

      <ContactSection />
      <div className='space-y-10'>
        <SectionHeading
          title='Perguntas frequentes'
          description='Respostas para algumas das dúvidas mais comuns sobre os projetos e serviços.'
          icon={
            <ICONS.questionMark
              width={30}
              height={30}
            />
          }
        />
        <FAQsSection />
      </div>
    </>
  );
}

const breadcrumbSchema = createBreadcrumbSchema([
  {
    name: 'Início',
    path: '/',
  },
  {
    name: 'Contato',
    path: '/contact',
  },
]);
