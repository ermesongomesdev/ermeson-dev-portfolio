import ExperienceSection from '@/components/experience-section';
import HeroSection from '@/components/hero-section';
import { JsonLd } from '@/components/json-ld';
import ServicesSection from '@/components/services-section';
import ShowCaseProjects from '@/components/show-case-projects';
import StackSection from '@/components/stack-section';
import Testimonials from '@/components/testimonials';
import { SITE_CONFIG } from '@/config/site-config';
import { createPersonSchema, createWebsiteSchema } from '@/lib/json-ld';
import { createMetadata } from '@/lib/seo';

export const metadata = createMetadata({
  title: `${SITE_CONFIG.profile.displayName} • Portfólio de Desenvolvedor`,
  description: `Portfólio de ${SITE_CONFIG.profile.name} — desenvolvedor Full Stack com foco em aplicações web modernas, acessíveis e de alto desempenho.`,
  path: '/',
});

export default function Home() {
  const personSchema = createPersonSchema();
  const websiteSchema = createWebsiteSchema();
  return (
    <>
      <JsonLd data={[personSchema, websiteSchema]} />

      <HeroSection />
      <ExperienceSection />
      <StackSection />
      <ServicesSection />
      <ShowCaseProjects
        isMore
        showData={2}
      />
      <Testimonials />
    </>
  );
}
