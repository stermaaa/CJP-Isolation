import { PhotoFrame } from "@/components/ui/photo-frame";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Photo } from "@/data/photos";
import { cn } from "@/lib/utils";

/** Section éditoriale : en-tête à gauche, contenu (texte, schéma, cartes) à droite ou dessous. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "light",
  layout = "stack",
  className,
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  tone?: "light" | "stone" | "dark";
  layout?: "stack" | "split";
  className?: string;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "py-24 lg:py-32",
        tone === "stone" && "border-y border-border bg-paper",
        tone === "dark" && "bg-ink text-stone",
        className,
      )}
    >
      <div className={cn("container-site", layout === "split" && "grid gap-12 lg:grid-cols-12 lg:gap-10")}>
        <SectionHeading
          id={id}
          eyebrow={eyebrow}
          title={title}
          intro={intro}
          tone={tone === "dark" ? "dark" : "light"}
          className={layout === "split" ? "lg:col-span-5" : undefined}
        />
        <div className={cn(layout === "split" ? "lg:col-span-7" : "mt-14 lg:mt-20")}>{children}</div>
      </div>
    </section>
  );
}

/**
 * Grille d'éléments (avantages, finitions, matériaux…).
 * Avec photos : cartes photo + texte dessous (zoom doux au survol).
 * Sans photo : liste éditoriale à filets, sans boîtes empilées.
 */
export function FeatureCards({
  items,
  columns = 3,
  tone = "light",
}: {
  items: { title: string; text: React.ReactNode; tag?: string; image?: Photo }[];
  columns?: 2 | 3 | 4;
  tone?: "light" | "dark";
}) {
  const grid = cn(
    "grid",
    columns === 2 && "sm:grid-cols-2",
    columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
    columns === 4 && "sm:grid-cols-2 lg:grid-cols-4",
  );
  const muted = tone === "dark" ? "text-stone/70" : "text-graphite";
  const accent = tone === "dark" ? "text-orange" : "text-orange-deep";

  if (items.some((it) => it.image)) {
    return (
      <ul className={cn(grid, "gap-x-5 gap-y-12")}>
        {items.map((it) => (
          <li key={it.title} className="group">
            {it.image ? (
              <PhotoFrame
                photo={it.image}
                sizes={columns === 4 ? "(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw" : "(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"}
                className="aspect-[4/3] rounded-[1.75rem]"
              >
                {it.tag ? (
                  <span className="absolute bottom-4 left-4 rounded-full bg-paper/90 px-3 py-1 text-sm font-medium text-anthracite backdrop-blur">
                    {it.tag}
                  </span>
                ) : null}
              </PhotoFrame>
            ) : null}
            <h3 className="mt-6 font-display text-title transition-colors duration-300 group-hover:text-orange-deep">{it.title}</h3>
            <p className={cn("mt-2 leading-relaxed", muted)}>{it.text}</p>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ol className={cn(grid, "gap-x-8 gap-y-10")}>
      {items.map((it, i) => (
        <li key={it.title} className={cn("reveal border-t pt-6", tone === "dark" ? "border-stone/15" : "border-anthracite/15")}>
          <span className={cn("eyebrow tabular-nums", accent)}>{it.tag ?? String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-5 font-display text-title">{it.title}</h3>
          <p className={cn("mt-3 leading-relaxed", muted)}>{it.text}</p>
        </li>
      ))}
    </ol>
  );
}
