import { DisplaySettingsModal, DISPLAY_MODAL_ID } from "./DisplaySettingsModal";

const CONTENT_LINKS = [
  { href: "https://info.gouv.fr", label: "info.gouv.fr" },
  { href: "https://service-public.fr", label: "service-public.fr" },
  { href: "https://legifrance.gouv.fr", label: "legifrance.gouv.fr" },
  { href: "https://data.gouv.fr", label: "data.gouv.fr" },
] as const;

const BOTTOM_LINKS = [
  { href: "/plan-du-site", label: "Plan du site" },
  { href: "/accessibilite", label: "Accessibilité : partiellement conforme" },
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/cgu", label: "Conditions générales d'utilisation" },
  { href: "/stats", label: "Statistiques d'utilisation" },
] as const;

const EXTERNAL_BOTTOM_LINKS = [
  { href: "https://status.proconnect.gouv.fr/", label: "Statuts des services" },
  {
    href: "https://partenaires.proconnect.gouv.fr/",
    label: "Devenez un FI ou FS partenaire",
  },
] as const;

function Footer() {
  return (
    <>
      <footer id="footer" class="fr-footer" role="contentinfo">
        <div class="fr-container">
          <div class="fr-footer__body">
            <div class="fr-footer__brand fr-enlarge-link">
              <a title="Accueil - ProConnect" href="/">
                <p class="fr-logo">
                  République
                  <br />
                  Française
                </p>
              </a>
            </div>
            <div class="fr-footer__content">
              <ul class="fr-footer__content-list">
                {CONTENT_LINKS.map(({ href, label }) => (
                  <li class="fr-footer__content-item">
                    <a
                      class="fr-footer__content-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={href}
                      title={`${label} - nouvelle fenêtre`}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div class="fr-footer__bottom">
            <ul class="fr-footer__bottom-list">
              {BOTTOM_LINKS.map(({ href, label }) => (
                <li class="fr-footer__bottom-item">
                  <a class="fr-footer__bottom-link" href={href}>
                    {label}
                  </a>
                </li>
              ))}
              {EXTERNAL_BOTTOM_LINKS.map(({ href, label }) => (
                <li class="fr-footer__bottom-item">
                  <a
                    href={href}
                    class="fr-footer__bottom-link"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {label}
                    <span class="visually-hidden"> - nouvelle fenêtre</span>
                  </a>
                </li>
              ))}
              <li class="fr-footer__bottom-item">
                <button
                  aria-controls={DISPLAY_MODAL_ID}
                  data-fr-opened="false"
                  class="fr-footer__bottom-link fr-icon-theme-fill fr-link--icon-left"
                >
                  Paramètres d'affichage
                </button>
              </li>
            </ul>
            <div class="fr-footer__bottom-copy">
              <p>
                Sauf mention explicite de propriété intellectuelle détenue par
                des tiers, les contenus de ce site sont proposés sous{" "}
                <a
                  href="https://github.com/etalab/licence-ouverte/blob/master/LO.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="licence etalab-2.0 - nouvelle fenêtre"
                >
                  licence etalab-2.0
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
      <DisplaySettingsModal />
    </>
  );
}

export default Footer;
