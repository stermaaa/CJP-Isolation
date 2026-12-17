/**
 * Photos d'illustration (jamais des réalisations CJP Isolation).
 * Crédits complets : public/images/CREDITS-PHOTOS-NORD-CHANTIER.md
 */
export type Photo = {
  src: string;
  alt: string;
  /** Légende courte affichée sur la photo (lieu). */
  place?: string;
  /** Crédit obligatoire pour les licences CC BY-SA. */
  credit?: string;
};

export const photos = {
  denainPoste: {
    src: "/images/nord/denain-rue-de-villars-ancienne-poste.jpg",
    alt: "Bâtiment en brique rouge et pierre à l'angle de la rue de Villars à Denain",
    place: "Denain, rue de Villars",
    credit: "Jpcuvelier, CC BY-SA 4.0, Wikimedia Commons",
  },
  denainRue: {
    src: "/images/nord/denain-rue-de-villars.jpg",
    alt: "Rue de Villars à Denain, maisons de ville en brique et tramway",
    place: "Denain, rue de Villars",
    credit: "Yzergues, CC BY-SA 4.0, Wikimedia Commons",
  },
  denainMaison: {
    src: "/images/nord/denain-maison-brique.jpg",
    alt: "Maison de ville en brique rouge à Denain, encadrements clairs et toiture en ardoise",
    place: "Denain",
    credit: "Jpcuvelier, CC BY-SA 4.0, Wikimedia Commons",
  },
  oisyLongere: {
    src: "/images/nord/oisy-longere.jpg",
    alt: "Longère blanche à toit de tuiles orangées à Oisy, dans le Nord",
    place: "Oisy (Nord)",
    credit: "J.-G.-H. Jähnick, CC BY-SA 3.0, Wikimedia Commons",
  },
  valenciennes: {
    src: "/images/nord/valenciennes-maison-du-prevot.jpg",
    alt: "Maison du Prévôt à Valenciennes, brique et pignon à gradins",
    place: "Valenciennes",
    credit: "Jpcuvelier, domaine public, Wikimedia Commons",
  },
  echafaudage: {
    src: "/images/chantier/echafaudage-ravalement-facade.jpg",
    alt: "Immeuble sous échafaudage pendant un ravalement de façade",
    place: "Chantier de ravalement",
    credit: "Sebleouf, CC BY-SA 4.0, Wikimedia Commons",
  },
  lilleEchafaudage: {
    src: "/images/chantier/lille-echafaudages-brume.jpg",
    alt: "Façade sous échafaudages bâchés dans la brume, à Lille",
    place: "Lille",
    credit: "Lamiot, CC BY-SA 4.0, Wikimedia Commons",
  },
  poseLaine: {
    src: "/images/chantier/pose-laine-isolante.jpg",
    alt: "Pose de panneaux de laine isolante entre les montants d'une ossature",
    place: "Pose d'isolant",
  },
  renovationInterieure: {
    src: "/images/chantier/renovation-isolation-interieure.jpg",
    alt: "Pièce en rénovation, murs et plafond isolés avant la pose des plaques",
    place: "Isolation intérieure en cours",
  },
} satisfies Record<string, Photo>;
