// « Votre projet, étape par étape » : frise verticale animée (StepsTimeline).
// Sur grand écran, le titre et une photo restent épinglés à gauche ; la photo,
// le compteur et la barre suivent l'étape en cours, en fondu.
import Image from "next/image";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { PhoneCall } from "lucide-react";
import { company } from "@/data/company";
import { photos, type Photo } from "@/data/photos";
import { ShimmerCta } from "@/components/ui/shimmer-cta";
import { StepsTimeline } from "./steps-timeline";

/**
 * Déroulé d'un projet. Formulation générique à faire confirmer par l'entreprise
 * (voir CONTENT_CHECKLIST.md, « Déroulé d'un chantier type »).
 */
export const processSteps: { title: string; short: string; text: string; image: Photo | null }[] = [
  {
    title: "Vous nous présentez votre projet",
    short: "Votre demande",
    text: "Par téléphone ou via la demande de devis en ligne : quelques informations suffisent pour commencer.",
    image: null,
  },
  {
    title: "Nous étudions votre logement",
    short: "Étude du logement",
    text: "Nous faisons le point sur l'existant et vos attentes pour identifier la solution la plus pertinente.",
    image: photos.maisonPorteBleue,
  },
  {
    title: "Vous recevez un devis détaillé",
    short: "Devis détaillé",
    text: "Travaux, matériaux et finitions sont décrits clairement. Le devis est gratuit et sans engagement.",
    image: photos.chantierPlans,
  },
  {
    title: "Nous réalisons les travaux",
    short: "Travaux",
    text: "Nos équipes interviennent chez vous, puis nous faisons le point ensemble à la fin du chantier.",
    image: photos.facadeEchafaudage,
  },
  {
    title: "Vous profitez de votre maison",
    short: "Votre maison",
    text: "Une maison mieux isolée, plus agréable à vivre en hiver comme en été.",
    image: photos.salonCheminee,
  },
];

export function ProcessSteps({
  eyebrow = "Votre projet, étape par étape",
  title = (
    <>
      Du premier appel <Accent>à la fin du chantier.</Accent>
    </>
  ),
}: {
  eyebrow?: string;
  title?: React.ReactNode;
}) {
  const n = processSteps.length;
  return (
    <section aria-labelledby="process-title" data-steps-root data-active="0" className="snap-section bg-paper py-16 text-anthracite sm:py-20 lg:py-28">
      <div className="container-site">
        <SectionHeading id="process-title" eyebrow={eyebrow} title={title} />
        <div className="lg:mt-14 lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Grand écran : visuel épinglé au milieu de l'écran, il suit l'étape en cours. */}
          <div className="hidden lg:col-span-5 lg:block">
            <div aria-hidden="true" className="st-media sticky top-[23svh] h-[58svh] overflow-hidden rounded-3xl bg-ink shadow-[0_40px_80px_-50px_rgb(0_0_0/0.45)]">
              {processSteps.map((s) => (
                <div key={s.title} className="st-photo absolute inset-0">
                  {s.image ? (
                    <>
                      <Image src={s.image.src} alt="" fill sizes="40vw" className="object-cover" style={{ objectPosition: s.image.position }} />
                      <span className="absolute top-4 left-4 z-10 rounded-lg bg-ink/55 px-3 py-1 text-xs text-stone/85">Photo d&apos;illustration</span>
                    </>
                  ) : (
                    // Étape 1 : pas de photo, le visuel montre les deux façons de nous contacter.
                    <div className="st-call absolute inset-0 flex flex-col items-center justify-center gap-5 pb-16 text-center">
                      <span className="st-ring grid size-20 place-items-center rounded-3xl bg-orange text-white">
                        <PhoneCall className="size-9" strokeWidth={1.8} />
                      </span>
                      <span className="font-display text-3xl text-white tabular-nums xl:text-4xl">{company.phone.display}</span>
                      <span className="rounded-full bg-white/10 px-4 py-1.5 text-sm text-white/75 ring-1 ring-white/15">ou demande de devis en ligne</span>
                    </div>
                  )}
                </div>
              ))}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <div className="absolute inset-x-6 bottom-5">
                <div className="relative h-7">
                  {processSteps.map((s, i) => (
                    <p key={s.title} className="st-cap absolute inset-0 font-display text-xl text-white">
                      <span className="text-orange tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-white/50"> / {String(n).padStart(2, "0")}</span>
                      <span className="ml-3">{s.short}</span>
                    </p>
                  ))}
                </div>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/20">
                  <div className="st-bar h-full origin-left rounded-full bg-orange" />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <StepsTimeline steps={processSteps} className="-mx-3 mt-8 lg:mt-0" />
          </div>
        </div>
        {/* Passerelle vers la demande : l'étape 1, c'est maintenant. */}
        <div className="mt-10 flex flex-col gap-5 rounded-2xl bg-ink p-6 text-stone sm:flex-row sm:items-center sm:justify-between sm:p-8 lg:mt-12">
          <div>
            <p className="font-display text-2xl leading-tight sm:text-3xl">
              Prêt pour l&apos;étape 1&nbsp;? <span className="text-stone/50">On commence quand vous voulez.</span>
            </p>
            <p className="mt-2 text-sm text-stone/65">Devis gratuit et sans engagement.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
            <a href={company.phone.href} className="hidden items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-semibold text-stone ring-1 ring-white/20 transition-colors hover:bg-white/10 md:inline-flex">
              <PhoneCall aria-hidden="true" className="size-4 text-orange" /> {company.phone.display}
            </a>
            <ShimmerCta href="#demande" tone="orange">Faire ma demande</ShimmerCta>
          </div>
        </div>
      </div>
    </section>
  );
}
