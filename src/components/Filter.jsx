/**
 * Filter Component
 * Provides category, rating, and price range filtering
 *
 * @param {Array} categories - Available categories
 * @param {string} selectedCategory - Currently selected category
 * @param {Function} onCategoryChange - Category change handler
 * @param {string} selectedRating - Currently selected minimum rating
 * @param {Function} onRatingChange - Rating change handler
 * @param {string} selectedPriceRange - Currently selected price range
 * @param {Function} onPriceRangeChange - Price range change handler
 */
const Filter = ({
  categories,
  selectedCategory,
  onCategoryChange,
  selectedRating,
  onRatingChange,
  selectedPriceRange,
  onPriceRangeChange,
}) => {
  return (
    <>
      {/* Category Filter */}
      <div className="filter-group">
        <select
          className="filter-select"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          aria-label="Filter by category"
          id="category-filter"
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Rating Filter */}
      <div className="filter-group">
        <select
          className="filter-select"
          value={selectedRating}
          onChange={(e) => onRatingChange(e.target.value)}
          aria-label="Filter by rating"
          id="rating-filter"
        >
          <option value="">All Ratings</option>
          <option value="4">⭐ 4+ Stars</option>
          <option value="3">⭐ 3+ Stars</option>
          <option value="2">⭐ 2+ Stars</option>
          <option value="1">⭐ 1+ Stars</option>
        </select>
      </div>

      {/* Price Range Filter */}
      <div className="filter-group">
        <select
          className="filter-select"
          value={selectedPriceRange}
          onChange={(e) => onPriceRangeChange(e.target.value)}
          aria-label="Filter by price range"
          id="price-filter"
        >
          <option value="">All Prices</option>
          <option value="0-25">$0 - $25</option>
          <option value="25-50">$25 - $50</option>
          <option value="50-100">$50 - $100</option>
          <option value="100-500">$100 - $500</option>
          <option value="500+">$500+</option>
        </select>
      </div>
    </>
  );
};

export default Filter;
