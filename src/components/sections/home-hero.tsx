// Hero d'accueil. Inspiré des heros plein cadre de 21st.dev (« Hero Parallax »,
// « Scroll Media Expansion ») :
//  - à l'arrivée, la photo se dévoile du haut vers le bas (le bas reste fixe)
//    et le titre monte ligne par ligne derrière un masque ;
//  - au défilement, la photo se détache en carte arrondie et le texte remonte
//    en s'effaçant (variable CSS --p publiée par <ScrollProgress>).
// Le titre reste dans le flux normal : il passe à la ligne et ne peut jamais
// sortir de l'écran. Aucun effet si l'utilisateur réduit les animations.
import { Check } from "lucide-react";
import Image from "next/image";
import { CtaLink } from "@/components/ui/cta-link";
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
      <ScrollProgress
        range="exit"
        aria-labelledby="hero-title"
        data-header-dark
        className="hero relative isolate flex min-h-[max(100svh,40rem)] flex-col justify-end overflow-hidden bg-ink text-stone"
      >
        {/* Photo plein cadre */}
        <figure className="hero-photo absolute inset-0 -z-10 overflow-hidden">
          <Image
            src={photos.maisonLumiere.src}
            alt={photos.maisonLumiere.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="hero-photo-img object-cover"
            style={{ objectPosition: photos.maisonLumiere.position }}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/20 to-transparent" />
          <figcaption className="absolute top-24 right-4 rounded-full bg-ink/55 px-3 py-1 text-xs text-stone/85 backdrop-blur-md sm:right-6 lg:top-28">
            Photo d&apos;illustration
          </figcaption>
        </figure>

        <div className="hero-content container-site pt-36 pb-12 lg:pb-16">
          <p className="hero-in eyebrow inline-flex items-center gap-2.5 rounded-full border border-stone/20 bg-ink/40 px-3.5 py-2 text-stone/85 backdrop-blur [--d:0.35s]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
            Isolation &amp; menuiserie<span className="hidden sm:inline"> · {company.address.city}, Nord</span>
          </p>
          <h1 id="hero-title" className="mt-7 font-display text-display">
            <span className="hero-line">
              <span className="[--d:0.45s]">Une maison mieux isolée,</span>
            </span>{" "}
            <span className="hero-line">
              <span className="text-orange [--d:0.58s]">de la façade aux fenêtres.</span>
            </span>
          </h1>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="hero-in lg:col-span-7 [--d:0.75s]">
              <p className="max-w-2xl text-lead text-stone/80">
                Pour un meilleur DPE, une seule solution&nbsp;: isolation par l&apos;intérieur, par l&apos;extérieur,
                fenêtres, portes et volets sur mesure, à {company.address.city} et dans tout le Nord.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <CtaLink href={quoteHref} size="lg">
                  Demander un devis gratuit
                </CtaLink>
                <CtaLink href={company.phone.href} variant="outline-light" size="lg">
                  {company.phone.display}
                </CtaLink>
              </div>
            </div>
            <ul className="hero-in flex flex-wrap gap-x-6 gap-y-3 text-sm text-stone/80 lg:col-span-5 lg:justify-end [--d:0.9s]">
              {reassurance.map((r) => (
                <li key={r} className="flex items-center gap-2">
                  <span className="grid size-5 place-items-center rounded-full bg-orange/20 text-orange">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </ScrollProgress>

      {/* Bandeau des savoir-faire */}
      <div className="border-t border-stone/10 bg-ink py-6 text-stone lg:py-8">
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
    </>
  );
}
