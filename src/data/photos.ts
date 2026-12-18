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
  chantierPlans: {
    src: "/images/photos/chantier-plans.jpg",
    alt: "Artisan consultant des plans sur un chantier, devant une fenêtre",
    position: "50% 40%",
  },
  enduitTruelle: {
    src: "/images/photos/enduit-truelle.jpg",
    alt: "Mains appliquant un enduit au mur avec une lisseuse",
    position: "50% 50%",
  },
  murOsb: {
    src: "/images/photos/mur-osb-lumiere.jpg",
    alt: "Mur en panneaux de bois sous la lumière du soleil pendant un chantier",
    position: "50% 50%",
  },
  maisonOssature: {
    src: "/images/photos/maison-ossature-fenetres.jpg",
    alt: "Maison en travaux, fenêtres neuves posées au premier plan",
    position: "50% 45%",
  },
  maisonEchafaudage: {
    src: "/images/photos/maison-echafaudage.jpg",
    alt: "Maison en construction entourée d'échafaudages",
    position: "50% 55%",
  },
  toitureEchafaudage: {
    src: "/images/photos/toiture-echafaudage.jpg",
    alt: "Toiture en travaux sous échafaudage",
    position: "50% 40%",
  },
  charpente: {
    src: "/images/photos/charpente-chantier.jpg",
    alt: "Charpente et ossature bois d'une maison en chantier",
    position: "50% 40%",
  },
  isolantProjete: {
    src: "/images/photos/isolant-projete.jpg",
    alt: "Mur ossature bois isolé par un isolant projeté",
    position: "50% 50%",
  },
  comblesIsolation: {
    src: "/images/photos/combles-isolation.jpg",
    alt: "Combles en travaux, rampants et murs isolés",
    position: "50% 50%",
  },
  couvreur: {
    src: "/images/photos/couvreur-visseuse.jpg",
    alt: "Couvreur travaillant sur un toit avec une visseuse",
    position: "50% 40%",
  },
  poseTuiles: {
    src: "/images/photos/pose-tuiles.jpg",
    alt: "Deux couvreurs posant des tuiles sur une toiture neuve",
    position: "50% 50%",
  },
  poseFenetreToit: {
    src: "/images/photos/pose-fenetre-toit.jpg",
    alt: "Artisan posant une fenêtre sur une façade à bardage",
    position: "50% 40%",
  },
  facadeEchafaudage: {
    src: "/images/photos/facade-echafaudage-ouvriers.jpg",
    alt: "Ouvriers sur un échafaudage pendant la rénovation d'une façade",
    position: "50% 45%",
  },
  artisanPerceuse: {
    src: "/images/photos/artisan-perceuse.jpg",
    alt: "Artisan perçant une pièce de bois à la perceuse",
    position: "45% 40%",
  },
  outils: {
    src: "/images/photos/outils-atelier.jpg",
    alt: "Outils électroportatifs rangés sur un mur d'atelier",
    position: "50% 50%",
  },
  maisonCrepuscule: {
    src: "/images/photos/maison-crepuscule.jpg",
    alt: "Maison contemporaine éclairée au crépuscule",
    position: "50% 60%",
  },
  pavillon: {
    src: "/images/photos/maison-enduit-tuiles.jpg",
    alt: "Maison individuelle récente à étage, enduit blanc, toit de tuiles et menuiseries gris anthracite",
    position: "50% 40%",
  },
  maisonEclairee: {
    src: "/images/photos/maison-eclairee-nuit.jpg",
    alt: "Maison contemporaine aux grandes baies vitrées éclairées le soir",
    position: "50% 55%",
  },
  maisonGarage: {
    src: "/images/photos/maison-blanche-garage.jpg",
    alt: "Maison blanche avec portes de garage vitrées et plantes",
    position: "50% 55%",
  },
  maisonBois: {
    src: "/images/photos/maison-bois-campagne.jpg",
    alt: "Grande maison en bardage bois peint à la campagne",
    position: "50% 50%",
  },
  maisonBardageNoir: {
    src: "/images/photos/maison-bardage-noir.jpg",
    alt: "Maison contemporaine en bardage noir et bois",
    position: "40% 45%",
  },
  salonCheminee: {
    src: "/images/photos/salon-cheminee.jpg",
    alt: "Salon chaleureux avec canapé, parquet et cheminée",
    position: "50% 55%",
  },
  salonBaies: {
    src: "/images/photos/salon-baies-vitrees.jpg",
    alt: "Pièce de vie lumineuse avec poêle à bois et grandes fenêtres",
    position: "50% 50%",
  },
  bureauCombles: {
    src: "/images/photos/bureau-sous-combles.jpg",
    alt: "Bureau aménagé sous les combles, poutres apparentes",
    position: "50% 50%",
  },
  chambreCombles: {
    src: "/images/photos/chambre-sous-combles.jpg",
    alt: "Chambre aménagée sous les combles",
    position: "50% 55%",
  },
  salonLumineux: {
    src: "/images/photos/salon-lumineux.jpg",
    alt: "Salon contemporain ouvert sur le jardin par une grande baie",
    position: "50% 50%",
  },
  fenetreBlanche: {
    src: "/images/photos/fenetre-blanche.jpg",
    alt: "Fenêtre blanche à double battant ouverte sur un jardin",
    position: "50% 50%",
  },
  porteEntree: {
    src: "/images/photos/porte-entree-noire.jpg",
    alt: "Porte d'entrée noire vitrée sous un porche en bois",
    position: "45% 50%",
  },
  maisonPorteBleue: {
    src: "/images/photos/maison-porte-bleue.jpg",
    alt: "Maison en brique avec porte d'entrée bleu clair et escalier",
    position: "50% 45%",
  },
  fenetreBanquette: {
    src: "/images/photos/fenetre-banquette.jpg",
    alt: "Fenêtre en bois avec banquette et plantes",
    position: "50% 50%",
  },
  fenetresNoiresBrique: {
    src: "/images/photos/fenetres-noires-brique.jpg",
    alt: "Façade en brique ancienne rythmée de fenêtres aux cadres noirs",
    position: "50% 50%",
  },
  maisonFenetresNoires: {
    src: "/images/photos/maison-blanche-fenetres-noires.jpg",
    alt: "Maison blanche aux menuiseries noires et porche à colonnes",
    position: "50% 45%",
  },
  facadeFenetresSombres: {
    src: "/images/photos/facade-blanche-fenetres-sombres.jpg",
    alt: "Façade blanche à moulures avec fenêtres aux cadres sombres",
    position: "50% 40%",
  },
  pieceIsolantProjete: {
    src: "/images/photos/piece-isolant-projete.jpg",
    alt: "Pièce en chantier, murs et plafond couverts d'isolant projeté autour des fenêtres",
    position: "50% 55%",
  },
} satisfies Record<string, Photo>;
