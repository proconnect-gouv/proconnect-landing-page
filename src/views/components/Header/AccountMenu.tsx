import type { userType } from "../../context";

export function AccountMenu({ user, path }: { user: userType; path: string }) {
  // Session data comes from the ProConnect OIDC server, which is trusted
  const safeFullName = `${user.firstName} ${user.lastName}`;
  return (
    <>
      <li class="fr-hidden fr-unhidden-lg">
        <nav role="navigation" class="fr-translate fr-nav">
          <div class="fr-nav__item">
            <button
              class="fr-btn--icon-left fr-icon-account-circle-line fr-btn fr-btn--tertiary"
              aria-controls="name-account"
              aria-expanded="false"
            >
              {safeFullName}
            </button>
            <div
              class="fr-collapse fr-translate__menu fr-menu"
              id="name-account"
            >
              <ul class="fr-menu__list">
                <li>
                  <a
                    class="fr-translate__language fr-nav__link"
                    href="/mon-compte"
                    aria-current={path === "/mon-compte" ? "true" : undefined}
                  >
                    Mon compte
                  </a>
                </li>
                <li>
                  <a
                    class="fr-translate__language fr-nav__link"
                    href="/openid/logout"
                  >
                    Se déconnecter
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </li>
      <li class="fr-hidden-lg">
        <a href="/mon-compte" class="fr-btn fr-icon-account-circle-line">
          Mon compte ({safeFullName})
        </a>
      </li>
      <li class="fr-hidden-lg">
        <a class="fr-btn fr-icon-logout-box-r-line" href="/openid/logout">
          Se déconnecter
        </a>
      </li>
    </>
  );
}
