const searchInput = document.querySelector("#searchInput");
const cards = document.querySelectorAll(".term-card");
const filterButtons = document.querySelectorAll(".filter-chip");
const resultCount = document.querySelector("#resultCount");
const emptyState = document.querySelector("#emptyState");
const favoriteButton = document.querySelector("#favoriteFilter");
const randomButton = document.querySelector("#randomTerm");
const randomResult = document.querySelector("#randomResult");

let selectedCategory = "all";
let showFavorites = false;
let favoriteItems = JSON.parse(localStorage.getItem("favoriteWaste") || "[]");

function showCards() {
  const searchText = searchInput.value.toLowerCase();
  let visibleCount = 0;

  cards.forEach(function (card) {
    const hasText = card.textContent.toLowerCase().includes(searchText);
    const hasCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
    const isFavorite = !showFavorites || favoriteItems.includes(card.dataset.term);
    const shouldShow = hasText && hasCategory && isFavorite;
    card.hidden = !shouldShow;

    if (shouldShow) visibleCount = visibleCount + 1;
  });

  resultCount.textContent = "Показано " + visibleCount + " видів";
  emptyState.hidden = visibleCount > 0;
}

searchInput.addEventListener("input", showCards);

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    selectedCategory = button.dataset.filter;
    filterButtons.forEach(function (item) {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", isActive);
    });
    showCards();
  });
});

document.querySelectorAll(".save-term").forEach(function (button, index) {
  const card = cards[index];
  const name = card.dataset.term;

  button.addEventListener("click", function () {
    if (favoriteItems.includes(name)) {
      favoriteItems = favoriteItems.filter(function (item) { return item !== name; });
      button.textContent = "☆";
      button.setAttribute("aria-pressed", "false");
    } else {
      favoriteItems.push(name);
      button.textContent = "★";
      button.setAttribute("aria-pressed", "true");
    }

    localStorage.setItem("favoriteWaste", JSON.stringify(favoriteItems));
    if (showFavorites) showCards();
  });

  if (favoriteItems.includes(name)) {
    button.textContent = "★";
    button.setAttribute("aria-pressed", "true");
  }
});

favoriteButton.addEventListener("click", function () {
  showFavorites = !showFavorites;
  favoriteButton.setAttribute("aria-pressed", showFavorites);
  showCards();
});

randomButton.addEventListener("click", function () {
  const visibleCards = Array.from(cards).filter(function (card) { return !card.hidden; });
  if (visibleCards.length === 0) {
    randomResult.textContent = "Спочатку очисти пошук.";
  } else {
    const number = Math.floor(Math.random() * visibleCards.length);
    const chosenCard = visibleCards[number];
    randomResult.textContent = chosenCard.querySelector("h3").textContent + ": " + chosenCard.querySelector(".term-definition").textContent;
  }
  randomResult.hidden = false;
});

showCards();

const menuButton = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

menuButton.addEventListener("click", function () {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", !isOpen);
  menuButton.setAttribute("aria-label", isOpen ? "Відкрити меню" : "Закрити меню");
  mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Відкрити меню");
    mainNav.classList.remove("is-open");
  });
});

document.addEventListener("keydown", function (event) {
  if (event.key === "/" && document.activeElement !== searchInput) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    menuButton.click();
  }
});
