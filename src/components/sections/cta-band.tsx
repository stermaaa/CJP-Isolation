import { CtaLink } from "@/components/ui/cta-link";
import { company } from "@/data/company";
import { quoteHref } from "@/data/navigation";

/**
 * Appel à l'action final : un grand aplat orange qui reprend le carré du logo,
 * avec le texte anthracite des lettres « cjp » et le toit du logo en filigrane.
 */
export function CtaBand({
  title = (
    <>
      Parlons de votre maison.<br />Le devis est gratuit.
    </>
  ),
  text = "Décrivez votre projet en quelques minutes : nous revenons vers vous pour en discuter et préparer un devis adapté.",
}: {
  title?: React.ReactNode;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="relative overflow-hidden rounded-[2rem] bg-orange px-6 py-20 text-anthracite sm:px-12 lg:px-20 lg:py-32">
        <svg
          aria-hidden="true"
          viewBox="0 0 1152 460"
          className="pointer-events-none absolute -top-4 right-[-14%] w-[75%] max-w-[60rem] text-anthracite/[0.08] lg:right-[-4%]"
        >
          <path fill="currentColor" d="M0 332L575 2L830 148L830 0L961 0L961 224L1152 333L1152 458L575 127L0 458Z" />
        </svg>
        <div className="relative max-w-4xl">
          <h2 id="cta-title" className="reveal font-display text-h1">
            {title}
          </h2>
          <p className="mt-8 max-w-xl text-lead">{text}</p>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <CtaLink href={quoteHref} variant="dark" size="lg">
              Demander un devis gratuit
            </CtaLink>
            <CtaLink href={company.phone.href} variant="outline" size="lg">
              Appeler le {company.phone.display}
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  );
}
