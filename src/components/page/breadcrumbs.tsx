import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export type Crumb = { name: string; path: string };

/** Fil d'Ariane visible + données structurées BreadcrumbList. */
export function Breadcrumbs({ trail, tone = "dark", className }: { trail: Crumb[]; tone?: "dark" | "light"; className?: string }) {
  const all = [{ name: "Accueil", path: "/" }, ...trail];
  return (
    <nav aria-label="Fil d'Ariane" className={className}>
      <JsonLd data={breadcrumbJsonLd(all)} />
      <ol className={cn("flex flex-wrap items-center gap-1.5 text-sm", tone === "dark" ? "text-stone/60" : "text-graphite")}>
        {all.map((c, i) => {
          const last = i === all.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={tone === "dark" ? "text-stone" : "text-anthracite"}>
                  {c.name}
                </span>
              ) : (
                <>
                  <Link href={c.path} className="hover:underline">
                    {c.name}
                  </Link>
                  <ChevronRight aria-hidden="true" className="size-3.5 opacity-60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
