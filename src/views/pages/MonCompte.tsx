import Card from "../components/Card/Card";
import type { userType } from "../context";
import { SHORT_LIST_SERVICES } from "./Services/constants";

function Badge({ children: safeLabel }: { children: string }) {
  return (
    <p class="fr-badge fr-badge--info fr-badge--no-icon fr-mr-0 fr-mb-1v fr-col-4 centered-content fr-mr-md-2w fr-mb-md-2w fr-col-sm-3">
      {safeLabel}
    </p>
  );
}

function MonCompte({ user }: { user: userType }) {
  // Session data comes from the ProConnect OIDC server, which is trusted
  const {
    isIdentityProviderPCI,
    lastName: safeLastName,
    email: safeEmail,
    firstName: safeFirstName,
    siret: safeSiret,
  } = user;

  return (
    <div>
      <div class="fr-container--fluid pc-background-alt-blue-france">
        <div class="fr-container fr-my-7w">
          <h1 class="fr-mb-4w">Bienvenue sur ProConnect !</h1>
          <div class="pc-background-white fr-p-3w fr-mb-7w fr-col-12 fr-col-md-8 fr-col-lg-6">
            <div class="fr-mb-4w fr-grid-row fr-grid-row--middle">
              <div class="fr-col-1 fr-mr-4w">
                <img src="/assets/your-profil.svg" alt="" />
              </div>
              <h2 class="fr-mb-0 fr-h3 blue-france">Votre profil</h2>
            </div>
            <div class="fr-grid-row fr-grid-row--middle">
              <Badge>Prénom</Badge>
              <p class="fr-mb-2w fr-col-12 fr-col-md-7 bold">{safeFirstName}</p>
              <Badge>Nom</Badge>
              <p class="fr-mb-2w fr-col-12 fr-col-md-7 bold">{safeLastName}</p>
              <Badge>Email</Badge>
              <p class="fr-mb-2w fr-col-12 fr-col-md-7 bold">{safeEmail}</p>
              <Badge>SIRET</Badge>
              <p class="fr-mb-2w fr-col-12 fr-col-md-7 bold">
                <a
                  class="fr-link"
                  href={`https://annuaire-entreprises.data.gouv.fr/etablissement/${encodeURIComponent(safeSiret ?? "")}?mtm_campaign=proconnect`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {safeSiret}
                </a>
              </p>
            </div>
            {isIdentityProviderPCI && (
              <a
                class="fr-btn fr-btn--secondary fr-icon-settings-5-line fr-btn--icon-left fr-mt-2w"
                href="https://identite.proconnect.gouv.fr/personal-information"
              >
                Gérer le profil
              </a>
            )}
          </div>
          <div>
            <h2 class="fr-h3">Découvrez encore plus de sites et de services</h2>
            <div class="fr-grid-row fr-grid-row--gutters fr-grid-row--center fr-mb-2w">
              {SHORT_LIST_SERVICES.map((offre) => (
                <Card
                  offre={offre}
                  customizedMdCol={"fr-col-lg-3 fr-col-md-6"}
                ></Card>
              ))}
            </div>
            <p class="centered-text">
              <a class="fr-btn" href="/services">
                Voir tous les services
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default MonCompte;
