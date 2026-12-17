# CJP Isolation — site internet

Nouveau site de [CJP Isolation](https://www.cjpisolation.fr), entreprise d'isolation et de menuiserie à Denain (Nord).

- Cadrage : [`PROJECT_PLAN.md`](PROJECT_PLAN.md) · contenus à fournir : [`CONTENT_CHECKLIST.md`](CONTENT_CHECKLIST.md) · points juridiques : [`LEGAL_TO_CONFIRM.md`](LEGAL_TO_CONFIRM.md)
- Stack : Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Radix UI, Motion.

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # ESLint
npx tsc --noEmit # vérification TypeScript
npm run build    # build de production
```

## Où modifier quoi

| Besoin | Fichier |
|---|---|
| Téléphone, adresse, email, mentions légales | `src/data/company.ts` (source unique, utilisée partout) |
| Menu | `src/data/navigation.ts` |
| Textes des prestations | `src/data/services.ts` |
| FAQ de l'accueil | `src/data/faq.ts` |
| Couleurs, polices | `src/app/globals.css` (bloc `@theme`) |
| Redirections des anciennes URL | `next.config.ts` |
| Logo | `public/brand/` et `src/components/brand/` |

## Composants issus de 21st.dev

Chaque composant inspiré ou repris de [21st.dev](https://21st.dev) indique sa source en tête de fichier (bibliothèque d'origine, licence, adaptations).
