import Express, { Request, Response } from "express";
import type { pageContextType } from "../views/context";
import Layout from "../views/Layout";
import { Accessibility } from "../views/pages/Accessibility";
import AuthenticationError from "../views/pages/AuthenticationError";
import Cgu from "../views/pages/Cgu";
import AssistanceBonnesPratiques from "../views/pages/DocumentationUtilisateur/AssistanceBonnesPratiques";
import ComprendreConnexion from "../views/pages/DocumentationUtilisateur/ComprendreConnexion";
import ComprendreOrganisations from "../views/pages/DocumentationUtilisateur/ComprendreOrganisations";
import DecouvrirProConnect from "../views/pages/DocumentationUtilisateur/DecouvrirProConnect";
import DocumentationAccueil from "../views/pages/DocumentationUtilisateur/DocumentationAccueil";
import {
  documentationParties,
  glossairePath,
} from "../views/pages/DocumentationUtilisateur/documentationData";
import Glossaire, {
  parseGlossaireFilters,
} from "../views/pages/DocumentationUtilisateur/Glossaire";
import SecuriserIdentite from "../views/pages/DocumentationUtilisateur/SecuriserIdentite";
import UtiliserProConnectIdentite from "../views/pages/DocumentationUtilisateur/UtiliserProConnectIdentite";
import UtiliserServicesPartenaires from "../views/pages/DocumentationUtilisateur/UtiliserServicesPartenaires";
import VerifierIdentiteEtDroits from "../views/pages/DocumentationUtilisateur/VerifierIdentiteEtDroits";
import Home from "../views/pages/Home";
import LegalNotices from "../views/pages/LegalNotices";
import MonCompte from "../views/pages/MonCompte";
import NotFound from "../views/pages/NotFound";
import Roadmap from "../views/pages/Roadmap";
import Services, { parseSelectedTag } from "../views/pages/Services/Services";
import SiteMap from "../views/pages/SiteMap";
import {
  bosses,
  isBossName,
} from "../views/pages/SiteRecommandation/constants";
import SiteRecommandation from "../views/pages/SiteRecommandation/SiteRecommandation";
import SiteRecommandationTest from "../views/pages/SiteRecommandation/SiteRecommandationTest";
import Stats from "../views/pages/Stats";

type pageType = {
  title: string;
  content: (ctx: pageContextType) => JSX.Element;
};

function buildPageContext(req: Request): pageContextType {
  const { idToken, firstName, lastName, email, siret, isIdentityProviderPCI } =
    req.session;
  return {
    path: req.path,
    user: idToken
      ? {
          firstName: firstName ?? null,
          lastName: lastName ?? null,
          email: email ?? null,
          siret: siret ?? null,
          isIdentityProviderPCI: isIdentityProviderPCI ?? null,
        }
      : undefined,
  };
}

async function renderPage(
  req: Request,
  res: Response,
  { title, content }: pageType,
  status = 200
) {
  const ctx = buildPageContext(req);
  const html = await (
    <Layout ctx={ctx} title={title}>
      {content(ctx)}
    </Layout>
  );
  res.status(status).type("html").send(html);
}

function renderNotFound(req: Request, res: Response) {
  return renderPage(
    req,
    res,
    { title: "Page non trouvée", content: () => <NotFound /> },
    404
  );
}

const STATIC_PAGES: Record<string, pageType> = {
  "/": { title: "Accueil", content: () => <Home /> },
  "/accessibilite": {
    title: "Accessibilité",
    content: () => <Accessibility />,
  },
  "/recommandation-test": {
    title: "Recommandation de site",
    content: () => <SiteRecommandationTest />,
  },
  "/feuille-de-route": {
    title: "Feuille de route",
    content: () => <Roadmap />,
  },
  "/plan-du-site": { title: "Plan du site", content: () => <SiteMap /> },
  "/cgu": {
    title: "Conditions générales d'utilisation",
    content: () => <Cgu />,
  },
  "/mentions-legales": {
    title: "Mentions légales",
    content: () => <LegalNotices />,
  },
  "/stats": { title: "Statistiques", content: () => <Stats /> },
  "/authentication-error": {
    title: "Erreur d'authentification",
    content: () => <AuthenticationError />,
  },
  "/documentation": {
    title: "Documentation utilisateur",
    content: ({ path }) => <DocumentationAccueil path={path} />,
  },
};

const DOCUMENTATION_PARTIES_COMPONENTS = [
  DecouvrirProConnect,
  ComprendreConnexion,
  UtiliserProConnectIdentite,
  ComprendreOrganisations,
  SecuriserIdentite,
  VerifierIdentiteEtDroits,
  UtiliserServicesPartenaires,
  AssistanceBonnesPratiques,
];

function buildPagesRouter() {
  const router = Express.Router();

  for (const [path, page] of Object.entries(STATIC_PAGES)) {
    router.get(path, (req, res) => renderPage(req, res, page));
  }

  documentationParties.forEach((partie, index) => {
    const DocumentationPartie = DOCUMENTATION_PARTIES_COMPONENTS[index];
    router.get(partie.path, (req, res) =>
      renderPage(req, res, {
        title: partie.titre,
        content: ({ path }) => <DocumentationPartie path={path} />,
      })
    );
  });

  router.get(glossairePath, (req, res) =>
    renderPage(req, res, {
      title: "Glossaire",
      content: ({ path }) => (
        <Glossaire path={path} filters={parseGlossaireFilters(req.query)} />
      ),
    })
  );

  router.get("/services", (req, res) =>
    renderPage(req, res, {
      title: "Annuaire des services",
      content: () => (
        <Services selectedTag={parseSelectedTag(req.query.categorie)} />
      ),
    })
  );

  router.get("/recommandation", (req, res) => {
    const { employeur } = req.query;
    if (!isBossName(employeur)) {
      return renderNotFound(req, res);
    }
    res.redirect(`/recommandation/${employeur}`);
  });

  router.get("/recommandation/:employer", (req, res) => {
    const { employer } = req.params;
    if (!isBossName(employer)) {
      return renderNotFound(req, res);
    }
    return renderPage(req, res, {
      title: `Annuaire des services ${bosses[employer].label.toLowerCase()}`,
      content: () => <SiteRecommandation employer={employer} />,
    });
  });

  router.get("/mon-compte", (req, res) => {
    const { user } = buildPageContext(req);
    if (!user) {
      return res.redirect("/");
    }
    return renderPage(req, res, {
      title: "Mon compte",
      content: () => <MonCompte user={user} />,
    });
  });

  router.use(renderNotFound);

  return router;
}

export { buildPagesRouter };
