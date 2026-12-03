import { GROUPS_LIST, SERVICES_LIST } from "./services";

const bossNames = [
  "asso_entreprise_prive",
  "fonction_publique_etat",
  "fonction_publique_hospitaliere",
  "fonction_publique_territoriale",
  "sphere_inclusion",
  "autre_structure_public",
] as const;

type bossNameType = (typeof bossNames)[number];

const recommandationMapping: Record<
  bossNameType,
  Array<{ kind: "service" | "group"; title: string }>
> = {
  fonction_publique_etat: [
    { kind: "group", title: "LaSuite" },
    { kind: "service", title: "Annuaire des Entreprises" },
    { kind: "service", title: "Tchap" },
    { kind: "service", title: "Datagouv" },
  ],
  fonction_publique_territoriale: [
    { kind: "group", title: "LaSuite territoriale" },
    { kind: "service", title: "Annuaire des Entreprises" },
    { kind: "service", title: "Démarches Simplifiées" },
    { kind: "service", title: "Datagouv" },
  ],
  fonction_publique_hospitaliere: [
    { kind: "group", title: "LaSuite" },
    { kind: "service", title: "Grist" },
    { kind: "service", title: "RDV Service Public" },
  ],
  autre_structure_public: [
    { kind: "group", title: "LaSuite" },
    { kind: "service", title: "Annuaire des entreprises" },
    { kind: "service", title: "RDV Service Public" },
  ],
  sphere_inclusion: [
    { kind: "service", title: "RDV Solidarités" },
    { kind: "service", title: "Immersion Facile" },
    { kind: "service", title: "Les emplois de l'inclusion" },
  ],
  asso_entreprise_prive: [
    { kind: "service", title: "DataPass" },
    { kind: "service", title: "Egapro" },
  ],
};

const bosses: Record<
  bossNameType,
  {
    label: string;
  }
> = {
  fonction_publique_etat: {
    label: "Fonction publique d'État",
  },
  fonction_publique_territoriale: {
    label: "Fonction publique territoriale",
  },
  fonction_publique_hospitaliere: {
    label: "Fonction publique hospitalière",
  },
  sphere_inclusion: {
    label: "Sphère de l'inclusion",
  },
  autre_structure_public: {
    label: "Autre administration publique",
  },
  asso_entreprise_prive: {
    label: "Entreprise et association",
  },
};

type offerType = {
  title: string;
  url: string;
  description: string;
};

function isBossName(value: string): value is bossNameType {
  return (bossNames as readonly string[]).includes(value);
}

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

export { bosses, bossNames, computeOffers, isBossName };
export type { bossNameType };
