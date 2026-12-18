# Composants 21st.dev

Code source copié tel quel depuis les registres open source (licence MIT),
seules les couleurs et les textes sont adaptés à l'endroit où ils sont utilisés.

| Fichier | Composant | Auteur | Page 21st.dev |
|---|---|---|---|
| background-paths.tsx | Background Paths | Kokonut UI | https://21st.dev/@kokonutd/components/background-paths |
| shimmer-button.tsx | Shimmer Button (+ `ShimmerLink`, même rendu en lien) | Magic UI | https://21st.dev/@dillionverma/components/shimmer-button |
| flickering-grid.tsx | Flickering Grid | Magic UI | https://21st.dev/@dillionverma/components/flickering-grid |
| dot-pattern.tsx | Dot Pattern | Magic UI | https://21st.dev/@dillionverma/components/dot-pattern |
| word-rotate.tsx | Word Rotate (balises `span` au lieu de `div`/`h1`) | Magic UI | https://21st.dev/@dillionverma/components/word-rotate |
| border-beam.tsx | Border Beam | Magic UI | https://21st.dev/@dillionverma/components/border-beam |
| shine-border.tsx | Shine Border | Magic UI | https://21st.dev/@dillionverma/components/shine-border |
| animated-beam.tsx | Animated Beam | Magic UI | https://21st.dev/@dillionverma/components/animated-beam |
| animated-list.tsx | Animated List | Magic UI | https://21st.dev/@dillionverma/components/animated-list |
| orbiting-circles.tsx | Orbiting Circles | Magic UI | https://21st.dev/@dillionverma/components/orbiting-circles |
| ripple.tsx | Ripple | Magic UI | https://21st.dev/@dillionverma/components/ripple |
| aurora-text.tsx | Aurora Text | Magic UI | https://magicui.design/docs/components/aurora-text |


Sources brutes : `raw.githubusercontent.com/magicuidesign/magicui/main/apps/www/public/r/<nom>.json`
et `raw.githubusercontent.com/kokonut-labs/kokonutui/main/public/r/background-paths.json`.

## Structures reprises (code réécrit pour le site)

Le quota de code 21st.dev étant épuisé, ces composants ont été réécrits en
reprenant la structure et le comportement des originaux, avec les couleurs,
polices et tokens du site.

| Fichier du site | Inspiré de | Page 21st.dev |
|---|---|---|
| metier/feature-showcase.tsx | Feature List Showcase | https://21st.dev/@felipemenezes098/components/feature-01 |
| metier/blocks.tsx (`NumberedRows`) | Services List | https://21st.dev/@balick/components/services-01 |
| metier/blocks.tsx (`AlternatingRows`) | AI Feature Showcase | https://21st.dev/@shadcnspace/components/feature-24 |
| blog/blog-explorer.tsx (filtres, recherche, cartes) | Blog Listing Page | https://21st.dev/@clevision/components/shadcn-studio-blog-component-15 |
| blog/blog-explorer.tsx (article vedette + liste) | Split Image Blog List | https://21st.dev/@ziegfiroyt/components/blog25 |
| app/blog/[slug]/page.tsx (colonne latérale) | Article With Author Sidebar | https://21st.dev/@olewandowski1/components/article-5 |
