import type { LucideIcon } from "lucide-react";
import { ShineBorder } from "@/components/21st/shine-border";
import { cn } from "@/lib/utils";

/**
 * Pictogramme aux couleurs de CJP Isolation : tuile pêche en dégradé, reflet
 * vitré, petit toit du logo en coiffe, trait fin et liseré animé
 * (« Shine Border », Magic UI sur 21st.dev).
 */
export function IconBadge({
  icon: Icon,
  className,
  size = "md",
}: {
  icon: LucideIcon;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "icon-badge relative inline-grid shrink-0 place-items-center",
        size === "sm" ? "size-11 rounded-xl" : size === "lg" ? "size-16 rounded-[1.25rem]" : "size-14 rounded-2xl",
        className,
      )}
    >
      <ShineBorder borderWidth={1.5} duration={10} shineColor={["#f58135", "#ffd2ad"]} />
      <svg viewBox="0 0 24 14" className="absolute top-1.5 left-1/2 h-1.5 w-3 -translate-x-1/2 text-orange/50">
        <path fill="currentColor" d="M0 9.3 12 0l12 9.3V14L12 4.7 0 14Z" />
      </svg>
      <Icon className={cn("relative mt-1 text-orange-deep", size === "sm" ? "size-5" : size === "lg" ? "size-7" : "size-6")} strokeWidth={1.6} />
    </span>
  );
}
