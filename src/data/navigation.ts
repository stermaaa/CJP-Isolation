export type NavItem = { label: string; href: string; description?: string };

export const mainNav: NavItem[] = [
  { label: "Menuiserie", href: "/menuiserie", description: "Portes, fenêtres, volets, portes de garage" },
  { label: "Isolation intérieure", href: "/isolation-thermique-par-linterieur", description: "Murs, combles, rampants, planchers bas" },
  { label: "Isolation extérieure", href: "/isolation-thermique-par-lexterieur", description: "Façades, enduits, bardages" },
  { label: "Réalisations", href: "/realisations" },
  { label: "L'entreprise", href: "/entreprise" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const legalNav: NavItem[] = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Confidentialité", href: "/politique-de-confidentialite" },
  { label: "Cookies", href: "/cookies" },
];

export const quoteHref = "/devis";
