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

/** En-tête de section : libellé + titre H2 (avec mot en italique serif) + chapeau. */
export function SectionHeading({ eyebrow, title, intro, id, tone = "light", align = "left", className }: Props) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      <p
        className={cn(
          "eyebrow flex items-center gap-3",
          align === "center" && "justify-center",
          tone === "dark" ? "text-orange" : "text-orange-deep",
        )}
      >
        <span aria-hidden="true" className="h-px w-8 bg-current" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-5 font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.02] font-medium tracking-[-0.03em]"
      >
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-6 text-lg leading-relaxed", tone === "dark" ? "text-stone/70" : "text-graphite")}>{intro}</p>
      )}
    </div>
  );
}
