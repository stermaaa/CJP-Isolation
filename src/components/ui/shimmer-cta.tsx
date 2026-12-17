import { ArrowRight } from "lucide-react";
import { ShimmerLink } from "@/components/21st/shimmer-button";
import { cn } from "@/lib/utils";

/**
 * Bouton d'appel principal : « Shimmer Button » de Magic UI (21st.dev),
 * en anthracite sobre, avec un reflet orange très léger qui fait le tour.
 */
export function ShimmerCta({
  href,
  children,
  className,
  tone = "dark",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: "orange" | "dark" | "light";
}) {
  const orange = tone === "orange";
  return (
    <ShimmerLink
      href={href}
      background={orange ? "linear-gradient(135deg, #ff9d5c, #f58135)" : tone === "light" ? "#ffffff" : "#18181b"}
      shimmerColor={orange ? "#ffffff" : tone === "light" ? "#f58135" : "#ffd2ad"}
      shimmerDuration="3.2s"
      borderRadius="12px"
      className={cn(
        "h-14 gap-3 pr-2 pl-7 text-base font-semibold shadow-[0_10px_24px_-14px_rgb(0_0_0/0.5)]",
        orange ? "border-white/25 text-anthracite" : tone === "light" ? "border-black/5 text-anthracite" : "border-white/10 text-stone",
        className,
      )}
    >
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          "relative z-10 grid size-10 place-items-center rounded-lg transition-transform duration-300 group-hover:translate-x-0.5",
          orange ? "bg-white/40 text-anthracite" : tone === "light" ? "bg-anthracite text-white" : "bg-white/15 text-white",
        )}
      >
        <ArrowRight className="size-4" />
      </span>
    </ShimmerLink>
  );
}
