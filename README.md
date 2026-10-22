# Suntrail Tours & Safaris

Site officiel de **Suntrail Tours & Safaris**, agence de voyage basee a Windhoek, Namibie (NTB reg. TSO00410, Travelife Partner), specialisee dans les circuits safari en Namibie et dans la region (Botswana, Zimbabwe, Mozambique, Rwanda).

## Apercu

Plateforme web bilingue orientee conversion, concue pour presenter des circuits sur mesure, permettre des demandes de devis et de disponibilite, et offrir une experience premium et immersive reflétant le positionnement haut de gamme de l'agence.

## Stack technique

| Domaine                         | Technologie              |
| ------------------------------- | ------------------------ |
| Framework                       | Next.js (App Router)     |
| Langage                         | TypeScript               |
| Styling                         | Tailwind CSS + shadcn/ui |
| Animations                      | Framer Motion            |
| Formulaires                     | React Hook Form + Zod    |
| Emails transactionnels          | Resend                   |
| Analytics                       | PostHog                  |
| Errors & Performance            | Sentry                   |
| Content Management System (CMS) | Sanity                   |
| Hebergement                     | Coming soon              |
| DNS                             | Coming soon              |

## Structure du projet

```
suntrail/
|
```

## Design system

- **Polices** : Archivo, Spectral, Work Sans
- **Palette (tokens)** : `--ink`, `--sand`, `--teal-deep`, `--gold`, `--paper`
- **Principes** : esthetique premium et sobre, micro-interactions intentionnelles, accessibilite via wrappers `motion-safe:`

## Fonctionnalites cles

- **Circuits dynamiques** : 5 circuits avec itineraires detailles, tarifs (N$), informations vehicule et points forts, types via un schema `circuitsData` partage
- **Carte d'itineraire animee** : trajet avec keyframes ponderes par la distance et icones d'avion directionnelles
- **Formulaires** : demande de devis, contact et disponibilite, valides avec Zod, envoyes via Resend (notification interne + confirmation client)
- **Suivi analytics** : funnel circuit -> devis avec taxonomie d'evenements dediee
- **Pages destination** : Zimbabwe, Mozambique, Rwanda avec sections d'entree conditions ("Avant de partir")
- **404 sur mesure** : mise en page deux colonnes avec illustration SVG type reticule GPS

## Installation

```bash
git clone <repo-url>
cd suntrail
npm install
```

Creer un fichier `.env.local` :

```env
RESEND_API_KEY=your_resend_api_key
RESEND_DEV_RECIPIENT=dev@example.com
NEXT_PUBLIC_POSTHOG_KEY=your_posthog_key
NEXT_PUBLIC_POSTHOG_HOST=https://eu.posthog.com
```

```bash
npm run dev
```

L'application est disponible sur `http://localhost:3000`.

## Deploiement

Le site est deploye sur **Vercel**, avec le depot heberge sous l'organisation GitHub de Suntrail (transfert effectue depuis le compte personnel pour assurer la continuite de l'activite). Le DNS est gere via Wix et pointe vers Vercel.

```bash
npm run build
```

## Notes

- Les routes API suivent un pattern commun : notification interne + email de confirmation client via Resend.
- PostHog est configure en mode opt-out par defaut pour la conformite RGPD (hebergement EU).
- Le projet suit une architecture par circuit, chaque circuit disposant de son propre fichier de donnees type.

---

Suntrail Tours & Safaris — Windhoek, Namibie
