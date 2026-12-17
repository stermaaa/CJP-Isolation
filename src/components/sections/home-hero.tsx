// Hero d'accueil, adapté du composant 21st.dev « Scroll Expansion Hero »
// (@arunachalam) : au défilement, la photo placée sous le titre s'agrandit
// jusqu'à remplir l'écran, le titre remonte et s'efface, puis le texte et les
// boutons apparaissent sur la photo.
// Fond clair : halos flous + « Background Paths » de Kokonut UI (21st.dev). Titre : « Aurora Text »
// et badge « Animated Shiny Text » de Magic UI (21st.dev).
// Différences avec l'original : la photo démarre sous le titre et ne le recouvre jamais
// (hauteur mesurée, --t0), aucun blocage du défilement, pas de framer-motion
// (variable CSS --p), version fixe complète si l'on réduit les animations.
import { ArrowDown, Check } from "lucide-react";
import Image from "next/image";
import { AnimatedShinyText } from "@/components/21st/animated-shiny-text";
import { AuroraText } from "@/components/21st/aurora-text";
import { CtaLink } from "@/components/ui/cta-link";
import { SoftBackdrop } from "@/components/ui/soft-backdrop";
import { ShimmerCta } from "@/components/ui/shimmer-cta";
import { Marquee } from "@/components/ui/marquee";
import { company } from "@/data/company";
import { quoteHref } from "@/data/navigation";
import { photos } from "@/data/photos";
import { cn } from "@/lib/utils";
import { ScrollProgress } from "./scroll-progress";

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
    <>
      <ScrollProgress expandAt={0.8} aria-labelledby="hero-title" className="xh relative bg-paper text-anthracite">
        <div className="xh-stage">
          {/* Fond clair : halos flous et rubans « Background Paths » (Kokonut UI, 21st.dev) */}
          <div aria-hidden="true" className="xh-bg absolute inset-0">
            <SoftBackdrop />
          </div>

          {/* Titre */}
          <div data-measure className="xh-title container-site pt-32 text-center lg:pt-36">
            <p className="eyebrow inline-flex items-center gap-2.5 rounded-full bg-white/60 px-3.5 py-2 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.15)] ring-1 ring-black/[0.06] backdrop-blur-xl">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
              <AnimatedShinyText className="mx-0 max-w-none text-graphite/80 dark:text-graphite/80" shimmerWidth={140}>
                Isolation &amp; menuiserie<span className="hidden sm:inline"> · {company.address.city}, Nord</span>
              </AnimatedShinyText>
            </p>
            <h1 id="hero-title" className="xh-h1 mx-auto mt-6 max-w-[16ch] font-display sm:max-w-none">
              Une maison mieux isolée,{" "}
              <AuroraText colors={["#a1a1aa", "#e3a37c", "#a1a1aa", "#9fb6c9"]} speed={0.5}>
                de la façade aux fenêtres.
              </AuroraText>
            </h1>
          </div>

          {/* Photo qui s'agrandit */}
          <figure className="xh-media overflow-hidden">
            <Image
              src={photos.maisonEclairee.src}
              alt={photos.maisonEclairee.alt}
              fill
              preload
              fetchPriority="high"
              sizes="100vw"
              className="xh-img object-cover"
              style={{ objectPosition: photos.maisonEclairee.position }}
            />
            <div aria-hidden="true" className="xh-shade absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/45 to-ink/10" />
            <figcaption className="xh-cap absolute top-4 left-4 rounded-full bg-ink/55 px-3 py-1 text-xs text-stone/85 backdrop-blur-md">
              Photo d&apos;illustration
            </figcaption>
            <p aria-hidden="true" className="xh-hint absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink/55 px-4 py-2 text-sm text-stone/85 backdrop-blur-md">
              <ArrowDown className="size-4 animate-bounce" />
              Faites défiler
            </p>
          </figure>

          {/* Contenu final, sur la photo déployée */}
          <div className="xh-content">
            <div className="max-w-3xl">
              <p className="font-display text-title text-balance text-stone sm:text-h2">
                Pour un meilleur DPE, <span className="text-stone/60">une seule solution&nbsp;: CJP Isolation.</span>
              </p>
              <p className="mt-4 max-w-2xl text-stone/80 sm:text-lead">
                Isolation par l&apos;intérieur, par l&apos;extérieur, fenêtres, portes et volets : des solutions sur
                mesure pour votre maison, à {company.address.city} et dans tout le Nord.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
                <ShimmerCta href={quoteHref}>Demander un devis gratuit</ShimmerCta>
                <CtaLink href={company.phone.href} variant="outline-light" size="lg">
                  {company.phone.display}
                </CtaLink>
              </div>
              <ul className="mt-8 hidden flex-wrap gap-x-6 gap-y-3 text-sm text-stone/80 sm:flex">
                {reassurance.map((r) => (
                  <li key={r} className="flex items-center gap-2">
                    <span className="grid size-5 place-items-center rounded-full bg-white/15 text-white">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </ScrollProgress>

      {/* Bandeau des savoir-faire */}
      <div className="border-y border-border bg-paper py-6 text-anthracite lg:py-8">
        <p className="sr-only">Nos savoir-faire : {keywords.join(", ")}.</p>
        <Marquee pauseOnHover aria-hidden="true" className="[--duration:55s] [--gap:2.5rem]">
          {keywords.map((k) => (
            <span key={k} className="flex items-center gap-10 font-display text-3xl whitespace-nowrap text-anthracite/80 lg:text-4xl">
              {k}
              <RoofGlyph />
            </span>
          ))}
        </Marquee>
      </div>
    </>
  );
}
