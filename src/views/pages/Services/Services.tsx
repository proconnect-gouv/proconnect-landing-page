import Card from "../../components/Card/Card";
import { categoryType, SERVICES_LIST } from "./constants";

type selectedTagType = categoryType | "all";

const TAGS = [
  { value: "all", label: "Tous les services" },
  { value: "suiteNumerique", label: "LaSuite" },
  { value: "inclusion", label: "Sphère inclusion" },
] as const satisfies Array<{ value: selectedTagType; label: string }>;

function parseSelectedTag(value: unknown): selectedTagType {
  return TAGS.find((tag) => tag.value === value)?.value ?? "all";
}

function Services({ selectedTag }: { selectedTag: selectedTagType }) {
  const services = computeFilteredServiceList(selectedTag);

  return (
    <div class="fr-container">
      <h1 class="fr-h3 fr-mt-2w">Annuaire des services</h1>
      <h2 class="fr-h6">
        ProConnect vous donne accès à de nombreux outils et sites Internet de
        l'administration.
      </h2>
      <form method="get" action="/services" class="tags-container">
        {TAGS.map(({ value, label }) => {
          const isSelected = selectedTag === value;
          // Clicking on the selected tag unselects it
          const nextValue = isSelected || value === "all" ? "all" : value;
          return (
            <div class="tag-container">
              <button
                type="submit"
                name="categorie"
                value={nextValue}
                class="fr-tag"
                aria-pressed={isSelected ? "true" : "false"}
              >
                {label}
                {isSelected && (
                  <span class="visually-hidden"> (sélectionné)</span>
                )}
              </button>
            </div>
          );
        })}
      </form>

      <div class="fr-grid-row fr-grid-row--gutters fr-mb-5w">
        {services.map((offre) => (
          <Card customizedMdCol={"fr-col-md-4"} offre={offre}></Card>
        ))}
      </div>
    </div>
  );
}

function computeFilteredServiceList(selectedTag: selectedTagType) {
  const sortedServicesList = [...SERVICES_LIST];
  sortedServicesList.sort((serviceA, serviceB) =>
    serviceA.title.localeCompare(serviceB.title)
  );
  if (selectedTag === "all") {
    return sortedServicesList;
  }
  return sortedServicesList.filter((service) =>
    service.categories?.includes(selectedTag)
  );
}

export default Services;
export { parseSelectedTag };
