import type { Locale } from './site';

export type Category = 'inbound' | 'outbound' | 'other';

export interface ServiceContent {
  slug: string;
  title: string;
  short: string;
  intro: string[];
  bullets?: string[];
  sections?: { heading: string; body: string }[];
}

export interface Service {
  id: string;
  category: Category;
  icon: string;
  image?: string;
  lang: Record<Locale, ServiceContent>;
}

export const services: Service[] = [
  // ------------------------- INBOUND -------------------------
  {
    id: 'inbound',
    image: '/images/dp-008-reception-appels.webp',
    category: 'inbound',
    icon: 'phone-incoming',
    lang: {
      nl: {
        slug: 'receptie-dappel',
        title: 'Inbound',
        short: 'Verzekerd van een perfecte afhandeling van al uw inkomend klantcontact.',
        intro: [
          'Wilt u uw inbound klantcontacten zo efficiënt, vriendelijk en doelgericht afgerond hebben? Wij hebben een uitstekende blik en grip op de uitdagingen rondom inbound klantcontact. Wij leiden massaal klantcontact in goede banen. Door onze kosteneffectieve turnkey oplossing profiteert u hiervan optimaal, zonder investeringen vooraf.',
        ],
        sections: [
          {
            heading: 'Klantenservice medewerkers',
            body: 'De ideale klantenservice medewerker is vriendelijk en communicatief vaardig. Hij is moeiteloos in staat om via de juiste vragen door te dringen tot de kernvraag en kan deze vervolgens helder samenvatten. De ideale klantenservice medewerker heeft het als persoonlijke missie om elke klant naar volle tevredenheid te helpen.',
          },
          {
            heading: 'Proces, planning en management',
            body: 'Onze visie van de ideale klantenservice is het op een zo efficiënt en effectief mogelijke manier inzetten van mensen en middelen. Dit vraagt om een systematische planning voor de langere en kortere termijn, aangevuld met dagelijkse bijsturing om de operatie af te stemmen op het aanbod klantcontact.',
          },
          {
            heading: 'Training, coaching en kwaliteit',
            body: 'Wij begrijpen de uitdagingen rondom kwaliteit en maken dit aspect meetbaar. Door middel van bewezen coachingstrategieën sturen wij de kwaliteit op de juiste manier aan en houden die op het gewenste niveau.',
          },
        ],
        bullets: ['Klantenservice', 'Helpdesk', 'Sales'],
      },
      fr: {
        slug: 'reception-dappel',
        title: 'Réception d’appel',
        short: 'Un traitement parfait de tous vos contacts entrants est garanti.',
        intro: [
          'Vous souhaitez que vos appels entrants soient traités de manière efficace, sympathique et ciblée ? Nous avons une vision et une compréhension excellentes des défis liés à la réception d’appels de vos clients. Vous bénéficiez de nos solutions rentables, sans investissements préalables.',
        ],
        sections: [
          {
            heading: 'Employés du service client',
            body: 'L’employé idéal du service client est sympathique et communicatif. Il est capable, en posant les bonnes questions, de dégager la question fondamentale puis de la résumer clairement. Il a pour mission personnelle d’aider chaque client de manière satisfaisante.',
          },
          {
            heading: 'Processus, planification et gestion',
            body: 'Notre vision du service client idéal repose sur un déploiement efficace des personnes et des ressources, avec une planification systématique à court et à long terme.',
          },
          {
            heading: 'Formation, coaching et qualité',
            body: 'Nous comprenons les défis liés à la qualité et rendons cet aspect mesurable, grâce à des stratégies de coaching éprouvées.',
          },
        ],
        bullets: ['Service client', 'Helpdesk', 'Ventes'],
      },
      es: {
        slug: 'recepcion-dappel',
        title: 'Recepción de llamadas',
        short: 'Garantizamos un tratamiento perfecto de todas sus llamadas entrantes.',
        intro: [
          '¿Quiere que sus llamadas entrantes se gestionen de manera eficiente, amable y orientada? Tenemos una excelente visión y control de los retos que rodean la recepción de llamadas. Se beneficia al máximo de nuestras soluciones rentables, sin inversiones previas.',
        ],
        sections: [
          {
            heading: 'Empleados de servicio al cliente',
            body: 'El empleado ideal del servicio al cliente es amable y comunicativo. Es capaz, planteando las preguntas idóneas, de destacar la cuestión fundamental y resumirla con claridad. Tiene la misión personal de ayudar a cada cliente de modo satisfactorio.',
          },
          {
            heading: 'Procesos, planificación y gestión',
            body: 'Nuestra visión del servicio al cliente ideal es el despliegue eficiente de personas y recursos, con una planificación sistemática a corto y largo plazo.',
          },
          {
            heading: 'Formación, coaching y calidad',
            body: 'Entendemos los retos en torno a la calidad y hacemos este aspecto medible, mediante estrategias de coaching probadas.',
          },
        ],
        bullets: ['Servicio al cliente', 'Mesa de ayuda', 'Ventas'],
      },
    },
  },
  {
    id: 'customer-service',
    image: '/images/dp-007-service-client.webp',
    category: 'inbound',
    icon: 'headphones',
    lang: {
      nl: {
        slug: 'klantenservice-uitbesteden',
        title: 'Klantenservice',
        short: 'Optimale afhandeling van uw klantcontact via telefoon, e-mail, chat en social media.',
        intro: [
          'Voor bedrijven die een grote klantengroep bedienen is een optimale klantenservice van groot belang. Klanten zijn gewend geraakt om via verschillende kanalen contact op te nemen met bedrijven. Afhankelijk van de situatie en voorkeur van de klant kan het contact plaatsvinden via telefoon, e-mail, chat of social media.',
          'Bent u op zoek naar een tijdelijke capaciteitsverhoging of een vaste partner in uw klantcontact? In beide gevallen is DP Services Contact Center een geschikte partner voor de optimale afhandeling van uw klantcontact.',
        ],
        bullets: [
          'Snelle en bevredigende afhandeling van klantvragen',
          'Doordachte inrichting van medewerkers en middelen',
          'Optimale balans tussen kwaliteit en kosteneffectiviteit',
          'Structurele kostenreductie door onze nearshore locatie',
        ],
      },
      fr: {
        slug: 'service-client',
        title: 'Service client',
        short: 'Un traitement optimal de vos contacts clients, quel que soit le canal.',
        intro: [
          'Un service client optimal est essentiel pour les entreprises qui servent une large clientèle. Les clients sont habitués à communiquer via plusieurs canaux : téléphone, e-mail, chat et médias sociaux.',
          'Que vous recherchiez une capacité supplémentaire temporaire ou un partenaire fiable, DP Services Contact Center est le partenaire idéal pour un traitement optimal du service client.',
        ],
        bullets: [
          'Traitement rapide et satisfaisant des demandes',
          'Organisation soignée des ressources',
          'Meilleur équilibre et meilleure rentabilité',
          'Réduction de coûts grâce à notre implantation nearshore',
        ],
      },
      es: {
        slug: 'servicio-al-cliente',
        title: 'Servicio al cliente',
        short: 'Un tratamiento óptimo del contacto con sus clientes, por cualquier canal.',
        intro: [
          'Un servicio al cliente óptimo es muy importante para las empresas con un gran número de clientes. Los clientes se acostumbran a contactar con las empresas a través de varios canales: teléfono, correo electrónico, chat y redes sociales.',
          '¿Busca un incremento temporal de capacidad o un socio estable? En ambos casos, DP Services Contact Center es el socio adecuado para el tratamiento óptimo del contacto con el cliente.',
        ],
        bullets: [
          'Tratamiento rápido y satisfactorio de las solicitudes',
          'Organización cuidadosa del personal y los recursos',
          'Mejor equilibrio y rentabilidad',
          'Reducción de costes gracias a nuestra ubicación offshore',
        ],
      },
    },
  },
  {
    id: 'helpdesk',
    image: '/images/dp-014-helpdesk.webp',
    category: 'inbound',
    icon: 'life-buoy',
    lang: {
      nl: {
        slug: 'helpdesk-2',
        title: 'Helpdesk',
        short: 'Facilitaire servicedesk oplossingen gericht op kostenreductie en meertaligheid.',
        intro: [
          'De Servicedesk / Helpdesk is de spil binnen vele IT-afdelingen. Wij voorzien in facilitaire servicedesk oplossingen die gericht zijn op kostenreductie en meertaligheid. Onze oplossing fungeert als de Single Point of Contact die perfect past binnen elke IT-organisatie.',
          'De ideale servicedesk wordt bemand met deskundige medewerkers die door te luisteren, vragen te stellen en samen te vatten moeiteloos de klantvraag helder krijgen. Dit is de eerste aanzet tot een succesvolle afhandeling en een hoge klanttevredenheid.',
        ],
        bullets: [
          'Internet Service Providers 1e/2e lijns support',
          'Werkplekbeheer en remote assistance',
          'Webhosting en VoIP-services',
          'Technische diensten',
        ],
      },
      fr: {
        slug: 'helpdesk',
        title: 'Helpdesk',
        short: 'Des solutions de service desk visant à réduire les coûts et le multilinguisme.',
        intro: [
          'Le service desk / helpdesk est essentiel dans de nombreux départements informatiques. Nous proposons des solutions visant à réduire les coûts et offrant le multilinguisme. Notre solution agit comme un point de contact unique, parfaitement intégré à toute organisation informatique.',
          'Le service desk idéal est composé d’un personnel spécialisé qui écoute, pose des questions et synthétise afin de comprendre clairement la demande du client.',
        ],
        bullets: [
          'Support de 1re/2e ligne pour fournisseurs d’accès',
          'Gestion de postes de travail et assistance à distance',
          'Hébergement web et services VoIP',
          'Services techniques',
        ],
      },
      es: {
        slug: 'mesa-de-ayuda',
        title: 'Mesa de ayuda',
        short: 'Soluciones de service desk orientadas a la reducción de costes y el multilingüismo.',
        intro: [
          'El service desk / mesa de ayuda es la clave en numerosos departamentos informáticos. Proveemos soluciones que tienden a la reducción de costes y ofrecen también pluralidad de lenguas. Nuestra solución actúa como punto de contacto único, perfectamente integrado.',
          'La mesa de ayuda ideal está dotada de personal especializado que, escuchando y planteando cuestiones, recibe claramente la petición del cliente.',
        ],
        bullets: [
          'Soporte de 1ª/2ª línea para proveedores de internet',
          'Gestión de puestos de trabajo y asistencia remota',
          'Alojamiento web y servicios VoIP',
          'Servicios técnicos',
        ],
      },
    },
  },
  {
    id: 'inbound-sales',
    image: '/images/dp-010-televente-entrante.webp',
    category: 'inbound',
    icon: 'trending-up',
    lang: {
      nl: {
        slug: 'telesales-inkomend',
        title: 'Sales (inbound)',
        short: 'Informatie- en verkooplijn met overtuigende medewerkers voor maximale conversie.',
        intro: [
          'Naast outbound sales biedt DP Services Contact Center ook inbound sales. Dit manifesteert zich in de vorm van een informatie- en verkooplijn met desgewenst ruime openingsuren. Onze verkoopgerichte medewerkers beantwoorden op overtuigende wijze de vragen van uw potentiële klanten en behalen vervolgens een maximale conversie.',
          'Inbound telefonische klantenwerving leent zich ook prima voor de responsopvang naar aanleiding van een marketingcampagne. Het verschil met een normale klantenservice zit vooral in het type medewerkers: bij een salesdesk zijn de medewerkers wat assertiever en commerciëler ingericht.',
        ],
        bullets: [
          'Werken met targets voor optimale conversie',
          'Enthousiasme, toewijding, ambitie en drive',
          'Gerichte werving, training en coaching',
        ],
      },
      fr: {
        slug: 'televentes-inbound',
        title: 'Téléventes (inbound)',
        short: 'Ligne d’information et de vente avec des horaires flexibles et une conversion maximale.',
        intro: [
          'En plus des ventes outbound, nous proposons des ventes inbound. Ce service se présente sous la forme d’un service d’information et de vente, avec des horaires flexibles. Nos commerciaux répondent de manière convaincante aux questions de vos clients potentiels et obtiennent une conversion maximale.',
          'La différence avec un service client classique réside dans le type d’employés : dans un service de vente, les employés sont plus affirmés et commerciaux.',
        ],
        bullets: [
          'Travail par objectifs pour une conversion optimale',
          'Enthousiasme, dévouement, ambition et créativité',
          'Recrutement, formation et coaching ciblés',
        ],
      },
      es: {
        slug: 'televentas-entrantes',
        title: 'Televentas (inbound)',
        short: 'Servicio de información y venta con horarios flexibles y máxima conversión.',
        intro: [
          'Además de las ventas outbound, proveemos ventas inbound. Esto se manifiesta en forma de servicio de información y venta, con horarios flexibles. Nuestros empleados contestan de modo convincente a las preguntas de sus clientes potenciales y obtienen una conversión máxima.',
          'La diferencia con un servicio de atención al cliente clásico radica en el tipo de empleados: en un servicio de venta, los empleados son más asertivos y comerciales.',
        ],
        bullets: [
          'Trabajo por objetivos para una conversión óptima',
          'Entusiasmo, fidelidad, ambición y diligencia',
          'Reclutamiento, formación y coaching específicos',
        ],
      },
    },
  },
  // ------------------------- OUTBOUND -------------------------
  {
    id: 'outbound',
    image: '/images/dp-009-emission-appels.webp',
    category: 'outbound',
    icon: 'phone-outgoing',
    lang: {
      nl: {
        slug: 'outbound',
        title: 'Outbound',
        short: 'Jarenlange ervaring in (B2C) en (B2B) outbound klantcontact.',
        intro: [
          'DP Services Contact Center benadert telefonisch zowel consumenten (B2C) als bedrijven (B2B). Dit kan gaan om marktonderzoek, direct sales, het genereren van kansrijke leads, retentie of het maken van salesafspraken.',
          'Wij bieden u een schaalbare oplossing die perfect afgestemd kan worden op uw huidige en toekomstige behoefte. U profiteert daarbij van onze geavanceerde contact center infrastructuur en ervaren personeel — 30% tot 50% goedkoper dan vergelijkbare aanbieders in Nederland of België.',
        ],
        bullets: [
          'Marktonderzoek / tevredenheidsonderzoeken',
          'Direct sales',
          'Leadgeneratie',
          'Retentie en winback',
          'Afspraken maken',
        ],
      },
      fr: {
        slug: 'emission-dappel',
        title: 'Émission d’appel',
        short: 'Une longue expérience en contact client sortant (B2C) et (B2B).',
        intro: [
          'DP Services Contact Center prend contact par téléphone aussi bien avec les consommateurs (B2C) qu’avec les entreprises (B2B) : études de marché, ventes directes, génération de leads, rétention ou prise de rendez-vous.',
          'Nous proposons une solution évolutive, adaptable à vos besoins présents et futurs, avec une infrastructure de pointe et un personnel expérimenté — 30 % à 50 % moins élevé que des fournisseurs similaires.',
        ],
        bullets: [
          'Études de marché / enquêtes de satisfaction',
          'Ventes directes',
          'Génération de leads',
          'Rétention et winback',
          'Prise de rendez-vous',
        ],
      },
      es: {
        slug: 'desvio-de-llamadas',
        title: 'Emisión de llamadas',
        short: 'Amplia experiencia en contacto de cliente saliente (B2C) y (B2B).',
        intro: [
          'DP Services Contact Center toma contacto por teléfono tanto con los consumidores (B2C) como con las empresas (B2B): estudios de mercado, ventas directas, generación de leads, retención o fijación de citas.',
          'Ofrecemos una solución evolutiva que se ajusta a sus necesidades presentes y futuras, con una infraestructura de vanguardia y personal experimentado — un 30 % a 50 % más económico.',
        ],
        bullets: [
          'Estudios de mercado / encuestas de satisfacción',
          'Ventas directas',
          'Generación de leads',
          'Retención y winback',
          'Fijación de citas',
        ],
      },
    },
  },
  {
    id: 'direct-sales',
    image: '/images/dp-011-televente-sortante.webp',
    category: 'outbound',
    icon: 'target',
    lang: {
      nl: {
        slug: 'telesales-uitgaand',
        title: 'Direct sales',
        short: 'Telefonische verkoop met een goede verkoopsfeer, methode en duidelijke targets.',
        intro: [
          'Verschillende redenen kunnen ertoe leiden dat u uw verkoopactiviteiten wilt uitbesteden. Wij zijn daarvoor de aangewezen partner op het gebied van telefonische verkoop. Succesvolle verkoop staat of valt bij een goede verkoopsfeer en verkoopmethode.',
          'DP Services Contact Center is gewend te werken met duidelijke targets, op een uiterst kwalitatieve en correcte wijze. Onze insteek is om uw prospects een positieve beleving van uw merk te geven — dit vraagt om tact, inlevingsvermogen en goed luistervermogen.',
        ],
        bullets: [
          'Preview, progressive en predictive dialing',
          'Rechtsgeldige geluidsopnames',
          'Enthousiasme, ambitie en drive',
        ],
      },
      fr: {
        slug: 'televentes-outbound',
        title: 'Télévente (outbound)',
        short: 'Vente par téléphone avec méthode, ambiance et objectifs clairs.',
        intro: [
          'Diverses raisons peuvent vous conduire à externaliser vos activités de vente, et nous sommes le partenaire idéal pour la vente par téléphone. Le succès des ventes nécessite une méthode et une ambiance de vente optimales.',
          'Nous travaillons avec des objectifs clairs, en adoptant une approche qualitative et correcte, pour procurer à vos prospects une expérience positive de votre marque.',
        ],
        bullets: [
          'Composition préview, progressive et prédictive',
          'Enregistrements d’appels valides',
          'Enthousiasme, ambition et dynamisme',
        ],
      },
      es: {
        slug: 'televentas-salientes',
        title: 'Televentas (outbound)',
        short: 'Venta por teléfono con método, ambiente y objetivos claros.',
        intro: [
          'Varias razones pueden empujarle a externalizar sus actividades de venta, y somos el socio más indicado para la venta por teléfono. El éxito de las ventas se alcanza con un buen método y un buen ambiente de venta.',
          'Trabajamos con objetivos claros, de manera correcta, para dar a sus prospectos una experiencia positiva de su marca: tacto, empatía y capacidad de escucha.',
        ],
        bullets: [
          'Marcación preview, progresiva y predictiva',
          'Grabaciones de llamadas válidas',
          'Entusiasmo, ambición y dinamismo',
        ],
      },
    },
  },
  {
    id: 'appointments',
    image: '/images/dp-013-prise-rendez-vous.webp',
    category: 'outbound',
    icon: 'calendar-check',
    lang: {
      nl: {
        slug: 'het-maken-van-een-afspraak',
        title: 'Afspraken maken',
        short: 'Gekwalificeerde B2B en B2C afspraken voor uw salesteam.',
        intro: [
          'Is uw wens om nieuwe klanten te werven en uw omzet te vergroten? Het maken van gekwalificeerde afspraken is een essentieel element voor de ontwikkeling van uw omzet. DP Services Contact Center weet campagnes aan te sturen en uit te stippelen die passen bij uw behoeften.',
          'Ons team wordt speciaal opgeleid in uw materie, filosofie, producten en diensten, en beschikt over een persoonlijke benadering.',
        ],
        bullets: [
          'Gespecialiseerde telemarketeers in B2B en B2C afspraken',
          'Ontdekking van nieuwe prospects voor uw verkooppersoneel',
          'Omzet verhogen en kosten reduceren',
        ],
      },
      fr: {
        slug: 'prise-de-rendez-vous',
        title: 'Prise de rendez-vous',
        short: 'Des rendez-vous B2B et B2C qualifiés pour votre équipe commerciale.',
        intro: [
          'Votre objectif est d’acquérir de nouveaux clients et d’augmenter votre chiffre d’affaires ? La prise de rendez-vous qualifiés est un élément essentiel pour stimuler votre croissance. DP Services Contact Center gère des campagnes adaptées à vos besoins.',
          'Notre équipe est formée à votre secteur, à votre philosophie et à vos produits, avec une approche personnalisée.',
        ],
        bullets: [
          'Téléacteurs experts en rendez-vous B2B et B2C',
          'Identification de nouveaux prospects',
          'Croissance du chiffre d’affaires et réduction des coûts',
        ],
      },
      es: {
        slug: 'fijar-citas',
        title: 'Fijar citas',
        short: 'Citas B2B y B2C cualificadas para su equipo de ventas.',
        intro: [
          '¿Su deseo es conquistar nuevos clientes e incrementar su cifra de negocio? Fijar citas cualificadas es un elemento imprescindible para el desarrollo de su cifra de negocios. DP Services Contact Center gestiona campañas que se adaptan a sus necesidades.',
          'Nuestro equipo se forma en su oficio, su filosofía y sus productos, con un acercamiento personalizado.',
        ],
        bullets: [
          'Teleoperadores especialistas en citas B2B y B2C',
          'Detección de nuevos prospectos',
          'Incremento de la cifra de negocio y reducción de costes',
        ],
      },
    },
  },
  {
    id: 'lead-generation',
    image: '/images/dp-012-generation-leads.webp',
    category: 'outbound',
    icon: 'filter',
    lang: {
      nl: {
        slug: 'leadgeneratie',
        title: 'Leadgeneratie',
        short: 'Kwalificeer prospects en plan kansrijke afspraken voor uw sales.',
        intro: [
          'Door leadgeneratie uit te besteden aan DP Services Contact Center kan uw salesteam zich optimaal richten op het sluiten van deals. Wij hebben uitstekende ervaring met cold calling in de zakelijke sector. Het doel van leadgeneratie is om prospects te kwalificeren en kansrijke afspraken in te plannen.',
        ],
        bullets: [
          'Actualisering van databases',
          'Validatie en verrijking van informatie',
          'Kwalificatie van contacten',
          'Optimalisering van verwerkingsbestanden',
        ],
      },
      fr: {
        slug: 'generation-des-leads',
        title: 'Génération des leads',
        short: 'Qualifiez vos prospects et planifiez des rendez-vous prometteurs.',
        intro: [
          'En confiant la génération de leads à DP Services Contact Center, votre équipe de vente se concentre sur la conclusion de transactions. Nous possédons une excellente expérience dans la réalisation d’appels à froid. L’objectif est de qualifier les prospects et de planifier des rendez-vous prometteurs.',
        ],
        bullets: [
          'Mise à jour des bases de données',
          'Validation et enrichissement des informations',
          'Qualification des contacts',
          'Optimisation des fichiers de traitement',
        ],
      },
      es: {
        slug: 'generacion-de-leads',
        title: 'Generación de leads',
        short: 'Califique prospectos y planifique citas prometedoras.',
        intro: [
          'Confiando la generación de leads a DP Services Contact Center, su equipo de venta se concentra en la conclusión de transacciones. Tenemos una gran experiencia en llamadas en frío. El objetivo es calificar prospectos y planificar citas prometedoras.',
        ],
        bullets: [
          'Puesta al día de las bases de datos',
          'Validación y enriquecimiento de la información',
          'Calificación de contactos',
          'Optimización de los archivos',
        ],
      },
    },
  },
  {
    id: 'market-research',
    image: '/images/dp-015-etude-marche.webp',
    category: 'outbound',
    icon: 'clipboard-list',
    lang: {
      nl: {
        slug: 'marktstudie',
        title: 'Marktonderzoek',
        short: 'Telefonische enquêtes en (markt)onderzoeken tegen concurrerende tarieven.',
        intro: [
          'Bij telefonisch (markt)onderzoek worden consumenten en/of bedrijven telefonisch benaderd waarbij gedurende het gesprek een enquête wordt afgelegd. De gegevens worden vastgelegd in het systeem en voorzien u van belangrijke kwantitatieve gegevens.',
          'Onze telefonische enquêteurs zijn geselecteerd en getraind op de juiste vaardigheden, met veel aandacht voor formulering, neutraliteit en het niet suggereren.',
        ],
        bullets: [
          'Tevredenheidsonderzoeken',
          'Markt- en opinieonderzoeken',
          'Meten van klanttevredenheid, imago en naamsbekendheid',
        ],
      },
      fr: {
        slug: 'etude-du-marche',
        title: 'Étude de marché',
        short: 'Des enquêtes téléphoniques à des tarifs très compétitifs.',
        intro: [
          'Lors d’une étude de marché téléphonique, les consommateurs et/ou entreprises sont contactés par téléphone et une enquête est réalisée. Les données sont enregistrées dans le système et vous fournissent des données quantitatives importantes.',
          'Nos enquêteurs sont sélectionnés et formés aux compétences requises, avec une attention particulière à la formulation et à la neutralité.',
        ],
        bullets: [
          'Enquêtes de satisfaction',
          'Études de marché et d’opinion',
          'Mesure de la satisfaction client et de la notoriété',
        ],
      },
      es: {
        slug: 'estudio-de-mercado',
        title: 'Estudio de mercado',
        short: 'Encuestas telefónicas a tarifas muy competitivas.',
        intro: [
          'En el estudio de mercado por teléfono, se contacta con consumidores y/o empresas y se realiza una encuesta. Los datos se registran en el sistema y le proporcionan datos cuantitativos importantes.',
          'Nuestros encuestadores están seleccionados y formados, con especial atención a la formulación y la neutralidad.',
        ],
        bullets: [
          'Encuestas de satisfacción',
          'Estudios de mercado y de opinión',
          'Medición de la satisfacción y la notoriedad',
        ],
      },
    },
  },
  {
    id: 'retention',
    image: '/images/dp-016-fidelisation.webp',
    category: 'outbound',
    icon: 'heart-handshake',
    lang: {
      nl: {
        slug: 'retentie',
        title: 'Retentie',
        short: 'Behoud klanten en zet winback-acties in voor opzeggers.',
        intro: [
          'Het werven van nieuwe klanten is 5 tot 9 keer duurder dan het behouden en uitbouwen van bestaande klanten. Klanten zijn bovendien sneller geneigd over te stappen. Telefonische retentie is hierbij vaak een uitstekend middel.',
          'Tijdens het gesprek wordt besproken welke redenen ten grondslag lagen aan de opzegging. Afhankelijk van de situatie doet de agent een interessant aanbod om de klant te behouden. Bij overgestapte klanten is een winback-actie mogelijk.',
        ],
        bullets: [
          'Behoud van opzeggers',
          'Winback-acties voor overgestapte klanten',
          'Analyse en begeleiding van klantproblematiek',
        ],
      },
      fr: {
        slug: 'retention',
        title: 'Rétention',
        short: 'Fidélisez vos clients et lancez des actions de reconquête.',
        intro: [
          'Acquérir de nouveaux clients coûte 5 à 9 fois plus cher que de conserver les clients existants. Les clients sont plus enclins à changer de fournisseur. La rétention téléphonique est souvent un excellent moyen.',
          'Au cours de l’appel, nous discutons des raisons de la résiliation et proposons, selon la situation, une offre intéressante pour conserver le client. Pour les clients partis, une action de reconquête (winback) est possible.',
        ],
        bullets: [
          'Rétention des clients résiliateurs',
          'Actions de reconquête (winback)',
          'Analyse et accompagnement de la problématique client',
        ],
      },
      es: {
        slug: 'retencion',
        title: 'Retención',
        short: 'Retenga a sus clientes y lance acciones de reconquista.',
        intro: [
          'Captar nuevos clientes es de 5 a 9 veces más caro que conservar a los clientes existentes. Los clientes tienden a cambiar de proveedor. La retención telefónica es a menudo un medio excelente.',
          'Durante la llamada se analizan las razones de la baja y, según la situación, se ofrece una propuesta interesante para retener al cliente. Para los clientes que se fueron, es posible una acción de reconquista (winback).',
        ],
        bullets: [
          'Retención de clientes que se dan de baja',
          'Acciones de reconquista (winback)',
          'Análisis y acompañamiento de la problemática del cliente',
        ],
      },
    },
  },
  // ------------------------- OTHER -------------------------
  {
    id: 'other-services',
    image: '/images/dp-027-qualite-de-service.webp',
    category: 'other',
    icon: 'layers',
    lang: {
      nl: {
        slug: 'andere-diensten',
        title: 'Overige diensten',
        short: 'Callcenter- en BPO-oplossingen met 30–50% kostenreductie.',
        intro: [
          'Outsourcing is vandaag de dag een essentieel en strategisch onderdeel van elke bedrijfsvoering geworden. Behalve een interessante kostenreductie brengt het outsourcen van het klantcontact ook andere voordelen met zich mee.',
          'Bedrijven die reeds voor outsource offshoring hebben gekozen, wisten een kostenreductie (naargelang het volume en de duur) tussen de 35% en 60% te behalen — mét behoud van hetzelfde kwaliteits- en denkniveau.',
        ],
        bullets: [
          'Lagere operationele en arbeidskosten',
          'Flexibeler bij- of afschalen',
          'Focus op de eigen core business',
          'Nieuwe markten beter toegankelijk',
          '24/7/365 bereikbare klantenondersteuning',
        ],
      },
      fr: {
        slug: 'autres-services',
        title: 'Autres services',
        short: 'Solutions de centre de contact et de BPO avec 30–50 % de réduction.',
        intro: [
          'L’externalisation est devenue un élément essentiel et stratégique de la gestion d’entreprise. Outre une réduction de coûts intéressante, l’externalisation du contact client apporte d’autres avantages.',
          'Les entreprises ayant opté pour l’externalisation offshore réalisent des réductions de coûts (selon le volume et la durée) entre 35 % et 60 % — avec le même niveau de qualité.',
        ],
        bullets: [
          'Coûts opérationnels et salariaux réduits',
          'Plus de flexibilité pour évoluer',
          'Concentration sur le cœur de métier',
          'Accès plus facile à de nouveaux marchés',
          'Support client disponible 24h/24, 7j/7',
        ],
      },
      es: {
        slug: 'otros-servicios',
        title: 'Otros servicios',
        short: 'Soluciones de centro de contacto y BPO con un 30–50 % de ahorro.',
        intro: [
          'La externalización se ha convertido en un elemento esencial y estratégico de la gestión empresarial. Además de una reducción de costes interesante, externalizar el contacto con el cliente aporta otras ventajas.',
          'Las empresas que ya han optado por la externalización offshore logran reducciones de costes (según el volumen y la duración) de entre el 35 % y el 60 % — con el mismo nivel de calidad.',
        ],
        bullets: [
          'Costes operativos y laborales reducidos',
          'Mayor flexibilidad para escalar',
          'Concentración en el negocio principal',
          'Acceso más fácil a nuevos mercados',
          'Atención al cliente 24/7/365',
        ],
      },
    },
  },
  {
    id: 'email-chat-social',
    image: '/images/dp-018-email-chat-reseaux-sociaux.webp',
    category: 'other',
    icon: 'messages-square',
    lang: {
      nl: {
        slug: 'email-chat-en-social-media-3',
        title: 'E-mail, chat en social media',
        short: 'Live chat- en e-mailondersteuning voor snelle, professionele klantreacties.',
        intro: [
          'Klanten of prospects hebben vragen over uw producten of diensten. Sommigen bellen liever, anderen kiezen voor e-mail, en een derde groep verkiest de chat voor onmiddellijke antwoorden. Een onmiddellijke respons is cruciaal voor de klanttevredenheid.',
          'DP Services Contact Center biedt u een «Live Chat- & E-mail» ondersteuning om uw klanten snel, vriendelijk, adequaat en professioneel te woord te staan.',
        ],
        bullets: [
          'Direct gebruik van beschikbare capaciteit',
          'Hogere klanttevredenheid en verkoop',
          'Reductie van verlaten winkelwagentjes',
        ],
      },
      fr: {
        slug: 'email-chat-en-social-media',
        title: 'E-mail, chat et médias sociaux',
        short: 'Support live chat et e-mail pour des réponses rapides et professionnelles.',
        intro: [
          'Vos clients ou prospects ont des questions sur vos produits ou services. Certains préfèrent appeler, d’autres l’e-mail, et un troisième groupe choisit le chat pour des réponses immédiates. Une réponse immédiate est cruciale pour la satisfaction client.',
          'DP Services Contact Center vous propose un support « Live Chat & E-mail » pour répondre rapidement, aimablement et professionnellement.',
        ],
        bullets: [
          'Utilisation immédiate des capacités disponibles',
          'Satisfaction client et ventes accrues',
          'Réduction des paniers abandonnés',
        ],
      },
      es: {
        slug: 'email-chat-en-social-media-2',
        title: 'E-mail, chat y redes sociales',
        short: 'Soporte de chat en vivo y correo para respuestas rápidas y profesionales.',
        intro: [
          'Sus clientes o prospectos tienen preguntas sobre sus productos o servicios. Algunos prefieren llamar, otros el correo, y un tercer grupo elige el chat para respuestas inmediatas. Una respuesta inmediata es crucial para la satisfacción.',
          'DP Services Contact Center le ofrece soporte « Live Chat y E-mail » para atender a sus clientes de forma rápida, amable y profesional.',
        ],
        bullets: [
          'Uso inmediato de la capacidad disponible',
          'Mayor satisfacción del cliente y ventas',
          'Reducción de carritos abandonados',
        ],
      },
    },
  },
  {
    id: 'data-entry',
    image: '/images/dp-019-saisie-donnees-back-office.webp',
    category: 'other',
    icon: 'database',
    lang: {
      nl: {
        slug: 'data-entry-backoffice',
        title: 'Data-entry & backoffice',
        short: 'Flexibele en winstgevende uitbesteding van uw backoffice en gegevensinvoer.',
        intro: [
          'Bedrijven moeten hun inspanningen concentreren op hun core business om te kunnen concurreren. Outsourcing wordt daarom beschouwd als een flexibele en winstgevende oplossing in vergelijking met het intern beheren van taken die niet tot de kernactiviteit behoren. De backoffice is één van de meest uitbestede diensten.',
          'Data-entry: elk bedrijf moet gegevensinvoer-taken uitvoeren die noodzakelijk of zelfs essentieel zijn voor de dagelijkse bedrijfsvoering. Bij grote volumes nemen deze taken veel tijd in beslag.',
        ],
        bullets: [
          'Kostenreductie en personeelsbesparing',
          'Meer ruimte voor de hoofdactiviteiten',
          'Professioneel beheer van grote datavolumes',
        ],
      },
      fr: {
        slug: 'data-entry-backoffice-2',
        title: 'Data-entry & back-office',
        short: 'Externalisation flexible et rentable de votre back-office et saisie de données.',
        intro: [
          'Les entreprises doivent concentrer leurs efforts sur leur cœur de métier pour rester compétitives. L’externalisation est une solution flexible et rentable par rapport à la gestion interne des tâches non essentielles. Le back-office est l’un des services les plus externalisés.',
          'Data-entry : chaque entreprise doit effectuer des tâches de saisie de données essentielles à la gestion quotidienne. À grand volume, ces tâches prennent beaucoup de temps.',
        ],
        bullets: [
          'Réduction des coûts et des effectifs',
          'Plus de place pour les activités principales',
          'Gestion professionnelle de grands volumes de données',
        ],
      },
      es: {
        slug: 'enriquecimiento-de-datos',
        title: 'Enriquecimiento de datos',
        short: 'Externalización flexible y rentable de su back-office y entrada de datos.',
        intro: [
          'Las empresas deben concentrar sus esfuerzos en su negocio principal para competir. La externalización se considera una solución flexible y rentable frente a la gestión interna de tareas no esenciales. El back-office es uno de los servicios más externalizados.',
          'Entrada de datos: cada empresa debe realizar tareas de entrada de datos esenciales para la gestión diaria. En grandes volúmenes, estas tareas consumen mucho tiempo.',
        ],
        bullets: [
          'Reducción de costes y de personal',
          'Más espacio para las actividades principales',
          'Gestión profesional de grandes volúmenes de datos',
        ],
      },
    },
  },
  {
    id: 'personal-assistant',
    image: '/images/dp-017-assistant-personnel.webp',
    category: 'other',
    icon: 'briefcase',
    lang: {
      nl: {
        slug: 'persoonlijke-assistent',
        title: 'Persoonlijke assistent',
        short: 'Een continue beschikbare telefoniste aangepast aan uw behoeften.',
        intro: [
          'Het runnen van een bedrijf is een grote verantwoordelijkheid. U dient klanten tevreden te houden, nieuwe klanten te werven, contact te onderhouden en de boekhouding op orde te houden. Heeft u een administratief medewerkster of telefoniste nodig om uw inkomende oproepen te beheren?',
          'DP Services Contact Center biedt u professionele administratieve en telefonische ondersteuning, terwijl u zorgeloos op uw core business kunt blijven focussen. U behoudt realtime inzicht in wie er contact opneemt.',
        ],
        bullets: [
          'Continue beschikbare telefoniste',
          'Realtime inzicht in contacten en acties',
          'Eerste indruk van uw bedrijf professioneel verzorgd',
        ],
      },
      fr: {
        slug: 'assistant-personnel',
        title: 'Assistant personnel',
        short: 'Une standardiste disponible en continu, adaptée à vos besoins.',
        intro: [
          'Diriger une entreprise est une grande responsabilité. Vous devez satisfaire vos clients, en conquérir de nouveaux et garder la comptabilité à jour. Avez-vous besoin d’une assistante administrative ou d’une standardiste pour gérer vos appels entrants ?',
          'DP Services Contact Center vous offre un support administratif et téléphonique professionnel, pendant que vous vous concentrez sur votre cœur de métier, avec un suivi en temps réel.',
        ],
        bullets: [
          'Standardiste disponible en continu',
          'Suivi en temps réel des contacts',
          'Première impression professionnelle de votre entreprise',
        ],
      },
      es: {
        slug: 'asistente-personal',
        title: 'Asistente personal',
        short: 'Una telefonista disponible en continuo, adaptada a sus necesidades.',
        intro: [
          'Dirigir una empresa es una gran responsabilidad. Debe mantener a sus clientes satisfechos, captar nuevos y mantener la contabilidad al día. ¿Necesita una asistente administrativa o una telefonista para gestionar sus llamadas entrantes?',
          'DP Services Contact Center le ofrece soporte administrativo y telefónico profesional, mientras usted se concentra en su negocio principal, con seguimiento en tiempo real.',
        ],
        bullets: [
          'Telefonista disponible en continuo',
          'Seguimiento en tiempo real de los contactos',
          'Primera impresión profesional de su empresa',
        ],
      },
    },
  },
  {
    id: 'debt-collection',
    image: '/images/dp-021-relance-debiteurs.webp',
    category: 'other',
    icon: 'banknote',
    lang: {
      nl: {
        slug: 'call-the-debiters-2',
        title: 'Debiteuren nabellen',
        short: 'Telefonische opvolging die betalingen van openstaande facturen versnelt.',
        intro: [
          'Op de incassoafdeling is het onze rol om achterstallige rekeningen te traceren, debiteuren te identificeren en telefonisch contact met hen op te nemen om hen aan te moedigen hun schulden af te lossen via een effectief afbetalingsplan.',
          'DP Services Contact Center neemt uw onbetaalde incassocampagnes met uw zakelijke of particuliere klanten uit handen, zodat er volledig aan uw wensen op het gebied van incassoservice wordt voldaan.',
        ],
        bullets: [
          'Inventariseren van de reden van achterstallige betalingen',
          'Financiële mogelijkheden in kaart brengen',
          'Effectieve afbetalingsplannen afspreken',
        ],
      },
      fr: {
        slug: 'appeler-les-debiteurs',
        title: 'Appeler les débiteurs',
        short: 'Un suivi téléphonique qui accélère le paiement des factures impayées.',
        intro: [
          'Au sein du service de recouvrement, notre rôle est de tracer les factures impayées, d’identifier les débiteurs et de les contacter par téléphone afin de les encourager à régler leurs dettes via un plan de remboursement efficace.',
          'DP Services Contact Center prend en charge vos campagnes de recouvrement impayées, avec vos clients professionnels ou particuliers.',
        ],
        bullets: [
          'Identifier la raison des retards de paiement',
          'Évaluer les possibilités financières',
          'Convenir de plans de remboursement efficaces',
        ],
      },
      es: {
        slug: 'call-the-debiters',
        title: 'Llamar a los deudores',
        short: 'Un seguimiento telefónico que acelera el pago de facturas pendientes.',
        intro: [
          'En el departamento de cobros, nuestro papel es localizar las facturas pendientes, identificar a los deudores y contactarles por teléfono para animarles a saldar sus deudas mediante un plan de pago eficaz.',
          'DP Services Contact Center se encarga de sus campañas de cobro impagadas, con clientes profesionales o particulares.',
        ],
        bullets: [
          'Identificar el motivo de los retrasos de pago',
          'Evaluar las posibilidades financieras',
          'Acordar planes de pago eficaces',
        ],
      },
    },
  },
  {
    id: 'data-enrichment',
    image: '/images/dp-020-moderation-donnees.webp',
    category: 'other',
    icon: 'sparkles',
    lang: {
      nl: {
        slug: 'data-moderatie-verrijking',
        title: 'Dataverrijking',
        short: 'Verrijk uw databases voor maximale exploitatie en betere beslissingen.',
        intro: [
          'Moderne bedrijven vertrouwen op gegevens om weloverwogen beslissingen te nemen. Het bezitten van de juiste gegevens is essentieel: deze geven inzicht in persoonlijke informatie van klanten, hun voorkeuren en demografische gegevens.',
          'Onze taak bestaat uit het vervangen van verouderde gegevens door recente en juiste informatie, en het verder aanvullen van uw bestand met extra informatie.',
        ],
        bullets: [
          'Telefoonnummer, adres en woonplaats',
          'Postcode en e-mailadres',
          'Vervanging van verouderde gegevens',
        ],
      },
      fr: {
        slug: 'moderation-enrichissement-des-donnees-2',
        title: 'Modération / enrichissement des données',
        short: 'Enrichissez vos bases de données pour une exploitation maximale.',
        intro: [
          'Les entreprises modernes s’appuient sur les données pour prendre des décisions éclairées. Posséder les bonnes données est essentiel : elles donnent un aperçu des informations personnelles des clients et de leurs préférences.',
          'Notre tâche consiste à remplacer les données obsolètes par des informations récentes et correctes, et à compléter votre fichier avec des informations supplémentaires.',
        ],
        bullets: [
          'Numéro de téléphone, adresse et localité',
          'Code postal et adresse e-mail',
          'Remplacement des données obsolètes',
        ],
      },
      es: {
        slug: 'moderacion-enriquecimiento-de-datos',
        title: 'Moderación / enriquecimiento de datos',
        short: 'Enriquezca sus bases de datos para una explotación máxima.',
        intro: [
          'Las empresas modernas confían en los datos para tomar decisiones informadas. Poseer los datos correctos es esencial: dan una idea de la información personal de los clientes y sus preferencias.',
          'Nuestra tarea consiste en sustituir los datos obsoletos por información reciente y correcta, y completar su archivo con información adicional.',
        ],
        bullets: [
          'Número de teléfono, dirección y localidad',
          'Código postal y correo electrónico',
          'Sustitución de datos obsoletos',
        ],
      },
    },
  },
];

export function getService(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}

export function getServicesByCategory(category: Category): Service[] {
  return services.filter((s) => s.category === category);
}

export function getServiceSlugs(locale: Locale): string[] {
  return services.map((s) => s.lang[locale].slug);
}

export function getServiceBySlug(locale: Locale, slug: string): Service | undefined {
  return services.find((s) => s.lang[locale].slug === slug);
}

export function servicePath(locale: Locale, service: Service): string {
  const slug = service.lang[locale].slug;
  return locale === 'nl' ? `/${slug}/` : `/${locale}/${slug}/`;
}

export function serviceAlternates(service: Service): Record<Locale, string> {
  return {
    nl: `/${service.lang.nl.slug}/`,
    fr: `/fr/${service.lang.fr.slug}/`,
    es: `/es/${service.lang.es.slug}/`,
  };
}

export const categoryLabels: Record<Locale, Record<Category, string>> = {
  nl: { inbound: 'Inbound', outbound: 'Outbound', other: 'Overige diensten' },
  fr: { inbound: 'Réception d’appel', outbound: 'Émission d’appel', other: 'Autres services' },
  es: { inbound: 'Recepción de llamadas', outbound: 'Emisión de llamadas', other: 'Otros servicios' },
};
