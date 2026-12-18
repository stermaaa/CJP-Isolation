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
  /** Mots-clés affichés sous l'article. */
  tags?: string[];
  sections: { heading: string; paragraphs: string[]; list?: string[]; image?: Photo; tip?: string }[];
};

/** Rubriques du blog, dans l'ordre d'affichage des filtres. */
export const blogCategories = ["Isolation", "Isolation extérieure", "Isolation intérieure", "Menuiserie", "Projet"] as const;

export const posts: BlogPost[] = [
  {
    slug: "isolation-interieur-ou-exterieur-comment-choisir",
    title: "Isolation par l'intérieur ou par l'extérieur : comment choisir ?",
    excerpt:
      "Deux façons d'isoler les murs d'une maison, avec chacune ses atouts. Voici les critères qui orientent le choix, pour en parler sereinement avant de demander un devis.",
    date: "2026-12-18",
    readingMinutes: 4,
    category: "Isolation",
    image: photos.chantier,
    tags: ["ITI", "ITE", "Surface habitable", "Façade"],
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
        image: photos.ossatureMetallique,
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
        image: photos.panneauxIsolants,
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
        tip: "Les deux solutions peuvent se combiner : isolation par l'extérieur sur une façade arrière, par l'intérieur côté rue pour garder la brique.",
      },
    ],
  },
  ...morePosts(),
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Articles suivants (rédaction CJP Isolation, sans chiffre ni promesse). */
function morePosts(): BlogPost[] {
  return [
    {
      slug: "isoler-ses-combles-perdus",
      title: "Isoler ses combles perdus : pourquoi commencer par le toit",
      excerpt:
        "L'air chaud monte, et un grenier mal isolé laisse filer la chaleur de toute la maison. Voici comment se passe une isolation de combles perdus par soufflage, et ce qu'il faut vérifier avant.",
      date: "2026-12-18",
      readingMinutes: 4,
      category: "Isolation intérieure",
      image: photos.comblesIsolation,
      tags: ["Combles perdus", "Soufflage", "Laine en vrac", "Toiture"],
      sections: [
        {
          heading: "Combles perdus ou combles aménagés ?",
          paragraphs: [
            "On parle de combles perdus quand le grenier n'est pas habité : on y accède par une trappe, on n'y circule pas. Dans ce cas, on n'isole pas la toiture elle-même, mais le plancher du grenier, c'est-à-dire le plafond des pièces du dessous.",
            "Quand les combles sont aménagés en chambre ou en bureau, c'est sous la toiture qu'on isole, entre et sous les chevrons : on parle alors d'isolation des rampants.",
          ],
        },
        {
          heading: "Le soufflage : une couche épaisse et régulière",
          paragraphs: [
            "Dans des combles perdus, la technique la plus courante consiste à souffler un isolant en vrac, laine minérale ou ouate de cellulose, à l'aide d'une machine. L'isolant se dépose en couche continue et vient combler les recoins, autour des solives et des conduits.",
            "Des repères de hauteur sont fixés sur la charpente avant le soufflage, pour contrôler l'épaisseur atteinte en tout point.",
          ],
          image: photos.laineChevrons,
        },
        {
          heading: "Ce qu'on vérifie avant de souffler",
          paragraphs: ["Une bonne isolation de combles se prépare. Avant d'intervenir, nous contrôlons :"],
          list: [
            "l'état de la couverture : pas de fuite, pas de trace d'humidité sur la charpente ;",
            "les spots encastrés et les conduits de fumée, qui doivent être protégés par des capots ou des écarts au feu ;",
            "la trappe d'accès, à isoler elle aussi pour ne pas laisser un trou dans l'isolation ;",
            "les gaines électriques et la VMC, à repérer avant que l'isolant ne les recouvre.",
          ],
          tip: "Une fois l'isolant soufflé, on évite de marcher dans les combles : la laine tassée isole moins bien. Si vous stockez des affaires au grenier, prévoyez un chemin de circulation surélevé.",
        },
        {
          heading: "Et après ?",
          paragraphs: [
            "Les combles traités, la maison perd moins de chaleur par le haut. C'est souvent la première étape d'une rénovation, avant les murs, le plancher bas ou les fenêtres. Nous vous aidons à établir les priorités lors de la visite.",
          ],
        },
      ],
    },
    {
      slug: "finitions-isolation-exterieure-enduit-bardage-parement",
      title: "Enduit, bardage ou plaquettes : bien choisir la finition de son isolation extérieure",
      excerpt:
        "Une isolation par l'extérieur se termine toujours par une finition neuve. Enduit, bardage bois, PVC ou fibrociment, plaquettes de parement : ce qui les distingue, et comment choisir pour sa maison.",
      date: "2026-12-18",
      readingMinutes: 5,
      category: "Isolation extérieure",
      image: photos.enduitTexture,
      tags: ["ITE", "Enduit", "Bardage", "Plaquettes de parement", "Façade"],
      sections: [
        {
          heading: "La finition, c'est ce que l'on voit",
          paragraphs: [
            "Sous la finition, une isolation par l'extérieur se compose toujours d'un isolant fixé au mur. Ce qui change d'une maison à l'autre, c'est la peau : elle protège l'isolant de la pluie et des chocs, et donne son visage à la façade pour longtemps.",
          ],
        },
        {
          heading: "L'enduit : le plus courant",
          paragraphs: [
            "L'isolant reçoit d'abord un sous-enduit armé d'un treillis en fibre de verre, puis un enduit de finition teinté dans la masse. Le rendu peut être gratté, taloché ou plus lisse, et la teinte se choisit dans un nuancier.",
          ],
          list: ["Rendu sobre et uniforme", "Large choix de teintes", "Convient à la plupart des maisons"],
          image: photos.enduitTruelle,
        },
        {
          heading: "Le bardage : bois, PVC ou fibrociment",
          paragraphs: [
            "Avec un bardage, l'isolant est posé entre les montants d'une ossature fixée au mur, puis protégé par un pare-pluie. Les lames sont rapportées sur des tasseaux qui laissent une lame d'air ventilée derrière elles.",
            "Le bois apporte de la chaleur et vieillit naturellement, le PVC demande très peu d'entretien, le fibrociment offre un aspect plus minéral et une grande stabilité.",
          ],
          image: photos.maisonBardageNoir,
        },
        {
          heading: "Les plaquettes de parement : garder l'aspect brique",
          paragraphs: [
            "Dans le Nord, beaucoup de propriétaires tiennent à l'aspect brique de leur maison. Les plaquettes de parement sont de fines tranches de terre cuite collées sur l'isolant puis jointoyées : une fois terminé, le mur ressemble à une maçonnerie de briques.",
          ],
          image: photos.maisonPorteBleue,
          tip: "Mélanger les finitions est possible : enduit sur les étages, plaquettes en soubassement, bardage sur un pignon. C'est une façon de rythmer une grande façade.",
        },
        {
          heading: "Comment choisir",
          paragraphs: ["Quelques questions orientent le choix :"],
          list: [
            "Quel style pour la maison et pour la rue ? Le plan local d'urbanisme peut encadrer teintes et matériaux.",
            "Quel entretien êtes-vous prêt à faire dans les années à venir ?",
            "La façade est-elle exposée aux chocs, par exemple en bord de trottoir ?",
            "Quel budget pour la finition, en plus de l'isolation ?",
          ],
        },
      ],
    },
    {
      slug: "fenetres-pvc-bois-ou-aluminium",
      title: "Fenêtres PVC, bois ou aluminium : lequel choisir pour sa maison ?",
      excerpt:
        "Trois matériaux, trois caractères. Isolation, entretien, style, lumière : un tour d'horizon simple pour choisir ses nouvelles fenêtres en connaissance de cause.",
      date: "2026-12-18",
      readingMinutes: 4,
      category: "Menuiserie",
      image: photos.fenetreBrique,
      tags: ["Fenêtres", "PVC", "Bois", "Aluminium", "Double vitrage"],
      sections: [
        {
          heading: "Le vitrage compte autant que le cadre",
          paragraphs: [
            "Une fenêtre, c'est un cadre et un vitrage. Aujourd'hui, le double vitrage à isolation renforcée est la base en rénovation, quel que soit le matériau du cadre. Le choix du matériau se fait donc surtout sur l'entretien, l'esthétique et la finesse des profils.",
          ],
        },
        {
          heading: "Le PVC : pratique et isolant",
          paragraphs: [
            "C'est le matériau le plus posé en rénovation. Ses profils à plusieurs chambres isolent bien, il ne demande qu'un nettoyage, et il existe en de nombreuses teintes, y compris en aspect bois.",
          ],
          image: photos.fenetreDoubleBattant,
        },
        {
          heading: "Le bois : chaleureux et authentique",
          paragraphs: [
            "Le bois s'accorde naturellement avec les maisons anciennes et les façades en brique. Il isole bien, mais demande un entretien régulier, lasure ou peinture, pour garder sa tenue dans le temps.",
          ],
          image: photos.fenetreBanquette,
        },
        {
          heading: "L'aluminium : fin et lumineux",
          paragraphs: [
            "Rigide, l'aluminium permet des profils plus fins et donc plus de vitrage pour une même ouverture. Il convient aux grandes baies et aux lignes contemporaines. Il doit être à rupture de pont thermique pour bien isoler.",
          ],
          image: photos.fenetresNoiresBrique,
          tip: "Sur une façade en brique du Nord, des menuiseries de teinte sombre, gris anthracite ou noir, mettent la brique en valeur. Le blanc reste intemporel.",
        },
        {
          heading: "Et la pose ?",
          paragraphs: [
            "Une fenêtre performante mal posée laisse passer l'air. Calage, fixation, calfeutrement et joints font la différence. Nous vous expliquons la pose prévue, en rénovation sur l'ancien dormant ou en dépose totale, lors du devis.",
          ],
        },
      ],
    },
    {
      slug: "pose-de-fenetre-renovation-ou-depose-totale",
      title: "Remplacer ses fenêtres : pose en rénovation ou dépose totale ?",
      excerpt:
        "Deux façons de changer une fenêtre, avec chacune ses atouts. On vous explique la différence, ce que ça change chez vous le jour du chantier, et comment on choisit.",
      date: "2026-12-18",
      readingMinutes: 3,
      category: "Menuiserie",
      image: photos.fenetreEnPose,
      tags: ["Remplacement de fenêtres", "Pose en rénovation", "Dépose totale", "Étanchéité"],
      sections: [
        {
          heading: "La pose en rénovation",
          paragraphs: [
            "On retire les parties ouvrantes de l'ancienne fenêtre et l'on garde son cadre fixe, le dormant, s'il est sain. La nouvelle fenêtre vient se fixer dessus, puis des habillages recouvrent la jonction.",
          ],
          list: ["Chantier rapide et propre", "Pas de reprise des murs ni des peintures", "Le cadre ajouté réduit un peu la surface vitrée"],
          image: photos.fenetreDepose,
        },
        {
          heading: "La dépose totale",
          paragraphs: [
            "Toute l'ancienne fenêtre est retirée, cadre compris. La nouvelle est posée directement dans la maçonnerie, puis les tableaux et l'appui sont repris.",
          ],
          list: ["Surface vitrée maximale", "Étanchéité refaite entièrement", "Plus de finitions à prévoir autour"],
          image: photos.fenetreEnPose,
        },
        {
          heading: "Comment on choisit",
          paragraphs: [
            "Tout dépend de l'état de l'ancien dormant, de la taille de l'ouverture et de vos projets. Un dormant abîmé ou une isolation des murs prévue en même temps orientent plutôt vers la dépose totale.",
          ],
          tip: "Dans les deux cas, ce qui garantit l'étanchéité, c'est le calfeutrement : mousse isolante, bande d'étanchéité et joint mastic tout autour du cadre.",
          image: photos.fenetreJoint,
        },
      ],
    },
    {
      slug: "preparer-son-projet-de-renovation-energetique",
      title: "Préparer son projet de rénovation : par où commencer ?",
      excerpt:
        "Toiture, murs, fenêtres, plancher : quand tout semble à faire, il faut des priorités. Une méthode simple pour y voir clair avant de demander des devis.",
      date: "2026-12-18",
      readingMinutes: 4,
      category: "Projet",
      image: photos.plansRenovation,
      tags: ["Rénovation", "Priorités", "Devis", "Confort"],
      sections: [
        {
          heading: "Partir de ce que vous ressentez",
          paragraphs: [
            "Des pièces froides malgré le chauffage, des courants d'air près des fenêtres, un étage étouffant l'été, de la condensation sur les vitres : ces signes en disent déjà long sur les points faibles de la maison.",
          ],
          image: photos.radiateurFenetre,
        },
        {
          heading: "Traiter l'enveloppe dans le bon ordre",
          paragraphs: ["En règle générale, on avance du plus déperditif au plus localisé :"],
          list: [
            "la toiture et les combles, par où la chaleur s'échappe en premier ;",
            "les murs, par l'intérieur ou par l'extérieur ;",
            "les fenêtres et portes, pour supprimer les infiltrations d'air ;",
            "le plancher bas, au-dessus d'une cave ou d'un vide sanitaire.",
          ],
          tip: "Si vous changez les fenêtres avant d'isoler les murs par l'extérieur, pensez dès maintenant à la position des futures fenêtres et à la longueur des appuis.",
        },
        {
          heading: "Isoler avant de changer le chauffage",
          paragraphs: [
            "Une maison mieux isolée a besoin de moins de puissance pour être chauffée. Isoler d'abord permet de dimensionner ensuite un équipement de chauffage plus juste.",
          ],
          image: photos.thermostat,
        },
        {
          heading: "Un seul interlocuteur",
          paragraphs: [
            "Murs, toiture, façade et menuiseries se répondent. Les confier à une même entreprise, c'est s'assurer que les jonctions entre les travaux sont traitées, et avoir une seule personne à appeler.",
            "Nous venons voir votre maison, nous vous aidons à fixer les priorités et nous vous remettons un devis gratuit et détaillé.",
          ],
        },
      ],
    },
  ];
}
