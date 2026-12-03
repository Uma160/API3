/* =========================================================
   КОНСТАНТЫ И ССЫЛКИ НА DOM
   ========================================================= */
const API_BASE = "https://www.themealdb.com/api/json/v1/1/";

const grid = document.getElementById("recipesGrid");
const resultsTitle = document.getElementById("resultsTitle");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const favoritesBtn = document.getElementById("favoritesBtn");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

let currentMode = "home"; // 'home' | 'search' | 'favorites'

/* =========================================================
      ТЕМА (сохраняется в localStorage)
      ========================================================= */
const THEME_KEY = "recipe_theme";

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  localStorage.setItem(THEME_KEY, theme);
}

document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeBtn));
});

applyTheme(localStorage.getItem(THEME_KEY) || "light");

/* =========================================================
      ИЗБРАННОЕ (localStorage)
      ========================================================= */
const FAV_KEY = "recipe_favorites";

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAV_KEY)) || [];
  } catch {
    return [];
  }
}

function saveFavorites(favs) {
  localStorage.setItem(FAV_KEY, JSON.stringify(favs));
}

function isFavorite(id) {
  return getFavorites().some((m) => m.idMeal === id);
}

function toggleFavorite(meal) {
  let favs = getFavorites();
  if (favs.some((m) => m.idMeal === meal.idMeal)) {
    favs = favs.filter((m) => m.idMeal !== meal.idMeal);
  } else {
    favs.push(meal);
  }
  saveFavorites(favs);
  updateFavoriteButtons();
  if (currentMode === "favorites") renderMeals(getFavorites());
}

function updateFavoriteButtons() {
  document.querySelectorAll(".fav-btn").forEach((btn) => {
    const active = isFavorite(btn.dataset.id);
    btn.textContent = active ? "★" : "☆";
    btn.classList.toggle("active", active);
  });
}

/* =========================================================
      ЗАПРОСЫ К API
      ========================================================= */
async function fetchMeals(query) {
  try {
    const res = await fetch(
      API_BASE + "search.php?s=" + encodeURIComponent(query)
    );
    const data = await res.json();
    return data.meals || [];
  } catch (e) {
    console.error("Ошибка запроса:", e);
    return [];
  }
}

async function fetchEasyRecipes() {
  const queries = ["pasta", "salad", "soup"];
  const all = [];
  for (const q of queries) {
    const meals = await fetchMeals(q);
    all.push(...meals.slice(0, 4));
  }
  return all;
}

/* =========================================================
      РЕНДЕР КАРТОЧЕК
      ========================================================= */
function renderMeals(meals) {
  grid.innerHTML = "";
  if (!meals.length) {
    grid.innerHTML = '<p class="empty">Ничего не найдено 😔</p>';
    return;
  }
  meals.forEach((meal) => {
    const card = document.createElement("div");
    card.className = "recipe-card";
    card.innerHTML = `
         <img src="${meal.strMealThumb}" alt="${meal.strMeal}" loading="lazy">
         <div class="card-body">
           <h3>${meal.strMeal}</h3>
           <p class="meta">${meal.strArea || ""} · ${meal.strCategory || ""}</p>
           <div class="card-actions">
             <button class="fav-btn" data-id="${meal.idMeal}">☆</button>
             <button class="details-btn" data-id="${
               meal.idMeal
             }">Подробнее</button>
           </div>
         </div>
       `;
    card
      .querySelector(".fav-btn")
      .addEventListener("click", () => toggleFavorite(meal));
    card
      .querySelector(".details-btn")
      .addEventListener("click", () => openModal(meal));
    grid.appendChild(card);
  });
  updateFavoriteButtons();
}

/* =========================================================
      МОДАЛЬНОЕ ОКНО С РЕЦЕПТОМ
      ========================================================= */
function openModal(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal["strIngredient" + i];
    const meas = meal["strMeasure" + i];
    if (ing && ing.trim()) {
      ingredients.push(`<li>${ing} — ${meas || ""}</li>`);
    }
  }

  modalBody.innerHTML = `
       <h2>${meal.strMeal}</h2>
       <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
       <p class="meta">${meal.strArea || ""} · ${meal.strCategory || ""}</p>
       <h3>Ингредиенты</h3>
       <ul>${ingredients.join("")}</ul>
       <h3>Инструкция</h3>
       <p class="instructions">${meal.strInstructions || ""}</p>
       ${
         meal.strYoutube
           ? `<a href="${meal.strYoutube}" target="_blank">▶ Смотреть видео</a>`
           : ""
       }
     `;
  modal.classList.remove("hidden");
}

modalClose.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});

/* =========================================================
      ОБРАБОТЧИКИ ПОИСКА / ИЗБРАННОГО
      ========================================================= */
searchBtn.addEventListener("click", async () => {
  const q = searchInput.value.trim();
  if (!q) return;

  currentMode = "search";
  resultsTitle.textContent = `Результаты для: "${q}"`;
  grid.innerHTML = '<p class="loading">Загрузка...</p>';

  const meals = await fetchMeals(q);
  renderMeals(meals);
});

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchBtn.click();
});

favoritesBtn.addEventListener("click", () => {
  currentMode = "favorites";
  resultsTitle.textContent = "⭐ Избранное";
  renderMeals(getFavorites());
});

/* =========================================================
      СТАРТ
      ========================================================= */
async function init() {
  grid.innerHTML = '<p class="loading">Загрузка рецептов...</p>';
  const meals = await fetchEasyRecipes();
  renderMeals(meals);
}

init();
