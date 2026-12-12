# Keyword Map

This document maps target keywords to the pages that should rank for them. It is a
planning artifact, not machine-readable data. Keywords are derived from the legacy
site content and the service catalog (`src/data/services.ts`); no new claims are
invented.

## Primary topics (pillar pages)

| Topic | NL (root) | FR | ES |
|---|---|---|---|
| Offshore callcenter | `/` (home) | `/fr/` | `/es/` |
| Diensten / Services | `/diensten/` | `/fr/services/` | `/es/servicios/` |
| Over / À propos / Nosotros | `/over/` | `/fr/a-propos/` | `/es/a-proposito-de-nosotros/` |
| Aanpak / Approche / Enfoque | `/onze-aanpak/` | `/fr/notre-approche/` | `/es/nuestro-enfoque/` |
| Medewerkers / Personnel | `/onze-medewerkers/` | `/fr/notre-personnel/` | `/es/nuestro-personal/` |
| Middelen / Ressources | `/onze-middelen/` | `/fr/notre-ressources/` | `/es/nuestros-recursos/` |
| Vacatures | `/vacatures-callcenter/` | — | — |
| Contact | `/contact-ons/` | `/fr/contact/` | `/es/contactenos/` |

## Service pages (money pages)

### Inbound — Réception d'appel (`receptie-dappel`)

| Service | NL slug | FR slug | ES slug | Core intent |
|---|---|---|---|---|
| Klantenservice | `klantenservice-uitbesteden` | `service-client` | `servicio-al-cliente` | customer service outsourcing |
| Helpdesk | `helpdesk-2` | `helpdesk` | `mesa-de-ayuda` | helpdesk / technical support |
| Televentes inbound | `telesales-inkomend` | `televentes-inbound` | `televentas-entrantes` | inbound sales |

### Outbound — Émission d'appel (`emission-dappel`)

| Service | NL slug | FR slug | ES slug | Core intent |
|---|---|---|---|---|
| Televente outbound | `telesales-uitgaand` | `televentes-outbound` | `televentas-salientes` | outbound telesales |
| Prise de rendez-vous | `het-maken-van-een-afspraak` | `prise-de-rendez-vous` | `fijar-citas` | appointment setting |
| Génération de leads | `leadgeneratie` | `generation-des-leads` | `generacion-de-leads` | lead generation |
| Étude de marché | `marktstudie` | `etude-du-marche` | `estudio-de-mercado` | market research |
| Rétention | `retentie` | `retention` | `retencion` | retention / save desk |

### Autres services (`andere-diensten`)

| Service | NL slug | FR slug | ES slug | Core intent |
|---|---|---|---|---|
| Email / chat / social media | `email-chat-en-social-media-3` | `email-chat-en-social-media` | `email-chat-en-social-media-2` | omnichannel contact |
| Data entry / backoffice | `data-entry-backoffice` | `data-entry-backoffice-2` | — | backoffice |
| Modération / enrichissement | `data-moderatie-verrijking` | `moderation-enrichissement-des-donnees-2` | `moderacion-enriquecimiento-de-datos` | data moderation |
| Appeler les débiteurs | `call-the-debiters-2` | `appeler-les-debiteurs` | `call-the-debiters` | debt collection calling |
| Assistance personnelle | `persoonlijke-assistent` | `assistant-personnel` | `asistente-personal` | personal assistant |

## Keyword themes by language

- **NL**: `offshore callcenter`, `callcenter uitbesteden`, `klantcontact uitbesteden`,
  `inbound callcenter`, `outbound callcenter`, `callcenter Tanger`.
- **FR**: `centre d'appel offshore`, `externalisation centre d'appel`, `centre d'appel
  Maroc`, `centre d'appel multilingue`, `réception d'appel`, `émission d'appel`.
- **ES**: `centro de llamadas offshore`, `externalización de call center`, `call center
  Marruecos`, `centro de llamadas multilingüe`.

## Notes

- Titles, descriptions and H1s should keep the primary keyword and locale variant.
- Service pages should interlink to their parent pillar (`/diensten/`, `/fr/services/`,
  `/es/servicios/`) and to sibling services in the same category (see
  `silo-architecture.md`).
