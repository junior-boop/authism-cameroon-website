# Authism Cameroon

Site web de sensibilisation et d'information sur l'autisme au Cameroun.

## Objectif du site

Ce site a pour mission de :

- **Sensibiliser** le public à l'autisme et lutter contre les idées reçues (témoignages, conseils d'experts).
- **Informer** via des actualités, des articles et un agenda d'événements liés à l'autisme.
- **Orienter** les familles et aidants vers un **annuaire des associations** camerounaises accompagnant les personnes autistes.
- **Mettre en relation** les visiteurs avec des **experts/professionnels** (fiches et conseils pratiques).
- **Créer du lien** via un formulaire de contact, une newsletter et la mise en avant des partenaires de l'association.

## Contenu du site

| Section | Description |
|---|---|
| Accueil | Bannière principale, témoignages mis en avant, actualités récentes, partenaires |
| Actualités / Blog | Articles d'actualité et témoignages |
| Événements | Agenda des événements (ateliers, journées de sensibilisation, etc.) |
| Associations | Annuaire des associations camerounaises dédiées à l'autisme |
| Experts | Fiches d'experts avec conseils pratiques pour les familles |
| Galerie | Photos des actions et événements |
| Contact | Formulaire de contact et inscription à la newsletter |
| Administration (`/admin`) | Back-office de gestion du contenu (actualités, événements, associations, experts, galerie, médias, utilisateurs, newsletter, statistiques de visites) |

## Architecture

Le projet est composé de deux parties :

```text
├── src/            # Front-end (Astro + React), ce dossier
└── serveur/        # Back-end API (Hono sur Cloudflare Workers)
```

- **Front-end** : [Astro](https://astro.build) + [React](https://react.dev), déployé sur Cloudflare Pages/Workers.
- **Back-end** : API [Hono](https://hono.dev) sur Cloudflare Workers, avec Cloudflare D1 (base de données), R2 (médias) et KV (cache). Voir [`serveur/README.md`](./serveur/README.md) pour le détail de l'API.

### Structure du front-end

```text
├── public/
├── src/
│   ├── assets/         # images statiques
│   ├── components/     # composants Astro/React réutilisables
│   │   └── admin/      # composants du back-office
│   ├── layouts/
│   ├── lib/            # client API (appels vers le serveur)
│   ├── pages/           # routes du site
│   │   ├── admin/       # pages du back-office
│   │   ├── associations/
│   │   ├── blog/
│   │   └── events/
│   └── styles/
├── astro.config.mjs
├── README.md
├── package.json
└── tsconfig.json
```

## Commandes

Toutes les commandes s'exécutent depuis la racine du projet :

| Commande | Action |
| :--- | :--- |
| `bun install` | Installe les dépendances |
| `bun dev` | Lance le serveur de dev front-end sur `localhost:4321` |
| `bun run dev:all` | Lance le front-end **et** le back-end (`serveur/`) en parallèle |
| `bun build` | Construit le site de production dans `./dist/` |
| `bun preview` | Prévisualise le build en local |
| `bun astro ...` | Lance des commandes CLI Astro (`astro add`, `astro check`, ...) |

Pour le back-end, voir les commandes spécifiques dans [`serveur/README.md`](./serveur/README.md).
