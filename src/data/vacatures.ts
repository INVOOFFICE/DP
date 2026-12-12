export const vacancyTitles: string[] = [
  'Callcenter Teamleider',
  'Callcenter dispatcher',
  'Outbound Telesales Medewerker',
  'Inbound klantenservice medewerker',
  'Recruiter NL-FR',
  'Senior Sales Specialist',
  'Kundendienstmitarbeiter Deutsch',
  'Coördinator ticketafhandeling',
  'Helpdesk medewerker',
  'Boekhouder',
  'Tweetalige (FR-NL) Télé-enquêteur',
  'Callcenter Supervisor',
  'B2B Telefonisch Acquisiteur',
  'B2B Callcenter Agent (thuiswerk)',
  'Callcenter Telemarketeers - Frans',
  'Back-office Quality Control',
  'Callcenter Medewerker Thuiswerk',
  'Outbound Afsprakenmaker',
];

export interface Vacancy {
  title: string;
  location: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const featuredVacancy: Vacancy = {
  title: 'Callcenter Teamleider',
  location: 'Callcenter Tanger, Marokko',
  summary:
    'Een uitdagende job als Callcenter Teamleider bij DP Services Contact Center. Als Teamleider voor ons callcenter in Marokko speel je een cruciale rol bij het toezicht houden op zowel inbound als outbound klantrelatieteams.',
  responsibilities: [
    'Dagelijks operationeel verantwoordelijk voor de operationele doelstellingen van jouw team Callcenter Specialisten.',
    'Je team coachen, begeleiden en motiveren om met een frisse en energieke aanpak succes te behalen.',
    'Periodiek beoordelingsgesprekken voeren en commerciële resultaten dagelijks evalueren.',
    'De kwaliteit van de dienstverlening bewaken en het beste naar boven halen in je team.',
    'Dagelijks relevante cijfers analyseren en rapporteren aan de Callcenter Manager of de klant.',
    'Meeluisteren met je team en gesprekken toetsen op kwaliteit en resultaatgerichtheid.',
    'Trainingen verzorgen voor de Callcenter Specialisten.',
    'Zorgen voor een positieve werkomgeving die moreel, individualiteit, kwaliteit en creativiteit bevordert.',
  ],
  requirements: [
    'Uitstekende beheersing van de Nederlandse, Franse en Engelse taal.',
    'Bachelor diploma in bedrijfskunde, management of een gerelateerd vakgebied.',
    'Minimaal 3 jaar relevante ervaring als callcenter teamleider, of minimaal 5 jaar in een managementfunctie binnen de BPO-industrie.',
    'Bewezen vermogen om teams te beheren en te motiveren.',
    'Sterke communicatieve, onderhandelings- en interpersoonlijke vaardigheden.',
    'Uitstekende computervaardigheid en ervaring met CRM-systemen.',
    'Uitstekende probleemoplossende en analytische vaardigheden.',
  ],
};
