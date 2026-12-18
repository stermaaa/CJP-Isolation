import { z } from "zod";

export const projectTypes = [
  "Isolation par l'intérieur",
  "Isolation par l'extérieur",
  "Fenêtres, portes ou volets",
  "Plusieurs travaux",
  "Autre question",
] as const;

export type ProjectType = (typeof projectTypes)[number];

/** Clés courtes pour pré-remplir le formulaire depuis un lien : /devis?projet=menuiserie. */
export const projectSlugs: Record<string, ProjectType> = {
  interieur: "Isolation par l'intérieur",
  exterieur: "Isolation par l'extérieur",
  menuiserie: "Fenêtres, portes ou volets",
  plusieurs: "Plusieurs travaux",
  autre: "Autre question",
};

/** Validation partagée (navigateur et serveur) du formulaire de contact. */
export const contactSchema = z.object({
  firstName: z.string().trim().min(1, "Indiquez votre prénom.").max(80),
  lastName: z.string().trim().min(1, "Indiquez votre nom.").max(80),
  email: z.email("Adresse e-mail invalide.").max(160),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine((v) => v === "" || /^[+()\d\s.-]{8,}$/.test(v), "Numéro de téléphone invalide."),
  postalCode: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\d{5}$/.test(v), "Code postal à 5 chiffres."),
  project: z.enum(projectTypes, { error: "Choisissez le type de projet." }),
  message: z.string().trim().min(10, "Décrivez votre projet en quelques mots (10 caractères minimum).").max(4000),
  consent: z.literal("on", { error: "Votre accord est nécessaire pour que nous puissions vous répondre." }),
});

export type ContactField = keyof z.infer<typeof contactSchema>;

export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<ContactField, string>>; values: Record<string, string> }
  | { status: "unavailable"; values: Record<string, string> }
  | { status: "error"; values: Record<string, string> }
  | { status: "sent" };
