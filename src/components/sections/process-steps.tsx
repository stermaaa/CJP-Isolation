import { Accent, SectionHeading } from "@/components/ui/section-heading";

/**
 * Déroulé d'un projet. Formulation générique à faire confirmer par l'entreprise
 * (voir CONTENT_CHECKLIST.md, « Déroulé d'un chantier type »).
 */
export const processSteps = [
  { title: "Vous nous présentez votre projet", text: "Par téléphone ou via la demande de devis en ligne : quelques informations suffisent pour commencer." },
  { title: "Nous étudions votre logement", text: "Nous faisons le point sur l'existant et vos attentes pour identifier la solution la plus pertinente." },
  { title: "Vous recevez un devis détaillé", text: "Travaux, matériaux et finitions sont décrits clairement. Le devis est gratuit et sans engagement." },
  { title: "Nous réalisons les travaux", text: "Nos équipes interviennent chez vous, puis nous faisons le point ensemble à la fin du chantier." },
];

export function ProcessSteps({
  steps = processSteps,
  eyebrow = "Votre projet, étape par étape",
  title = (
    <>
      Du premier appel <Accent tone="dark">à la fin du chantier.</Accent>
    </>
  ),
}: {
  steps?: { title: string; text: string }[];
  eyebrow?: string;
  title?: React.ReactNode;
}) {
  return (
    <section aria-labelledby="process-title" className="bg-ink py-24 text-stone lg:py-36">
      <div className="container-site">
        <SectionHeading id="process-title" tone="dark" eyebrow={eyebrow} title={title} />
        <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="reveal flex flex-col rounded-3xl bg-ink-soft p-7 ring-1 ring-stone/[0.06] lg:p-8">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="font-display text-6xl text-orange tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {i < steps.length - 1 && (
                  <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-stone/25 to-transparent lg:block" />
                )}
              </div>
              <h3 className="mt-12 font-display text-title">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-stone/65">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
