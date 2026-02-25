
function FavoritesBar({ favorites }) {
    return (
        <div className="favorites-bar">
            <span className="fav-count">
                ❤️ {favorites.length} {favorites.length === 1 ? 'Favorite' : 'Favorites'}
            </span>
            {favorites.length > 0 && (
                <div className="fav-list">
                    {favorites.map((meal) => (
                        <span key={meal.idMeal} className="fav-pill">
                            {meal.strMeal}
                        </span>
                    ))}
                </div>
            )}
        </div>
    )
}

export default FavoritesBar
