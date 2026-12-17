import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif, Inter } from "next/font/google";
import { MotionProvider } from "@/components/layout/motion-provider";
import { MobileCtaBar } from "@/components/layout/mobile-cta-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { company } from "@/data/company";
import { JsonLd, localBusinessJsonLd, siteUrl } from "@/lib/seo";
import "./globals.css";

// Polices auto-hébergées par Next.js (aucun appel à Google côté visiteur).
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap", axes: ["wdth"] });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-instrument",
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
  themeColor: "#1e1c1b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${inter.variable} ${archivo.variable} ${instrument.variable}`}>
      <body>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-orange focus:px-5 focus:py-3 focus:font-semibold focus:text-anthracite"
        >
          Aller au contenu
        </a>
        <JsonLd data={localBusinessJsonLd()} />
        <MotionProvider>
          <SiteHeader />
          <main id="contenu">{children}</main>
          <SiteFooter />
          <MobileCtaBar />
        </MotionProvider>
      </body>
    </html>
  );
}
