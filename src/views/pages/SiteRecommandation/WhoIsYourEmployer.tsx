import { bosses, bossNames } from "./constants";

export function WhoIsYourEmployer() {
  return (
    <>
      <div class="container fr-mt-4w fr-mb-8w">
        <div class="fr-container fr-py-3w">
          <div class="fr-grid-row fr-grid-row--gutters fr-grid-row--middle">
            <div class="fr-col-12 fr-col-md-6">
              <h1 class="fr-h2 blue-france">
                Quels sites sont faits pour vous ?
              </h1>
              <form method="get" action="/recommandation">
                <fieldset
                  id="employer-fieldset"
                  class="fr-fieldset"
                  aria-labelledby="employer-fieldset-legend"
                >
                  <legend
                    id="employer-fieldset-legend"
                    class="fr-fieldset__legend fr-text--regular"
                  >
                    Qui est votre employeur ?
                  </legend>
                  <div class="fr-fieldset__content">
                    {bossNames.map((name) => {
                      const safeLabel = bosses[name].label;
                      return (
                        <div class="fr-radio-group">
                          <input
                            type="radio"
                            id={`employer-${name}`}
                            name="employeur"
                            value={name}
                            required
                          />
                          <label class="fr-label" for={`employer-${name}`}>
                            {safeLabel}
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </fieldset>
                <button type="submit" class="fr-btn">
                  Valider
                </button>
              </form>
            </div>
            <div class="fr-col-6 fr-hidden fr-unhidden-md centered-content">
              <img
                width="70%"
                src="/assets/illu_profiling_eligibility.webp"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
