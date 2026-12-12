import type { Locale } from './site';

interface L {
  nl: string;
  fr: string;
  es: string;
}

interface Block {
  heading?: string;
  body: string;
}

export interface PageContent {
  title: L;
  intro: L;
  body: L[];
  blocks?: Block[];
  phases?: { heading: L; body: L }[];
}

export const aboutPage = {
  title: { nl: 'Over ons', fr: 'À propos de nous', es: 'Acerca de nosotros' },
  heading: { nl: 'Over ons', fr: 'A propos de nous', es: 'Acerca de nosotros' },
  intro: {
    nl: 'DP Services Contact Center is een dynamische organisatie met een proactieve en professionele aanpak.',
    fr: 'DP Services Contact Center est une organisation dynamique utilisant une approche proactive et professionnelle.',
    es: 'DP Services Contact Center es una organización dinámica con un enfoque proactivo y profesional.',
  },
  body: {
    nl: [
      'We leven in een wereld waarin fysieke grenzen door technologie steeds minder bepalend zijn. Met zijn offshore callcenter gevestigd in Marokko heeft DP Services Contact Center zich ten doel gesteld om een erkend leider te worden in het aanbieden van kwalitatief klantcontact. DP Services Contact Center staat hierin voorop met een professioneel aanbod van outsourcing en multi language services.',
      'Met DP Services Contact Center heeft u een ervaren partij aan uw zijde die deskundig is in het inrichten en aansturen van kosteneffectieve offshore callcenter outsourcing operations.',
      'Vanuit het bruisende Tanger, Marokko, bieden wij concrete services. Onze offshore/nearshore locatie zorgt voor stevige kostenreducties voor opdrachtgevers in Nederland, België, Frankrijk, Engeland en Spanje. Ons Nederlandstalig personeel, geworven uit Nederland en België, waarborgt niet alleen taalvermogen maar ook diepgaande kennis van de Nederlandse en Vlaamse belevingswereld.',
    ],
    fr: [
      'Nous vivons dans un monde où les frontières physiques sont de plus en plus déterminées par la technologie. Avec son centre d’appel implanté au Maroc, DP Services Contact Center s’est fixé l’objectif de devenir un acteur reconnu en offrant des services de contact client de qualité, ouvrant ainsi la voie à une offre professionnelle de services d’externalisation et de multilinguisme.',
      'Avec DP Services Contact Center, vous avez un collaborateur expérimenté à vos côtés, expert dans la mise en place et la gestion d’opérations d’externalisation rentables.',
      'Plus concrètement, nous proposons des solutions de contact client pertinentes à partir de notre centre d’appel au Maroc. Grâce à notre implantation offshore/nearshore, nous offrons à nos clients des réductions de coûts significatives. Nous garantissons non seulement les compétences linguistiques de nos employés, mais aussi leur connaissance et leur compréhension de la perception dans les pays francophones, les Pays-Bas et la Flandre.',
    ],
    es: [
      'Vivimos en un mundo donde las fronteras físicas son cada vez menos determinantes gracias a la tecnología. Con su centro de llamadas offshore ubicado en Marruecos, DP Services Contact Center se ha propuesto convertirse en un líder reconocido en la oferta de servicios de contacto con el cliente de calidad, con una oferta profesional de externalización y servicios multilingües.',
      'Con DP Services Contact Center, tiene un socio experimentado a su lado, especializado en la configuración y gestión de operaciones rentables de externalización de centros de llamadas offshore.',
      'Desde la vibrante Tánger, en Marruecos, ofrecemos servicios concretos. Nuestra ubicación offshore/nearshore garantiza importantes reducciones de costes para los clientes en los Países Bajos, Bélgica, Francia, Inglaterra y España. Nuestro personal de habla neerlandesa garantiza no solo la capacidad lingüística, sino también un conocimiento profundo del mundo neerlandés y flamenco.',
    ],
  },
};

export const approachPage = {
  title: { nl: 'Onze aanpak', fr: 'Notre approche', es: 'Nuestro enfoque' },
  heading: { nl: 'Onze aanpak', fr: 'Notre approche', es: 'Nuestro enfoque' },
  intro: {
    nl: 'Bij DP Services Contact Center bent u verzekerd van een professionele aanpak. Voordat de activiteiten beginnen wordt er eerst door onze afdeling Business Development met u gezamenlijk een doelgericht plan van aanpak uitgewerkt waarin alle aspecten gedetailleerd worden uitgewerkt.',
    fr: 'Chez DP Services Contact Center, vous bénéficiez d’une approche professionnelle garantie. Avant le démarrage des activités, notre département de développement des affaires travaillera en étroite collaboration avec vous pour élaborer un plan initial détaillé.',
    es: 'En DP Services Contact Center siempre optamos por lo profesional. Antes de que las actividades comiencen, se elabora conjuntamente con ustedes un primer plan detallado.',
  },
  body: {
    nl: [
      'Na accordering volgt per afgesproken datum de implementatie van het plan. Vanaf het startmoment van de operationele activiteiten wordt de verantwoordelijkheid overgedragen aan een projectmanager. Verschillende KPI’s die in samenspraak met u zijn geselecteerd worden op periodieke basis gerapporteerd.',
    ],
    fr: [
      'Une fois le plan approuvé, la mise en œuvre débutera à la date convenue. Dès le lancement des activités opérationnelles, la responsabilité sera transférée à un chef de projet. Des indicateurs clés de performance, sélectionnés en concertation avec vous, seront régulièrement rapportés.',
    ],
    es: [
      'Tras la aprobación, la puesta en funcionamiento se realiza en la fecha convenida. Desde el inicio de la actividad, la responsabilidad se transmitirá a un manager de proyecto. Les reportaremos periódicamente los resultados de todos los indicadores de prestación.',
    ],
  },
  phases: [
    {
      heading: { nl: '1. Offertefase — Onshore', fr: '1. Appels d’offres — Onshore', es: '1. Fase de oferta — Onshore' },
      body: {
        nl: 'De gehele offertefase vindt onshore plaats, in Nederland. Wij geven u vrijblijvend advies, inventariseren en analyseren uw behoeften en formuleren een helder aanbod met veel aandacht voor de strategische afstemming.',
        fr: 'La phase d’appel d’offres est sans engagement. Nous analysons vos besoins et formulons une offre claire, avec une attention particulière à l’alignement stratégique.',
        es: 'La fase de oferta se realiza onshore, sin compromiso. Analizamos sus necesidades y formulamos una oferta clara, con atención al alineamiento estratégico.',
      },
    },
    {
      heading: { nl: '2. Implementatiefase — Onshore & Offshore', fr: '2. Phase d’implémentation — Onshore & Offshore', es: '2. Fase de implementación — Onshore y Offshore' },
      body: {
        nl: 'Na opdrachtbevestiging volgt de implementatiefase, gekenmerkt door transitie (overdracht van kennis en afstemming van processen en systemen) en operationele inrichting (systemen, personeel en werkinstructies).',
        fr: 'Après confirmation, la phase d’implémentation débute, marquée par la transition (transfert de connaissances) et la conception opérationnelle (systèmes, personnel et instructions de travail).',
        es: 'Tras la confirmación, comienza la fase de implementación, caracterizada por la transición (transferencia de conocimientos) y el diseño operativo (sistemas, personal e instrucciones de trabajo).',
      },
    },
    {
      heading: { nl: '3. Operationele fase — Offshore', fr: '3. Phase opérationnelle — Offshore', es: '3. Fase operativa — Offshore' },
      body: {
        nl: 'Op de afgesproken datum begint het project. De projectmanager is uw aanspreekpunt. Deze fase rust op teamleiding en supervisie, traffic control, kwaliteits-, performance- en kennismanagement, workforce management en training & coaching.',
        fr: 'Le projet commence à la date convenue. Le chef de projet est votre interlocuteur. Cette phase repose sur la direction d’équipe, le contrôle du trafic, la gestion de la qualité, des performances et des connaissances, le workforce management et la formation.',
        es: 'El proyecto comienza en la fecha acordada. El manager de proyecto es su interlocutor. Esta fase se apoya en la dirección de equipos, el control del tráfico, la gestión de calidad, rendimiento y conocimiento, y la formación.',
      },
    },
    {
      heading: { nl: '4. Evaluatiefase — Onshore & Offshore', fr: '4. Phase d’évaluation — Onshore & Offshore', es: '4. Fase de evaluación — Onshore y Offshore' },
      body: {
        nl: 'Gedurende de operationele fase wordt constant geëvalueerd en gebenchmarkt om bij te sturen waar nodig is en naar beter te streven.',
        fr: 'Durant la phase opérationnelle, nous évaluons et comparons en permanence afin d’ajuster et de toujours viser mieux.',
        es: 'Durante la fase operativa, evaluamos y comparamos constantemente para ajustar y aspirar siempre a mejorar.',
      },
    },
  ],
};

export const personnelPage = {
  title: { nl: 'Onze medewerkers', fr: 'Notre personnel', es: 'Nuestro personal' },
  heading: { nl: 'Onze medewerkers', fr: 'Notre personnel', es: 'Nuestro personal' },
  lead: {
    nl: 'Call center business… is people business',
    fr: 'Call center business… is people business',
    es: 'Call center business… is people business',
  },
  intro: {
    nl: 'Wij stellen alles in het werk om de beste medewerkers met de vereiste vaardigheden aan te werven.',
    fr: 'Nous mettons tout en œuvre pour recruter les meilleurs employés possédant les compétences requises.',
    es: 'Ponemos todo en marcha para reclutar a los mejores empleados con las competencias requeridas.',
  },
  body: {
    nl: [
      'Steeds meer bedrijven erkennen de essentie van kwaliteit in klantcontact. Kwaliteit en performance staan bij DP Services Contact Center daarom hoog in het vaandel. Het verschil in klantcontact wordt gemaakt door mensen — daarom investeren wij in opleidings- en ontwikkelmogelijkheden.',
      'De medewerkers van ons offshore Nederlandstalige callcenter te Marokko werven we direct uit Nederland of Vlaanderen. Ons wervingsbeleid richt zich op mensen met ruime ervaring binnen de callcenterbranche in Nederland, zodat taal, kwaliteit, cultuurkennis en belevingsvermogen altijd gewaarborgd zijn.',
      'DP Services Contact Center kent een open en professionele werksfeer. Onze medewerkers stellen zich proactief, flexibel en oplossingsgericht op, altijd met enthousiasme en vriendelijkheid.',
    ],
    fr: [
      'De plus en plus d’entreprises reconnaissent l’importance de la qualité dans le contact client. La qualité et la performance sont donc les plus grandes priorités chez DP Services Contact Center. La différence dans le contact client est faite par le personnel — c’est pourquoi nous investissons dans la formation et le développement.',
      'Notre politique de recrutement est conçue pour sélectionner des personnes ayant une vaste expérience dans les centres d’appels. Nous garantissons ainsi la maîtrise de la langue, un niveau élevé de qualité, ainsi qu’une compréhension culturelle.',
      'DP Services Contact Center propose un environnement de travail ouvert et professionnel. Nos employés adoptent une attitude proactive, flexible et axée sur les solutions.',
    ],
    es: [
      'Cada vez más empresas reconocen la importancia de la calidad en el contacto con el cliente. En DP Services Contact Center, la calidad y el rendimiento son prioridades fundamentales. La diferencia la hacen las personas — por eso invertimos en formación y desarrollo.',
      'Nuestra política de contratación se centra en seleccionar personas con amplia experiencia en el sector de centros de llamadas. Así garantizamos el nivel de idioma, la calidad, el conocimiento cultural y la capacidad de percepción.',
      'DP Services Contact Center proporciona un entorno de trabajo abierto y profesional. Nuestros empleados adoptan una actitud proactiva, flexible y orientada a las soluciones.',
    ],
  },
};

export const resourcesPage = {
  title: { nl: 'Onze middelen', fr: 'Nos ressources', es: 'Nuestros recursos' },
  heading: { nl: 'Onze middelen', fr: 'Nos ressources', es: 'Nuestros recursos' },
  intro: {
    nl: 'DP Services Contact Center beschikt over een volledig uitgerust callcenter op offshore locatie in Tanger, Marokko: een state-of-the-art multichannel inbound en outbound omgeving.',
    fr: 'DP Services Contact Center dispose d’un centre d’appel entièrement équipé dans son implantation offshore au Maroc : un environnement de pointe pour les communications multicanal.',
    es: 'DP Services Contact Center dispone de un centro de llamadas totalmente equipado en su implantación offshore en Marruecos: un entorno multicanal de última generación.',
  },
  body: {
    nl: [
      'Wij onderkennen het belang van een gestroomlijnde en consistente dienstverlening en investeren daarom continu in technische middelen. Marokko heeft een volwassen telecom-infrastructuur, geheel gebaseerd op glasvezel (ruim 9000 km bekabeling) en acht onderzeese backbone-verbindingen.',
      'DP Services Contact Center beschikt op locatie over een modern kantoor met ICT-apparatuur van o.a. Dell en Cisco. Alle dataverkeer verloopt via leased lines (glasvezel) en kan middels VPN 128-bits encryptie versleuteld worden van en naar Nederland. Kritische systemen zijn ondergebracht in verschillende datacenters in Nederland.',
    ],
    fr: [
      'Le Maroc dispose d’une infrastructure de télécommunication complète avec un réseau national entièrement basé sur la fibre optique (plus de 9000 km de câblage) et huit connexions de troncs sous-marins.',
      'DP Services Contact Center dispose d’un bureau moderne avec du matériel informatique Dell et Cisco. Tout le trafic de données passe par des lignes louées (fibre optique) et peut être chiffré par VPN. Les systèmes critiques sont hébergés dans différents centres de données.',
    ],
    es: [
      'Marruecos dispone de una infraestructura de telecomunicaciones con una red nacional totalmente basada en la fibra óptica (más de 9.000 km de cableado) y ocho conexiones submarinas.',
      'DP Services Contact Center dispone de una oficina moderna con equipos informáticos Dell y Cisco. Todo el tráfico de datos pasa por líneas dedicadas (fibra óptica) y puede cifrarse mediante VPN. Los sistemas críticos se alojan en diferentes centros de datos.',
    ],
  },
};

export const outsourcingPage = {
  title: { nl: 'Uitbesteden', fr: 'Outsourcing', es: 'Outsourcing' },
  heading: { nl: 'Outsourcing', fr: 'Outsourcing', es: 'Outsourcing' },
  intro: {
    nl: 'Business Process Outsourcing is de overdracht van non-core activiteiten aan externe leveranciers.',
    fr: 'L’Outsourcing des Processus d’Affaires (BPO) est le transfert des activités non essentielles vers des sous-traitants externes.',
    es: 'El Outsourcing de los Procesos de Negocios (BPO) es la transferencia de actividades no esenciales hacia subcontratistas externos.',
  },
  blocks: [
    {
      heading: {
        nl: 'Wat is outsourcing?',
        fr: 'Qu’est-ce que l’outsourcing ?',
        es: '¿Qué es outsourcing?',
      },
      body: {
        nl: 'Business Process Outsourcing is de overdracht van non-core activiteiten aan externe leveranciers. Het resultaat: kostenreductie, verbetering van de informatiestromen, eenvoudiger beheer van processen en technologie en meer tijd voor het topmanagement. Door offshore outsourcing kunnen operationele kosten onder controle worden gebracht en sterk verlaagd worden.',
        fr: 'L’outsourcing des processus d’affaires est le transfert des activités non essentielles vers des sous-traitants externes, entraînant la réduction de coûts, l’amélioration des flux d’information et la facilité de gestion. Grâce à l’externalisation offshore, les coûts opérationnels sont maîtrisés et considérablement réduits.',
        es: 'El outsourcing de los procesos de negocio es la transferencia de actividades no esenciales hacia subcontratistas externos, con reducción de costes, mejora de los flujos de información y facilidad de gestión. A través del offshore outsourcing, los costes operativos están controlados y considerablemente reducidos.',
      },
    },
    {
      heading: {
        nl: 'Nearshore',
        fr: 'Nearshore',
        es: 'Nearshore',
      },
      body: {
        nl: 'Wanneer een offshore bestemming geografisch nabij ligt, wordt er ook gesproken over nearshore outsourcing. Vanuit Nederlands oogpunt worden bestemmingen in Oost-Europa en het Middellandse Zeegebied gezien als nearshoring.',
        fr: 'Quand une destination offshore est géographiquement proche, on parle de nearshore outsourcing.',
        es: 'Cuando un destino offshore está geográficamente próximo, se habla también de nearshore outsourcing.',
      },
    },
    {
      heading: {
        nl: 'Wat is offshoring?',
        fr: 'Qu’est-ce que l’offshoring ?',
        es: '¿Qué es el offshore outsourcing?',
      },
      body: {
        nl: 'Offshore outsourcing — het uitbesteden van bedrijfsactiviteiten naar lagelonenlanden — gebeurt al ruim dertig jaar in Nederland. Talloze Nederlandse bedrijven, zoals Baan, Randstad, ABN Amro, ING Groep, KPN Telecom, KLM en Philips, hebben reeds ervaring opgedaan met offshore outsourcing. Door BPO offshoring zijn bedrijven in staat hun operationele kosten te reduceren met wel 30 tot 50%.',
        fr: 'L’offshore outsourcing, l’externalisation vers des pays à bas salaires, existe depuis plus de trente ans. De nombreuses entreprises ont déjà acquis de l’expérience. Grâce à l’offshoring BPO, les entreprises peuvent réduire leurs coûts opérationnels de 30 à 50 %.',
        es: 'El offshore outsourcing, la externalización hacia países de bajos salarios, existe desde hace más de treinta años. Numerosas empresas ya han adquirido experiencia. Gracias al offshoring BPO, las empresas pueden reducir sus costes operativos entre un 30 y un 50 %.',
      },
    },
  ],
};

export const values: { title: L; text: L; icon: string }[] = [
  {
    title: { nl: 'Multilingue', fr: 'Multilingue', es: 'Multilingüe' },
    text: {
      nl: 'Meer dan acht talen om uw internationale groeiambities te faciliteren.',
      fr: 'Plus de huit langues pour assister vos clients à l’international.',
      es: 'Más de ocho idiomas para facilitar sus ambiciones de crecimiento internacional.',
    },
    icon: 'languages',
  },
  {
    title: { nl: 'Meer dan 15 jaar ervaring', fr: 'Plus de 15 ans d’expérience', es: 'Más de 15 años de experiencia' },
    text: {
      nl: 'Uitstekende klantenservice van begin tot eind. Kwalitatief, efficiënt en proactief.',
      fr: 'Un excellent service client du début à la fin. Qualitatif, efficace et proactif.',
      es: 'Excelente servicio al cliente de principio a fin. Cualitativo, eficiente y proactivo.',
    },
    icon: 'award',
  },
  {
    title: { nl: 'Multichannel', fr: 'Multichannel', es: 'Multicanal' },
    text: {
      nl: 'Klantenondersteuning via meerdere kanalen voor meer comfort en toegankelijkheid.',
      fr: 'Un support client multicanal pour plus de confort et d’accessibilité.',
      es: 'Atención al cliente multicanal para más comodidad y accesibilidad.',
    },
    icon: 'network',
  },
  {
    title: { nl: 'Continuïteit en succes', fr: 'Continuité et succès', es: 'Continuidad y éxito' },
    text: {
      nl: 'Professionaliteit + verantwoordelijkheid + vertrouwen = een onbezorgde klant.',
      fr: 'Professionnalisme + responsabilité + confiance = client insouciant.',
      es: 'Profesionalidad + responsabilidad + confianza = cliente tranquilo.',
    },
    icon: 'shield-check',
  },
  {
    title: { nl: '24/7 Omnichannel', fr: '24/7 Omnichannel', es: '24/7 Omnicanal' },
    text: {
      nl: 'Het offshore callcenter om uw klanten 24/7 via verschillende kanalen te ondersteunen.',
      fr: 'Un centre d’appel omnicanal pour satisfaire vos clients 24h/24.',
      es: 'El centro de llamadas offshore para atender a sus clientes 24/7 por varios canales.',
    },
    icon: 'clock',
  },
  {
    title: { nl: 'Samen gedijen', fr: 'Grandir ensemble', es: 'Crecer juntos' },
    text: {
      nl: 'Focus op de lange termijn en inzet voor een duurzame samenwerking.',
      fr: 'Un focus sur le long terme et un engagement pour une collaboration durable.',
      es: 'Enfoque a largo plazo y compromiso con una colaboración sostenible.',
    },
    icon: 'handshake',
  },
];

export const homeUsps: { title: L; text: L; icon: string }[] = [
  {
    title: { nl: 'Betrouwbaar & ervaren', fr: 'Fiable & expérimenté', es: 'Fiable y experimentado' },
    text: {
      nl: 'Een ervaren partij aan uw zijde die deskundig is in het inrichten en aansturen van kosteneffectieve callcenter operations.',
      fr: 'Une équipe expérimentée à vos côtés, experte dans la mise en place et la gestion d’opérations de centre d’appel rentables.',
      es: 'Un socio experimentado a su lado, experto en establecer y dirigir operaciones de centro de llamadas rentables.',
    },
    icon: 'badge-check',
  },
  {
    title: { nl: 'Kwalitatief & efficiënt', fr: 'Qualité et efficacité', es: 'Calidad y eficiencia' },
    text: {
      nl: 'Flexibele hoogwaardige callcenter oplossingen met een te behalen kostenreductie van 30 à 50% mét behoud van kwaliteit.',
      fr: 'Des solutions flexibles de centre d’appel de haute qualité. Une réduction de coûts de 30 à 50 % tout en maintenant la qualité.',
      es: 'Soluciones flexibles de alto nivel con una reducción de costes alcanzable del 30 al 50 % manteniendo la calidad.',
    },
    icon: 'gauge',
  },
  {
    title: { nl: 'Professioneel & ambitieus', fr: 'Professionnel & ambitieux', es: 'Profesional y ambicioso' },
    text: {
      nl: 'Klantcontact is een vak apart, een vak dat wij goed verstaan. Wij denken graag mee en streven altijd naar beter.',
      fr: 'Le contact client est un métier à part entière, que nous connaissons bien. Nous réfléchissons ensemble et visons toujours mieux.',
      es: 'El contacto con el cliente es un campo especializado que entendemos bien. Colaboramos y siempre buscamos mejorar.',
    },
    icon: 'trending-up',
  },
  {
    title: { nl: '24/7 Omnichannel & multilingue', fr: 'Omnicanal & multilingue 24/7', es: '24/7 Omnicanal y multilingüe' },
    text: {
      nl: 'Het offshore callcenter om uw klanten 24/7 via verschillende kanalen te ondersteunen.',
      fr: 'Un centre d’appel offshore pour assister vos clients 24h/24 et 7j/7 via différents canaux.',
      es: 'El centro de llamadas offshore para atender a sus clientes 24/7 a través de varios canales.',
    },
    icon: 'headphones',
  },
];

export const whyChooseUs: { title: L; body: Record<Locale, string[]>; bullets: Record<Locale, string[]> } = {
  title: {
    nl: 'Waarom kiezen voor DP Services Contact Center',
    fr: 'Pourquoi choisir DP Services Contact Center',
    es: '¿Por qué elegirnos?',
  },
  body: {
    nl: [
      'DP Services Contact Center biedt hoogwaardige oplossingen voor de uitdagingen van onze opdrachtgevers rondom callcenter activiteiten. Klantcontact is een vak apart, een vak dat wij goed verstaan.',
    ],
    fr: [
      'DP Services Contact Center offre des solutions de qualité aux défis de nos clients à travers les activités du centre d’appel. Le contact client est un métier à part, que nous comprenons très bien.',
    ],
    es: [
      'DP Services Contact Center ofrece soluciones de alta calidad para los desafíos que enfrentan nuestros clientes en torno a las actividades de centro de llamadas. El contacto con el cliente es un oficio que entendemos bien.',
    ],
  },
  bullets: {
    nl: [
      'Met onze inbound callcenter diensten voorzien wij in de continue telefonische bereikbaarheid van onze opdrachtgevers.',
      'Met onze outbound callcenter diensten initiëren wij het contact met uw doelgroep en zorgen wij dat uw boodschap gehoord wordt.',
      'Een 24/7 multilingual omnichannel helpdesk service voor een optimale customer experience.',
      'Wij hebben ons gepositioneerd als offshore call- en contactcenter dienstverlener voor de Nederlandse en Belgische markt, vanuit Tanger, Marokko.',
    ],
    fr: [
      'Avec nos services de réception d’appel, nous fournissons une accessibilité téléphonique continue à nos clients.',
      'Avec nos services d’émission d’appel, nous initions le contact avec votre groupe cible et veillons à ce que votre message soit entendu.',
      'Un support client omnicanal multilingue disponible 24/7 pour une expérience client optimale.',
      'Nous nous sommes positionnés comme fournisseur de centre d’appel offshore pour le marché néerlandais et belge, depuis Tanger, au Maroc.',
    ],
    es: [
      'Con nuestros servicios inbound, garantizamos la disponibilidad telefónica continua para nuestros clientes.',
      'Con nuestros servicios outbound, iniciamos el contacto con su audiencia y nos aseguramos de que su mensaje sea escuchado.',
      'Un servicio de atención al cliente 24/7 omnicanal y multilingüe para una experiencia óptima.',
      'Nos hemos posicionado como proveedor offshore para el mercado neerlandés y belga, desde Tánger, Marruecos.',
    ],
  },
};

export const clients: { name: string; image: string }[] = [
  { name: 'KPN', image: 'kpn' },
  { name: 'Proximus', image: 'proximus' },
  { name: 'TotalEnergies', image: 'totalenergies' },
  { name: 'Vodafone', image: 'vodafone' },
  { name: 'Essent', image: 'essent' },
  { name: 'Citroën', image: 'citroen' },
  { name: 'Eneco', image: 'eneco' },
];

export const faq: { q: string; a: string[] }[] = [
  {
    q: 'Waarom uitbesteden aan DP Services Contact Center?',
    a: [
      'Offshore outsourcing is een essentieel en strategisch onderdeel van elke bedrijfsvoering geworden. Bedrijven die voor outsource offshoring kozen, wisten een kostenreductie tussen de 30% en 50% te behalen. U profiteert onder meer van: focus op uw core business, verbreding van de afzetmarkt, maximale flexibiliteit, besparing op salaris- en algehele kosten, toegang tot vakkundig personeel en een 24/7 meertalige omnichannel ondersteuning.',
    ],
  },
  {
    q: 'Wat is de kwaliteit van jullie medewerkers?',
    a: [
      'De call center business is people business. Wij stellen alles in het werk om de beste medewerkers te werven met de juiste competenties. Ons wervingsbeleid richt zich op mensen met ruime ervaring binnen de callcenterbranche in Nederland, met minimaal een HAVO/HBO of universitaire opleiding. Zo garanderen wij altijd het taal- en kwaliteitsniveau, maar ook cultuurkennis en belevingsvermogen.',
    ],
  },
  {
    q: 'Moet ik rekening houden met het verschil in tijd en afstand?',
    a: [
      'Nee. De tijd in Marokko loopt gelijk aan die van Europa, dus een vertraging in de communicatie is niet aan de orde. Een vlucht van Amsterdam naar Tanger duurt maar 2,5 uur; vanuit Brussel is het 2 uur vliegen. Ons kantoor beschikt over moderne ICT-apparatuur en alle dataverkeer verloopt via leased lines (glasvezel), eventueel versleuteld middels VPN.',
    ],
  },
  {
    q: 'Heb ik voldoende controle en inzage in het werk dat jullie verrichten?',
    a: [
      'Ja. U kunt realtime meeluisteren of meekijken met onze medewerkers, gesprekken worden opgenomen voor trainingsdoeleinden en de supervisor draait dagelijks rapportages uit die wij u op dagelijkse of wekelijkse basis toesturen.',
    ],
  },
  {
    q: 'Waar moet ik verder rekening mee houden?',
    a: [
      'Een succesvolle samenwerking vergt managementaandacht, goede communicatie en gestructureerde opvolging. Met 15 jaar ervaring hebben wij ons ontwikkeld tot een volwaardig offshore klantcontactcenter dat zich eenvoudig integreert als een verlengstuk van uw organisatie.',
    ],
  },
  {
    q: 'Hoe snel kunnen wij gebruik maken van jullie diensten?',
    a: [
      'Zodra een akkoord is bereikt en de projectimplementatie is vastgesteld, kunnen wij in principe binnen 24 uur de overschakeling realiseren. Bij een nieuw project zetten wij altijd de meest ervaren collega’s erop.',
    ],
  },
  {
    q: 'Werken er vaste medewerkers op een project?',
    a: [
      'Wij hanteren het principe om onze medewerkers te ontwikkelen en inzetbaar te stellen voor alle verschillende projecten. Via trainingen, rollenspel en meeluistersessies zijn collega’s klaar om geleidelijk tussen projecten te switchen — gestaagd en verantwoord, voortdurend begeleid en bijgestuurd.',
    ],
  },
  {
    q: 'Kan ik ook mijn internationale bellers naar jullie doorzetten?',
    a: [
      'Ja. DP Services Contact Center ondersteunt u 24/7 met projecten in het Nederlands, Frans, Spaans, Engels en Arabisch. Een belangrijke succesfactor is de juiste mensen op de juiste positie plaatsen.',
    ],
  },
  {
    q: 'Wat zijn de opstartkosten?',
    a: [
      'Geen toeters of bellen. Wij houden het simpel en ondersteunen u op een zo goed en kostenefficiënt mogelijke manier.',
    ],
  },
];
