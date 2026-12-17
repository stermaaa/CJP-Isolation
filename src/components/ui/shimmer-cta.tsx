import { ArrowRight } from "lucide-react";
import { ShimmerLink } from "@/components/21st/shimmer-button";
import { cn } from "@/lib/utils";

/**
 * Bouton d'appel principal : « Shimmer Button » de Magic UI (21st.dev),
 * aux couleurs du logo (fond orange, reflet blanc qui fait le tour).
 */
export function ShimmerCta({
  href,
  children,
  className,
  tone = "orange",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: "orange" | "dark";
}) {
  const orange = tone === "orange";
  return (
    <ShimmerLink
      href={href}
      background={orange ? "#f58135" : "#0a0a0a"}
      shimmerColor={orange ? "#ffffff" : "#f58135"}
      shimmerDuration="2.6s"
      className={cn(
        "h-14 gap-3 pr-2 pl-7 text-base font-semibold",
        orange ? "border-white/25 text-anthracite" : "border-white/10 text-stone",
        className,
      )}
    >
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          "relative z-10 grid size-10 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5",
          orange ? "bg-anthracite text-orange" : "bg-orange text-anthracite",
        )}
      >
        <ArrowRight className="size-4" />
      </span>
    </ShimmerLink>
  );
}
