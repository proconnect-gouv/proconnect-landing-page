const DISPLAY_MODAL_ID = "fr-theme-modal";
const TITLE_ID = `${DISPLAY_MODAL_ID}-title`;

const THEMES = [
  { value: "light", label: "Thème clair", hint: undefined },
  { value: "dark", label: "Thème sombre", hint: undefined },
  {
    value: "system",
    label: "Système",
    hint: "Utilise les paramètres système.",
  },
] as const;

function DisplaySettingsModal() {
  return (
    <dialog id={DISPLAY_MODAL_ID} class="fr-modal" aria-labelledby={TITLE_ID}>
      <div class="fr-container fr-container--fluid fr-container-md">
        <div class="fr-grid-row fr-grid-row--center">
          <div class="fr-col-12 fr-col-md-6 fr-col-lg-4">
            <div class="fr-modal__body">
              <div class="fr-modal__header">
                <button
                  class="fr-btn--close fr-btn"
                  title="Fermer"
                  aria-controls={DISPLAY_MODAL_ID}
                  type="button"
                >
                  Fermer
                </button>
              </div>
              <div class="fr-modal__content">
                <h1 id={TITLE_ID} class="fr-modal__title">
                  Paramètres d'affichage
                </h1>
                <div class="fr-display">
                  <div class="fr-form-group">
                    <fieldset class="fr-fieldset">
                      <legend class="fr-fieldset__legend fr-text--regular">
                        Choisissez un thème pour personnaliser l'apparence du
                        site.
                      </legend>
                      <div class="fr-fieldset__content">
                        {THEMES.map(({ value, label, hint }) => (
                          <div class="fr-radio-group fr-radio-rich">
                            <input
                              type="radio"
                              id={`fr-radios-theme-${value}`}
                              name="fr-radios-theme"
                              value={value}
                            />
                            <label
                              class="fr-label"
                              for={`fr-radios-theme-${value}`}
                            >
                              {label}
                              {hint && <span class="fr-hint-text">{hint}</span>}
                            </label>
                            <div class="fr-radio-rich__img">
                              <svg
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                width="80px"
                                height="80px"
                                viewBox="0 0 80 80"
                              >
                                {[
                                  "artwork-decorative",
                                  "artwork-minor",
                                  "artwork-major",
                                ].map((artworkClass) => (
                                  <use
                                    class={`fr-${artworkClass}`}
                                    href={`/dsfr/artwork/${value}.svg#${artworkClass}`}
                                  ></use>
                                ))}
                              </svg>
                            </div>
                          </div>
                        ))}
                      </div>
                    </fieldset>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export { DisplaySettingsModal, DISPLAY_MODAL_ID };
