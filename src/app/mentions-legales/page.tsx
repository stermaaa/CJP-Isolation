import Link from "next/link";
import { LegalPage } from "@/components/page/legal-page";
import { company } from "@/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mentions légales",
  description: "Mentions légales du site de CJP Isolation : éditeur, directeur de la publication, hébergeur et crédits.",
  path: "/mentions-legales",
});

export default function MentionsLegalesPage() {
  const a = company.address;
  return (
    <LegalPage
      path="/mentions-legales"
      title="Mentions légales"
      lead="Les informations sur l'éditeur et l'hébergeur de ce site."
      updated="17 décembre 2026"
    >
      <h2>Éditeur du site</h2>
      <p>
        <strong>{company.name}</strong>, {company.legal.form} au capital de {company.legal.capital}, immatriculée au{" "}
        {company.legal.rcs}.
        <br />
        Siège social : {a.street}, {a.postalCode} {a.city}.
        <br />
        Téléphone : <a href={company.phone.href}>{company.phone.display}</a>
        <br />
        E-mail : <a href={`mailto:${company.email}`}>{company.email}</a>
      </p>
      <p>Directeur de la publication : {company.legal.manager}, gérant.</p>

      <h2>Hébergeur</h2>
      <p>
        Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.
        <br />
        Site : <a href="https://vercel.com">vercel.com</a>
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, le logo et la mise en page de ce site appartiennent à {company.name}. Toute reproduction sans
        autorisation écrite est interdite.
      </p>

      <h2>Photos</h2>
      <p>
        Les photos du site sont des <strong>photos d&apos;illustration</strong> issues de la banque d&apos;images
        Unsplash (licence Unsplash). Elles ne représentent pas des chantiers réalisés par {company.name} et sont
        signalées comme telles sur chaque image.
      </p>

      <h2>Données personnelles et cookies</h2>
      <p>
        Voir la <Link href="/politique-de-confidentialite">politique de confidentialité</Link> et la page{" "}
        <Link href="/cookies">gestion des cookies</Link>.
      </p>

      <h2>Droit applicable</h2>
      <p>Le présent site et ses mentions sont soumis au droit français.</p>
    </LegalPage>
  );
}
