import { SITE_CONFIG, SOCIAL_LINKS } from '@/config/site-config';
import type { Metadata } from 'next';

export const siteConfig = {
  name: `${SITE_CONFIG.profile.displayName}`,
  title: `${SITE_CONFIG.profile.displayName} • Portfólio de Desenvolvedor`,
  description: `Portfólio de ${SITE_CONFIG.profile.name} — desenvolvedor Full Stack com foco em aplicações web modernas, acessíveis e de alto desempenho.`,
  url: SITE_CONFIG.SITE_INFO.url,
  ogImage: `/opengraph-image.jpg`,
  creator: 'Ermeson Dev',
  publisher: 'Ermeson Dev',
  authors: [
    {
      name: 'Ermeson Dev',
      url: 'https://github.com/ermesongomesdev',
    },
  ],

  keywords: [
    'Desenvolvedor Next.js',
    'Desenvolvedor React',
    'Desenvolvedor Front-end',
    'Engenheiro Front-end',
    'Desenvolvedor web',
    'Desenvolvedor TypeScript',
    'Desenvolvedor Front-end freelancer',
    'Desenvolvimento web',

    // Portfolio
    'Site de portfólio',
    'Portfólio pessoal',
    'Portfólio de desenvolvedor',
    'Portfólio Front-end',
    'Portfólio criativo de desenvolvedor',
    'Design moderno de portfólio',
    'Portfólio Next.js',
    'Portfólio React',
    'Portfólio profissional',
    'Portfólio de engenharia de software',
  ],
};

/**
 * Dados estruturados da pessoa associada ao portfólio.
 * Os campos são derivados do SITE_CONFIG e dos perfis sociais já publicados.
 */
export const personStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': new URL('#person', siteConfig.url).toString(),
  name: SITE_CONFIG.profile.displayName,
  alternateName: SITE_CONFIG.profile.username,
  jobTitle: SITE_CONFIG.profile.jobTitle,
  description: SITE_CONFIG.profile.description,
  url: siteConfig.url,
  image: new URL(SITE_CONFIG.profile.avatar, siteConfig.url).toString(),
  sameAs: [
    ...new Set(
      SOCIAL_LINKS.map(({ link }) => {
        const profileUrl = new URL(link);
        profileUrl.search = '';
        profileUrl.hash = '';
        return profileUrl.toString();
      }),
    ),
  ],
};

type PageSEO = {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
};

export function createMetadata({
  title,
  description,
  path = '/',
  noIndex = false,
}: PageSEO): Metadata {
  const url = new URL(path, siteConfig.url).toString();

  return {
    title,
    description,

    alternates: {
      canonical: url,
    },

    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
        },

    openGraph: {
      type: 'website',
      url,
      title,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: new URL(siteConfig.ogImage, siteConfig.url).toString(),
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [siteConfig.ogImage],
    },
  };
}
