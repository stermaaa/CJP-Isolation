import Link from "next/link";
import { LegalPage } from "@/components/page/legal-page";
import { company } from "@/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Politique de confidentialité",
  description: "Comment CJP Isolation traite les informations que vous lui transmettez par le formulaire de contact, par téléphone ou par e-mail.",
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
        Le site ne crée pas de compte. Lorsque vous utilisez le formulaire de contact, {company.name} reçoit les
        informations que vous y saisissez : prénom, nom, adresse e-mail, et si vous les indiquez, téléphone, code
        postal du chantier, type de projet et message. Les mêmes informations peuvent aussi nous parvenir si vous nous
        contactez par téléphone ou par e-mail.
      </p>
      <p>
        Le formulaire n&apos;est envoyé qu&apos;avec votre accord (case à cocher). Il n&apos;est pas enregistré sur le
        site : il est transmis par e-mail à {company.name}.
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
        Les informations sont réservées à {company.name}. Prestataires techniques :
      </p>
      <ul>
        <li>Vercel Inc. (États-Unis), hébergeur du site : données techniques nécessaires à l&apos;affichage des pages.</li>
        <li>
          Resend (Plus Five Five, Inc., États-Unis) : acheminement par e-mail des messages du formulaire de contact.
        </li>
        <li>
          OpenFreeMap : fourniture des fonds de carte (votre navigateur leur transmet son adresse IP pour charger la
          carte).
        </li>
      </ul>
      <p>
        Les transferts vers les États-Unis reposent sur les garanties prévues par le RGPD (à confirmer par{" "}
        {company.name} avec chaque prestataire).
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
