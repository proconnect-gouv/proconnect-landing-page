import Express from "express";
import path from "path";
import { config } from "../config";

import session from "express-session";
import { buildRouter } from "./router";
import { createSessionStore } from "../sessionStores";

declare module "express-session" {
  interface SessionData {
    state: string | null;
    nonce: string | null;
    idToken: string | undefined;
    destroy: () => void;
    email: string | null;
    firstName: string | null;
    lastName: string | null;
    siret: string | null;
    isIdentityProviderPCI: boolean | null;
  }
}

const SRC_DIRECTORY = path.join(__dirname, "..", "..", "src");
const DSFR_DIRECTORY = path.join(
  path.dirname(require.resolve("@gouvfr/dsfr/package.json")),
  "dist"
);

async function buildApp() {
  const app = Express();
  const router = await buildRouter();

  app.enable("trust proxy");

  app.set("view engine", "ejs");
  app.set("views", path.join(SRC_DIRECTORY, "views"));

  app.use(Express.static(path.join(SRC_DIRECTORY, "public")));
  app.use("/dsfr", Express.static(DSFR_DIRECTORY));

  app.use(
    session({
      store: createSessionStore(),
      name: "pc_session",
      secret: config.SESSION_SECRET,
      rolling: true,
    })
  );

  app.use((req, res, next) => {
    const { firstName, lastName, email, siret, isIdentityProviderPCI } =
      req.session;
    res.locals.user = email
      ? { firstName, lastName, email, siret, isIdentityProviderPCI }
      : undefined;
    res.locals.currentPath = req.path;
    next();
  });

  app.use(router);

  return app;
}

export { buildApp };
