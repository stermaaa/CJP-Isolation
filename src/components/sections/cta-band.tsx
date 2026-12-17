import { Phone } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { company } from "@/data/company";
import { quoteHref } from "@/data/navigation";

/**
 * Appel à l'action final : un grand aplat orange qui reprend le carré du logo,
 * avec le texte anthracite des lettres « cjp ».
 */
export function CtaBand({
  title = (
    <>
      Parlons de votre maison. <span className="accent-serif">Le devis est gratuit.</span>
    </>
  ),
  text = "Décrivez votre projet en quelques minutes : nous revenons vers vous pour en discuter et préparer un devis adapté.",
}: {
  title?: React.ReactNode;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-orange px-6 py-20 text-anthracite sm:px-12 lg:px-20 lg:py-28">
        {/* Rappel du toit du logo */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1152 460"
          className="pointer-events-none absolute -top-6 right-[-12%] w-[70%] max-w-[56rem] text-anthracite/[0.07] lg:right-[-4%]"
        >
          <path fill="currentColor" d="M0 332L575 2L830 148L830 0L961 0L961 224L1152 333L1152 458L575 127L0 458Z" />
        </svg>
        <div className="relative max-w-3xl">
          <h2
            id="cta-title"
            className="font-display text-[clamp(2.2rem,5vw,4.25rem)] leading-[1] font-medium tracking-[-0.035em]"
          >
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-anthracite">{text}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href={quoteHref} className={buttonVariants({ variant: "dark", size: "lg" })}>
              Demander un devis gratuit
            </Link>
            <a href={company.phone.href} className={buttonVariants({ variant: "outline", size: "lg" })}>
              <Phone aria-hidden="true" />
              Appeler le {company.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
