
function SearchBar({ searchTerm, onSearchChange, onSearch, vegOnly, onVegToggle }) {

    function handleKeyDown(event) {
        if (event.key === 'Enter') {
            onSearch()
        }
    }

    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Search for a recipe... (e.g. chicken, pasta)"
                value={searchTerm}
                onChange={onSearchChange}
                onKeyDown={handleKeyDown}
            />
            <button className="search-btn" onClick={onSearch}>
                🔍 Search
            </button>


            <label className="veg-filter">
                <input
                    type="checkbox"
                    checked={vegOnly}
                    onChange={onVegToggle}
                />
                🥦🌱 Vegetarian only
            </label>
        </div>
    )
}

export default SearchBar
