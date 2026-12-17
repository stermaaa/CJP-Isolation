# CJP Isolation — Plan de refonte du site

> Document de cadrage (Phase 1). Version du 17 décembre 2026.
> Tout ce qui concerne l'entreprise et n'est pas vérifié est listé dans `CONTENT_CHECKLIST.md` et `LEGAL_TO_CONFIRM.md`. Rien n'est publié sans validation.

---

## 1. Objectifs

| # | Objectif | Indicateur de réussite |
|---|----------|------------------------|
| 1 | Générer des demandes de devis qualifiées | Nombre de formulaires envoyés + appels depuis mobile (clics `tel:`) |
| 2 | Inspirer confiance dès les premières secondes | Taux de rebond accueil, temps passé, scroll jusqu'aux prestations |
| 3 | Se positionner localement (Denain, Valenciennois, Nord) | Positions Google sur les requêtes cibles, apparitions dans le Pack local |
| 4 | Ne rien perdre du référencement actuel | 0 page 404 sur les anciennes URL (redirections 301) |
| 5 | Un site rapide et accessible | Lighthouse ≥ 95 sur mobile (Performance, Accessibilité, SEO), Core Web Vitals au vert |
| 6 | Un site que l'entreprise peut faire vivre | Ajouter un article ou une réalisation = ajouter un fichier, sans toucher au code |

---

## 2. Analyse de l'existant (www.cjpisolation.fr)

### 2.1 Ce qu'on a trouvé

- **Plateforme** : site Orange « Visibilité Pro » (CMS propriétaire, hébergé par Orange SA). Copyright 2024.
- **9 URL** dans le sitemap :

| Ancienne URL | Contenu réel | Constat |
|---|---|---|
| `/` | Accueil = « Présentation de l'entreprise » | Texte générique, pas de preuve, une seule photo forte |
| `/menuiserie` | Menuiserie PVC / bois / alu, portes, fenêtres, volets, portes de garage | 2 sections courtes, aucun détail produit |
| `/isolation-thermique-par-linterieur` | Murs, rampants, combles perdus, planchers bas | Contenu mince |
| `/isolation-thermique--par-lexterieur` | ITE, finitions PVC, fibrociment, enduit (nuancier), plaquettes de parement | **URL avec double tiret** (faute de frappe historique) |
| `/aides-financieres` | **Page vide** : reprend le texte de l'ITE, aucune aide citée | Page trompeuse pour l'internaute |
| `/nos-realisations` | 3 photos, aucune légende | Ne remplit pas son rôle |
| `/contact` | 2 adresses, formulaire 5 champs + hCaptcha, carte masquée derrière les cookies | Pas de parcours devis |
| `/mentions-legales` | SARL, capital 5 000 €, RCS Valenciennes B 830 046 397, gérant Eric GUIDEZ, siège Bruay-sur-l'Escaut, hébergeur Orange | **Siège probablement obsolète** (voir 2.3) |
| `/politique-de-gestion-des-donnees-personnelles-et-cookies` | Section « données personnelles » = **texte de remplissage** (« Insérer le texte fourni par le client ») + liste de cookies Google Analytics | Non conforme en l'état |

### 2.2 Problèmes SEO et conversion constatés

1. **Toutes les pages ont le même title** (« CJP Isolation | DENAIN ») **et une meta description en allemand** (« Willkommen bei CJP Isolation aus DENAIN »). C'est le problème SEO le plus grave du site actuel.
2. Toutes les images ont le même alt (« CJP Isolation »).
3. Aucune donnée structurée, aucun fil d'Ariane, maillage interne quasi inexistant.
4. Pas de formulaire de devis structuré : le seul formulaire est un message libre.
5. Deux adresses affichées (Denain dans le pied de page, Bruay-sur-l'Escaut dans les mentions légales) : incohérence NAP pénalisante pour le SEO local.
6. Aucune preuve de confiance (photos légendées, chiffres, qualifications), alors que les données publiques suggèrent que l'entreprise en possède (voir 2.3).
7. Google Analytics déposé ; la politique cookies ne permet pas de savoir s'il est bloqué avant consentement.

### 2.3 Données publiques (Registre national des entreprises, via l'API officielle recherche-entreprises.api.gouv.fr)

Ces informations viennent d'une source officielle mais **doivent être confirmées par l'entreprise avant publication** :

- Siège social actuel : **350 rue Arthur Brunet, 59220 Denain** (établissement siège depuis le 1er juin 2021, SIRET 830 046 397 00022). L'adresse de Bruay-sur-l'Escaut des mentions légales semble être l'ancien siège.
- Création de l'entreprise : 1er juin 2017.
- Activité principale (NAF) : 43.32A — Travaux de menuiserie bois et PVC.
- Dirigeant : Eric GUIDEZ, gérant.
- Indicateur **« RGE : oui »** dans les données publiques. ⚠️ On ne l'affichera **jamais** sans le certificat (organisme, domaines couverts, date de validité), car un affichage erroné de la mention RGE est sanctionnable.
- Tranche d'effectif déclarée : 3 à 5 salariés (2024).

### 2.4 Contenus récupérables

- Textes : utilisables comme base factuelle (liste des prestations, finitions ITE, matériaux), mais à **réécrire entièrement** (trop génériques, non optimisés).
- Photos : une dizaine de photos nommées `CJPIsolation-BRUAY-0xx` (vraisemblablement de vrais chantiers). Elles sont en basse résolution sur le site (≤ 768 px). **Il faut récupérer les originaux** auprès de l'entreprise.
- Logo : à fournir (le logo officiel n'apparaît pas clairement sur le site actuel).

---

## 3. Arborescence recommandée

Principe : **peu de pages, mais chacune excellente**, une intention de recherche par page, et un seul objectif de conversion : la demande de devis.

```
/                                          Accueil
├── /menuiserie                            Portes, fenêtres, volets, portes de garage (PVC, bois, alu)
├── /isolation-thermique-par-linterieur    Murs, rampants/toiture, combles perdus, planchers bas
├── /isolation-thermique-par-lexterieur    ITE : principe, finitions, matériaux, étapes
├── /realisations                          Galerie filtrable par prestation
│   └── /realisations/[slug]               Fiche chantier (avant/après, prestation, commune si autorisée)
├── /entreprise                            Qui sommes-nous, méthode, zone d'intervention
├── /conseils                              Blog (accueil éditorial)
│   ├── /conseils/categorie/[categorie]    Isolation intérieure · Isolation extérieure · Menuiserie · Rénovation énergétique
│   └── /conseils/[slug]                   Article (sommaire, articles liés, CTA contextuel)
├── /devis                                 Formulaire de devis en plusieurs étapes  ← cœur du funnel
├── /contact                               Téléphone, email, adresse, horaires, formulaire court
├── /mentions-legales
├── /politique-de-confidentialite
└── /cookies                               Politique cookies + bouton « modifier mes choix »
```

**Pourquoi pas de sous-pages par produit dès le départ** (ex. `/menuiserie/fenetres`) : avec le contenu disponible, elles seraient minces. On commence par trois pages-piliers très riches, puis on scinde quand on aura les photos et les détails produits (l'architecture le permet sans casser les URL).

**Pourquoi pas de pages « Isolation à [ville] »** : des dizaines de pages quasi identiques sont pénalisées par Google. On fera une seule section « Zone d'intervention » solide (communes réellement desservies, validées par l'entreprise), plus la fiche Google Business Profile.

### 3.1 Plan de redirections 301 (préservation du SEO)

| Ancienne URL | Nouvelle URL | Type |
|---|---|---|
| `/` | `/` | conservée |
| `/menuiserie` | `/menuiserie` | conservée |
| `/isolation-thermique-par-linterieur` | `/isolation-thermique-par-linterieur` | conservée |
| `/isolation-thermique--par-lexterieur` | `/isolation-thermique-par-lexterieur` | **301** (correction du double tiret) |
| `/aides-financieres` | `/conseils/aides-renovation-energetique` (si l'entreprise valide les aides) sinon `/devis` | **301** |
| `/nos-realisations` | `/realisations` | **301** |
| `/contact` | `/contact` | conservée |
| `/mentions-legales` | `/mentions-legales` | conservée |
| `/politique-de-gestion-des-donnees-personnelles-et-cookies` | `/politique-de-confidentialite` | **301** |

Les redirections seront déclarées dans `next.config.ts` (`redirects()`, `permanent: true`) et testées automatiquement.

---

## 4. Direction artistique

> Logo reçu le 17/12/2026 et vectorisé (`public/brand/`). La palette ci-dessous en est directement dérivée.

### 4.1 Concept : « L'enveloppe du bâtiment »

Le métier de CJP, c'est l'enveloppe de la maison : façade, toiture, ouvertures. Le site reprend ce vocabulaire :

- **Composition architecturale** : grille stricte à 12 colonnes, grands aplats, lignes fines (1 px) comme des traits de coupe sur un plan, beaucoup d'air.
- **La photographie au premier plan** : images plein cadre, recadrages francs, légendes discrètes type « planche d'architecte » (prestation · commune · année).
- **Couches et matières** : le motif graphique récurrent est la **coupe de mur** (parement / isolant / structure), utilisée avec parcimonie pour illustrer les prestations et rythmer les sections.
- **Calme et précision** plutôt qu'effets : peu d'animations, mais très bien exécutées.

### 4.2 Palette (issue du logo)

| Rôle | Couleur | Usage |
|---|---|---|
| Anthracite du logo | `#2B2929` | Textes, lettres « cjp », texte des boutons orange |
| Encre | `#1E1C1B` | Fonds sombres (hero, méthode, footer) |
| Orange du logo | `#F58135` | Boutons d'action (texte anthracite : contraste 5,6:1), grand bloc CTA |
| Orange vif « ISOLATION » | `#FF6600` | Logo uniquement (contraste insuffisant pour du texte) |
| Orange profond | `#A9480C` | Petits textes d'accent sur fond clair (contraste 5,1:1) |
| Pierre claire | `#F3F0EA` | Fond principal, chaleureux (pas de blanc pur clinique) |
| Sable / Béton | `#E8E2D8` / `#D6CFC3` | Fonds secondaires, filets |
| Graphite | `#5E5A55` | Textes secondaires (contraste AA vérifié) |

Règle : **l'orange est réservé aux appels à l'action et aux repères**. Le bouton principal reproduit le carré du logo : fond orange, texte anthracite.

### 4.2 bis Déclinaisons du logo

- `logo-cjp-isolation.svg` : logo officiel vectorisé (fond clair).
- `logo-cjp-isolation-fond-sombre.svg` : toit et socle en pierre claire pour les fonds sombres.
- `logo-cjp-symbole.svg` : maison seule, pour le favicon.
- **Version horizontale** (maison + « ISOLATION » à droite) pour le header : le logo vertical serait illisible à 50 px de haut. ⚠️ Déclinaison à faire valider par l'entreprise.

### 4.3 Typographie

- **Titres** : *Archivo* (variable, largeur réglable) en graisse moyenne et légèrement condensée : structurelle, technique, très lisible en grand.
- **Texte courant** : *Inter* (lisibilité écran, excellents accents français).
- **Accent éditorial** : *Instrument Serif* en italique, pour un ou deux mots par titre de section (« Isoler *durablement* ») et les citations du blog. C'est ce contraste qui donne le côté « haut de gamme » sans tomber dans le template.
- Polices auto-hébergées via `next/font` (pas d'appel à Google Fonts, meilleur RGPD et meilleure performance).

### 4.4 Photographie

- Priorité absolue aux **vraies photos de chantiers CJP**.
- ⚠️ **Constat** : les photos du site actuel sont des photos de banque d'images (ouvriers en tenue générique, mises en scène de catalogue), pas des chantiers CJP, et leur licence est inconnue. Elles ne sont **pas reprises**.
- En attendant, le site utilise des photos libres de droits Unsplash, toutes légendées « Photo d'illustration » (liste dans `public/images/illustrations/CREDITS.md`).
- Photos d'illustration (banques libres) autorisées **uniquement** pour des visuels d'ambiance, jamais sur la page Réalisations, et jamais légendées comme des chantiers CJP.
- Traitement homogène : légère désaturation, tons chauds, même étalonnage sur tout le site.

---

## 5. Composants 21st.dev retenus

21st.dev a été exploré catégorie par catégorie (Heroes, Navigation, Galleries, Footers, Accordions, Before/After, Text, Forms, Grids & Bento). Sélection, avec la raison de chaque choix :

| Section | Composant 21st.dev | Pourquoi | Adaptation prévue |
|---|---|---|---|
| **Header** | [Header 1 — @shaban](https://21st.dev/@shaban/components/header-1) | Sticky avec flou au scroll, menu mobile animé, sobre | Logo, bouton « Devis gratuit » permanent, téléphone cliquable sur mobile |
| **Hero accueil** | [Scroll Expansion Hero — @arunachalam](https://21st.dev/@arunachalam/components/scroll-expansion-hero) (MIT) | Une photo de façade qui s'agrandit au scroll : effet « on entre dans la maison », très architectural | Version image (pas vidéo), désactivée si `prefers-reduced-motion`, version statique sur petit mobile pour la performance |
| Alternative hero | [Editorial Collage Hero — @felipemenezes098](https://21st.dev/@felipemenezes098/components/hero-04) | Mise en page éditoriale texte + photos | Plan B si on manque de photos grand format |
| **Avant / Après** | [Compare Slider — @diceui](https://21st.dev/@diceui/components/compare-slider) (MIT, Radix) | Basé sur Radix donc accessible au clavier, orientation et labels | Façades ITE avant/après, pages Réalisations et ITE |
| **Prestations (accueil)** | [Interactive Image Accordion — @minhxthanh](https://21st.dev/@minhxthanh/components/interactive-image-accordion) ou [Expanding Cards — @vaib215](https://21st.dev/@vaib215/components/expanding-cards) | Trois panneaux photo qui s'ouvrent : Menuiserie / Isolation intérieure / Isolation extérieure | Bascule en cartes empilées sur mobile. ⚠️ Licence du premier non précisée : on privilégiera le second si la licence n'est pas claire |
| **Réalisations** | [Bento Gallery — @ravikatiyar162](https://21st.dev/@ravikatiyar162/components/bento-gallery) | Grille bento qui met en valeur des photos de formats variés | Filtres par prestation, lien vers fiche chantier |
| **Bloc immersif** | [Zoom Parallax — @shaban](https://21st.dev/@shaban/components/zoom-parallax) | Effet de profondeur pour la page ITE (façades) | Une seule occurrence sur le site. Licence « inconnue » : à vérifier avant usage |
| **FAQ** | [Accordion — @olivier_1b6cd5bc](https://21st.dev/@olivier_1b6cd5bc/components/accordion-1) | Accordéon sobre, base Radix | Balisage FAQPage (Schema.org) généré à partir des mêmes données |
| **Formulaire devis** | [Onboarding Wizard Form — @cnippet-dev](https://21st.dev/@cnippet-dev/components/v-form-8) (MIT) + [Stepper — @corr](https://21st.dev/@corr/components/stepper) | Structure multi-étapes avec récapitulatif final | Réécrit avec nos 4 étapes, validation zod, envoi serveur réel |
| **Animations de texte** | [Blur Fade — @dillionverma](https://21st.dev/@dillionverma/components/blur-fade) | Apparition douce des titres au scroll, très léger | Uniquement sur les titres de section, coupé si `prefers-reduced-motion` |
| **Footer** | [Footer with Big Wordmark — @vilqor](https://21st.dev/@vilqor/components/wordmark-footer) (MIT) | Grand « CJP » en fond, colonnes repliables sur mobile : signature forte | Coordonnées NAP, liens légaux, rappel CTA |

**Écartés volontairement** : témoignages (on n'a pas d'avis vérifiés, on n'en inventera pas), fonds shader/WebGL (lourds, hors sujet pour un artisan), carrousels 3D (gadgets), heroes vidéo « scroll film » (poids trop important sur mobile).

**Règle d'intégration** : chaque composant est **réécrit à nos couleurs, nos polices et nos règles d'accessibilité**. L'objectif est une identité unique, pas un patchwork.

**Accès au code (mise à jour du 17/12)** : sans compte 21st.dev, le code source des composants n'est pas consultable. Deux cas :
- composants issus d'une bibliothèque open source (Magic UI, shadcn/ui, Dice UI…) : code récupéré directement depuis le dépôt GitHub d'origine (licence MIT) ;
- composants publiés uniquement sur 21st.dev (Scroll Expansion Hero, Header 1, Wordmark Footer, Expanding Cards…) : **réimplémentés** d'après leur démo, et signalés comme tels en tête de fichier.
Un compte 21st gratuit (connexion GitHub, sans clé API ni paiement) permettrait de récupérer 2 sources originales par jour.

---

## 6. Stratégie de conversion

### 6.1 Parcours

Découverte (accueil ou article de blog) → compréhension (page prestation) → réassurance (réalisations, méthode, entreprise locale) → **demande de devis** (`/devis`) ou **appel direct**.

### 6.2 Dispositif d'appels à l'action

| CTA | Où | Forme |
|---|---|---|
| **Demander un devis gratuit** (principal) | Header (toujours visible), hero, fin de chaque section prestation, fin d'article | Bouton accent |
| **Appeler le 03 27 37 74 49** | Header mobile, barre basse mobile, page contact | Lien `tel:+33327377449` |
| Découvrir nos réalisations | Accueil, pages prestations | Lien secondaire |
| Découvrir nos prestations | Hero, articles de blog | Lien secondaire |
| Parler à un conseiller | Page contact, fin de FAQ | Bouton secondaire |

**Mobile** : barre fixe en bas d'écran avec deux boutons « Appeler » / « Devis », qui se masque pendant le scroll vers le bas et réapparaît en remontant (ne gêne pas la lecture).

### 6.3 Formulaire de devis (`/devis`)

4 étapes courtes, une question principale par écran, barre de progression :

1. **Votre projet** : Menuiserie · Isolation intérieure · Isolation extérieure · Je ne sais pas encore (grandes cartes cliquables). Pré-sélectionné si on arrive depuis une page prestation.
2. **Le détail** : questions adaptées au choix (ex. menuiserie : type d'ouverture, nombre approximatif ; ITE : type de maison, finition souhaitée), toutes facultatives sauf une. Champ libre « décrivez votre projet ».
3. **Le logement** : code postal (obligatoire, sert à vérifier la zone), maison/appartement, propriétaire/locataire.
4. **Vos coordonnées** : nom, prénom, téléphone, email (un des deux obligatoire selon préférence de rappel), créneau de rappel préféré. Mention RGPD claire.

Puis écran de confirmation honnête (« Votre demande est envoyée, CJP vous recontacte… » **seulement si l'envoi a réellement réussi**).

**Technique** : validation côté client et serveur (même schéma zod), Server Action, **honeypot + délai minimum + limitation de débit** contre le spam (pas de captcha intrusif par défaut), envoi par **Resend** vers la boîte de l'entreprise + accusé de réception au prospect. Sans clé Resend configurée, le formulaire affiche une erreur explicite et propose le téléphone : **aucune simulation d'envoi**.

### 6.4 Réassurance (sans rien inventer)

Ce qu'on peut affirmer aujourd'hui : entreprise locale, devis gratuit, matériaux PVC/bois/alu, interventions dans le Nord. Tout le reste (RGE, assurance décennale, ancienneté, nombre de chantiers, avis Google, marques partenaires) **n'apparaîtra qu'après confirmation** : voir `CONTENT_CHECKLIST.md`. La section est conçue pour accueillir ces éléments dès qu'ils sont validés.

---

## 7. Stratégie SEO

### 7.1 Ciblage par page

| Page | Requête principale | Requêtes secondaires |
|---|---|---|
| Accueil | entreprise isolation Denain | isolation et menuiserie Nord, rénovation énergétique Valenciennes |
| Menuiserie | menuiserie Denain | remplacement fenêtres, porte d'entrée PVC alu, volets roulants, porte de garage Nord |
| Isolation intérieure | isolation intérieure Nord | isolation combles perdus, isolation rampants, isolation plancher bas, isolation murs par l'intérieur |
| Isolation extérieure | isolation thermique par l'extérieur Nord | ITE Valenciennes, bardage façade, enduit isolation extérieure |
| Réalisations | réalisations isolation façade Nord | avant après ITE |
| Conseils | requêtes informationnelles (voir 7.4) | |

Les communes ciblées (Denain, Bruay-sur-l'Escaut, Valenciennes, Douai…) **seront validées avec l'entreprise** selon sa zone réelle.

### 7.2 SEO technique

- Metadata API de Next.js : `title` et `description` uniques par page, `canonical`, Open Graph et Twitter cards avec image générée dynamiquement (`opengraph-image.tsx`) à l'identité du site.
- `sitemap.ts` et `robots.ts` générés automatiquement (articles et réalisations inclus).
- Hiérarchie H1 unique → H2 → H3 contrôlée.
- Fil d'Ariane visible + `BreadcrumbList` JSON-LD.
- Données structurées : `HomeAndConstructionBusiness` (sous-type de `LocalBusiness`) avec NAP **validé**, `areaServed`, `Service` par prestation, `FAQPage`, `Article` pour le blog. Aucun `aggregateRating` sans avis réels.
- Images : `next/image` (AVIF/WebP, tailles adaptées, lazy-load), alt descriptifs rédigés un par un.
- Maillage : chaque prestation renvoie vers ses articles, chaque article vers sa prestation et vers le devis.

### 7.3 SEO local

- **Un seul NAP partout** (site, Google Business Profile, Pages Jaunes, annuaires). L'adresse de Denain est, d'après les données publiques, le siège : à confirmer.
- Fiche **Google Business Profile** : vérifier qu'elle existe, la mettre à jour (catégories, photos, lien vers `/devis`). Elle pèse plus que le site dans le Pack local.
- Section « Zone d'intervention » avec la liste réelle des communes.

### 7.4 Blog / Conseils

- Contenu en **MDX** dans le dépôt (`content/conseils/*.mdx`) : ajouter un article = ajouter un fichier. Évolutif vers un CMS headless plus tard si nécessaire.
- Fonctionnalités : catégories, temps de lecture, sommaire automatique, articles liés, navigation précédent/suivant, CTA contextuel, auteur, date de mise à jour.
- **8 articles de lancement** (ceux proposés dans le brief), chacun écrit à partir de sources officielles citées (ADEME / France Rénov', service-public.fr, legifrance pour le DPE), sans promesse chiffrée d'économies.
- Rythme recommandé ensuite : 2 articles par mois.

---

## 8. Légal et RGPD

- Pages : mentions légales, politique de confidentialité, politique cookies. Rédigées comme **projets à faire valider** par l'entreprise (voir `LEGAL_TO_CONFIRM.md`). Nous ne garantissons pas la conformité juridique sans cette validation.
- **Recommandation forte : un site sans traceur non essentiel.**
  - Mesure d'audience : Vercel Web Analytics (sans cookie) ou Plausible → **exemptés de consentement** selon les critères CNIL s'ils sont configurés correctement.
  - Carte : image statique + lien « Ouvrir dans Google Maps » au lieu d'un iframe Google (qui dépose des cookies).
  - Anti-spam : honeypot plutôt que reCAPTCHA/hCaptcha.
  - Résultat : **pas de bandeau cookies nécessaire**, meilleure expérience et meilleure conversion.
- Le module de consentement sera tout de même **prêt** (accepter / refuser / personnaliser au même niveau, modification ultérieure depuis le pied de page). Il ne s'activera que si un outil non essentiel est ajouté (ex. Google Ads, Meta Pixel). Aucun script non essentiel ne se charge avant consentement.

---

## 9. Choix techniques

| Domaine | Choix | Pourquoi |
|---|---|---|
| Framework | **Next.js 16** (App Router), React 19, TypeScript strict | Standard du marché, SEO natif, Vercel |
| Style | **Tailwind CSS 4** + tokens de design (couleurs, espacements, typos) | Cohérence garantie sur toutes les pages |
| Composants | **21st.dev** (registre shadcn) + Radix pour l'accessibilité | Exigence du brief, base accessible |
| Animations | **Motion** (ex-Framer Motion), chargé uniquement dans les composants qui en ont besoin | Poids JS maîtrisé |
| Contenu | MDX (blog), fichiers TypeScript typés (prestations, réalisations, FAQ, infos entreprise) | Pas de base de données à maintenir |
| Formulaires | react-hook-form + zod + Server Actions | Validation client/serveur avec un seul schéma |
| Email | **Resend** (offre gratuite suffisante au départ) | Fiable, simple. Clé à fournir par vous |
| Hébergement | **Vercel** | Déploiement automatique depuis GitHub, aperçu par branche |
| Qualité | ESLint, `tsc --noEmit`, Playwright (tests parcours devis + redirections + liens), Lighthouse CI | « Le serveur démarre » ne suffit pas |

### 9.1 Organisation du code

```
src/
├── app/                      Pages (App Router)
│   ├── (marketing)/          Accueil, prestations, entreprise, réalisations, contact, devis
│   ├── conseils/             Blog
│   ├── (legal)/              Mentions, confidentialité, cookies
│   ├── api/                  (si besoin)
│   ├── sitemap.ts · robots.ts · opengraph-image.tsx · not-found.tsx · error.tsx
├── components/
│   ├── layout/               Header, Footer, MobileCtaBar, Breadcrumbs
│   ├── sections/             Hero, ServicesShowcase, Process, ServiceArea, Faq, CtaBand…
│   ├── realisations/         Gallery, BeforeAfter, ProjectCard
│   ├── blog/                 ArticleCard, Toc, RelatedArticles, Prose
│   ├── forms/                QuoteWizard (+ étapes), ContactForm
│   ├── consent/              ConsentManager (inactif tant qu'inutile)
│   └── ui/                   Composants 21st/shadcn adaptés (Button, Accordion, CompareSlider…)
├── content/
│   ├── conseils/*.mdx
│   └── realisations/*.mdx
├── data/                     company.ts (NAP unique), services.ts, faq.ts, zones.ts
├── lib/                      seo.ts (helpers metadata + JSON-LD), mail.ts, validation.ts, rate-limit.ts
└── styles/                   globals.css (tokens Tailwind)
```

Server Components par défaut ; Client Components seulement pour : menu mobile, hero animé, slider avant/après, accordéon, formulaire, galerie filtrable.

---

## 10. Plan de réalisation

| Phase | Contenu | Livrable | Bloquant(s) |
|---|---|---|---|
| **1. Audit et cadrage** ✅ | Ce document + checklists | `PROJECT_PLAN.md`, `CONTENT_CHECKLIST.md`, `LEGAL_TO_CONFIRM.md` | — |
| **2. Fondations et identité** | Init Next.js, tokens de design, polices, Header, Footer, Hero, bloc prestations, CTA, barre mobile | Aperçu Vercel de l'accueil | **Logo**, accès 21st.dev |
| **3a. Pages prestations** | Menuiserie, ITI, ITE (contenus rédigés, FAQ, avant/après) | 3 pages complètes | Photos |
| **3b. Funnel** | `/devis` multi-étapes, `/contact`, envoi Resend | Formulaire fonctionnel | Clé Resend, email de réception |
| **3c. Réalisations et Entreprise** | Galerie, fiche chantier, page entreprise | Structure prête, remplie avec les vraies photos | Photos + autorisations |
| **3d. Blog** | Moteur MDX, catégories, 8 articles sourcés | `/conseils` | Relecture métier par l'entreprise |
| **3e. Légal** | Mentions, confidentialité, cookies | Projets à valider | `LEGAL_TO_CONFIRM.md` |
| **4. Tests et audit** | tsc, ESLint, build, Playwright, Lighthouse, audit visuel mobile/desktop, `21st check`, redirections, métadonnées | Rapport d'audit | — |
| **5. Mise en ligne** | Domaine sur Vercel, redirections actives, Search Console, sitemap soumis, Google Business Profile | Site en production | Accès au domaine (DNS chez Orange ?) |

Chaque phase est livrée sur une branche avec une Pull Request et un aperçu Vercel, pour validation avant fusion.
