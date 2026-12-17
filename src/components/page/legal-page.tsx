import { PageHero } from "@/components/page/page-hero";

/**
 * Gabarit des pages légales : en-tête sobre puis texte en colonne lisible.
 * Les contenus sont des projets à faire valider par l'entreprise
 * (voir LEGAL_TO_CONFIRM.md) : la mention « version provisoire » le signale.
 */
export function LegalPage({
  path,
  title,
  lead,
  updated,
  children,
}: {
  path: string;
  title: string;
  lead: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero trail={[{ name: title, path }]} eyebrow="Informations légales" title={title} lead={lead} ctas={false} />
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <div className="legal-prose mx-auto max-w-3xl">
            <p className="rounded-2xl bg-sand/60 px-5 py-4 text-sm text-graphite">
              Version provisoire du {updated}, en cours de validation par CJP Isolation.
            </p>
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
