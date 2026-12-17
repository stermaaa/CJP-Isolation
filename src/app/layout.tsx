import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { MobileCtaBar } from "@/components/layout/mobile-cta-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { UnveilObserver } from "@/components/layout/unveil-observer";
import { company } from "@/data/company";
import { JsonLd, localBusinessJsonLd, siteUrl } from "@/lib/seo";
import "./globals.css";

// Police auto-hébergée par Next.js (aucun appel à Google côté visiteur).
// Variable en graisse et en largeur : titres condensés, texte courant normal.
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
  axes: ["wdth"],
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
  themeColor: "#1e1c1b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={instrumentSans.variable} data-scroll-behavior="smooth">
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
