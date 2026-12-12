import type { Locale } from './site';

export interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
}

const prefix = (locale: Locale, href: string) =>
  locale === 'nl' ? href : `/${locale}${href}`;

const home = (locale: Locale) => (locale === 'nl' ? '/' : `/${locale}/`);

export function buildNav(locale: Locale): NavItem[] {
  const p = (href: string) => prefix(locale, href);

  const services: Record<Locale, NavItem> = {
    nl: {
      label: 'Diensten',
      href: p('/diensten/'),
      children: [
        {
          label: 'Inbound',
          href: p('/receptie-dappel/'),
          children: [
            { label: 'Klantenservice medewerker', href: p('/klantenservice-uitbesteden/') },
            { label: 'Helpdesk', href: p('/helpdesk-2/') },
            { label: 'Sales', href: p('/telesales-inkomend/') },
          ],
        },
        {
          label: 'Outbound',
          href: p('/outbound/'),
          children: [
            { label: 'Direct sales', href: p('/telesales-uitgaand/') },
            { label: 'Afspraken maken', href: p('/het-maken-van-een-afspraak/') },
            { label: 'Leadgeneratie', href: p('/leadgeneratie/') },
            { label: 'Marktonderzoek', href: p('/marktstudie/') },
            { label: 'Retentie', href: p('/retentie/') },
          ],
        },
        {
          label: 'Overige diensten',
          href: p('/andere-diensten/'),
          children: [
            { label: 'E-mail, chat & social media', href: p('/email-chat-en-social-media-3/') },
            { label: 'Data-entry & backoffice', href: p('/data-entry-backoffice/') },
            { label: 'Persoonlijke assistent', href: p('/persoonlijke-assistent/') },
            { label: 'Debiteuren nabellen', href: p('/call-the-debiters-2/') },
            { label: 'Dataverrijking', href: p('/data-moderatie-verrijking/') },
          ],
        },
      ],
    },
    fr: {
      label: 'Services',
      href: p('/services/'),
      children: [
        {
          label: 'Réception d’appel',
          href: p('/reception-dappel/'),
          children: [
            { label: 'Service client', href: p('/service-client/') },
            { label: 'Helpdesk', href: p('/helpdesk/') },
            { label: 'Téléventes (inbound)', href: p('/televentes-inbound/') },
          ],
        },
        {
          label: 'Émission d’appel',
          href: p('/emission-dappel/'),
          children: [
            { label: 'Télévente (outbound)', href: p('/televentes-outbound/') },
            { label: 'Prise de rendez-vous', href: p('/prise-de-rendez-vous/') },
            { label: 'Génération des leads', href: p('/generation-des-leads/') },
            { label: 'Étude de marché', href: p('/etude-du-marche/') },
            { label: 'Rétention', href: p('/retention/') },
          ],
        },
        {
          label: 'Autres services',
          href: p('/autres-services/'),
          children: [
            { label: 'E-mail, chat & médias sociaux', href: p('/email-chat-en-social-media/') },
            { label: 'Data-entry & back-office', href: p('/data-entry-backoffice-2/') },
            { label: 'Assistant personnel', href: p('/assistant-personnel/') },
            { label: 'Appeler les débiteurs', href: p('/appeler-les-debiteurs/') },
            { label: 'Modération / enrichissement', href: p('/moderation-enrichissement-des-donnees-2/') },
          ],
        },
      ],
    },
    es: {
      label: 'Servicios',
      href: p('/servicios/'),
      children: [
        {
          label: 'Recepción de llamadas',
          href: p('/recepcion-dappel/'),
          children: [
            { label: 'Servicio al cliente', href: p('/servicio-al-cliente/') },
            { label: 'Mesa de ayuda', href: p('/mesa-de-ayuda/') },
            { label: 'Televentas (inbound)', href: p('/televentas-entrantes/') },
          ],
        },
        {
          label: 'Emisión de llamadas',
          href: p('/desvio-de-llamadas/'),
          children: [
            { label: 'Televentas (outbound)', href: p('/televentas-salientes/') },
            { label: 'Fijar citas', href: p('/fijar-citas/') },
            { label: 'Generación de leads', href: p('/generacion-de-leads/') },
            { label: 'Estudio de mercado', href: p('/estudio-de-mercado/') },
            { label: 'Retención', href: p('/retencion/') },
          ],
        },
        {
          label: 'Otros servicios',
          href: p('/otros-servicios/'),
          children: [
            { label: 'E-mail, chat y redes sociales', href: p('/email-chat-en-social-media-2/') },
            { label: 'Enriquecimiento de datos', href: p('/enriquecimiento-de-datos/') },
            { label: 'Asistente personal', href: p('/asistente-personal/') },
            { label: 'Llamar a los deudores', href: p('/call-the-debiters/') },
            { label: 'Moderación / enriquecimiento', href: p('/moderacion-enriquecimiento-de-datos/') },
          ],
        },
      ],
    },
  };

  const about: Record<Locale, NavItem> = {
    nl: {
      label: 'Over ons',
      href: p('/over/'),
      children: [
        { label: 'Onze mensen', href: p('/onze-medewerkers/') },
        { label: 'Onze middelen', href: p('/onze-middelen/') },
        { label: 'Onze aanpak', href: p('/onze-aanpak/') },
        { label: 'Offshore outsourcing', href: p('/outsourcing-2-2-3/') },
      ],
    },
    fr: {
      label: 'À propos',
      href: p('/a-propos/'),
      children: [
        { label: 'Notre personnel', href: p('/notre-personnel/') },
        { label: 'Nos ressources', href: p('/notre-ressources/') },
        { label: 'Notre approche', href: p('/notre-approche/') },
        { label: 'Outsourcing', href: p('/outsourcing-2-2/') },
      ],
    },
    es: {
      label: 'Nosotros',
      href: p('/a-proposito-de-nosotros/'),
      children: [
        { label: 'Nuestro personal', href: p('/nuestro-personal/') },
        { label: 'Nuestros recursos', href: p('/nuestros-recursos/') },
        { label: 'Nuestro enfoque', href: p('/nuestro-enfoque/') },
        { label: 'Outsourcing', href: p('/outsourcing-2-2-2/') },
      ],
    },
  };

  const contactHref = locale === 'nl' ? '/contact-ons/' : locale === 'fr' ? '/fr/contact/' : '/es/contactenos/';

  const base: NavItem[] = [
    { label: homeLabel(locale), href: home(locale) },
    about[locale],
    services[locale],
  ];

  if (locale === 'nl') {
    base.push({ label: 'Callcenter', href: p('/vacatures-callcenter/') });
  }
  base.push({ label: contactLabel(locale), href: contactHref });

  return base;
}

function homeLabel(locale: Locale): string {
  return { nl: 'Home', fr: 'Accueil', es: 'Inicio' }[locale];
}

function contactLabel(locale: Locale): string {
  return { nl: 'Contact', fr: 'Contact', es: 'Contacto' }[locale];
}
