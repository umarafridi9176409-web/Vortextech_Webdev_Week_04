/**
 * SearchBar Component
 * Live search input with clear button
 * Filters results instantly as user types
 *
 * @param {string} searchTerm - Current search value
 * @param {Function} onSearch - Callback to update search term
 */
const SearchBar = ({ searchTerm, onSearch }) => {
  return (
    <div className="search-bar">
      {/* Search Icon */}
      <span className="search-bar-icon" aria-hidden="true">🔍</span>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search products by name..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
        aria-label="Search products"
        id="search-input"
      />

      {/* Clear Button - only shown when there's text */}
      {searchTerm && (
        <button
          className="search-bar-clear"
          onClick={() => onSearch('')}
          aria-label="Clear search"
          title="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
