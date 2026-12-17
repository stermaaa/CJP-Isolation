// Inspiré du composant 21st.dev « Scroll Expansion Hero » (@arunachalam, MIT) :
// au défilement, la photo encadrée s'agrandit jusqu'à occuper tout l'écran,
// comme si l'on s'approchait de la maison.
// Adaptations CJP :
//  - mise en page éditoriale (texte à gauche, photo à droite) au lieu d'un média centré ;
//  - effet piloté en CSS pur (« scroll-driven animations ») : zéro JavaScript ;
//  - actif uniquement sur grand écran, sur les navigateurs compatibles, et si
//    l'utilisateur n'a pas demandé à réduire les animations ;
//  - la photo est préchargée en priorité (meilleur LCP) et le titre n'est jamais animé.
// Bandeau défilant : Magic UI « Marquee » (MIT), via 21st.dev.
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { CtaLink } from "@/components/ui/cta-link";
import { Marquee } from "@/components/ui/marquee";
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

export function RoofGlyph({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 14" className={cn("h-3 w-5 shrink-0 text-orange", className)}>
      <path fill="currentColor" d="M0 9.3 12 0l12 9.3V14L12 4.7 0 14Z" />
    </svg>
  );
}

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" data-header-dark className="hero-expand relative bg-ink text-stone">
      <div className="hero-track">
        <div className="flex flex-col lg:sticky lg:top-0 lg:block lg:h-svh lg:min-h-[660px] lg:overflow-hidden">
          {/* Photo */}
          <figure
            className={cn(
              "hero-frame relative order-2 mx-4 aspect-[4/5] overflow-hidden rounded-3xl sm:mx-8 sm:aspect-[16/10]",
              "lg:absolute lg:inset-0 lg:m-0 lg:aspect-auto lg:rounded-none",
              "lg:[clip-path:inset(17%_3.5%_8%_54%_round_24px)]",
            )}
          >
            <div className="hero-zoom absolute inset-0">
              <Image
                src={photos.denainPoste.src}
                alt={photos.denainPoste.alt}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 100vw, 92vw"
                className="object-cover object-[60%_45%]"
              />
            </div>
            <div
              aria-hidden="true"
              className="hero-veil absolute inset-0 hidden bg-gradient-to-r from-ink via-ink/80 to-ink/10 opacity-0 lg:block"
            />
            <figcaption className="absolute right-3 bottom-3 rounded-full bg-ink/60 px-2.5 py-1 text-xs text-stone/80 backdrop-blur lg:right-[calc(3.5%+1rem)] lg:bottom-[calc(8%+1rem)]">
              <span className="text-stone">{photos.denainPoste.place}</span> · Photo d&apos;illustration ·{" "}
              {photos.denainPoste.credit}
            </figcaption>
          </figure>

          {/* Texte */}
          <div className="container-site relative z-10 order-1 pt-32 pb-10 lg:flex lg:h-full lg:flex-col lg:justify-center lg:pt-24 lg:pb-0">
            <div className="lg:max-w-[50%] lg:pr-10">
              <p className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-stone/15 px-3.5 py-2 text-stone/80">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
                Isolation &amp; menuiserie · {company.address.city}, Nord
              </p>
              <h1 id="hero-title" className="mt-8 font-display text-h1">
                Une maison mieux isolée, <span className="text-orange">de la façade aux fenêtres.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lead text-stone/70">
                Isolation par l&apos;intérieur, isolation par l&apos;extérieur, remplacement de fenêtres, portes et
                volets : CJP Isolation améliore le confort de votre logement à {company.address.city} et dans le Nord.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <CtaLink href={quoteHref} size="lg">
                  Demander un devis gratuit
                </CtaLink>
                <CtaLink href={company.phone.href} variant="outline-light" size="lg">
                  {company.phone.display}
                </CtaLink>
              </div>
            </div>

            <p
              className="hero-hint absolute bottom-10 left-[clamp(1.25rem,4vw,3.5rem)] hidden items-center gap-3 text-sm text-stone/60"
              aria-hidden="true"
            >
              <ArrowDown className="size-4" />
              Faites défiler
            </p>
          </div>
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
