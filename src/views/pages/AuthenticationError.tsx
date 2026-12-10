function AuthenticationError() {
  return (
    <div class="fr-container">
      <div class="fr-grid-row fr-grid-row--gutters fr-grid-row--middle fr-py-5w">
        <div class="fr-col-6">
          <h1 class="fr-h3 fr-mb-5w">Erreur d'authentification</h1>
          <p class="fr-mb-5w">
            Une erreur est survenue lors de la connexion. Veuillez réessayer.
          </p>
        </div>
        <div class="fr-col-6 centered-content">
          <img src="/assets/connectionLost.svg" alt="" />
        </div>
      </div>
    </div>
  );
}

export default AuthenticationError;
