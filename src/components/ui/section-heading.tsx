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

/**
 * Petit intitulé au-dessus des titres : étiquette discrète (fond blanc, liseré
 * fin, ombre légère) marquée du toit du logo, comme les « badges » d'en-tête
 * des sites produits premium. Pas de majuscules forcées.
 */
export function Eyebrow({ children, tone = "light", className }: { children: React.ReactNode; tone?: "light" | "dark"; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex h-8 items-center gap-2 rounded-lg pr-3 pl-2 text-[13px] font-medium tracking-[-0.005em]",
        tone === "dark"
          ? "bg-white/10 text-stone/80 ring-1 ring-white/15"
          : "bg-white text-graphite shadow-[0_1px_2px_rgb(0_0_0/0.04),0_4px_12px_-6px_rgb(0_0_0/0.08)] ring-1 ring-black/[0.06]",
        className,
      )}
    >
      <span aria-hidden="true" className="grid size-5 place-items-center rounded-md bg-[#fff3ea]">
        <svg viewBox="0 0 24 14" className="h-2 w-3.5 text-orange">
          <path fill="currentColor" d="M0 9.3 12 0l12 9.3V14L12 4.7 0 14Z" />
        </svg>
      </span>
      {children}
    </p>
  );
}

/** En-tête de section : étiquette + titre H2 + chapeau. */
export function SectionHeading({ eyebrow, title, intro, id, tone = "light", align = "left", className }: Props) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-4xl", className)}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-5 font-display text-h2">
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
