<div class="fr-card__start"></div>;
interface Offre {
  description?: string;
  url: string;
  title: string;
}

// Cards only display services written by the team, which are trusted
function Card({
  offre: { description: safeDescription, url, title: safeTitle },
  customizedMdCol,
}: {
  offre: Offre;
  customizedMdCol?: string;
}) {
  return (
    <div class={`fr-col-12 ${customizedMdCol} fr-mt-2w`} style="width: 200px">
      <div class="fr-card fr-enlarge-link">
        <div class="fr-card__body">
          <div class="fr-card__content">
            <h3 class="fr-card__title">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                title={`${safeTitle} - nouvelle fenêtre`}
              >
                {safeTitle}
              </a>
            </h3>
            <p class="fr-card__desc">{safeDescription || "-"}</p>
            <div class="fr-card__end">
              <p class="fr-card__detail">Visiter le site</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
