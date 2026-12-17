// « Votre projet, étape par étape » en défilement horizontal épinglé, inspiré
// des « Horizontal Scroll Gallery » / « Sticky Scroll » de 21st.dev : la
// section reste à l'écran et les étapes défilent de droite à gauche au rythme
// du défilement vertical, avec une barre de progression.
// Sans animation (réduction demandée) : simple rangée défilable au doigt.
import Image from "next/image";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { photos, type Photo } from "@/data/photos";
import { ScrollProgress } from "./scroll-progress";

/**
 * Déroulé d'un projet. Formulation générique à faire confirmer par l'entreprise
 * (voir CONTENT_CHECKLIST.md, « Déroulé d'un chantier type »).
 */
export const processSteps: { title: string; text: string; image: Photo }[] = [
  {
    title: "Vous nous présentez votre projet",
    text: "Par téléphone ou via la demande de devis en ligne : quelques informations suffisent pour commencer.",
    image: photos.maisonPorteBleue,
  },
  {
    title: "Nous étudions votre logement",
    text: "Nous faisons le point sur l'existant et vos attentes pour identifier la solution la plus pertinente.",
    image: photos.chantierPlans,
  },
  {
    title: "Vous recevez un devis détaillé",
    text: "Travaux, matériaux et finitions sont décrits clairement. Le devis est gratuit et sans engagement.",
    image: photos.murOsb,
  },
  {
    title: "Nous réalisons les travaux",
    text: "Nos équipes interviennent chez vous, puis nous faisons le point ensemble à la fin du chantier.",
    image: photos.facadeEchafaudage,
  },
  {
    title: "Vous profitez de votre maison",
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
  return (
    <ScrollProgress
      aria-labelledby="process-title"
      className="snap-section hs bg-paper text-anthracite"
      style={{ "--n": processSteps.length } as React.CSSProperties}
    >
      <div className="hs-stage">
        <div className="container-site flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="process-title" eyebrow={eyebrow} title={title} />
          <div aria-hidden="true" className="hs-meter hidden w-56 shrink-0 lg:block">
            <div className="h-px w-full bg-anthracite/10">
              <div className="hs-bar h-px origin-left bg-anthracite/60" />
            </div>
            <p className="mt-3 text-sm text-mist">Faites défiler pour avancer</p>
          </div>
        </div>

        <ol className="hs-track mt-10 lg:mt-14">
          {processSteps.map((s, i) => (
            <li key={s.title} className="hs-card group">
              <figure data-unveil className="relative overflow-hidden rounded-2xl bg-sand">
                <div className="hs-photo relative">
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="(min-width: 640px) 30rem, 80vw"
                    className="object-cover transition-[scale] duration-[1.4s] ease-out-expo group-hover:scale-[1.05]"
                    style={{ objectPosition: s.image.position }}
                  />
                </div>
                <figcaption className="absolute top-4 left-4 rounded-lg bg-ink/55 px-3 py-1 text-xs text-stone/85 backdrop-blur-md">
                  Photo d&apos;illustration
                </figcaption>
                <span
                  aria-hidden="true"
                  className="absolute right-4 bottom-4 grid size-12 place-items-center rounded-lg bg-white/90 font-display text-xl text-anthracite tabular-nums shadow-sm backdrop-blur"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </figure>
              <h3 className="mt-6 font-display text-title">{s.title}</h3>
              <p className="mt-2 max-w-sm leading-relaxed text-graphite">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </ScrollProgress>
  );
}
