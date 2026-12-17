import Link from "next/link";
import { LegalPage } from "@/components/page/legal-page";
import { company } from "@/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Politique de confidentialité",
  description: "Comment CJP Isolation traite les informations que vous lui transmettez par téléphone ou par e-mail.",
  path: "/politique-de-confidentialite",
});

export default function ConfidentialitePage() {
  const a = company.address;
  return (
    <LegalPage
      path="/politique-de-confidentialite"
      title="Politique de confidentialité"
      lead="Ce que nous faisons des informations que vous nous confiez, et comment exercer vos droits."
      updated="17 décembre 2026"
    >
      <h2>Responsable du traitement</h2>
      <p>
        {company.legalName}, {a.street}, {a.postalCode} {a.city}, représentée par son gérant.
      </p>

      <h2>Ce que le site collecte</h2>
      <p>
        Ce site ne comporte pas de formulaire en ligne et ne crée pas de compte. Pour une demande de devis ou une
        question, vous nous contactez par téléphone ou par e-mail : seules les informations que vous choisissez de
        nous transmettre (nom, coordonnées, adresse du chantier, description du projet) sont alors reçues par{" "}
        {company.name}.
      </p>

      <h2>Pourquoi</h2>
      <ul>
        <li>Répondre à votre demande et établir un devis (mesures précontractuelles prises à votre demande).</li>
        <li>Assurer le suivi de la relation commerciale si vous nous confiez des travaux.</li>
      </ul>
      <p>Vos informations ne sont ni vendues, ni utilisées pour de la prospection sans votre accord.</p>

      <h2>Durée de conservation</h2>
      <p>
        Sans suite donnée à la demande : trois ans après le dernier contact. Pour les clients : pendant la relation
        contractuelle, puis selon les obligations légales (notamment comptables).
      </p>

      <h2>Destinataires</h2>
      <p>
        Les informations sont réservées à {company.name}. L&apos;hébergeur du site (Vercel Inc., États-Unis) traite
        uniquement les données techniques nécessaires à l&apos;affichage des pages.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous pouvez demander l&apos;accès, la rectification ou l&apos;effacement de vos données, ou vous opposer à leur
        traitement, en écrivant à <a href={`mailto:${company.email}`}>{company.email}</a> ou à l&apos;adresse du
        siège. Vous pouvez aussi adresser une réclamation à la CNIL (
        <a href="https://www.cnil.fr">cnil.fr</a>).
      </p>

      <h2>Cookies</h2>
      <p>
        Voir la page <Link href="/cookies">gestion des cookies</Link>.
      </p>
    </LegalPage>
  );
}
