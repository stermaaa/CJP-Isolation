// Hero d'accueil, adapté du composant 21st.dev « Scroll Expansion Hero »
// (@arunachalam) : au défilement, la photo placée sous le titre s'agrandit
// jusqu'à remplir l'écran, le titre remonte et s'efface, puis le texte et les
// boutons apparaissent sur la photo.
// Fond clair : halos flous + « Background Paths » de Kokonut UI (21st.dev). Titre : « Aurora Text »
// de Magic UI (21st.dev).
// Différences avec l'original : la photo démarre sous le titre et ne le recouvre jamais
// (hauteur mesurée, --t0), aucun blocage du défilement, pas de framer-motion
// (variable CSS --p), version fixe complète si l'on réduit les animations.
import { AppWindow, ArrowDown, Check, Home, Layers, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { AuroraText } from "@/components/21st/aurora-text";
import { CtaLink } from "@/components/ui/cta-link";
import { SoftBackdrop } from "@/components/ui/soft-backdrop";
import { ShimmerCta } from "@/components/ui/shimmer-cta";
import { company } from "@/data/company";
import { quoteHref } from "@/data/navigation";
import { photos } from "@/data/photos";
import { ScrollProgress } from "./scroll-progress";


// Repères posés sur la photo du hero (en % de l'image) : on voit d'emblée
// ce que traite CJP Isolation.
const hotspots = [
  { label: "Toiture et combles", x: "41%", y: "26%", mx: "45%", my: "27%", side: "right", mside: "right", icon: Home },
  { label: "Murs isolés", x: "39%", y: "54%", mx: "58%", my: "57%", side: "right", mside: "left", icon: Layers },
  { label: "Fenêtres et portes", x: "75%", y: "48%", mx: "49%", my: "44%", side: "left", mside: "right", icon: AppWindow },
] as const;

const reassurance = ["Devis gratuit et détaillé", "Un seul interlocuteur", `Basés à ${company.address.city}`];


export function HomeHero() {
  return (
    <>
      <ScrollProgress expandAt={0.8} aria-labelledby="hero-title" className="xh relative bg-paper text-anthracite">
        {/* Points d'aimantation du défilement : début, puis photo entièrement déployée. */}
        <span aria-hidden="true" className="snap-mark top-0" />
        <span aria-hidden="true" className="snap-mark top-[160svh]" />
        <div className="xh-stage">
          {/* Fond clair : halos flous et rubans « Background Paths » (Kokonut UI, 21st.dev) */}
          <div aria-hidden="true" className="xh-bg absolute inset-0">
            <SoftBackdrop />
          </div>

          {/* Titre */}
          <div data-measure className="xh-title container-site pt-28 text-center lg:pt-32">
            <p className="mb-5 inline-flex items-center gap-2 rounded-lg bg-white/70 px-3 py-1.5 text-sm text-graphite ring-1 ring-border backdrop-blur">
              <MapPin className="size-4 text-mist" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-anthracite">{company.address.city}</strong> · interventions dans tout le Nord (59)
              </span>
            </p>
            <h1 id="hero-title" className="xh-h1 mx-auto max-w-[16ch] font-display sm:max-w-none">
              Une maison mieux isolée,{" "}
              <AuroraText colors={["#a1a1aa", "#c8beb6", "#a1a1aa", "#b3bcc6"]} speed={0.5}>
                de la façade aux fenêtres.
              </AuroraText>
            </h1>
          </div>

          {/* Mobile : appel à l'action dès le premier écran, sans animation au défilement. */}
          <div className="xh-mcta container-site relative z-[1] mt-6 md:hidden">
            <p className="mx-auto max-w-[30ch] text-center text-graphite">
              Isolation intérieure, extérieure et menuiseries, à {company.address.city} et dans tout le Nord.
            </p>
            <div className="mt-5 flex items-center justify-center gap-2.5">
              <ShimmerCta href={quoteHref}>Devis gratuit</ShimmerCta>
              <a
                href={company.phone.href}
                aria-label={`Appeler le ${company.phone.display}`}
                className="grid size-[3.25rem] shrink-0 place-items-center rounded-xl bg-white text-anthracite ring-1 ring-border shadow-sm active:scale-95"
              >
                <Phone className="size-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Photo qui s'agrandit */}
          <figure className="xh-media overflow-hidden">
            {/* Cadre au format exact de la photo, recadré « cover » en CSS : les
                repères restent posés au bon endroit quel que soit l'écran. */}
            <div className="xh-frame">
              <Image
                src={photos.pavillon.src}
                alt={photos.pavillon.alt}
                fill
                preload
                fetchPriority="high"
                sizes="100vw"
                className="xh-img object-cover"
              />
              <ul aria-hidden="true" className="xh-spots">
                {hotspots.map((h) => (
                  <li key={h.label} className="xh-spot" data-side={h.side} data-mside={h.mside} style={{ "--x": h.x, "--mx": h.mx, "--y": h.y, "--my": h.my } as React.CSSProperties}>
                    <span className="xh-spot-dot" />
                    <span className="xh-spot-label">
                      <h.icon className="size-3.5 text-anthracite/70" strokeWidth={2.2} />
                      {h.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div aria-hidden="true" className="xh-shade absolute inset-0 bg-[linear-gradient(to_top,rgb(24_24_27/0.92),rgb(24_24_27/0.4)_55%,rgb(24_24_27/0.1)),linear-gradient(to_right,rgb(24_24_27/0.55),transparent_65%)]" />
            <p className="xh-mslogan absolute inset-x-5 bottom-5 font-display text-2xl leading-tight text-balance text-white md:hidden">
              Pour un meilleur DPE, <span className="text-white/70">une seule solution&nbsp;: CJP Isolation.</span>
            </p>
            <figcaption className="xh-cap absolute top-4 left-4 rounded-lg bg-ink/55 px-3 py-1 text-xs text-stone/85 backdrop-blur-md">
              Photo d&apos;illustration
            </figcaption>
            <p aria-hidden="true" className="xh-hint absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-lg bg-ink/55 px-4 py-2 text-sm text-stone/85 backdrop-blur-md">
              <ArrowDown className="size-4 animate-bounce" />
              Faites défiler
            </p>
          </figure>

          {/* Contenu final, sur la photo déployée */}
          <div className="xh-content">
            <div className="max-w-3xl">
              <p className="font-display text-title text-balance text-stone sm:text-h2">
                Pour un meilleur DPE, <span className="text-stone/75">une seule solution&nbsp;: CJP Isolation.</span>
              </p>
              <p className="mt-4 max-w-2xl text-stone/80 sm:text-lead">
                Isolation par l&apos;intérieur, par l&apos;extérieur, fenêtres, portes et volets : des solutions sur
                mesure pour votre maison, à {company.address.city} et dans tout le Nord.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
                <ShimmerCta href={quoteHref} tone="light">Demander un devis gratuit</ShimmerCta>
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

    </>
  );
}
