import { HEADER_MENU_MODAL_ID } from "../Header/Header";

const LINKS = [
  { anchor: "#content", label: "Contenu" },
  { anchor: `#${HEADER_MENU_MODAL_ID}`, label: "Menu" },
  { anchor: "#footer", label: "Pied de page" },
] as const;

function SkipLinks() {
  return (
    <div class="fr-skiplinks">
      <nav class="fr-container" role="navigation" aria-label="Accès rapide">
        <ul class="fr-skiplinks__list">
          {LINKS.map(({ anchor, label }) => (
            <li>
              <a class="fr-link" href={anchor}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export default SkipLinks;
