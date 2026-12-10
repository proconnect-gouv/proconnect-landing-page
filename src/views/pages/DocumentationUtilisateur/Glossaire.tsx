import { DocumentationLayout } from "./DocumentationLayout";
import { documentationParties, glossairePath } from "./documentationData";
import { glossaireEntrees } from "./glossaireData";

type glossaireFiltersType = {
  search: string;
  category: string;
  showExamples: boolean;
};

const normalize = (value: string) =>
  value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const categories = [
  ...new Set(glossaireEntrees.map((entry) => entry.category)),
].sort((a, b) => a.localeCompare(b, "fr"));

function parseGlossaireFilters(query: {
  q?: unknown;
  categorie?: unknown;
  exemples?: unknown;
}): glossaireFiltersType {
  return {
    search: typeof query.q === "string" ? query.q : "",
    category: typeof query.categorie === "string" ? query.categorie : "",
    showExamples: query.exemples !== "0",
  };
}

function filterEntries({ search, category }: glossaireFiltersType) {
  const words = normalize(search.trim()).split(/\s+/).filter(Boolean);
  return glossaireEntrees.filter(
    (entry) =>
      (!category || entry.category === category) &&
      words.every((word) =>
        normalize(
          [
            entry.term,
            entry.definition,
            entry.example,
            entry.category,
            entry.keywords,
          ].join(" ")
        ).includes(word)
      )
  );
}

export default function Glossaire({
  path,
  filters,
}: {
  path: string;
  filters: glossaireFiltersType;
}) {
  const filtered = filterEntries(filters);

  return (
    <DocumentationLayout path={path}>
      <h1>Glossaire ProConnect</h1>
      <p class="fr-text--lead">
        Vous découvrez ProConnect ? Retrouvez les mots et expressions de la
        documentation, expliqués simplement avec des exemples concrets.
      </p>
      <form method="get" action={glossairePath}>
        <div class="fr-grid-row fr-grid-row--gutters fr-mb-1w">
          <div class="fr-col-12 fr-col-md-8">
            <div class="fr-input-group">
              <label class="fr-label" for="glossaire-recherche">
                Rechercher un mot ou une question
              </label>
              <input
                class="fr-input"
                id="glossaire-recherche"
                type="search"
                name="q"
                value={filters.search}
                placeholder="Ex. : code perdu, SIRET, accès refusé…"
              />
            </div>
          </div>
          <div class="fr-col-12 fr-col-md-4">
            <div class="fr-select-group">
              <label class="fr-label" for="glossaire-categorie">
                Filtrer par thème
              </label>
              <select
                class="fr-select"
                id="glossaire-categorie"
                name="categorie"
              >
                <option value="">Tous les thèmes</option>
                {categories.map((safeCategory) => (
                  <option
                    value={safeCategory}
                    selected={safeCategory === filters.category}
                  >
                    {safeCategory}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div class="fr-checkbox-group fr-mb-3w">
          <input
            type="checkbox"
            id="glossaire-exemples"
            name="exemples"
            value="0"
            checked={!filters.showExamples}
          />
          <label class="fr-label" for="glossaire-exemples">
            Masquer les exemples
          </label>
        </div>
        <div class="fr-btns-group fr-btns-group--inline-md fr-mb-2w">
          <button type="submit" class="fr-btn fr-btn--secondary">
            Rechercher
          </button>
          <a class="fr-btn fr-btn--tertiary-no-outline" href={glossairePath}>
            Effacer les filtres
          </a>
        </div>
      </form>
      <p class="fr-mb-4w">
        {filtered.length} définition{filtered.length > 1 ? "s" : ""} sur{" "}
        {glossaireEntrees.length}
      </p>
      {filtered.map((entry) => {
        const partie = documentationParties.find(
          (item) => item.numero === entry.part
        );
        // Glossary entries are written by the team, which is trusted
        const {
          term: safeTerm,
          definition: safeDefinition,
          example: safeExample,
          category: safeCategory,
        } = entry;
        return (
          <section class="fr-card fr-card--no-arrow fr-mb-3w">
            <div class="fr-card__body">
              <div class="fr-card__content">
                <h2 class="fr-card__title">{safeTerm}</h2>
                <p class="fr-card__desc">{safeDefinition}</p>
                {filters.showExamples && (
                  <p>
                    <strong>Exemple : </strong>
                    {safeExample}
                  </p>
                )}
                <p class="fr-text--sm">Thème : {safeCategory}</p>
                {partie !== undefined && (
                  <p>
                    <a class="fr-link" href={partie.path}>
                      Voir la partie {partie.numero} — {partie.titre}
                    </a>
                  </p>
                )}
              </div>
            </div>
          </section>
        );
      })}
      {filtered.length === 0 && (
        <p role="status">Aucun terme trouvé. Essayez un autre mot.</p>
      )}
    </DocumentationLayout>
  );
}

export { parseGlossaireFilters };
