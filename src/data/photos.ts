/**
 * Photos d'illustration (Unsplash). Jamais présentées comme des réalisations
 * de CJP Isolation : elles sont toutes légendées « Photo d'illustration ».
 * Sources : public/images/photos/CREDITS.md
 */
export type Photo = { src: string; alt: string; position?: string };

export const photos = {
  maisonLumiere: {
    src: "/images/photos/maison-brique-lumiere.jpg",
    alt: "Maison en brique rouge et toiture en tuiles, éclairée par le soleil de fin de journée",
    position: "50% 40%",
  },
  maisonModerne: {
    src: "/images/photos/maison-brique-moderne.jpg",
    alt: "Maison contemporaine en brique rouge avec un grand jardin",
    position: "50% 50%",
  },
  facadeVolets: {
    src: "/images/photos/facade-brique-volets.jpg",
    alt: "Façade en brique avec fenêtres blanches, volets bleus et jardinières fleuries",
    position: "50% 45%",
  },
  fenetresFacade: {
    src: "/images/photos/fenetres-facade-brique.jpg",
    alt: "Fenêtres à petits bois blanches sur une façade en brique",
    position: "50% 40%",
  },
  maisonNuit: {
    src: "/images/photos/maison-brique-nuit.jpg",
    alt: "Maison en brique le soir, fenêtres éclairées d'une lumière chaude",
    position: "50% 60%",
  },
  maisonAngle: {
    src: "/images/photos/maison-brique-angle.jpg",
    alt: "Maison de ville en brique rouge à l'angle d'une rue",
    position: "50% 50%",
  },
  chantier: {
    src: "/images/photos/chantier-echafaudage-brique.jpg",
    alt: "Maison en travaux sous échafaudage",
    position: "50% 40%",
  },
  poseLaine: {
    src: "/images/photos/pose-laine-isolante.jpg",
    alt: "Pose de panneaux de laine isolante entre les montants d'une ossature",
    position: "35% 50%",
  },
  maisonsTuiles: {
    src: "/images/photos/maisons-brique-tuiles.jpg",
    alt: "Maisons en brique aux fenêtres blanches et toits de tuiles",
    position: "50% 50%",
  },
  renovationInterieure: {
    src: "/images/photos/renovation-isolation-interieure.jpg",
    alt: "Pièce en rénovation, murs et plafond isolés avant la pose des plaques",
    position: "50% 40%",
  },
} satisfies Record<string, Photo>;
