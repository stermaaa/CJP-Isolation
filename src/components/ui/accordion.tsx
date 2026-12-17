"use client";

// Base : shadcn/ui « Accordion » (MIT, Radix UI), référencé sur 21st.dev (@shadcn).
// Restylé aux couleurs CJP : filets fins, icône « + » qui pivote.
import { Accordion as AccordionPrimitive } from "radix-ui";
import * as React from "react";
import { cn } from "@/lib/utils";

export function Accordion(props: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

export function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item className={cn("border-b border-concrete", className)} {...props} />;
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          "group flex flex-1 items-start justify-between gap-6 py-6 text-left font-display text-lg font-medium tracking-tight transition-colors hover:text-orange-deep md:text-xl",
          className,
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden="true"
          className="relative mt-1.5 size-4 shrink-0 transition-transform duration-500 ease-out-expo group-data-[state=open]:rotate-45"
        >
          <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
          <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-current" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      className="overflow-hidden data-[state=closed]:animate-[accordion-up_300ms_ease-out] data-[state=open]:animate-[accordion-down_400ms_cubic-bezier(0.16,1,0.3,1)]"
      {...props}
    >
      <div className={cn("max-w-2xl pb-6 text-graphite leading-relaxed", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}
