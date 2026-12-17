import { LegalPage } from "@/components/page/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gestion des cookies",
  description: "Le site de CJP Isolation ne dépose aucun cookie de mesure d'audience ni de publicité.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <LegalPage
      path="/cookies"
      title="Gestion des cookies"
      lead="Ce site ne vous suit pas : aucun cookie publicitaire ni de mesure d'audience."
      updated="17 décembre 2026"
    >
      <h2>Cookies déposés</h2>
      <p>
        Ce site ne dépose aucun cookie de mesure d&apos;audience, de publicité ou de réseau social. Il n&apos;intègre
        ni Google Maps, ni vidéo tierce, ni captcha. C&apos;est pourquoi aucun bandeau de consentement ne
        s&apos;affiche.
      </p>

      <h2>La carte</h2>
      <p>
        La carte qui situe notre atelier utilise la bibliothèque libre MapLibre et les fonds de carte OpenFreeMap
        (données OpenStreetMap). Elle ne dépose pas de cookie ; pour afficher la carte, votre navigateur télécharge
        des images depuis les serveurs d&apos;OpenFreeMap, qui reçoivent alors son adresse IP.
      </p>

      <h2>Si cela change</h2>
      <p>
        Si un outil nécessitant votre consentement était ajouté, un bandeau vous permettrait de l&apos;accepter ou de le
        refuser aussi facilement, avant tout dépôt, et cette page serait mise à jour.
      </p>

      <h2>Réglages de votre navigateur</h2>
      <p>
        Vous pouvez à tout moment consulter et supprimer les cookies depuis les réglages de votre navigateur
        (rubrique « Confidentialité » ou « Vie privée »).
      </p>
    </LegalPage>
  );
}
