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
      background={orange ? "linear-gradient(135deg, #ff9d5c, #f58135)" : "#18181b"}
      shimmerColor="#ffffff"
      shimmerDuration="2.6s"
      borderRadius="12px"
      className={cn(
        "h-14 gap-3 pr-2 pl-7 text-base font-semibold shadow-[0_12px_32px_-14px_rgb(245_129_53/0.9)]",
        orange ? "border-white/25 text-anthracite" : "border-white/10 text-stone",
        className,
      )}
    >
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          "relative z-10 grid size-10 place-items-center rounded-lg transition-transform duration-300 group-hover:translate-x-0.5",
          orange ? "bg-white/40 text-anthracite" : "bg-white/15 text-white",
        )}
      >
        <ArrowRight className="size-4" />
      </span>
    </ShimmerLink>
  );
}
