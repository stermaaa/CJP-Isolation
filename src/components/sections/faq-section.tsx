import { Phone } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import type { FaqItem } from "@/data/faq";
import { JsonLd, faqJsonLd } from "@/lib/seo";

export function FaqSection({ items, title, reverse = false }: { items: FaqItem[]; title?: React.ReactNode; reverse?: boolean }) {
  return (
    <section aria-labelledby="faq-title" className="snap-section flex lg:min-h-svh flex-col justify-center bg-sand/40 py-16 sm:py-24 lg:pt-28 lg:pb-12">
      <JsonLd data={faqJsonLd(items)} />
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className={reverse ? "lg:col-span-4 lg:col-start-9 lg:row-start-1" : "lg:col-span-4"}>
          <SectionHeading
            id="faq-title"
            eyebrow="Questions fréquentes"
            title={
              title ?? (
                <>
                  Vos questions, <Accent>nos réponses.</Accent>
                </>
              )
            }
          />
          <div className="mt-10 hidden rounded-xl bg-sand/70 p-6 md:block text-anthracite ring-1 ring-border">
            <p className="text-graphite">Une autre question sur votre projet ?</p>
            <a href={company.phone.href} className="mt-2 inline-flex items-center gap-2.5 font-display text-3xl tabular-nums hover:text-graphite">
              <Phone className="size-5 text-mist" aria-hidden="true" />
              {company.phone.display}
            </a>
          </div>
        </div>
        <Accordion type="single" collapsible className={reverse ? "grid content-start gap-3 lg:col-span-7 lg:col-start-1 lg:row-start-1" : "grid content-start gap-3 lg:col-span-7 lg:col-start-6"}>
          {items.map((item, i) => (
            <AccordionItem key={item.question} value={`q-${i}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
