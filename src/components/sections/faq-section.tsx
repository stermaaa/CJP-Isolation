import { Phone } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import type { FaqItem } from "@/data/faq";
import { JsonLd, faqJsonLd } from "@/lib/seo";

export function FaqSection({ items, title }: { items: FaqItem[]; title?: React.ReactNode }) {
  return (
    <section aria-labelledby="faq-title" className="border-t border-concrete py-24 lg:py-36">
      <JsonLd data={faqJsonLd(items)} />
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionHeading
            id="faq-title"
            eyebrow="Questions fréquentes"
            title={
              title ?? (
                <>
                  Vos questions, <span className="accent-serif">nos réponses.</span>
                </>
              )
            }
          />
          <p className="mt-8 text-graphite">Une autre question sur votre projet ?</p>
          <a
            href={company.phone.href}
            className="mt-2 inline-flex items-center gap-2 font-display text-xl font-medium tabular-nums hover:text-orange-deep"
          >
            <Phone className="size-4 text-orange-deep" aria-hidden="true" />
            {company.phone.display}
          </a>
        </div>
        <Accordion type="single" collapsible className="border-t border-concrete lg:col-span-7 lg:col-start-6">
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
