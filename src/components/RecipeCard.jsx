
function RecipeCard({ meal, isExpanded, isFavorite, onToggleExpand, onToggleFavorite }) {
    return (
        <div className={`recipe-card ${isExpanded ? 'expanded' : ''}`}>
            <img src={meal.strMealThumb} alt={meal.strMeal} className="recipe-img" />

            <div className="recipe-body">
                <h2 className="recipe-title">{meal.strMeal}</h2>

                <div className="recipe-tags">
                    <span className="tag">{meal.strCategory}</span>
                    {meal.strArea && <span className="tag">{meal.strArea}</span>}

                    {meal.strCategory === 'Vegetarian' && (
                        <span className="tag veg-tag">🥦 Vegetarian</span>
                    )}
                </div>

                <div className="recipe-actions">

                    <button className="toggle-btn" onClick={onToggleExpand}>
                        {isExpanded ? 'Hide Details ▲' : 'Show Details ▼'}
                    </button>


                    <button
                        className={`fav-btn ${isFavorite ? 'favorited' : ''}`}
                        onClick={onToggleFavorite}
                        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    >
                        {isFavorite ? '❤️ Saved' : '🤍 Favorite'}
                    </button>
                </div>


                {isExpanded && (
                    <div className="recipe-details">
                        <h3>📋 Instructions</h3>
                        <p>{meal.strInstructions}</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default RecipeCard
