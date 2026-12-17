import type { NextConfig } from "next";

/**
 * Redirections permanentes (301) des anciennes adresses du site
 * www.cjpisolation.fr vers la nouvelle arborescence, pour conserver le
 * référencement acquis. Les URL inchangées (/menuiserie, /contact, etc.) n'ont
 * pas besoin de redirection.
 */
export const legacyRedirects = [
  // Ancienne URL avec un double tiret
  { source: "/isolation-thermique--par-lexterieur", destination: "/isolation-thermique-par-lexterieur" },
  { source: "/nos-realisations", destination: "/realisations" },
  { source: "/politique-de-gestion-des-donnees-personnelles-et-cookies", destination: "/politique-de-confidentialite" },
  // Page vide sur l'ancien site : redirigée vers le devis en attendant un article validé sur les aides.
  { source: "/aides-financieres", destination: "/devis" },
] as const;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Code 301 explicite (demandé pour la migration SEO), plutôt que le 308 par défaut de Next.js.
    return legacyRedirects.map((r) => ({ ...r, statusCode: 301 as const }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
