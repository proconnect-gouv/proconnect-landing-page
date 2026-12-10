import type { PropsWithChildren } from "@kitajs/html";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import SkipLinks from "./components/SkipLinks/SkipLinks";
import type { pageContextType } from "./context";

const STYLESHEETS = [
  "layout",
  "header",
  "chip",
  "services",
  "recommandation",
  "roadmap",
  "documentation",
];

const MATOMO_SCRIPT = `
  var _paq = (window._paq = window._paq || []);
  /* tracker methods like "setCustomDimension" should be called before "trackPageView" */
  _paq.push(["setExcludedQueryParams", ["simulationId", "_csrf"]]);
  _paq.push(["trackPageView"]);
  _paq.push(["enableLinkTracking"]);
  (function () {
    var u = "https://stats.data.gouv.fr/";
    _paq.push(["setTrackerUrl", u + "matomo.php"]);
    _paq.push(["setSiteId", "286"]);
    var d = document,
      g = d.createElement("script"),
      s = d.getElementsByTagName("script")[0];
    g.async = true;
    g.src = u + "matomo.js";
    s.parentNode.insertBefore(g, s);
  })();
`;

function Layout({
  ctx,
  title,
  children,
}: PropsWithChildren<{ ctx: pageContextType; title: string }>) {
  return (
    <>
      {"<!doctype html>"}
      <html lang="fr" data-fr-scheme="system">
        <head>
          <meta charset="UTF-8" />
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1.0"
          />
          <title safe>{`${title} - ProConnect`}</title>
          <link
            rel="apple-touch-icon"
            href="/dsfr/favicon/apple-touch-icon.png"
          />
          <link
            rel="icon"
            href="/dsfr/favicon/favicon.svg"
            type="image/svg+xml"
          />
          <link
            rel="shortcut icon"
            href="/dsfr/favicon/favicon.ico"
            type="image/x-icon"
          />
          <link
            rel="manifest"
            href="/dsfr/favicon/manifest.webmanifest"
            crossorigin="use-credentials"
          />
          <link rel="stylesheet" href="/dsfr/utility/icons/icons.min.css" />
          <link rel="stylesheet" href="/dsfr/dsfr.min.css" />
          {STYLESHEETS.map((name) => (
            <link rel="stylesheet" href={`/css/${name}.css`} />
          ))}
          <script>{MATOMO_SCRIPT}</script>
        </head>
        <body>
          <SkipLinks />
          <Header ctx={ctx} />
          <main role="main" id="content">
            {children}
          </main>
          <Footer />
          <script type="module" src="/dsfr/dsfr.module.min.js"></script>
        </body>
      </html>
    </>
  );
}

export default Layout;
