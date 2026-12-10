import Express from "express";
import path from "path";
import { config } from "../config";

import session from "express-session";
import { buildRouter } from "./router";
import { buildPagesRouter } from "./pagesRouter";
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

async function buildApp() {
  const app = Express();
  const router = await buildRouter();

  app.enable("trust proxy");

  app.use(Express.static(path.join(__dirname, "..", "..", "public")));
  app.use(
    "/dsfr",
    Express.static(
      path.join(
        __dirname,
        "..",
        "..",
        "node_modules",
        "@gouvfr",
        "dsfr",
        "dist"
      )
    )
  );

  app.use(
    session({
      store: createSessionStore(),
      name: "pc_session",
      secret: config.SESSION_SECRET,
      rolling: true,
    })
  );

  app.use(router);
  app.use(buildPagesRouter());

  return app;
}

export { buildApp };
