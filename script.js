document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".proyecto");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      card.classList.add("selected");
      setTimeout(() => card.classList.remove("selected"), 500);
    });
  });
});
