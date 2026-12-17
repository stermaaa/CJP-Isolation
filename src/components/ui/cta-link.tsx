import Link from "next/link";
import type { VariantProps } from "class-variance-authority";
import { ButtonArrow, buttonVariants } from "./button";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
} & Omit<VariantProps<typeof buttonVariants>, "withArrow">;

/** Lien en forme de bouton, avec pastille fléchée. */
export function CtaLink({ href, children, variant = "primary", size = "md", className, external }: Props) {
  const cls = cn(buttonVariants({ variant, size, withArrow: true }), className);
  const content = (
    <>
      <span>{children}</span>
      <ButtonArrow variant={variant} size={size} />
    </>
  );
  if (external || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
