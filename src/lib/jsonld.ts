import { site } from '@/data/site';

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/favicon.png`,
  email: site.email,
  telephone: site.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '19 Ave Mohammed V',
    postalCode: '90000',
    addressLocality: 'Tanger',
    addressCountry: 'MA',
  },
  areaServed: ['NL', 'BE', 'FR', 'ES', 'GB'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: site.phone,
    email: site.email,
    availableLanguage: site.languages,
  },
  sameAs: [site.socials.linkedin, site.socials.facebook, site.socials.instagram],
};

export const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  url: site.url,
  inLanguage: ['nl', 'fr', 'es'],
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function articleLd(item: {
  title: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: item.title,
    description: item.description,
    image: `${site.url}${item.image}`,
    datePublished: item.datePublished,
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: `${site.url}/favicon.png` } },
    mainEntityOfPage: `${site.url}${item.path}`,
  };
}

export function serviceLd(item: {
  name: string;
  description: string;
  path: string;
  locale?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: item.name,
    description: item.description,
    url: `${site.url}${item.path}`,
    ...(item.locale ? { inLanguage: item.locale } : {}),
    provider: { '@id': `${site.url}/#organization` },
    areaServed: ['NL', 'BE', 'FR', 'ES', 'GB'],
    serviceType: item.name,
  };
}

export function faqPageLd(items: { q: string; a: string[] }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a.join(' '),
      },
    })),
  };
}

export function contactPageLd(path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: site.name,
    url: `${site.url}${path}`,
    about: { '@id': `${site.url}/#organization` },
    mainEntity: {
      '@type': 'Organization',
      '@id': `${site.url}/#organization`,
      name: site.name,
      email: site.email,
      telephone: site.phone,
    },
  };
}
