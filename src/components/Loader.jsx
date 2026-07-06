/**
 * Loader Component
 * Displays skeleton cards or spinner while data is loading
 * Provides visual feedback instead of a blank screen
 *
 * @param {number} count - Number of skeleton cards to show (default: 8)
 * @param {string} type - Loader type: 'skeleton' or 'spinner' (default: 'skeleton')
 */
const Loader = ({ count = 8, type = 'skeleton' }) => {
  // Spinner variant
  if (type === 'spinner') {
    return (
      <div className="spinner-container" role="status" aria-label="Loading">
        <div className="spinner"></div>
        <p className="spinner-text">Loading products...</p>
      </div>
    );
  }

  // Skeleton loader variant - renders placeholder cards
  return (
    <div className="card-grid" role="status" aria-label="Loading products">
      {Array.from({ length: count }).map((_, index) => (
        <div className="skeleton" key={index}>
          {/* Skeleton Image */}
          <div className="skeleton-image"></div>

          {/* Skeleton Body */}
          <div className="skeleton-body">
            <div className="skeleton-line short"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line medium"></div>
            <div className="skeleton-line short"></div>
            <div className="skeleton-line price"></div>
          </div>

          {/* Skeleton Button */}
          <div className="skeleton-btn"></div>
        </div>
      ))}
    </div>
  );
};

export default Loader;
