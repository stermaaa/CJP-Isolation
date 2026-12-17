import Link from "next/link";
import { CtaLink } from "@/components/ui/cta-link";
import { Accent } from "@/components/ui/section-heading";
import { services } from "@/data/services";

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[85svh] flex-col justify-center pt-36 pb-24">
      <p className="eyebrow text-orange-deep">Erreur 404</p>
      <h1 className="mt-6 max-w-4xl font-display text-h1">
        Cette page n&apos;existe pas <Accent>ou plus.</Accent>
      </h1>
      <p className="mt-8 max-w-xl text-lead text-graphite">
        Le site de CJP Isolation fait peau neuve. Vous trouverez sans doute ce que vous cherchez ci-dessous.
      </p>
      <div className="mt-12 flex flex-wrap items-center gap-3">
        <CtaLink href="/" variant="dark">
          Retour à l&apos;accueil
        </CtaLink>
        {services.map((s) => (
          <Link
            key={s.slug}
            href={s.href}
            className="inline-flex h-12 items-center rounded-lg border border-anthracite/20 px-6 font-semibold transition-colors duration-200 hover:border-anthracite/60"
          >
            {s.shortTitle}
          </Link>
        ))}
      </div>
    </section>
  );
}
