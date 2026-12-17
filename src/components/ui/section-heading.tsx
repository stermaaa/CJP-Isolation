import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

/** En-tête de section : libellé numéroté + titre H2 condensé + chapeau. */
export function SectionHeading({ eyebrow, title, intro, id, tone = "light", align = "left", className }: Props) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-4xl", className)}>
      <p
        className={cn(
          "eyebrow inline-flex items-center gap-2.5",
          tone === "dark" ? "text-stone/60" : "text-graphite",
        )}
      >
        <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-6 font-display text-h2">
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-7 max-w-2xl text-lead", tone === "dark" ? "text-stone/70" : "text-graphite", align === "center" && "mx-auto")}>
          {intro}
        </p>
      )}
    </div>
  );
}

/** Fin de titre mise en retrait : même police, gris doux (titre bicolore). */
export function Accent({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return <span className={tone === "dark" ? "text-stone/45" : "text-anthracite/40"}>{children}</span>;
}
