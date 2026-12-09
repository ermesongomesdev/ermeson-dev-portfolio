import '@/styles/globals.css';
import '@/styles/portfolio-loader.css';

import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import Script from 'next/script';

import RootLayoutInternel from '@/components/layouts/root-layout';
import PortfolioLoader from '@/components/portfolio-loader';
import CookieConsent from '@/components/cookie-consent';
import { fonts } from '@/lib/fonts';
import { cn } from '@/lib/utils';
import Providers from '@/components/providers';
import { siteConfig } from '@/lib/seo';
import PersonStructuredData from '@/components/person-structured-data';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,
  creator: siteConfig.creator,
  authors: siteConfig.authors,
  publisher: siteConfig.publisher,

  keywords: siteConfig.keywords,

  verification: {
    google: 'sy_8p-OK4aR1bTMzKnssl6_q0rJhPJoDm_qcdtZZeHQ',
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.title,
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='pt-BR'
      suppressHydrationWarning
      className={cn('antialiased', fonts)}
      data-scroll-behavior='smooth'
    >
      <head>
        <Script id='google-consent-default' strategy='beforeInteractive'>
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function() {
              window.dataLayer.push(arguments);
            };
            window.gtag('consent', 'default', {
              analytics_storage: 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              functionality_storage: 'granted',
              security_storage: 'granted',
              wait_for_update: 500
            });
          `}
        </Script>

        <link
          rel='icon'
          href='/favicon.ico'
          sizes='any'
          type='image/x-icon'
        />
      </head>

      <body>
        <Script
          id='theme-bootstrap'
          src='/theme-bootstrap.js'
          strategy='beforeInteractive'
        />

        <Providers>
          <RootLayoutInternel>{children}</RootLayoutInternel>
          <PortfolioLoader />
          <CookieConsent />
        </Providers>

        <SpeedInsights />
        <Analytics />
        <PersonStructuredData />
      </body>
    </html>
  );
}
