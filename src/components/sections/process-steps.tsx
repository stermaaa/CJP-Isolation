// « Votre projet, étape par étape » : frise verticale animée (StepsTimeline).
// Sur grand écran, le titre et une photo restent épinglés à gauche ; la photo,
// le compteur et la barre suivent l'étape en cours, en fondu.
import Image from "next/image";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { photos, type Photo } from "@/data/photos";
import { StepsTimeline } from "./steps-timeline";

/**
 * Déroulé d'un projet. Formulation générique à faire confirmer par l'entreprise
 * (voir CONTENT_CHECKLIST.md, « Déroulé d'un chantier type »).
 */
export const processSteps: { title: string; short: string; text: string; image: Photo }[] = [
  {
    title: "Vous nous présentez votre projet",
    short: "Votre demande",
    text: "Par téléphone ou via la demande de devis en ligne : quelques informations suffisent pour commencer.",
    image: photos.maisonPorteBleue,
  },
  {
    title: "Nous étudions votre logement",
    short: "Étude du logement",
    text: "Nous faisons le point sur l'existant et vos attentes pour identifier la solution la plus pertinente.",
    image: photos.chantierPlans,
  },
  {
    title: "Vous recevez un devis détaillé",
    short: "Devis détaillé",
    text: "Travaux, matériaux et finitions sont décrits clairement. Le devis est gratuit et sans engagement.",
    image: photos.murOsb,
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
      <div className="container-site lg:grid lg:grid-cols-12 lg:gap-12">
        {/* Grand écran : titre et photo épinglés à gauche, la photo suit l'étape en cours. */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading id="process-title" eyebrow={eyebrow} title={title} />
            <div aria-hidden="true" className="st-media relative mt-10 hidden aspect-[16/11] overflow-hidden rounded-3xl bg-sand shadow-[0_40px_80px_-50px_rgb(0_0_0/0.45)] lg:block">
              {processSteps.map((s) => (
                <div key={s.title} className="st-photo absolute inset-0">
                  <Image src={s.image.src} alt="" fill sizes="40vw" className="object-cover" style={{ objectPosition: s.image.position }} />
                </div>
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <span className="absolute top-4 left-4 rounded-lg bg-ink/55 px-3 py-1 text-xs text-stone/85">Photo d&apos;illustration</span>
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
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <StepsTimeline steps={processSteps} className="-mx-3 mt-8 lg:mt-0" />
        </div>
      </div>
    </section>
  );
}
