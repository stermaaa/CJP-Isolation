// Point d'entrée de la demande de devis, en un seul geste : on choisit son type
// de travaux et on arrive sur /devis avec le formulaire déjà pré-rempli.
// Structure reprise du « Call to action 3 » (meschacirung, 21st.dev) : un champ
// et un bouton sur la même ligne. Simple formulaire GET : aucun script requis.
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { projectSlugs, type ProjectType } from "@/lib/contact-schema";
import { quoteHref } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function QuoteStarter({ project, className, id = "quote-starter" }: { project?: ProjectType; className?: string; id?: string }) {
  const current = Object.entries(projectSlugs).find(([, v]) => v === project)?.[0] ?? "";
  return (
    <form action={`${quoteHref}#demande`} method="get" className={cn("rounded-2xl bg-white p-2 shadow-[0_30px_60px_-36px_rgb(0_0_0/0.35)] ring-1 ring-black/[0.06]", className)}>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={id} className="sr-only">
          Votre projet
        </label>
        <div className="relative flex-1">
          <select
            id={id}
            name="projet"
            defaultValue={current}
            className="h-14 w-full appearance-none rounded-xl bg-sand/70 pr-11 pl-4 text-base text-anthracite ring-1 ring-inset ring-border transition-colors hover:bg-sand focus:bg-white focus:ring-2 focus:ring-anthracite/40 focus:outline-none"
          >
            <option value="">Quel est votre projet ?</option>
            {Object.entries(projectSlugs).map(([slug, label]) => (
              <option key={slug} value={slug}>
                {label}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-graphite" />
        </div>
        <button
          type="submit"
          className="group inline-flex h-14 items-center justify-center gap-3 rounded-xl bg-anthracite pr-2 pl-6 font-semibold text-stone shadow-[0_10px_24px_-14px_rgb(0_0_0/0.5)] transition-colors hover:bg-black"
        >
          Commencer ma demande
          <span aria-hidden="true" className="grid size-10 place-items-center rounded-lg bg-orange text-white transition-transform duration-300 group-hover:translate-x-0.5">
            <ArrowRight className="size-4" />
          </span>
        </button>
      </div>
      <ul className="flex flex-wrap gap-x-5 gap-y-1 px-3 pt-3 pb-1.5 text-[13px] text-graphite">
        {["Devis gratuit", "Sans engagement", "Basés à Denain"].map((t) => (
          <li key={t} className="inline-flex items-center gap-1.5">
            <Check aria-hidden="true" className="size-3.5 text-orange-deep" strokeWidth={3} />
            {t}
          </li>
        ))}
      </ul>
    </form>
  );
}
