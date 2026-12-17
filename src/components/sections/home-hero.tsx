// Inspiré du composant 21st.dev « Scroll Expansion Hero » (@arunachalam, MIT) :
// au défilement, la photo encadrée s'agrandit jusqu'à occuper tout l'écran,
// comme si l'on s'approchait de la maison.
// Adaptations CJP :
//  - mise en page éditoriale (texte à gauche, photo à droite) au lieu d'un média centré ;
//  - l'effet est piloté en CSS pur (« scroll-driven animations ») au lieu de
//    Framer Motion : zéro JavaScript, aucune incidence sur le chargement ;
//  - actif uniquement sur grand écran, sur les navigateurs compatibles, et si
//    l'utilisateur n'a pas demandé à réduire les animations. Sinon, la photo reste
//    encadrée (desktop) ou posée sous le texte (mobile) ;
//  - la photo est préchargée en priorité (meilleur LCP) et le titre n'est jamais animé.
import { ArrowDown, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { company } from "@/data/company";
import { quoteHref } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" data-header-dark className="hero-expand relative bg-ink text-stone">
      <div className="hero-track">
        <div className="flex flex-col lg:sticky lg:top-0 lg:block lg:h-svh lg:min-h-[640px] lg:overflow-hidden">
          {/* Photo */}
          <figure
            className={cn(
              "hero-frame relative order-2 mx-5 mb-6 aspect-[4/5] overflow-hidden rounded-2xl sm:mx-8 sm:aspect-[16/10]",
              "lg:absolute lg:inset-0 lg:m-0 lg:aspect-auto lg:rounded-none",
              "lg:[clip-path:inset(20%_4%_10%_52%_round_20px)]",
            )}
          >
            <div className="hero-zoom absolute inset-0">
              <Image
                src="/images/illustrations/maison-contemporaine-facade.jpg"
                alt="Maison contemporaine à la façade enduite claire et habillée de bois, entourée d'arbres"
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 100vw, 92vw"
                className="object-cover object-[50%_60%]"
              />
            </div>
            {/* Voile qui garde le texte lisible une fois la photo en plein écran */}
            <div
              aria-hidden="true"
              className="hero-veil absolute inset-0 hidden bg-gradient-to-r from-ink via-ink/75 to-ink/10 opacity-0 lg:block"
            />
            <figcaption className="absolute right-3 bottom-3 rounded-full bg-ink/60 px-2.5 py-1 text-[0.68rem] text-stone/80 backdrop-blur lg:right-[calc(4%+1rem)] lg:bottom-[calc(10%+1rem)]">
              Photo d&apos;illustration
            </figcaption>
          </figure>

          {/* Texte */}
          <div className="container-site relative z-10 order-1 pt-32 pb-10 lg:flex lg:h-full lg:flex-col lg:justify-center lg:pt-16 lg:pb-0">
            <div className="lg:max-w-[46%]">
              <p className="eyebrow flex items-center gap-3 text-orange">
                <span aria-hidden="true" className="h-px w-8 bg-orange" />
                Isolation &amp; menuiserie · {company.address.city}, Nord
              </p>
              <h1
                id="hero-title"
                className="mt-6 font-display text-[clamp(2.6rem,6.4vw,5.6rem)] leading-[0.98] font-medium tracking-[-0.035em]"
              >
                Une maison mieux isolée, <span className="accent-serif text-orange">de la façade aux fenêtres.</span>
              </h1>
              <p className="mt-7 max-w-lg text-lg leading-relaxed text-stone/75">
                Isolation par l&apos;intérieur, isolation par l&apos;extérieur, remplacement de fenêtres, portes et
                volets : CJP Isolation améliore le confort de votre logement à {company.address.city} et dans le Nord.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href={quoteHref} className={buttonVariants({ size: "lg" })}>
                  Demander un devis gratuit
                </Link>
                <a href={company.phone.href} className={buttonVariants({ variant: "outline-light", size: "lg" })}>
                  <Phone aria-hidden="true" />
                  {company.phone.display}
                </a>
              </div>
            </div>

            <p
                className="hero-hint absolute bottom-10 left-[clamp(1.25rem,4vw,3rem)] hidden items-center gap-3 text-sm text-stone/60"
                aria-hidden="true"
              >
                <ArrowDown className="size-4 animate-bounce" />
                Faites défiler
              </p>
          </div>
        </div>
      </div>
    </section>
  );
}
