(() => {
  const cards = document.querySelectorAll("[data-selection]");

  cards.forEach(card => {
    const inputs = [...card.querySelectorAll('input[type="checkbox"]')];
    const message = card.querySelector(".selection-message");
    const continueButton = card.querySelector(".continue-btn");
    const isPremium = card.dataset.selection === "premium";
    const counter = card.querySelector(".selection-counter");

    function selectedGenres() {
      return inputs.filter(input => input.checked).map(input => input.value);
    }

    function updateCounter() {
      const selected = selectedGenres();
      if (counter) counter.textContent = `${selected.length} / ${inputs.length} selected`;
      if (message) {
        message.textContent = isPremium ? "" :
          (selected.length ? `Your Favourite Category: ${selected.join(", ")}` : "Choose at least one category.");
        message.classList.remove("success", "error");
      }
    }

    inputs.forEach(input => input.addEventListener("change", updateCounter));

    continueButton.addEventListener("click", () => {
      const selected = selectedGenres();
      if (!selected.length) {
        message.textContent = "Please select at least one music genre.";
        message.classList.remove("success");
        message.classList.add("error");
        return;
      }
      message.textContent = `Your selected genres: ${selected.join(", ")}`;
      message.classList.remove("error");
      message.classList.add("success");
    });

    updateCounter();
  });
})();