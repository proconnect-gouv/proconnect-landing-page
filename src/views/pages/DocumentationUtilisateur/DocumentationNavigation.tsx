import type { PropsWithChildren } from "@kitajs/html";
import { documentationParties, glossairePath } from "./documentationData";

function NavLink({
  href,
  path,
  children,
}: PropsWithChildren<{ href: string; path: string }>) {
  const isActive = href === path;
  return (
    <a
      href={href}
      class={isActive ? "active" : ""}
      aria-current={isActive ? "page" : undefined}
    >
      {children}
    </a>
  );
}

export function DocumentationNavigation({ path }: { path: string }) {
  return (
    <nav aria-label="Navigation dans la documentation" class="pc-doc__sidebox">
      <p class="pc-doc__sideheading">Dans ce guide</p>
      <ul class="pc-doc__nav">
        <li>
          <NavLink href="/documentation" path={path}>
            <span class="pc-doc__nav-num" aria-hidden="true">
              ⌂
            </span>
            Vue d’ensemble
          </NavLink>
        </li>
        {documentationParties.map((partie) => (
          <li>
            <NavLink href={partie.path} path={path}>
              <span class="pc-doc__nav-num">{partie.numero}</span>
              <span>{partie.titre}</span>
            </NavLink>
          </li>
        ))}
        <li>
          <NavLink href={glossairePath} path={path}>
            <span class="pc-doc__nav-num" aria-hidden="true">
              Aa
            </span>
            Glossaire
          </NavLink>
        </li>
      </ul>
      <div class="pc-doc__sidefooter">
        <a href={glossairePath}>Un mot inconnu ? Consulter le glossaire</a>
      </div>
    </nav>
  );
}
