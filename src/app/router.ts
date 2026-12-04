import Express, { Request } from "express";
import { config } from "../config";
import * as crypto from "crypto";
import { buildRedirectController } from "./buildController";
import { buildOidcClient } from "./oidc";
import { renderPage } from "./renderPage";
import { SERVICES_LIST, SHORT_LIST_SERVICES } from "../data/services";
import { documentationParties, glossairePath } from "../data/documentation";
import { glossaireEntrees } from "../data/glossaire";
import {
  bosses,
  bossNames,
  computeOffers,
  isBossName,
} from "../data/recommandation";

const getCurrentUrl = (req: Request) =>
  new URL(`${req.protocol}://${req.get("host")}${req.originalUrl}`);

async function buildRouter() {
  const router = Express.Router();
  const oidcClient = await buildOidcClient();

  const authorize = (redirectUri: string) =>
    buildRedirectController(async (req) => {
      const nonce = crypto.randomBytes(16).toString("hex");
      const state = crypto.randomBytes(16).toString("hex");

      req.session.state = state;
      req.session.nonce = nonce;

      return oidcClient.buildAuthorizationUrl({
        nonce,
        state,
        redirectUri,
      });
    });

  const handleCallback = (postAuthenticationUrl: string) =>
    buildRedirectController(async (req) => {
      const queryParams = req.query;
      const { state } = queryParams;
      const currentUrl = getCurrentUrl(req);

      if (state !== req.session.state) {
        throw new Error(
          `The provided state "${state}" does not match the stored session state "${req.session.state}"`
        );
      }
      if (req.session.nonce === null) {
        throw new Error(`No nonce stored in the session`);
      }
      const tokens = await oidcClient.authorizationCodeGrant(currentUrl, {
        expectedNonce: req.session.nonce,
        expectedState: req.session.state,
      });

      req.session.nonce = null;
      req.session.state = null;

      const claims = tokens.claims();
      if (!claims) {
        throw new Error(`No claims returned`);
      }

      const userinfo = await oidcClient.fetchUserInfo(
        tokens.access_token,
        claims.sub
      );

      // A new session id at login prevents session fixation.
      await new Promise<void>((resolve, reject) =>
        req.session.regenerate((error) => (error ? reject(error) : resolve()))
      );

      req.session.idToken = tokens.id_token;
      req.session.email = userinfo.email;
      req.session.firstName = userinfo.given_name;
      req.session.lastName = userinfo.usual_name;
      req.session.siret = userinfo.siret;
      req.session.isIdentityProviderPCI = userinfo.idp_id === config.PCI_IDP_ID;
      return postAuthenticationUrl;
    });

  router.get(
    "/openid/authorize",
    authorize(`${config.HOST_URL}/openid/callback`)
  );

  router.get(
    "/openid/callback",
    handleCallback(`${config.HOST_URL}/mon-compte`)
  );

  router.get(
    "/xda",
    authorize(`${config.HOST_URL}/openid/callback/xda-requests`)
  );

  router.get(
    "/openid/callback/xda-requests",
    handleCallback(`${config.PC_BASE_URL}/cross-device-authentication-requests`)
  );

  router.get(
    "/openid/logout",
    buildRedirectController(async (req) => {
      const id_token_hint = req.session.idToken;
      req.session.destroy();
      if (!id_token_hint) {
        return `${config.HOST_URL}/`;
      }

      return oidcClient.buildEndSessionUrl(id_token_hint);
    })
  );

  router.get("/", (_, res) => renderPage(res, "home", { title: "Accueil" }));

  router.get("/services", (_, res) =>
    renderPage(res, "services", {
      title: "Annuaire des services",
      services: [...SERVICES_LIST].sort((serviceA, serviceB) =>
        serviceA.title.localeCompare(serviceB.title)
      ),
    })
  );

  router.get("/mon-compte", (req, res) => {
    if (!res.locals.user) {
      return res.redirect("/");
    }
    renderPage(res, "mon-compte", {
      title: "Mon compte",
      services: SHORT_LIST_SERVICES,
    });
  });

  router.get("/recommandation-test", (_, res) =>
    renderPage(res, "recommandation-test", {
      title: "Recommandation de site",
      employers: bossNames.map((name) => ({
        name,
        label: bosses[name].label,
      })),
    })
  );

  router.get("/recommandation", (req, res, next) => {
    const { employer } = req.query;
    if (typeof employer !== "string" || !isBossName(employer)) {
      return next();
    }
    res.redirect(`/recommandation/${employer}`);
  });

  router.get("/recommandation/:employer", (req, res, next) => {
    const { employer } = req.params;
    if (!isBossName(employer)) {
      return next();
    }
    const label = bosses[employer].label.toLowerCase();
    renderPage(res, "recommandation", {
      title: `Annuaire des services ${label}`,
      label,
      offers: computeOffers(employer),
    });
  });

  router.get("/documentation", (_, res) =>
    renderPage(res, "documentation/accueil", { documentationParties })
  );

  router.get(glossairePath, (_, res) =>
    renderPage(res, "documentation/glossaire", {
      documentationParties,
      glossaireEntrees,
      categories: [
        ...new Set(glossaireEntrees.map((entry) => entry.category)),
      ].sort((a, b) => a.localeCompare(b, "fr")),
    })
  );

  documentationParties.forEach((partie, index) => {
    router.get(partie.path, (_, res) =>
      renderPage(res, `documentation/partie-${index + 1}`, {
        documentationParties,
      })
    );
  });

  const STATIC_PAGES = [
    { path: "/accessibilite", page: "accessibilite", title: "Accessibilité" },
    {
      path: "/feuille-de-route",
      page: "feuille-de-route",
      title: "Feuille de route",
    },
    { path: "/plan-du-site", page: "plan-du-site", title: "Plan du site" },
    {
      path: "/cgu",
      page: "cgu",
      title: "Conditions générales d'utilisation",
    },
    {
      path: "/mentions-legales",
      page: "mentions-legales",
      title: "Mentions légales",
    },
    { path: "/stats", page: "stats", title: "Statistiques" },
    {
      path: "/authentication-error",
      page: "authentication-error",
      title: "Erreur d'authentification",
    },
  ];
  STATIC_PAGES.forEach(({ path, page, title }) => {
    router.get(path, (_, res) => renderPage(res, page, { title }));
  });

  router.use((_, res) =>
    renderPage(res, "not-found", { title: "Page non trouvée" }, 404)
  );

  return router;
}

export { buildRouter };
