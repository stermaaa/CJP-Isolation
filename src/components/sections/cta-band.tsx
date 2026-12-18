import { FlickeringGrid } from "@/components/21st/flickering-grid";
import { Phone } from "lucide-react";
import { QuoteStarter } from "@/components/funnel/quote-starter";
import { Accent } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import type { ProjectType } from "@/lib/contact-schema";

/**
 * Appel à l'action final : panneau clair en dégradé pêche / bleu ciel, grille scintillante orange légère
 * (« Flickering Grid », Magic UI sur 21st.dev), toit du logo en filigrane et
 * départ de demande en un geste (QuoteStarter) : type de travaux pré-choisi
 * selon la page, appel en option secondaire (structure du « Call to action »
 * de tommyjepsen sur 21st.dev : principal = devis, secondaire = appel).
 */
export function CtaBand({
  title = (
    <>
      Parlons de votre maison.<br />
      <Accent>Le devis est gratuit.</Accent>
    </>
  ),
  text = "Choisissez votre type de travaux : le formulaire s'ouvre déjà rempli. Nous revenons vers vous pour en discuter, puis nous préparons un devis adapté.",
  project,
}: {
  title?: React.ReactNode;
  text?: string;
  project?: ProjectType;
}) {
  return (
    <section aria-labelledby="cta-title" className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-sand via-white to-[#f1f4f7] px-6 py-20 text-anthracite ring-1 ring-black/[0.05] sm:px-12 lg:px-20 lg:py-32">
        <FlickeringGrid
          aria-hidden="true"
          className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_80%_at_85%_20%,#000_10%,transparent_75%)]"
          squareSize={4}
          gridGap={6}
          color="#a1a1aa"
          maxOpacity={0.18}
          flickerChance={0.1}
        />
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-20 -z-10 size-[40rem] rounded-full bg-[#eee7e1]/70 blur-[120px]" />
        <svg
          aria-hidden="true"
          viewBox="0 0 1152 460"
          className="pointer-events-none absolute -top-4 right-[-14%] w-[75%] max-w-[60rem] text-anthracite/[0.035] lg:right-[-4%]"
        >
          <path fill="currentColor" d="M0 332L575 2L830 148L830 0L961 0L961 224L1152 333L1152 458L575 127L0 458Z" />
        </svg>
        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <h2 id="cta-title" className="reveal font-display text-h1">
              {title}
            </h2>
            <p className="mt-8 max-w-xl text-lead text-graphite">{text}</p>
          </div>
          <div className="lg:col-span-6">
            <QuoteStarter project={project} id="cta-project" />
            <p className="mt-5 flex flex-wrap items-center gap-x-2 px-3 text-graphite">
              Vous préférez en parler ?
              <a href={company.phone.href} className="inline-flex items-center gap-1.5 font-semibold text-anthracite underline decoration-orange/50 underline-offset-4 hover:decoration-orange">
                <Phone aria-hidden="true" className="size-4 text-orange-deep" />
                {company.phone.display}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
