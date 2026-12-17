import { Phone } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import type { FaqItem } from "@/data/faq";
import { JsonLd, faqJsonLd } from "@/lib/seo";

export function FaqSection({ items, title }: { items: FaqItem[]; title?: React.ReactNode }) {
  return (
    <section aria-labelledby="faq-title" className="snap-section py-24 lg:py-32">
      <JsonLd data={faqJsonLd(items)} />
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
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
          <div className="mt-10 rounded-xl bg-anthracite p-6 text-stone">
            <p className="text-stone/70">Une autre question sur votre projet ?</p>
            <a href={company.phone.href} className="mt-2 inline-flex items-center gap-2.5 font-display text-3xl tabular-nums hover:text-orange">
              <Phone className="size-5 text-orange" aria-hidden="true" />
              {company.phone.display}
            </a>
          </div>
        </div>
        <Accordion type="single" collapsible className="grid content-start gap-3 lg:col-span-7 lg:col-start-6">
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
