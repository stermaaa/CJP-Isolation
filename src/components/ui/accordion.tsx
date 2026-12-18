"use client";

// Base : shadcn/ui « Accordion » (MIT, Radix UI), référencé sur 21st.dev (@shadcn).
// Restylé aux couleurs CJP : cartes arrondies, pastille « + » qui pivote.
import { Accordion as AccordionPrimitive } from "radix-ui";
import * as React from "react";
import { cn } from "@/lib/utils";

export function Accordion(props: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

export function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      className={cn(
        "rounded-xl bg-paper ring-1 ring-anthracite/[0.06] transition-colors duration-200 data-[state=open]:bg-white",
        className,
      )}
      {...props}
    />
  );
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
          "group flex flex-1 items-center justify-between gap-4 rounded-xl px-5 py-4 text-left font-display text-lg leading-snug sm:gap-6 sm:px-6 sm:py-5 sm:text-title lg:px-8 lg:py-6",
          className,
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden="true"
          className="relative grid size-10 shrink-0 place-items-center rounded-lg bg-sand transition-[transform,background-color] duration-300 ease-out-expo group-hover:bg-concrete group-data-[state=open]:rotate-45 group-data-[state=open]:bg-anthracite group-data-[state=open]:text-white"
        >
          <span className="absolute h-0.5 w-3.5 rounded-lg bg-anthracite" />
          <span className="absolute h-3.5 w-0.5 rounded-lg bg-anthracite" />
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
      className="overflow-hidden data-[state=closed]:animate-[accordion-up_250ms_ease-out] data-[state=open]:animate-[accordion-down_300ms_cubic-bezier(0.16,1,0.3,1)]"
      {...props}
    >
      <div className={cn("max-w-2xl px-6 pb-6 leading-relaxed text-graphite lg:px-8 lg:pb-8", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}
