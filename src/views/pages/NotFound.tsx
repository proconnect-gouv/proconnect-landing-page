function NotFound() {
  return (
    <div class="fr-container">
      <div class="fr-grid-row fr-grid-row--gutters fr-grid-row--middle fr-py-5w">
        <div class="fr-col-6">
          <h1 class="fr-h3 fr-mb-5w">Page non trouvée</h1>
          <p class="fr-mb-5w">
            Nous n'arrivons pas à trouver la page que vous souhaitez afficher.
          </p>

          <a class="fr-btn" href="/">
            Retour
          </a>
        </div>
        <div class="fr-col-6 centered-content">
          <img src="/assets/connectionLost.svg" alt="" />
        </div>
      </div>
    </div>
  );
}

export default NotFound;
