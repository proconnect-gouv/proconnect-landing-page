// Search, category filter and examples toggle of the glossary page.
(function () {
  var searchInput = document.getElementById("glossaire-recherche");
  var categorySelect = document.getElementById("glossaire-categorie");
  var counter = document.getElementById("glossaire-compteur");
  var examplesButton = document.getElementById("glossaire-exemples");
  var clearButton = document.getElementById("glossaire-effacer");
  var emptyMessage = document.getElementById("glossaire-vide");
  var entries = document.querySelectorAll("section[data-search]");
  var showExamples = true;

  function normalize(value) {
    return value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }

  function render() {
    var words = normalize(searchInput.value.trim())
      .split(/\s+/)
      .filter(Boolean);
    var category = categorySelect.value;
    var count = 0;
    entries.forEach(function (entry) {
      var searchText = normalize(entry.dataset.search);
      var isVisible =
        (!category || entry.dataset.category === category) &&
        words.every(function (word) {
          return searchText.includes(word);
        });
      entry.hidden = !isVisible;
      entry.querySelector("[data-example]").hidden = !showExamples;
      if (isVisible) {
        count++;
      }
    });
    counter.textContent =
      count + " définition" + (count > 1 ? "s" : "") + " sur " + entries.length;
    examplesButton.textContent = showExamples
      ? "Masquer les exemples"
      : "Afficher les exemples";
    emptyMessage.hidden = count !== 0;
  }

  searchInput.addEventListener("input", render);
  categorySelect.addEventListener("change", render);
  examplesButton.addEventListener("click", function () {
    showExamples = !showExamples;
    render();
  });
  clearButton.addEventListener("click", function () {
    searchInput.value = "";
    categorySelect.value = "";
    render();
  });
})();
