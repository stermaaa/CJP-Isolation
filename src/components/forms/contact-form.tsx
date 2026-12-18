"use client";

import { AlertTriangle, CheckCircle2, ChevronDown, Loader2, Mail, Phone, Send } from "lucide-react";
import Link from "next/link";
import { useActionState, useId } from "react";
import { BorderBeam } from "@/components/21st/border-beam";
import { ShimmerButton } from "@/components/21st/shimmer-button";
import { sendContact } from "@/app/actions/contact";
import { company } from "@/data/company";
import { type ContactField, type ContactState, projectTypes } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

const initial: ContactState = { status: "idle" };

/**
 * Formulaire de contact / devis. Carte blanche avec « Border Beam » (Magic UI,
 * 21st.dev) et bouton d'envoi « Shimmer Button ». L'envoi passe par une
 * Server Action (Resend) : aucun succès n'est affiché si l'e-mail n'est pas
 * réellement parti.
 */
export function ContactForm({ defaultProject, compact = false }: { defaultProject?: (typeof projectTypes)[number]; compact?: boolean }) {
  const [state, action, pending] = useActionState(sendContact, initial);
  const uid = useId();
  const values = "values" in state ? state.values : {};
  const errors = state.status === "invalid" ? state.errors : {};
  const id = (f: string) => `${uid}-${f}`;

  if (state.status === "sent") {
    return (
      <div role="status" className="relative overflow-hidden rounded-2xl bg-paper p-8 ring-1 ring-border sm:p-12">
        <BorderBeam size={120} duration={8} colorFrom="#f58135" colorTo="#ffd2ad" borderWidth={2} />
        <CheckCircle2 className="size-10 text-orange-deep" aria-hidden="true" />
        <h3 className="mt-6 font-display text-h2">
          Message <span className="text-anthracite/40">bien envoyé.</span>
        </h3>
        <p className="mt-4 max-w-xl text-lead text-graphite">
          Merci, votre demande a été transmise à CJP Isolation. Nous revenons vers vous rapidement. Pour une question
          urgente, appelez le{" "}
          <a href={company.phone.href} className="font-semibold text-anthracite underline underline-offset-4">
            {company.phone.display}
          </a>
          .
        </p>
      </div>
    );
  }

  const field = (name: ContactField) => ({
    id: id(name),
    name,
    defaultValue: values[name] ?? "",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? id(`${name}-err`) : undefined,
  });

  const err = (name: ContactField) =>
    errors[name] ? (
      <p id={id(`${name}-err`)} className="mt-2 text-sm font-medium text-red-700">
        {errors[name]}
      </p>
    ) : null;

  const input =
    cn("mt-1.5 block w-full rounded-xl border-0 bg-sand/70 px-4 text-base text-anthracite ring-1 ring-inset ring-border transition-[box-shadow,background-color] duration-200 placeholder:text-graphite/60 hover:bg-sand focus:bg-white focus:ring-2 focus:ring-anthracite/40 focus:outline-none aria-invalid:ring-red-600", compact ? "py-2.5" : "py-3.5");
  const label = "text-sm font-semibold text-anthracite";

  return (
    <form
      action={action}
      noValidate
      className={cn("relative overflow-hidden rounded-2xl bg-paper p-6 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.25)] ring-1 ring-border", compact ? "sm:p-7" : "sm:p-10")}
    >
      <BorderBeam size={140} duration={9} colorFrom="#d4d4d8" colorTo="#f5c4a1" borderWidth={1.5} />

      {state.status === "unavailable" && (
        <div role="alert" className="mb-8 flex gap-3 rounded-2xl bg-orange/10 p-5 text-anthracite ring-1 ring-orange/40">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-orange-deep" aria-hidden="true" />
          <div>
            <p className="font-semibold">Votre message n&apos;a pas été envoyé.</p>
            <p className="mt-1 text-graphite">
              L&apos;envoi en ligne n&apos;est pas encore activé sur ce site. Vos réponses sont conservées ci-dessous :
              appelez-nous ou écrivez-nous directement.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-semibold">
              <a href={company.phone.href} className="inline-flex items-center gap-1.5 underline underline-offset-4">
                <Phone className="size-4" aria-hidden="true" /> {company.phone.display}
              </a>
              <a href={`mailto:${company.email}`} className="inline-flex items-center gap-1.5 underline underline-offset-4">
                <Mail className="size-4" aria-hidden="true" /> {company.email}
              </a>
            </div>
          </div>
        </div>
      )}
      {state.status === "error" && (
        <div role="alert" className="mb-8 flex gap-3 rounded-2xl bg-red-50 p-5 text-anthracite ring-1 ring-red-200">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-red-700" aria-hidden="true" />
          <p>
            <span className="font-semibold">L&apos;envoi a échoué, votre message n&apos;est pas parti.</span>{" "}
            Réessayez dans un instant ou appelez le{" "}
            <a href={company.phone.href} className="font-semibold underline underline-offset-4">
              {company.phone.display}
            </a>
            .
          </p>
        </div>
      )}
      {state.status === "invalid" && (
        <p role="alert" className="mb-8 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-800 ring-1 ring-red-200">
          Certains champs sont à corriger.
        </p>
      )}

      <div>
        <label htmlFor={id("project")} className={label}>
          Votre projet
        </label>
        <div className="relative">
          <select
            id={id("project")}
            name="project"
            required
            defaultValue={values.project || defaultProject || ""}
            aria-invalid={errors.project ? true : undefined}
            aria-describedby={errors.project ? id("project-err") : undefined}
            className={cn(input, "appearance-none pr-11 invalid:text-mist")}
          >
            <option value="" disabled>
              Choisissez le type de travaux
            </option>
            {projectTypes.map((p) => (
              <option key={p} value={p} className="text-anthracite">
                {p}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 mt-[3px] size-4 -translate-y-1/2 text-graphite" />
        </div>
        {err("project")}
      </div>

      <div className={cn("grid", compact ? "mt-5 gap-x-4 gap-y-3 sm:grid-cols-12" : "mt-8 gap-5 sm:grid-cols-2")}>
        <div className={cn(compact && "sm:col-span-6")}>
          <label htmlFor={id("firstName")} className={label}>
            Prénom
          </label>
          <input {...field("firstName")} autoComplete="given-name" required className={input} />
          {err("firstName")}
        </div>
        <div className={cn(compact && "sm:col-span-6")}>
          <label htmlFor={id("lastName")} className={label}>
            Nom
          </label>
          <input {...field("lastName")} autoComplete="family-name" required className={input} />
          {err("lastName")}
        </div>
        <div className={cn(compact && "sm:col-span-5")}>
          <label htmlFor={id("email")} className={label}>
            E-mail
          </label>
          <input {...field("email")} type="email" autoComplete="email" required className={input} />
          {err("email")}
        </div>
        <div className={cn(compact && "sm:col-span-4")}>
          <label htmlFor={id("phone")} className={label}>
            Téléphone <span className="font-normal text-graphite">(facultatif)</span>
          </label>
          <input {...field("phone")} type="tel" autoComplete="tel" className={input} />
          {err("phone")}
        </div>
        <div className={compact ? "sm:col-span-3" : "sm:col-span-2"}>
          <label htmlFor={id("postalCode")} className={label}>
            {compact ? "Code postal" : "Code postal du chantier"} <span className="font-normal text-graphite">(facultatif)</span>
          </label>
          <input
            {...field("postalCode")}
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            className={cn(input, !compact && "sm:max-w-48")}
          />
          {err("postalCode")}
        </div>
        <div className={compact ? "sm:col-span-12" : "sm:col-span-2"}>
          <label htmlFor={id("message")} className={label}>
            Votre message
          </label>
          <textarea
            {...field("message")}
            rows={compact ? 3 : 5}
            required
            placeholder="Type de logement, surfaces approximatives, travaux envisagés…"
            className={cn(input, "resize-y")}
          />
          {err("message")}
        </div>
      </div>

      {/* Pot de miel anti-robots, invisible pour les visiteurs */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Site web</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={compact ? "mt-4" : "mt-6"}>
        <label className={cn("flex cursor-pointer items-start gap-3 text-graphite", compact ? "text-xs" : "text-sm")}>
          <input
            type="checkbox"
            name="consent"
            defaultChecked={values.consent === "on"}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? id("consent-err") : undefined}
            className="mt-0.5 size-5 shrink-0 accent-anthracite"
          />
          <span>
            J&apos;accepte que CJP Isolation utilise ces informations pour me recontacter au sujet de ma demande.{" "}
            <Link href="/politique-de-confidentialite" className="font-medium text-anthracite underline underline-offset-4">
              Politique de confidentialité
            </Link>
          </span>
        </label>
        {err("consent")}
      </div>

      <div className={cn("flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between", compact ? "mt-5" : "mt-8")}>
        <ShimmerButton
          type="submit"
          disabled={pending}
          background="#18181b"
          shimmerColor="#ffd2ad"
          shimmerDuration="2.6s"
      borderRadius="12px"
          className={cn("gap-2.5 border-white/10 px-8 text-base font-semibold text-white disabled:cursor-wait disabled:opacity-80", compact ? "h-12" : "h-14")}
        >
          <span className="relative z-10 inline-flex items-center gap-2.5">
            {pending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
            {pending ? "Envoi en cours…" : "Envoyer ma demande"}
          </span>
        </ShimmerButton>
        <p className="text-sm text-graphite">Réponse par téléphone ou par e-mail. Devis gratuit et sans engagement.</p>
      </div>
    </form>
  );
}
