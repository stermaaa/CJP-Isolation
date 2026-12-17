/**
 * FAQ de la page d'accueil.
 * Les réponses ne contiennent que des informations publiées par l'entreprise
 * ou des définitions générales. À faire relire par CJP Isolation.
 */
export type FaqItem = { question: string; answer: string };

export const homeFaq: FaqItem[] = [
  {
    question: "Le devis est-il gratuit ?",
    answer:
      "Oui. Chaque devis est établi gratuitement et sur mesure, en tenant compte de votre logement, de vos attentes et de votre budget. Il détaille les travaux prévus pour que vous puissiez décider en connaissance de cause.",
  },
  {
    question: "Isolation par l'intérieur ou par l'extérieur : que choisir ?",
    answer:
      "L'isolation par l'extérieur enveloppe la maison sans réduire la surface habitable et permet de refaire la façade en même temps. L'isolation par l'intérieur se fait pièce par pièce et s'adapte lorsque la façade ne peut pas être modifiée. Le bon choix dépend de la maison, de son exposition et de votre projet : nous vous conseillons lors de l'étude.",
  },
  {
    question: "Quels matériaux proposez-vous pour les menuiseries ?",
    answer:
      "Nous posons des fenêtres, portes, volets et portes de garage en PVC, en bois et en aluminium. Chaque matériau a ses atouts en matière d'entretien, d'esthétique et de budget : nous vous aidons à choisir.",
  },
  {
    question: "Quelles finitions pour une isolation par l'extérieur ?",
    answer:
      "Plusieurs finitions sont possibles : enduit (avec un nuancier de couleurs), bardage PVC, bardage fibrociment ou plaquettes de parement. Elles permettent de moderniser l'aspect de la maison tout en l'isolant.",
  },
  {
    question: "Où intervenez-vous ?",
    answer:
      "Nous sommes installés à Denain et intervenons dans le département du Nord. Pour savoir si votre commune est couverte, le plus simple est de nous appeler ou d'indiquer votre code postal dans la demande de devis.",
  },
];
