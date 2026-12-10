import { GROUPS_LIST, SERVICES_LIST } from "../Services/constants";
import { bosses, bossNameType, recommandationMapping } from "./constants";
import Card from "../../components/Card/Card";

type offerType = {
  title: string;
  url: string;
  description: string;
};

function SiteRecommandation({ employer }: { employer: bossNameType }) {
  const offers = computeOffers(employer);
  const safeEmployerLabel = bosses[employer].label.toLowerCase();

  return (
    <div class="fr-container fr-pt-4w">
      <h1 class="fr-h2 blue-france">C'est parfait pour vous !</h1>
      <h2 class="fr-h6 blue-france">
        Recommandation de services pour votre cas : {safeEmployerLabel}
      </h2>
      <div class="fr-grid-row fr-grid-row--gutters fr-mb-2w">
        {offers.map((offer) => (
          <Card
            customizedMdCol={"fr-col-md-4"}
            offre={{
              url: offer.url,
              description: offer.description,
              title: offer.title,
            }}
          ></Card>
        ))}
      </div>
      <p class="centered-text">
        <a class="fr-btn" href="/services">
          Voir tous les sites partenaires
        </a>
      </p>
    </div>
  );

  function computeOffers(employer: bossNameType): offerType[] {
    const offers: offerType[] = [];
    for (const { kind, title } of recommandationMapping[employer]) {
      switch (kind) {
        case "group":
          const group = GROUPS_LIST.find((GROUP) => GROUP.title === title);
          if (!group) {
            break;
          }
          offers.push(group);
          break;
        case "service":
          const service = SERVICES_LIST.find(
            (SERVICE) => SERVICE.title === title
          );
          if (!service) {
            break;
          }
          offers.push({
            description: service.description,
            title: service.title,
            url: service.url,
          });
          break;
      }
    }
    return offers;
  }
}
export default SiteRecommandation;
