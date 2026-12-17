import { FlickeringGrid } from "@/components/21st/flickering-grid";
import { CtaLink } from "@/components/ui/cta-link";
import { Accent } from "@/components/ui/section-heading";
import { ShimmerCta } from "@/components/ui/shimmer-cta";
import { company } from "@/data/company";
import { quoteHref } from "@/data/navigation";

/**
 * Appel à l'action final : panneau clair en dégradé pêche / bleu ciel, grille scintillante orange légère
 * (« Flickering Grid », Magic UI sur 21st.dev), toit du logo en filigrane et
 * bouton « Shimmer Button ».
 */
export function CtaBand({
  title = (
    <>
      Parlons de votre maison.<br />
      <Accent>Le devis est gratuit.</Accent>
    </>
  ),
  text = "Décrivez votre projet en quelques minutes : nous revenons vers vous pour en discuter et préparer un devis adapté.",
}: {
  title?: React.ReactNode;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="snap-section px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#fff1e6] via-white to-[#eef4fa] px-6 py-20 text-anthracite ring-1 ring-black/[0.05] sm:px-12 lg:px-20 lg:py-32">
        <FlickeringGrid
          aria-hidden="true"
          className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_80%_at_85%_20%,#000_10%,transparent_75%)]"
          squareSize={4}
          gridGap={6}
          color="#f58135"
          maxOpacity={0.22}
          flickerChance={0.1}
        />
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-20 -z-10 size-[40rem] rounded-full bg-[#ffd8bd]/70 blur-[120px]" />
        <svg
          aria-hidden="true"
          viewBox="0 0 1152 460"
          className="pointer-events-none absolute -top-4 right-[-14%] w-[75%] max-w-[60rem] text-anthracite/[0.035] lg:right-[-4%]"
        >
          <path fill="currentColor" d="M0 332L575 2L830 148L830 0L961 0L961 224L1152 333L1152 458L575 127L0 458Z" />
        </svg>
        <div className="relative max-w-4xl">
          <h2 id="cta-title" className="reveal font-display text-h1">
            {title}
          </h2>
          <p className="mt-8 max-w-xl text-lead text-graphite">{text}</p>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <ShimmerCta href={quoteHref}>Demander un devis gratuit</ShimmerCta>
            <CtaLink href={company.phone.href} variant="outline" size="lg">
              Appeler le {company.phone.display}
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  );
}
