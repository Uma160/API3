🇷🇺 Русский

Лёгкое веб-приложение на чистом JavaScript (без сторонних зависимостей) для поиска кулинарных рецептов по названию через TheMealDB API, просмотра подробного списка ингредиентов, пошаговых инструкций приготовления и сохранения понравившихся блюд в избранное.

Основные возможности

Подборка стартовых рецептов: при открытии страницы автоматически загружается коллекция популярных блюд из нескольких категорий (pasta, salad, soup).

Мгновенный поиск блюд: поиск по тысячам рецептов по названию блюда (по нажатию кнопки или клавиши Enter) с индикатором загрузки и обработкой пустого результата.

Модальное окно с рецептом: интерактивное окно с фотографией блюда, указанием кухни мира и категории, динамически сформированным списком до 20 ингредиентов с точными пропорциями, пошаговой инструкцией и ссылкой на видеорецепт на YouTube (если доступно).

Раздел «Избранное»: сохранение и удаление рецептов нажатием на звёздочку (★ / ☆). Полные объекты рецептов сохраняются в localStorage, что позволяет просматривать их на отдельной вкладке даже без повторных запросов к API.

Переключение тем оформления: поддержка смены цветовых тем (data-theme) с автоматическим сохранением выбора пользователя в localStorage.

Используемый API

База рецептов: TheMealDB API v1 (https://www.themealdb.com/api/json/v1/1/search.php?s=) — получение данных о блюдах, изображений, ингредиентов, инструкций приготовления и ссылок на видео.

Архитектура и основные функции (script.js)

1. Работа с API и загрузка данных

fetchMeals(query) — асинхронно отправляет поисковый запрос к эндпоинту TheMealDB с экранированием строки (encodeURIComponent) и безопасно возвращает массив найденных блюд (или пустой массив при ошибке).

fetchEasyRecipes() — загружает стартовую подборку рецептов по трём категориям ("pasta", "salad", "soup"), беря по 4 первых результата из каждой для заполнения главной ленты.

2. Отрисовка карточек и модальное окно

renderMeals(meals) — очищает и заполняет контейнер #recipesGrid карточками .recipe-card с отложенной загрузкой изображений (loading="lazy"), названием блюда, кухней/категорией и кнопками действий. Выводит сообщение, если ничего не найдено.

openModal(meal) — проходит в цикле по полям strIngredient1–strIngredient20 и strMeasure1–strMeasure20, формирует список ингредиентов, заполняет #modalBody инструкцией и ссылкой на YouTube (при наличии), после чего открывает #modal.

Обработчики закрытия модального окна — закрывают окно при клике на кнопку #modalClose или на затемнённую область фона вокруг окна.

3. Управление избранным (localStorage)

getFavorites() / saveFavorites(favs) — безопасно считывают и сохраняют массив объектов избранных блюд в localStorage под ключом "recipe_favorites".

isFavorite(id) — проверяет, добавлено ли блюдо с указанным idMeal в список избранного.

toggleFavorite(meal) — добавляет или удаляет блюдо из избранного, обновляет состояние кнопок-звёздочек на странице и мгновенно перерисовывает сетку, если пользователь находится во вкладке "favorites".

updateFavoriteButtons() — синхронизирует визуальное состояние (★ / ☆ и класс .active) всех кнопок .fav-btn.

4. Система тем оформления

applyTheme(theme) — устанавливает атрибут document.body.dataset.theme и сохраняет выбранную тему в localStorage под ключом "recipe_theme".

Обработчики кнопок тем — привязывают события клика ко всем элементам [data-theme-btn] и восстанавливают сохранённую тему при загрузке страницы (по умолчанию "light").

5. Навигация и инициализация

Обработчики поиска и избранного — управляют состоянием currentMode ('home' | 'search' | 'favorites'), обновляют заголовок #resultsTitle и вызывают renderMeals().

init() — стартовая функция, вызываемая при загрузке скрипта для отображения индикатора загрузки и наполнения главной страницы через fetchEasyRecipes().

Структура проекта

├── index.html   # Разметка страницы, строка поиска, сетка рецептов и модальное окно
├── style.css    # Стилизация, адаптивная сетка и CSS-переменные для тем [data-theme]
├── script.js    # Логика приложения, запросы к TheMealDB API и работа с localStorage
└── README.md    # Документация проекта


Установка и запуск проекта

Поскольку проект написан на чистом HTML, CSS и Vanilla JavaScript, установка пакетов, сборщики или серверная часть не требуются.

Прямой запуск в браузере

Склонируйте репозиторий или скачайте файлы проекта на компьютер:

git clone <ссылка-на-ваш-репозиторий>


Откройте папку проекта и дважды кликните по файлу index.html, чтобы запустить его в любом современном браузере (Chrome, Firefox, Safari, Edge).


Recipe Finder Web Application / Веб-приложение для поиска рецептов

English | Русский

🇬🇧 English

A lightweight, dependency-free web application built with Vanilla JavaScript for discovering cooking recipes, searching meals by name via TheMealDB API, viewing detailed ingredients and step-by-step instructions, and saving favorite dishes locally.

Key Features

Curated Starter Recipes: Automatically loads a starter collection of popular dishes across multiple categories (pasta, salad, and soup) on initial page load.

Instant Meal Search: Search thousands of recipes by dish name via button click or by pressing the Enter key, complete with loading states and empty-result handling.

Detailed Recipe Modal: Interactive modal window displaying a high-resolution meal photo, cuisine area, category, dynamically parsed list of up to 20 ingredients with exact measurements, step-by-step cooking instructions, and a direct YouTube video tutorial link (when available).

Favorites Collection: Save and remove favorite recipes using star toggles (★ / ☆). Full recipe objects are persisted in localStorage so saved meals can be viewed offline in the dedicated Favorites tab.

Theme Switcher: Supports dynamic theme switching (data-theme) with automatic persistence in localStorage across browser sessions.

External API Used

Recipe Data: TheMealDB API v1 (https://www.themealdb.com/api/json/v1/1/search.php?s=) — provides meal metadata, thumbnails, ingredient lists, cooking instructions, and video links.

Code Architecture & Core Functions (script.js)

1. API Integration & Data Fetching

fetchMeals(query) — Asynchronously queries TheMealDB search endpoint with URI-encoded user input and safely returns an array of matching meal objects (or an empty array on failure).

fetchEasyRecipes() — Fetches starter recipes for three default categories ("pasta", "salad", "soup"), taking the top 4 results from each to populate the home feed.

2. UI Rendering & Recipe Modal

renderMeals(meals) — Clears and populates #recipesGrid with .recipe-card elements containing lazy-loaded thumbnails, dish titles, cuisine/category metadata, and action buttons. Displays a fallback message if no meals match.

openModal(meal) — Iterates through strIngredient1–strIngredient20 and strMeasure1–strMeasure20 to build a clean ingredient list, populates #modalBody with instructions and an optional YouTube link, and displays #modal.

Modal Dismiss Handlers — Closes the recipe modal when clicking #modalClose or clicking outside the modal content area on the backdrop.

3. Favorites Management (localStorage)

getFavorites() / saveFavorites(favs) — Safely read and serialize the array of saved meal objects in localStorage under the "recipe_favorites" key.

isFavorite(id) — Checks whether a meal with the given idMeal already exists in the saved favorites list.

toggleFavorite(meal) — Adds or removes a meal from favorites, updates star button states across the UI, and immediately re-renders the grid if the user is currently viewing the "favorites" mode.

updateFavoriteButtons() — Synchronizes the visual state (★ / ☆ and .active class) of all .fav-btn elements on the page.

4. Theme System

applyTheme(theme) — Sets document.body.dataset.theme to the selected theme and stores it in localStorage under "recipe_theme".

Theme Button Listeners — Binds click events to all [data-theme-btn] elements and initializes the saved theme (defaulting to "light") on startup.

5. Navigation & Initialization

Search & Favorites Listeners — Manage currentMode ('home' | 'search' | 'favorites'), update #resultsTitle, and trigger renderMeals().

init() — Entry-point function called on page load to display a loading state and populate the home grid using fetchEasyRecipes().

Project Structure

├── index.html   # Page layout, search bar, recipe grid, and modal markup
├── style.css    # Styling, responsive grid layout, and [data-theme] variables
├── script.js    # Application logic, TheMealDB API calls, and localStorage state
└── README.md    # Project documentation


Installation & Launch Instructions

Because this project is built with pure HTML, CSS, and Vanilla JavaScript, no package managers, build tools, or backend servers are required.

Option 1: Direct Browser Launch

Clone or download the repository to your local machine:

git clone <your-repository-url>


Navigate to the project folder and double-click index.html to open it in any modern web browser (Chrome, Firefox, Safari, Edge).
