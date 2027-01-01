import type { Metadata } from 'next';
import { EMAIL, SITE_URL } from './site';

const NAME = 'MMR Coding Services';

// Title, description, canonical and share preview for one page.
export function meta(title: string, description: string, path: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: NAME, title, description, url: path, images: [{ url: '/images/og.png', width: 1200, height: 630, alt: NAME }] },
    twitter: { card: 'summary_large_image' },
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') }} />;
}

export const organization = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/logo.png`,
  email: EMAIL,
  description: 'Medical coding company working remotely across India. HCC coding, risk adjustment coding, chart review and coding audits.',
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: EMAIL, availableLanguage: 'English' },
  knowsAbout: ['HCC coding', 'Risk adjustment coding', 'ICD-10-CM', 'CMS-HCC V28', 'Medical coding audits'],
};

export const crumbs = (...items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path })),
});
