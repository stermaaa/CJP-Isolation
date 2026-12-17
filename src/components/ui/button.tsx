import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Bouton du site. `primary` reprend le carré orange du logo avec un texte
 * anthracite (contraste 5,6:1, conforme WCAG AA).
 */
export const buttonVariants = cva(
  "group/btn inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full font-medium whitespace-nowrap transition-[background-color,color,border-color,transform] duration-300 ease-out-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[1.1em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-orange text-anthracite hover:bg-[#f7934f]",
        dark: "bg-anthracite text-stone hover:bg-ink",
        outline: "border border-anthracite/25 text-anthracite hover:border-anthracite hover:bg-anthracite hover:text-stone",
        "outline-light": "border border-stone/30 text-stone hover:border-stone hover:bg-stone hover:text-anthracite",
        ghost: "text-anthracite hover:bg-anthracite/5",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-12 px-6 text-[0.95rem]",
        lg: "h-14 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
