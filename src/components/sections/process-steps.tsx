// « Votre projet, étape par étape » : section épinglée qui avance d'une étape
// à chaque cran de défilement. Une frise numérotée en haut montre où l'on en
// est ; l'étape en cours est nette et mise en avant, les autres sont voilées
// (les passées portent une coche), avec un temps d'arrêt sur chaque étape.
// Sans animation (réduction demandée) : simple rangée défilable au doigt.
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { photos, type Photo } from "@/data/photos";
import { ScrollProgress } from "./scroll-progress";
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
    <ScrollProgress
      aria-labelledby="process-title"
      className="snap-section hs bg-paper text-anthracite"
      steps={processSteps.length}
      style={{ "--n": n } as React.CSSProperties}
    >
      <div className="hs-stage">
        <div className="container-site flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="process-title" eyebrow={eyebrow} title={title} />
          <p aria-hidden="true" className="hs-count hidden text-sm text-graphite lg:block">
            Faites défiler pour avancer d&apos;étape en étape
          </p>
        </div>

        {/* Frise : un repère par étape, la ligne se remplit au fil des étapes. */}
        <ol aria-hidden="true" className="hs-stepper container-site mt-8">
          {processSteps.map((s, i) => (
            <li key={s.title} className="hs-node" style={{ "--i": i } as React.CSSProperties}>
              <span className="hs-dot">
                <span className="hs-num">{i + 1}</span>
                <Check className="hs-tick size-3.5" strokeWidth={3} />
              </span>
              <span className="hs-node-label">{s.short}</span>
            </li>
          ))}
        </ol>

        <StepsTimeline steps={processSteps} className="container-site mt-8 md:hidden" />

        <ol className="hs-track mt-8">
          {processSteps.map((s, i) => (
            <li key={s.title} className="hs-card group" style={{ "--i": i } as React.CSSProperties}>
              <figure data-unveil className="relative overflow-hidden rounded-2xl bg-sand">
                <div className="hs-photo relative">
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="(min-width: 640px) 30rem, 80vw"
                    className="object-cover"
                    style={{ objectPosition: s.image.position }}
                  />
                </div>
                <figcaption className="absolute top-4 left-4 rounded-lg bg-ink/55 px-3 py-1 text-xs text-stone/85 backdrop-blur-md">
                  Photo d&apos;illustration
                </figcaption>
                <span aria-hidden="true" className="hs-done absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-anthracite shadow-sm">
                  <Check className="size-3.5 text-orange-deep" strokeWidth={2.8} /> Fait
                </span>
              </figure>
              <p className="mt-5 text-sm font-semibold text-orange-deep tabular-nums">
                Étape {i + 1}
                <span className="font-normal text-mist"> / {n}</span>
              </p>
              <h3 className="mt-1 font-display text-title">{s.title}</h3>
              <p className="mt-2 max-w-sm leading-relaxed text-graphite">{s.text}</p>
              {i > 0 ? (
                <span aria-hidden="true" className="hs-arrow">
                  <ArrowRight className="size-4" />
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </ScrollProgress>
  );
}
