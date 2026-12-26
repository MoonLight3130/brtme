export const SITE_URL = 'https://www.brtme.com';
export const SITE_NAME = 'BR Technology';
export const SITE_TAGLINE = 'Design · Integrate · Deliver';
export const CONTACT_EMAIL = 'info@brtme.com';
export const CONTACT_PHONE = '+971 50 550 3091';
export const CONTACT_PHONE_E164 = '+971505503091';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

// TODO: Add verified UAE street address / PO Box, Trade Licence entity name,
// and official social profile URLs (LinkedIn) to enable ProfessionalService / LocalBusiness JSON-LD.

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function canonicalUrl(path: string): string {
  if (path === '/' || path === '') return `${SITE_URL}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized.endsWith('/') ? normalized : `${normalized}/`}`;
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon-192.png`,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE_E164,
    areaServed: [
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Place', name: 'Middle East' },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: CONTACT_PHONE_E164,
      email: CONTACT_EMAIL,
      contactType: 'sales',
      areaServed: 'AE',
      availableLanguage: ['English'],
    },
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description:
      'Intelligent infrastructure for connected businesses in the UAE and Middle East: digital infrastructure, data centres, cybersecurity, cabling, physical security, AV and smart buildings.',
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url: canonicalUrl(params.path),
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: [
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Place', name: 'Middle East' },
    ],
  };
}

export function buildServiceItemListSchema(
  services: Array<{ name: string; path: string; shortDesc: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'BR Technology Infrastructure Services',
    itemListElement: services.map((service, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: service.name,
      description: service.shortDesc,
      url: canonicalUrl(service.path),
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema(params: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  category: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.title,
    description: params.description,
    image: OG_IMAGE_URL,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    articleSection: params.category,
    mainEntityOfPage: canonicalUrl(params.path),
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}
