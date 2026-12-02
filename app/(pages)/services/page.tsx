import StackSection from '@/components/stack-section';
import ServicesSection from './_components/services-client';
import Testimonials from '@/components/testimonials';
import ShowCaseProjects from '@/components/show-case-projects';
import { createMetadata } from '@/lib/seo';
import { createBreadcrumbSchema, createWebPageSchema } from '@/lib/json-ld';
import { JsonLd } from '@/components/json-ld';

export const metadata = createMetadata({
  title: 'Serviços',
  description:
    'Conheça os serviços de desenvolvimento web, aplicações Full Stack, interfaces e soluções de software sob medida.',
  path: '/services',
});

export default function SearvicesPage() {
  const schema = createWebPageSchema({
    name: 'Serviços | Ermeson Dev',
    description: 'Serviços de desenvolvimento web e criação de interfaces por Ermeson Dev.',
    path: '/services',
  });
  return (
    <>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbSchema} />

      <ServicesSection />
      <StackSection />
      <ShowCaseProjects />
      <Testimonials />
    </>
  );
}

const breadcrumbSchema = createBreadcrumbSchema([
  {
    name: 'Início',
    path: '/',
  },
  {
    name: 'Serviços',
    path: '/services',
  },
]);
