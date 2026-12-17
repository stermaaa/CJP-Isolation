import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/**
 * Plan du site. Les pages sont ajoutées ici au fur et à mesure de leur mise en
 * ligne (les articles du blog et les réalisations seront générés automatiquement).
 */
const routes: { path: string; priority: number }[] = [{ path: "/", priority: 1 }];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${siteUrl}${r.path}`, changeFrequency: "monthly", priority: r.priority }));
}
