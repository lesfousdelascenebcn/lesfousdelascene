# Les Fous de la scène — site web

Site statique [Astro](https://astro.build), édité avec [Pages CMS](https://pagescms.org) et publié sur GitHub Pages.

## Arborescence du site

| Page | Adresse | Contenu (dans `src/`) |
|---|---|---|
| Accueil | `/` | `data/site.yml` (bannière, texte, citation) + édition en cours + photos récentes |
| Édition en cours | `/edition/` | l'édition marquée « en cours » dans `content/editions/` |
| Éditions antérieures | `/editions-anterieures/` puis `/editions-anterieures/2025/`… | `content/editions/<année>.md` |
| Agenda culturel | `/agenda/` | une fiche par spectacle dans `content/agenda/` (les dates passées se masquent seules) + intro dans `content/pages/agenda.md` |
| Administration | `/admin/` | redirige vers https://app.pagescms.org |
| Qui sommes-nous ? | `/qui-sommes-nous/` | `content/pages/qui-sommes-nous.md` |
| Nous contacter | `/contact/` | `content/pages/contact.md` + e-mail dans `data/site.yml` |
| Mentions légales | `/mentions-legales/` | `content/pages/mentions-legales.md` |

Les photos et PDF vont dans `public/uploads/` (même rangement année/mois que WordPress).

## Travailler en local

```
npm install
npm run medias -- "C:\chemin\vers\export-medias-wordpress"   # une seule fois
npm run dev        # aperçu sur http://localhost:4321
npm run build      # génère le site dans dist/
```

`npm run medias` copie depuis l'export de la médiathèque WordPress uniquement les fichiers
utilisés par le site, et réduit les photos à 2000 px de large.

## Mise en ligne (GitHub Pages)

1. Pousser ce dossier dans un dépôt **public** de l'organisation `lesfousdelascenebcn`, branche `main`.
2. Dans le dépôt : *Settings → Pages → Source : GitHub Actions*.
3. Chaque push (y compris chaque enregistrement d'Emmanuelle dans Pages CMS) republie le site
   en une à deux minutes via `.github/workflows/deploy.yml`.
   Tant que le domaine n'est pas branché, le site est sur `https://lesfousdelascenebcn.github.io/<dépôt>/`.

## Brancher Pages CMS pour Emmanuelle

1. Se connecter sur https://app.pagescms.org avec le compte GitHub qui gère l'organisation, ouvrir le dépôt.
2. La configuration est déjà dans `.pages.yml` (Éditions, Pages, Réglages du site, Médias).
3. Onglet *Collaborators* : inviter Emmanuelle par son adresse e-mail. Elle n'a pas besoin de compte GitHub.

## Brancher le domaine lesfousdelascene.net (plus tard, avec l'accord de l'asso)

1. Créer `public/CNAME` contenant `lesfousdelascene.net`.
2. Dans le dépôt : *Settings → Secrets and variables → Actions → Variables* : `BASE_PATH` = `/`,
   `SITE_URL` = `https://lesfousdelascene.net`.
3. Chez OVH (zone DNS) : enregistrements A/AAAA vers les adresses GitHub Pages et `www` en CNAME
   vers `lesfousdelascenebcn.github.io` (voir la doc GitHub « Managing a custom domain »).
4. *Settings → Pages → Custom domain* : `lesfousdelascene.net`, puis cocher *Enforce HTTPS*.
