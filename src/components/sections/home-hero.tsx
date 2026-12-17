// Hero d'accueil, inspiré des « Hero Sections » à image de 21st.dev
// (composition texte + grande photo encadrée, cartes flottantes).
// Volontairement statique : rien ne bouge ni ne se superpose au défilement.
// Bandeau défilant : Magic UI « Marquee » (MIT), via 21st.dev.
import { Check } from "lucide-react";
import { CtaLink } from "@/components/ui/cta-link";
import { Marquee } from "@/components/ui/marquee";
import { PhotoFrame } from "@/components/ui/photo-frame";
import { company } from "@/data/company";
import { quoteHref } from "@/data/navigation";
import { photos } from "@/data/photos";
import { cn } from "@/lib/utils";

const keywords = [
  "Isolation des murs",
  "Combles perdus",
  "Toitures et rampants",
  "Planchers bas",
  "Isolation par l'extérieur",
  "Enduit",
  "Bardage",
  "Plaquettes de parement",
  "Fenêtres",
  "Portes d'entrée",
  "Volets",
  "Portes de garage",
];

const reassurance = ["Devis gratuit et détaillé", "Un seul interlocuteur", `Basés à ${company.address.city}`];

export function RoofGlyph({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 14" className={cn("h-3 w-5 shrink-0 text-orange", className)}>
      <path fill="currentColor" d="M0 9.3 12 0l12 9.3V14L12 4.7 0 14Z" />
    </svg>
  );
}

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" data-header-dark className="relative bg-ink text-stone">
      <div className="container-site grid gap-12 pt-32 pb-16 lg:min-h-[min(100svh,58rem)] lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-36 lg:pb-20">
        {/* Texte */}
        <div className="lg:col-span-6">
          <p className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-stone/15 px-3.5 py-2 text-stone/80">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
            Isolation &amp; menuiserie · {company.address.city}, Nord
          </p>
          <h1 id="hero-title" className="mt-8 font-display text-h1 text-balance">
            Une maison mieux isolée, <span className="text-orange">de la façade aux fenêtres.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lead text-stone/70">
            Isolation par l&apos;intérieur, par l&apos;extérieur, remplacement de fenêtres, portes et volets : CJP
            Isolation améliore le confort de votre maison à {company.address.city} et dans le Nord.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaLink href={quoteHref} size="lg">
              Demander un devis gratuit
            </CtaLink>
            <CtaLink href={company.phone.href} variant="outline-light" size="lg">
              {company.phone.display}
            </CtaLink>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-stone/70">
            {reassurance.map((r) => (
              <li key={r} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-orange/15 text-orange">
                  <Check className="size-3" aria-hidden="true" />
                </span>
                {r}
              </li>
            ))}
          </ul>
        </div>

        {/* Photo */}
        <div className="lg:col-span-6">
          <PhotoFrame
            photo={photos.maisonLumiere}
            priority
            sizes="(min-width: 1024px) 45vw, 92vw"
            className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[5/6]"
          >
            <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2 sm:inset-x-5 sm:bottom-5">
              {["Isolation intérieure", "Isolation extérieure", "Menuiserie"].map((s) => (
                <span key={s} className="rounded-full bg-paper/90 px-3.5 py-1.5 text-sm font-medium text-anthracite backdrop-blur">
                  {s}
                </span>
              ))}
            </div>
          </PhotoFrame>
        </div>
      </div>

      {/* Bandeau des savoir-faire */}
      <div className="border-t border-stone/10 py-6 lg:py-8">
        <p className="sr-only">Nos savoir-faire : {keywords.join(", ")}.</p>
        <Marquee pauseOnHover aria-hidden="true" className="[--duration:55s] [--gap:2.5rem]">
          {keywords.map((k) => (
            <span key={k} className="flex items-center gap-10 font-display text-3xl whitespace-nowrap text-stone/85 lg:text-4xl">
              {k}
              <RoofGlyph />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
