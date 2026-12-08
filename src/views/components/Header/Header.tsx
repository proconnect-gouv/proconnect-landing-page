import type { pageContextType } from "../../context";
import { AccountMenu } from "./AccountMenu";

const HEADER_ID = "fr-header-header-with-quick-access-items-nav-items";
const HEADER_MENU_MODAL_ID = `header-menu-modal-${HEADER_ID}`;
const MENU_BUTTON_ID = `${HEADER_ID}-menu-button`;

function Header({ ctx }: { ctx: pageContextType }) {
  return (
    <header role="banner" id={HEADER_ID} class="fr-header">
      <div class="fr-header__body">
        <div class="fr-container">
          <div class="fr-header__body-row">
            <div class="fr-header__brand fr-enlarge-link">
              <div class="fr-header__brand-top">
                <div class="fr-header__logo">
                  <p class="fr-logo">
                    République
                    <br />
                    Française
                  </p>
                </div>
                <div class="fr-header__navbar">
                  <button
                    class="fr-btn--menu fr-btn"
                    data-fr-opened="false"
                    aria-controls={HEADER_MENU_MODAL_ID}
                    aria-haspopup="menu"
                    id={MENU_BUTTON_ID}
                    title="Menu"
                  >
                    Menu
                  </button>
                </div>
              </div>
              <div class="fr-header__service">
                <a href="/" title="Accueil - ProConnect">
                  <p class="fr-header__service-title"></p>
                </a>
                <p class="fr-header__service-tagline">
                  <span id="logo" class="fr-h5 blue-france">
                    <img
                      src="/assets/logo_centered.svg"
                      width="32px"
                      class="fr-mr-1w"
                      alt=""
                    />
                    ProConnect
                  </span>
                </p>
              </div>
            </div>
            <div class="fr-header__tools">
              <div class="fr-header__tools-links">
                <ul class="fr-btns-group">
                  <li>
                    <a
                      href="https://proconnect.crisp.help/fr/"
                      target="_blank"
                      rel="noreferrer"
                      class="fr-btn fr-icon-information-fill"
                    >
                      Aide
                    </a>
                  </li>
                  <li>
                    <a
                      class="fr-btn fr-icon-timer-line"
                      href="/feuille-de-route"
                    >
                      Feuille de route
                    </a>
                  </li>
                  {ctx.user ? (
                    <AccountMenu user={ctx.user} path={ctx.path} />
                  ) : (
                    <li>
                      <a
                        href="/openid/authorize"
                        class="fr-btn fr-icon-account-circle-line"
                      >
                        Se connecter
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="fr-header__menu fr-modal"
        id={HEADER_MENU_MODAL_ID}
        aria-labelledby={MENU_BUTTON_ID}
      >
        <div class="fr-container">
          <button
            class="fr-btn--close fr-btn"
            aria-controls={HEADER_MENU_MODAL_ID}
            title="Fermer"
          >
            Fermer
          </button>
          {/* Filled by the DSFR script with a copy of the tools links */}
          <div class="fr-header__menu-links"></div>
        </div>
      </div>
    </header>
  );
}

export default Header;
export { HEADER_MENU_MODAL_ID };
