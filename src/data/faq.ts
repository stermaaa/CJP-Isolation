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
      "Oui. Chaque devis est établi gratuitement et sur mesure, en tenant compte des caractéristiques et du style de votre maison, de sa localisation, de vos souhaits et de votre budget. Il est forfaitaire et détaille les travaux prévus pour que vous puissiez décider en connaissance de cause.",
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
      "Plusieurs finitions sont possibles : enduit (avec un nuancier de couleurs), bardage bois, PVC ou fibrociment, ou plaquettes de parement. Elles permettent de moderniser l'aspect de la maison tout en l'isolant.",
  },
  {
    question: "Où intervenez-vous ?",
    answer:
      "Nous sommes installés à Denain et intervenons dans le département du Nord. Pour savoir si votre commune est couverte, le plus simple est de nous appeler ou d'indiquer votre code postal dans la demande de devis.",
  },
];

/** FAQ isolation par l'extérieur (informations générales, à faire relire). */
export const iteFaq: FaqItem[] = [
  {
    question: "Faut-il une autorisation pour isoler sa façade par l'extérieur ?",
    answer:
      "L'isolation par l'extérieur modifie l'aspect de la façade : elle demande en général une déclaration préalable de travaux en mairie, et des règles particulières peuvent s'appliquer en secteur protégé. Renseignez-vous auprès de votre mairie ; nous vous indiquons les éléments du projet utiles au dossier.",
  },
  {
    question: "Peut-on garder un aspect brique ?",
    answer:
      "Oui, c'est possible avec une finition en plaquettes de parement posées sur l'isolant. L'enduit et les bardages bois, PVC ou fibrociment offrent d'autres rendus, du plus classique au plus contemporain.",
  },
  {
    question: "Doit-on quitter la maison pendant les travaux ?",
    answer:
      "Non. L'essentiel du chantier se déroule à l'extérieur, depuis un échafaudage. Les interventions à l'intérieur sont limitées, par exemple pour les menuiseries si elles sont remplacées en même temps.",
  },
  {
    question: "Quel isolant utilisez-vous ?",
    answer:
      "Le choix dépend du support, de la finition et de votre projet : polystyrène, laine de roche ou fibre de bois sont les isolants les plus courants en isolation par l'extérieur. Il est précisé dans le devis.",
  },
];

/** FAQ isolation par l'intérieur. */
export const itiFaq: FaqItem[] = [
  {
    question: "Par où commencer pour isoler sa maison ?",
    answer:
      "Cela dépend de la maison. La toiture et les combles sont souvent un point à vérifier en premier, mais les murs, les planchers bas et les menuiseries comptent aussi. Nous faisons le point sur l'existant avant de proposer une solution.",
  },
  {
    question: "L'isolation par l'intérieur réduit-elle la surface habitable ?",
    answer:
      "Oui, légèrement : le doublage des murs prend quelques centimètres sur chaque paroi traitée. C'est un point que nous évaluons avec vous, pièce par pièce.",
  },
  {
    question: "Combles perdus ou combles aménagés : quelle différence ?",
    answer:
      "Des combles perdus ne sont pas habitables : on isole leur plancher, souvent en soufflant un isolant en vrac. Des combles aménagés sont habités : on isole alors sous la toiture, entre et sous les chevrons (les rampants).",
  },
  {
    question: "À quoi sert le pare-vapeur ?",
    answer:
      "Placé côté chauffé, il limite le passage de la vapeur d'eau de la maison vers l'isolant, où elle pourrait condenser. Sa mise en œuvre soignée, joints compris, contribue aussi à l'étanchéité à l'air.",
  },
];

/** FAQ menuiserie. */
export const menuiserieFaq: FaqItem[] = [
  {
    question: "PVC, bois ou aluminium : comment choisir ?",
    answer:
      "Le PVC demande peu d'entretien, le bois apporte un aspect chaleureux et demande un entretien régulier, l'aluminium permet des profils fins et de grandes surfaces vitrées. Votre style de maison, votre budget et vos attentes guident le choix : nous vous conseillons.",
  },
  {
    question: "Faut-il une autorisation pour changer ses fenêtres ?",
    answer:
      "Un remplacement à l'identique n'en demande généralement pas. Si l'aspect change (couleur, matériau, découpage des vitrages), une déclaration préalable en mairie peut être nécessaire. Renseignez-vous auprès de votre mairie.",
  },
  {
    question: "Posez-vous aussi les volets et les portes de garage ?",
    answer:
      "Oui : fenêtres, portes d'entrée, volets et portes de garage font partie de nos prestations de menuiserie.",
  },
];
