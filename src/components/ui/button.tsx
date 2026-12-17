// Boutons du site. Le style « avec pastille » s'inspire des boutons à icône
// glissante de 21st.dev (catégorie Buttons) : une pastille ronde à droite dont
// la flèche pivote au survol. Le bouton principal reprend le carré du logo :
// fond orange, texte anthracite (contraste 5,6:1, conforme WCAG AA).
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "group/btn inline-flex shrink-0 items-center justify-center gap-3 rounded-full font-semibold whitespace-nowrap transition-[background-color,color,border-color,box-shadow] duration-300 ease-out-expo active:translate-y-px [&_svg]:size-[1.05em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-orange text-anthracite shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_10px_30px_-12px_rgb(245_129_53/0.8)] hover:bg-orange-soft",
        dark: "bg-anthracite text-stone hover:bg-ink",
        outline: "border border-anthracite/20 text-anthracite hover:border-anthracite/60 hover:bg-anthracite/[0.04]",
        "outline-light": "border border-stone/25 text-stone hover:border-stone/60 hover:bg-stone/[0.06]",
        ghost: "text-anthracite hover:bg-anthracite/5",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-12 px-6 text-base",
        lg: "h-14 px-7 text-base",
      },
      withArrow: { true: "", false: "" },
    },
    compoundVariants: [
      { withArrow: true, size: "sm", className: "pr-1 pl-4" },
      { withArrow: true, size: "md", className: "pr-1.5 pl-6" },
      { withArrow: true, size: "lg", className: "pr-2 pl-7" },
    ],
    defaultVariants: { variant: "primary", size: "md", withArrow: false },
  },
);

const arrowTone: Record<string, string> = {
  primary: "bg-white/40 text-anthracite",
  dark: "bg-white/15 text-white",
  outline: "bg-anthracite text-stone",
  "outline-light": "bg-stone text-anthracite",
  ghost: "bg-anthracite text-stone",
};

/** Pastille ronde avec flèche, placée en fin de bouton. */
export function ButtonArrow({ variant = "primary", size = "md" }: { variant?: string | null; size?: string | null }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid place-items-center rounded-full transition-transform duration-300 ease-out-expo group-hover/btn:rotate-45",
        size === "lg" ? "size-10" : size === "sm" ? "size-8" : "size-9",
        arrowTone[variant ?? "primary"],
      )}
    >
      <ArrowUpRight />
    </span>
  );
}

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, withArrow, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size, withArrow }), className)} {...props} />;
}
