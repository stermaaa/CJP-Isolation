import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Déroulé d'un projet. Formulation générique à faire confirmer par l'entreprise
 * (voir CONTENT_CHECKLIST.md, « Déroulé d'un chantier type »).
 */
const steps = [
  { title: "Vous nous présentez votre projet", text: "Par téléphone ou via la demande de devis en ligne : quelques informations suffisent pour commencer." },
  { title: "Nous étudions votre logement", text: "Nous faisons le point sur l'existant et vos attentes pour identifier la solution la plus pertinente." },
  { title: "Vous recevez un devis détaillé", text: "Travaux, matériaux et finitions sont décrits clairement. Le devis est gratuit et sans engagement." },
  { title: "Nous réalisons les travaux", text: "Nos équipes interviennent chez vous, puis nous faisons le point ensemble à la fin du chantier." },
];

export function ProcessSteps() {
  return (
    <section aria-labelledby="process-title" className="bg-ink py-24 text-stone lg:py-36">
      <div className="container-site">
        <SectionHeading
          id="process-title"
          tone="dark"
          eyebrow="Votre projet, étape par étape"
          title={
            <>
              Du premier appel <span className="accent-serif text-orange">à la fin du chantier.</span>
            </>
          }
        />
        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="relative border-t border-stone/15 pt-8">
              <span aria-hidden="true" className="absolute -top-px left-0 h-px w-12 bg-orange" />
              <span aria-hidden="true" className="font-display text-[3.5rem] leading-none font-medium tracking-tight text-stone/40 tabular-nums">
                0{i + 1}
              </span>
              <h3 className="mt-6 font-display text-xl font-medium tracking-tight">{s.title}</h3>
              <p className="mt-3 text-stone/65 leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
