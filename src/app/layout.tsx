import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { MobileCtaBar } from "@/components/layout/mobile-cta-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { UnveilObserver } from "@/components/layout/unveil-observer";
import { company } from "@/data/company";
import { JsonLd, localBusinessJsonLd, siteUrl } from "@/lib/seo";
import "./globals.css";

// Polices auto-hébergées par Next.js (aucun appel à Google côté visiteur).
// Geist pour le texte et les titres, Instrument Serif italique pour les mots mis en valeur.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CJP Isolation | Isolation et menuiserie à Denain (Nord)",
    template: "%s | CJP Isolation",
  },
  description:
    "Isolation thermique par l'intérieur et par l'extérieur, menuiseries PVC, bois et aluminium à Denain et dans le Nord. Devis gratuit.",
  applicationName: company.name,
  openGraph: { siteName: company.name, locale: "fr_FR", type: "website" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${geist.variable} ${geistMono.variable} ${serif.variable}`} data-scroll-behavior="smooth">
      <body>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-orange focus:px-5 focus:py-3 focus:font-semibold focus:text-anthracite"
        >
          Aller au contenu
        </a>
        <JsonLd data={localBusinessJsonLd()} />
        <SiteHeader />
        <main id="contenu">{children}</main>
        <SiteFooter />
        <MobileCtaBar />
        <UnveilObserver />
      </body>
    </html>
  );
}
