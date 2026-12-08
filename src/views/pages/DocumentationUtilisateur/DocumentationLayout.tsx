import type { PropsWithChildren } from "@kitajs/html";
import { DocumentationNavigation } from "./DocumentationNavigation";
import { documentationParties, glossairePath } from "./documentationData";

export function DocumentationLayout({
  path: pathname,
  children,
}: PropsWithChildren<{ path: string }>) {
  const current = documentationParties.find(
    (partie) => partie.path === pathname
  );
  const pageTitle =
    current?.titre ?? (pathname === glossairePath ? "Glossaire" : "");
  const isHome =
    pathname === "/documentation" || pathname === "/documentation/";

  return (
    <div class="pc-doc">
      <div class="pc-doc__hero">
        <div class="fr-container pc-doc__hero-inner">
          {!isHome && (
            <nav aria-label="Fil d’Ariane" class="pc-doc__breadcrumb">
              <a href="/documentation">Documentation utilisateur</a>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">{pageTitle}</span>
            </nav>
          )}
          <p class="pc-doc__eyebrow">CENTRE DE DOCUMENTATION</p>
          <h1>{isHome ? "Comprendre et utiliser ProConnect" : pageTitle}</h1>
          <p>
            {isHome
              ? "Des explications claires et des conseils pratiques pour vous connecter, gérer votre identité professionnelle et accéder aux services partenaires."
              : "Un guide pratique pour avancer à votre rythme et retrouver facilement les informations dont vous avez besoin."}
          </p>
        </div>
      </div>
      <div class="fr-container pc-doc__grid">
        <aside class="pc-doc__sidebar">
          <DocumentationNavigation path={pathname} />
        </aside>
        <div class="pc-doc__content">{children}</div>
      </div>
    </div>
  );
}
