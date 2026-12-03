// Filters the services list by category, using the DSFR pressable tags.
(function () {
  var tags = document.querySelectorAll(".tags-container .fr-tag");
  var cards = document.querySelectorAll("[data-categories]");
  var selectedCategory = "all";

  function render() {
    tags.forEach(function (tag) {
      var isSelected = tag.dataset.category === selectedCategory;
      tag.setAttribute("aria-pressed", String(isSelected));
      var label = tag.querySelector(".visually-hidden");
      if (isSelected && !label) {
        label = document.createElement("span");
        label.className = "visually-hidden";
        label.innerHTML = "&nbsp;(sélectionné)";
        tag.appendChild(label);
      }
      if (!isSelected && label) {
        label.remove();
      }
    });
    cards.forEach(function (card) {
      var categories = card.dataset.categories.split(" ");
      card.hidden =
        selectedCategory !== "all" && !categories.includes(selectedCategory);
    });
  }

  tags.forEach(function (tag) {
    tag.addEventListener("click", function () {
      var category = tag.dataset.category;
      selectedCategory =
        category === selectedCategory || category === "all" ? "all" : category;
      // The DSFR script also toggles aria-pressed on click: apply our state after it.
      setTimeout(render);
    });
  });
})();
