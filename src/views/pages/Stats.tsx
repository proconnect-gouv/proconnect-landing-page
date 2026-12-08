const DASHBOARD_URL =
  "https://stats.proconnect.gouv.fr/public/dashboard/8051cb4a-9e0a-49c9-81ce-3e743ba16ced";

// The server cannot know the visitor's theme: switch the dashboard to its
// night theme on the client when the DSFR dark theme is active.
const DARK_THEME_SCRIPT = `
  (function () {
    var iframe = document.getElementById("stats-dashboard");
    function applyTheme() {
      var isDark = document.documentElement.getAttribute("data-fr-theme") === "dark";
      var url = "${DASHBOARD_URL}" + (isDark ? "#theme=night" : "");
      if (iframe.src !== url) iframe.src = url;
    }
    applyTheme();
    new MutationObserver(applyTheme).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-fr-theme"],
    });
  })();
`;

function Stats() {
  return (
    <div class="fr-container">
      <div class="fr-grid-row">
        <h1>Tableau de bord des statistiques ProConnect</h1>
        <iframe
          id="stats-dashboard"
          src={DASHBOARD_URL}
          class="fr-col-12"
          height="1400"
          width="100%"
          title="Tableau de bord des statistiques ProConnect"
        ></iframe>
        <script>{DARK_THEME_SCRIPT}</script>
      </div>
    </div>
  );
}
export default Stats;
