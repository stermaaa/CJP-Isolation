/**
 * Source unique des informations de l'entreprise (NAP : Name, Address, Phone).
 * Toute information affichée sur le site doit venir d'ici, pour garantir la
 * cohérence entre le header, le footer, les pages légales et les données
 * structurées Schema.org.
 *
 * ⚠️ Ne rien ajouter qui n'ait été confirmé par l'entreprise
 * (voir CONTENT_CHECKLIST.md et LEGAL_TO_CONFIRM.md).
 */
export const company = {
  name: "CJP Isolation",
  legalName: "CJP Isolation SARL",
  url: "https://www.cjpisolation.fr",
  phone: {
    display: "03 27 37 74 49",
    href: "tel:+33327377449",
    e164: "+33327377449",
  },
  email: "cjp-isolation@orange.fr",
  address: {
    street: "350 rue Arthur Brunet",
    postalCode: "59220",
    city: "Denain",
    region: "Hauts-de-France",
    department: "Nord (59)",
    country: "FR",
  },
  /** Position de l'adresse (Base Adresse Nationale), pour la carte. */
  geo: { lat: 50.324181, lng: 3.381216 },
  /** Formulation volontairement large tant que la liste des communes n'est pas validée. */
  serviceArea: "Denain et le département du Nord (59)",
  legal: {
    form: "SARL",
    capital: "5 000 €",
    rcs: "RCS Valenciennes B 830 046 397",
    siren: "830 046 397",
    manager: "Eric Guidez",
  },
  /**
   * Qualifications et assurances : vides tant qu'aucun justificatif n'a été fourni.
   * Les sections de réassurance n'affichent ces éléments que s'ils sont renseignés.
   */
  certifications: [] as { name: string; detail: string }[],
} as const;

export const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${company.name} ${company.address.street} ${company.address.postalCode} ${company.address.city}`,
)}`;

export const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${company.address.street}, ${company.address.postalCode} ${company.address.city}`,
)}`;
