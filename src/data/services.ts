/**
 * Les trois métiers de CJP Isolation.
 * Contenu issu du site actuel (liste des prestations et finitions),
 * reformulé. Aucune promesse chiffrée.
 */
export type Service = {
  slug: "menuiserie" | "isolation-interieure" | "isolation-exterieure";
  href: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  items: string[];
  image: { src: string; alt: string; position?: string; credit?: string };
};

export const services: Service[] = [
  {
    slug: "isolation-exterieure",
    href: "/isolation-thermique-par-lexterieur",
    index: "01",
    title: "Isolation thermique par l'extérieur",
    shortTitle: "Isolation extérieure",
    tagline: "Isoler et rénover la façade en une seule intervention.",
    summary:
      "Un isolant posé sur les murs extérieurs, puis une finition au choix : la maison est isolée sans perdre de surface habitable, et sa façade est entièrement refaite.",
    items: ["Enduit avec nuancier", "Bardage PVC", "Bardage fibrociment", "Plaquettes de parement"],
    image: {
      src: "/images/chantier/echafaudage-ravalement-facade.jpg",
      alt: "Immeuble sous échafaudage pendant des travaux de façade (photo d'illustration)",
      position: "50% 35%",
      credit: "Sebleouf, CC BY-SA 4.0",
    },
  },
  {
    slug: "isolation-interieure",
    href: "/isolation-thermique-par-linterieur",
    index: "02",
    title: "Isolation thermique par l'intérieur",
    shortTitle: "Isolation intérieure",
    tagline: "Traiter les pertes de chaleur pièce par pièce.",
    summary:
      "Murs, toiture, combles perdus ou planchers bas : nous identifions les points faibles de votre logement et proposons l'isolation adaptée à chacun.",
    items: ["Isolation des murs", "Toitures et rampants", "Combles perdus", "Planchers bas"],
    image: {
      src: "/images/chantier/pose-laine-isolante.jpg",
      alt: "Pose de panneaux de laine isolante entre les montants d'une ossature (photo d'illustration)",
      position: "35% 50%",
    },
  },
  {
    slug: "menuiserie",
    href: "/menuiserie",
    index: "03",
    title: "Menuiserie",
    shortTitle: "Menuiserie",
    tagline: "Des ouvertures qui isolent autant qu'elles embellissent.",
    summary:
      "Remplacement de fenêtres, portes, volets et portes de garage, en PVC, bois ou aluminium, posés sur mesure pour compléter l'isolation de la maison.",
    items: ["Fenêtres", "Portes d'entrée", "Volets", "Portes de garage", "PVC, bois, aluminium"],
    image: {
      src: "/images/illustrations/grandes-fenetres-bois.jpg",
      alt: "Grandes fenêtres à petits bois ouvrant sur un jardin arboré (photo d'illustration)",
      position: "50% 50%",
    },
  },
];
