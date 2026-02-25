# 🍽️ RecipePro

> Discover delicious meals from around the world — right from your browser.

![RecipePro Screenshot](./public/screenshot.png)

---

## 📌 About the Project

**RecipePro** is a React-based recipe finder web application that lets users search for meals, view detailed cooking instructions, filter by vegetarian options, and save their favourite recipes — all powered by the free [TheMealDB API](https://www.themealdb.com/).

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔍 **Recipe Search** | Search any food item (e.g., pizza, chicken, pasta) using the live MealDB API |
| 📋 **Recipe Details** | Expand any recipe card to reveal full step-by-step cooking instructions |
| 🥦 **Vegetarian Filter** | Toggle a checkbox to show only vegetarian recipes from your search results |
| ❤️ **Favourites** | Add/remove meals to a persistent in-session favourites list shown at the top |
| 😕 **Error Handling** | Friendly messages when no results are found or the vegetarian filter returns nothing |
| ⌨️ **Keyboard Support** | Press `Enter` in the search box to trigger a search instantly |
| 🏷️ **Recipe Tags** | Each card shows the meal's category and country of origin as styled tags |

---

## 🛠️ Tech Stack

| Technology | Role |
|---|---|
| **React 19** | UI library — component-based architecture, state management with Hooks |
| **Vite (rolldown-vite)** | Lightning-fast dev server & build tool |
| **JavaScript (ES Modules)** | App logic, event handling, async data fetching |
| **CSS3** | Custom styles — dark theme, grid layout, hover animations |
| **TheMealDB API** | Free public REST API for recipe data |
| **ESLint** | Code quality and linting |

---

## 📁 Project Structure

```
RecipePro/
├── public/
│   └── screenshot.png         # App screenshot for README
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx      # Search input, button, and vegetarian checkbox
│   │   ├── RecipeCard.jsx     # Individual recipe display card
│   │   └── FavoritesBar.jsx   # Top bar showing saved favourite meals
│   ├── App.jsx                # Root component — state, handlers, layout
│   ├── App.css                # All component and layout styles
│   ├── index.css              # Global base styles
│   └── main.jsx               # React DOM entry point
├── index.html                 # HTML shell
├── vite.config.js             # Vite configuration
├── package.json               # Dependencies and scripts
└── README.md
```

---

## ⚙️ Project Workflow

```
User Types in Search Box
        │
        ▼
  SearchBar component
  captures input via
  controlled state
        │
        ▼
  User clicks 🔍 Search
  (or presses Enter)
        │
        ▼
  fetchRecipes() called in App.jsx
  → Sends GET request to TheMealDB API
  → Receives array of meal objects
  → Stores in `recipes` state
        │
        ▼
  visibleRecipes derived:
  if vegOnly filter is ON → filter by Vegetarian category
  if vegOnly filter is OFF → show all recipes
        │
        ▼
  Recipe grid renders <RecipeCard>
  for each meal in visibleRecipes
        │
    ┌───┴────────────────┐
    ▼                    ▼
Show Details         ❤️ Favourite
(expand card)        (toggle saved)
    │                    │
    ▼                    ▼
Displays full        Added/removed
instructions         from `favorites`
                     array in state
                          │
                          ▼
                   FavoritesBar updates
                   to show saved meals
```

---

## 🧠 Code Explanation

### `main.jsx` — Entry Point
Bootstraps the React application by rendering the root `<App />` component into the `#root` div of `index.html`.

---

### `App.jsx` — Root Component

The brain of the application. Manages all state and passes data/handlers down to child components via props.

**State variables:**

| State | Type | Purpose |
|---|---|---|
| `recipes` | Array | Stores meal results from the API |
| `favorites` | Array | Stores meals the user has saved |
| `expandedId` | String/null | Tracks which recipe card is currently expanded |
| `hasSearched` | Boolean | Tracks whether a search has been attempted (for error messages) |
| `searchTerm` | String | Controlled value of the search input |
| `vegOnly` | Boolean | Toggle state for the vegetarian filter |

**Key functions:**

```jsx
// Fetches recipes from TheMealDB API
async function fetchRecipes() {
  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`
  )
  const data = await response.json()
  setRecipes(data.meals || [])  // null guard: API returns null if nothing found
}

// Toggles expand/collapse of a single recipe card
function handleToggleExpand(mealId) {
  setExpandedId(expandedId === mealId ? null : mealId)
}

// Add or remove a meal from the favourites list
function handleToggleFavorite(meal) {
  const alreadySaved = favorites.some((fav) => fav.idMeal === meal.idMeal)
  if (alreadySaved) {
    setFavorites(favorites.filter((fav) => fav.idMeal !== meal.idMeal))
  } else {
    setFavorites([...favorites, meal])
  }
}
```

**Derived data:**

```jsx
// Filters recipes in real-time when vegOnly is toggled
const visibleRecipes = vegOnly
  ? recipes.filter((meal) => meal.strCategory === 'Vegetarian')
  : recipes
```

---

### `SearchBar.jsx` — Search Input Component

A presentational (dumb) component that displays the search input, search button, and vegetarian checkbox. It receives all values and handlers from `App.jsx` via props — it holds **no state of its own**.

- Handles `Enter` key via `handleKeyDown` to call `onSearch`
- Uses a controlled `<input>` tied to `searchTerm` prop

---

### `RecipeCard.jsx` — Recipe Display Card

Renders a single recipe as a card. Receives the `meal` object from the API and several control props:

- `isExpanded` — whether to show the full instructions section
- `isFavorite` — whether the meal is already saved (changes button appearance)
- `onToggleExpand` — called when "Show Details" is clicked
- `onToggleFavorite` — called when the heart button is clicked

Shows category, country of origin, and a special `🥦 Vegetarian` tag for vegetarian meals.

---

### `FavoritesBar.jsx` — Favourites Counter

A simple display component at the top of the page. Shows:
- A count of saved favourites (`❤️ 3 Favorites`)
- A row of "pills" (small badges) with the names of saved meals

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open your browser at
http://localhost:5173
```

---

## 🌐 API Used

**TheMealDB** — [https://www.themealdb.com/api.php](https://www.themealdb.com/api.php)

- Free, no API key required for the public tier
- Endpoint used: `GET /api/json/v1/1/search.php?s={query}`
- Returns meal name, thumbnail image, category, area, and full instructions

---

## 📸 Screenshot

![RecipePro in action](./public/screenshot.png)

---

## 👨‍💻 Author

**Sujal Patel**
