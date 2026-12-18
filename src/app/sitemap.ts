import type { MetadataRoute } from "next";
import { posts } from "@/data/blog";
import { siteUrl } from "@/lib/seo";

/**
 * Plan du site. Les pages sont ajoutées ici au fur et à mesure de leur mise en
 * ligne (les articles du blog et les réalisations seront générés automatiquement).
 */
const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/isolation-thermique-par-lexterieur", priority: 0.9 },
  { path: "/isolation-thermique-par-linterieur", priority: 0.9 },
  { path: "/menuiserie", priority: 0.9 },
  { path: "/devis", priority: 0.8 },
  { path: "/entreprise", priority: 0.7 },
  { path: "/realisations", priority: 0.6 },
  { path: "/contact", priority: 0.6 },
  { path: "/blog", priority: 0.6 },
  ...posts.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.5 })),
  { path: "/mentions-legales", priority: 0.2 },
  { path: "/politique-de-confidentialite", priority: 0.2 },
  { path: "/cookies", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${siteUrl}${r.path}`, changeFrequency: "monthly", priority: r.priority }));
}
