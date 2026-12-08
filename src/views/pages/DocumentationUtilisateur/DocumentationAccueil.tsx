import { DocumentationLayout } from "./DocumentationLayout";
import { documentationParties, glossairePath } from "./documentationData";

const descriptions = {
  I: "Le service, ses objectifs et son fonctionnement.",
  II: "Les différentes étapes pour se connecter.",
  III: "Créer et gérer son compte professionnel.",
  IV: "SIRET, rattachements et organisations.",
  V: "Protéger son compte et ses accès.",
  VI: "Comprendre les vérifications et les droits.",
  VII: "Accéder aux applications et services partenaires.",
  VIII: "Trouver de l’aide et adopter les bons réflexes.",
} as const;

export default function DocumentationAccueil({ path }: { path: string }) {
  return (
    <DocumentationLayout path={path}>
      <div class="pc-doc__page">
        <p class="fr-badge fr-badge--blue-france">Guide utilisateur</p>
        <h1>Par où commencer ?</h1>
        <p class="fr-text--lead">
          Choisissez un sujet selon votre besoin. Vous pouvez lire le guide dans
          l’ordre ou consulter directement la rubrique qui vous intéresse.
        </p>
        <div class="pc-doc__feature">
          <div>
            <strong>Vous découvrez ProConnect ?</strong>
            <p>
              Commencez par comprendre à quoi sert ProConnect et comment se
              déroule une connexion.
            </p>
          </div>
          <a
            class="fr-btn fr-btn--secondary"
            href={documentationParties[0].path}
          >
            Découvrir ProConnect
          </a>
        </div>
        <h2 class="fr-h4">Explorer les 8 rubriques</h2>
        <div class="pc-doc__cards">
          {documentationParties.map((partie) => (
            <a class="pc-doc__card" href={partie.path}>
              <span class="pc-doc__card-num">PARTIE {partie.numero}</span>
              <h2>{partie.titre}</h2>
              <p>{descriptions[partie.numero]}</p>
              <span class="pc-doc__card-bottom">
                Lire cette rubrique <span aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
        <div class="pc-doc__feature">
          <div>
            <strong>Besoin d’une définition ?</strong>
            <p>
              Retrouvez 40 termes expliqués simplement, avec des exemples et une
              recherche.
            </p>
          </div>
          <a class="fr-btn fr-btn--secondary" href={glossairePath}>
            Ouvrir le glossaire
          </a>
        </div>
        <p class="pc-doc__foot">
          Documentation utilisateur ProConnect · Version de travail pour
          relecture.
        </p>
      </div>
    </DocumentationLayout>
  );
}
