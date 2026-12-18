"use client";

// Formulaire de /devis, pré-rempli quand on arrive depuis « Commencer ma demande »
// (/devis?projet=menuiserie). La page reste statique : seul ce bloc lit l'adresse.
import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/forms/contact-form";
import { projectSlugs } from "@/lib/contact-schema";

export function DevisForm() {
  const projet = useSearchParams().get("projet");
  const preset = projet && Object.hasOwn(projectSlugs, projet) ? projectSlugs[projet] : undefined;
  return <ContactForm key={preset ?? "none"} defaultProject={preset} />;
}
