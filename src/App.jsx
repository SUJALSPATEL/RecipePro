import { useState } from 'react'
import SearchBar from './components/SearchBar'
import RecipeCard from './components/RecipeCard'
import FavoritesBar from './components/FavoritesBar'
import './App.css'

function App() {
  //  STATE

  const [recipes, setRecipes] = useState([])
  const [favorites, setFavorites] = useState([])
  const [expandedId, setExpandedId] = useState(null)
  const [hasSearched, setHasSearched] = useState(false)

  const [searchTerm, setSearchTerm] = useState('')

  const [vegOnly, setVegOnly] = useState(false)

  //  HANDLERS 

  function handleSearchChange(event) {
    setSearchTerm(event.target.value)
  }

  async function fetchRecipes() {
    if (searchTerm.trim() === '') return

    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`
    )
    const data = await response.json()
    setRecipes(data.meals || [])
    setHasSearched(true)
    setExpandedId(null)
  }

  function handleToggleExpand(mealId) {
    setExpandedId(expandedId === mealId ? null : mealId)
  }

  function handleToggleFavorite(meal) {
    const alreadySaved = favorites.some((fav) => fav.idMeal === meal.idMeal)

    if (alreadySaved) {
      setFavorites(favorites.filter((fav) => fav.idMeal !== meal.idMeal))
    } else {
      setFavorites([...favorites, meal])
    }
  }

  function handleVegToggle() {
    setVegOnly(!vegOnly)
  }

  //  DERIVED DATA 

  const visibleRecipes = vegOnly
    ? recipes.filter((meal) => meal.strCategory === 'Vegetarian')
    : recipes

  //  RENDER 

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">🍽️ RecipePro</h1>
        <p className="app-subtitle">Discover delicious meals from around the world</p>
      </header>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        onSearch={fetchRecipes}
        vegOnly={vegOnly}
        onVegToggle={handleVegToggle}
      />

      <FavoritesBar favorites={favorites} />

      <div className="results-info">
        {recipes.length > 0 && (
          <p>
            Showing <strong>{visibleRecipes.length}</strong> of{' '}
            <strong>{recipes.length}</strong> recipes
            {vegOnly ? ' (vegetarian filter on)' : ''}
          </p>
        )}
      </div>

      {!hasSearched && recipes.length === 0 && (
        <div className="empty-state">
          <p>🔍 Search for a recipe above to get started!</p>
        </div>
      )}
      {hasSearched && recipes.length === 0 && (
        <div className="empty-state">
          <p>😕 No results found. Try another food item!</p>
        </div>
      )}
      {recipes.length > 0 && visibleRecipes.length === 0 && (
        <div className="empty-state">
          <p>🥦 No vegetarian recipes found for this search. Try another ingredient!</p>
        </div>
      )}

      <div className="recipe-grid">
        {visibleRecipes.map((meal) => (
          <RecipeCard
            key={meal.idMeal}
            meal={meal}
            isExpanded={expandedId === meal.idMeal}
            isFavorite={favorites.some((fav) => fav.idMeal === meal.idMeal)}
            onToggleExpand={() => handleToggleExpand(meal.idMeal)}
            onToggleFavorite={() => handleToggleFavorite(meal)}
          />
        ))}
      </div>
    </div>
  )
}

export default App
