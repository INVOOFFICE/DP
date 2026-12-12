/**
 * Centralized company information for DP Services Contact Center.
 * Single source of truth for contact details, social links and brand metadata.
 */
export const site = {
  name: 'DP Services Contact Center',
  legalName: 'DP Services',
  domain: 'www.dpservices.eu',
  url: 'https://www.dpservices.eu',
  email: 'info@dpservices.eu',
  phone: '+212-664393566',
  phoneHref: 'tel:+212-664393566',
  whatsapp: '00212664393566',
  address: '19 Ave Mohammed V, 90000, Tanger, Maroc',
  addressLink: 'https://maps.app.goo.gl/3S4QskovHQ63AMjm8',
  city: 'Tanger',
  country: 'Maroc',
  foundedYears: 15,
  languages: ['Nederlands', 'Français', 'Español', 'English', 'العربية'],
  socials: {
    linkedin: 'https://www.linkedin.com/company/dp-services',
    facebook: 'https://facebook.com/dpservices.eu',
    instagram: 'https://www.instagram.com/dpservicescontactcenter/',
  },
} as const;

export type Locale = 'nl' | 'fr' | 'es';

export const locales: Locale[] = ['nl', 'fr', 'es'];

export const localeMeta: Record<
  Locale,
  { code: string; lang: string; label: string; hreflang: string }
> = {
  nl: { code: 'nl', lang: 'nl', label: 'Nederlands', hreflang: 'nl' },
  fr: { code: 'fr', lang: 'fr', label: 'Français', hreflang: 'fr' },
  es: { code: 'es', lang: 'es', label: 'Español', hreflang: 'es' },
};
