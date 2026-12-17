// Hero d'accueil adapté du composant 21st.dev « Scroll Expansion Hero »
// (@arunachalam) : en défilant, la photo centrale s'agrandit jusqu'à remplir
// l'écran, l'image de fond s'efface et le titre s'écarte de part et d'autre,
// puis le texte et les boutons apparaissent.
// Différences avec l'original : aucun blocage du défilement (pas de
// preventDefault ni de scrollTo), pas de framer-motion (une variable CSS --p
// pilotée par le défilement), et une version fixe complète si l'utilisateur
// demande à réduire les animations.
import { ArrowDown, Check } from "lucide-react";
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
      <ScrollProgress expandAt={0.8} aria-labelledby="hero-title" data-header-dark className="xhero relative bg-ink text-stone">
        <div className="xhero-stage top-0 overflow-hidden">
          {/* Image de fond, qui s'efface */}
          <div aria-hidden="true" className="xhero-bg absolute inset-0">
            <Image
              src={photos.maisonsTuiles.src}
              alt=""
              fill
              preload
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: photos.maisonsTuiles.position }}
            />
            <div className="absolute inset-0 bg-ink/75" />
          </div>

          {/* Photo centrale, qui s'agrandit jusqu'à remplir l'écran */}
          <figure className="xhero-media absolute overflow-hidden">
            <Image
              src={photos.maisonLumiere.src}
              alt={photos.maisonLumiere.alt}
              fill
              preload
              fetchPriority="high"
              sizes="95vw"
              className="xhero-zoom object-cover"
              style={{ objectPosition: photos.maisonLumiere.position }}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/45 to-ink/20" />
            <div aria-hidden="true" className="xhero-dim absolute inset-0 bg-ink/35" />
            <figcaption className="xhero-late absolute top-4 left-4 rounded-full bg-ink/55 px-3 py-1 text-xs text-stone/85 backdrop-blur-md">
              Photo d&apos;illustration
            </figcaption>
          </figure>

          <div className="xhero-layout">
            {/* Titre, qui s'écarte de part et d'autre */}
            <div className="xhero-titlewrap pointer-events-none inset-0 flex flex-col justify-center">
              <p className="xhero-early eyebrow mb-7 rounded-full border border-stone/20 bg-ink/40 px-3.5 py-2 text-stone/85 backdrop-blur">
                Isolation &amp; menuiserie · {company.address.city}, Nord
              </p>
              <h1 id="hero-title" className="font-display text-display text-balance">
                <span className="xhero-left block">Une maison mieux isolée,</span>
                <span className="xhero-right block text-orange">de la façade aux fenêtres.</span>
              </h1>
            </div>

            {/* Contenu final, qui apparaît une fois la photo déployée */}
            <div className="xhero-content xhero-late">
              <div className="max-w-3xl">
                <p className="font-display text-title text-balance text-stone sm:text-h2">
                  Pour un meilleur DPE, <span className="text-orange">une seule solution : CJP Isolation.</span>
                </p>
                <p className="mt-4 max-w-2xl text-stone/80 sm:text-lead">
                  Isolation par l&apos;intérieur, par l&apos;extérieur, fenêtres, portes et volets : des solutions sur
                  mesure pour votre maison, à {company.address.city} et dans tout le Nord.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
                  <CtaLink href={quoteHref} size="lg">
                    Demander un devis gratuit
                  </CtaLink>
                  <CtaLink href={company.phone.href} variant="outline-light" size="lg">
                    {company.phone.display}
                  </CtaLink>
                </div>
                <ul className="mt-8 hidden flex-wrap gap-x-6 gap-y-3 text-sm text-stone/80 sm:flex">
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
          </div>

          <p aria-hidden="true" className="xhero-early xhero-hint absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 text-sm text-stone/70">
            <ArrowDown className="size-4 animate-bounce" />
            Faites défiler
          </p>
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
