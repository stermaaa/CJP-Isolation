import { SectionHeading } from "@/components/ui/section-heading";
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
        tone === "stone" && "bg-sand/50",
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

/** Grille de cartes simples (titre + texte), utilisée pour les avantages, finitions, matériaux. */
export function FeatureCards({
  items,
  columns = 3,
  tone = "light",
}: {
  items: { title: string; text: React.ReactNode; tag?: string }[];
  columns?: 2 | 3 | 4;
  tone?: "light" | "dark";
}) {
  return (
    <ul
      className={cn(
        "grid gap-4",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
        columns === 4 && "sm:grid-cols-2 lg:grid-cols-4",
      )}
    >
      {items.map((it) => (
        <li
          key={it.title}
          className={cn(
            "reveal flex flex-col rounded-3xl p-7",
            tone === "dark" ? "bg-ink-soft ring-1 ring-stone/[0.06]" : "bg-paper ring-1 ring-anthracite/[0.06]",
          )}
        >
          {it.tag ? (
            <span className={cn("eyebrow", tone === "dark" ? "text-orange" : "text-orange-deep")}>{it.tag}</span>
          ) : null}
          <h3 className={cn("font-display text-title", it.tag && "mt-4")}>{it.title}</h3>
          <p className={cn("mt-3", tone === "dark" ? "text-stone/70" : "text-graphite")}>{it.text}</p>
        </li>
      ))}
    </ul>
  );
}
