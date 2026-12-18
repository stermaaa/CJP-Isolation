import { photos, type Photo } from "./photos";

/**
 * Articles du blog. Contenu pédagogique, sans chiffre ni promesse de
 * résultat : les valeurs techniques, aides ou garanties ne sont ajoutées
 * qu'une fois confirmées par l'entreprise.
 */
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // AAAA-MM-JJ
  readingMinutes: number;
  category: string;
  image: Photo;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
};

export const posts: BlogPost[] = [
  {
    slug: "isolation-interieur-ou-exterieur-comment-choisir",
    title: "Isolation par l'intérieur ou par l'extérieur : comment choisir ?",
    excerpt:
      "Deux façons d'isoler les murs d'une maison, avec chacune ses atouts. Voici les critères qui orientent le choix, pour en parler sereinement avant de demander un devis.",
    date: "2026-12-18",
    readingMinutes: 4,
    category: "Isolation",
    image: photos.pieceIsolantProjete,
    sections: [
      {
        heading: "Deux approches pour un même objectif",
        paragraphs: [
          "Une maison perd sa chaleur par les murs, la toiture, les planchers et les ouvertures. Pour les murs, deux solutions existent : poser l'isolant côté intérieur, pièce par pièce, ou envelopper la maison par l'extérieur, sous une nouvelle finition de façade.",
          "Les deux visent le même résultat : une maison plus confortable, été comme hiver, et une meilleure performance énergétique. Le bon choix dépend surtout de votre logement et de votre projet.",
        ],
      },
      {
        heading: "L'isolation par l'intérieur (ITI)",
        paragraphs: [
          "L'isolant est posé contre les murs, sous les rampants de toiture, dans les combles perdus ou sous les planchers bas. Les travaux se font de l'intérieur, sans toucher à l'aspect de la façade.",
        ],
        list: [
          "Adaptée quand la façade doit rester telle quelle.",
          "Peut se faire pièce par pièce, au rythme de vos travaux.",
          "Réduit légèrement la surface des pièces isolées par les murs.",
        ],
      },
      {
        heading: "L'isolation par l'extérieur (ITE)",
        paragraphs: [
          "L'isolant est fixé sur les murs extérieurs, puis recouvert d'une finition : enduit avec nuancier, bardage bois, PVC ou fibrociment, brique ou plaquette de parement. La façade est rénovée en même temps qu'elle est isolée.",
        ],
        list: [
          "Aucune surface habitable perdue à l'intérieur.",
          "La façade change d'aspect : c'est l'occasion de la rénover.",
          "Le projet tient compte de la maison, de son environnement et des règles d'urbanisme locales.",
        ],
      },
      {
        heading: "Les critères qui orientent le choix",
        paragraphs: ["Quelques questions simples aident à y voir clair :"],
        list: [
          "La façade a-t-elle besoin d'être rénovée ?",
          "Souhaitez-vous garder la surface de vos pièces ?",
          "Les travaux peuvent-ils se faire en une fois, ou pièce par pièce ?",
          "Quelles parties de la maison laissent le plus filer la chaleur : murs, toiture, planchers, fenêtres ?",
        ],
      },
      {
        heading: "Penser l'ensemble de la maison",
        paragraphs: [
          "Isoler les murs sans s'occuper de la toiture ou des fenêtres, c'est laisser la chaleur s'échapper ailleurs. Un même interlocuteur pour les murs, la toiture, la façade et les menuiseries permet de garder une vision d'ensemble et d'éviter les travaux qui se contredisent.",
          "Le plus simple reste d'en parler : nous étudions votre logement et vous remettons un devis gratuit, adapté à votre maison et à votre budget.",
        ],
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
