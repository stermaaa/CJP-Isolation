"use server";

import { Resend } from "resend";
import { company } from "@/data/company";
import { contactSchema, type ContactField, type ContactState } from "@/lib/contact-schema";

const FIELDS = ["firstName", "lastName", "email", "phone", "postalCode", "project", "message", "consent"] as const;

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/**
 * Envoi du formulaire de contact par Resend.
 * Règle : on ne simule jamais un envoi. Sans clé RESEND_API_KEY, la demande
 * n'est pas envoyée et le visiteur est invité à appeler ou à écrire.
 */
export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = Object.fromEntries(FIELDS.map((f) => [f, String(formData.get(f) ?? "")]));

  // Pot de miel : champ invisible rempli uniquement par les robots.
  if (String(formData.get("website") ?? "") !== "") {
    return { status: "error", values };
  }

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const errors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as ContactField;
      if (!errors[key]) errors[key] = issue.message;
    }
    return { status: "invalid", errors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { status: "unavailable", values };
  }

  const d = parsed.data;
  const to = process.env.CONTACT_TO_EMAIL || company.email;
  const from = process.env.CONTACT_FROM_EMAIL || "CJP Isolation <onboarding@resend.dev>";
  const rows: [string, string][] = [
    ["Nom", `${d.firstName} ${d.lastName}`],
    ["E-mail", d.email],
    ["Téléphone", d.phone || "non renseigné"],
    ["Code postal", d.postalCode || "non renseigné"],
    ["Projet", d.project],
  ];
  const text = `${rows.map(([k, v]) => `${k} : ${v}`).join("\n")}\n\n${d.message}`;
  const html = `<table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#52525b">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`)
    .join("")}</table><p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(d.message)}</p>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: d.email,
      subject: `Demande site web : ${d.project} (${d.firstName} ${d.lastName})`,
      text,
      html,
    });
    if (error) {
      console.error("Resend error", error);
      return { status: "error", values };
    }
  } catch (e) {
    console.error("Resend exception", e);
    return { status: "error", values };
  }
  return { status: "sent" };
}
