/**
 * Sort Component
 * Provides sorting options for product listing
 *
 * @param {string} sortOption - Currently selected sort option
 * @param {Function} onSortChange - Sort change handler
 */
const Sort = ({ sortOption, onSortChange }) => {
  return (
    <div className="sort-group">
      <select
        className="sort-select"
        value={sortOption}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Sort products"
        id="sort-select"
      >
        <option value="">Sort By</option>
        <option value="a-z">A → Z (Name)</option>
        <option value="z-a">Z → A (Name)</option>
        <option value="price-low">Lowest Price</option>
        <option value="price-high">Highest Price</option>
        <option value="rating-high">Highest Rating</option>
      </select>
    </div>
  );
};

export default Sort;
