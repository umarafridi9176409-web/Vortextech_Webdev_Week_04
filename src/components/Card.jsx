import { Link } from 'react-router-dom';

/**
 * Card Component
 * Displays a single product in a card format
 * Includes image, title, category, description, rating, price, and favorite button
 *
 * @param {Object} product - Product data object
 * @param {boolean} isFavorited - Whether the product is in favorites
 * @param {Function} onToggleFavorite - Toggle favorite handler
 * @param {number} index - Index of the card for staggered animation
 */
const Card = ({ product, isFavorited, onToggleFavorite, index = 0 }) => {
  const { id, title, price, description, category, image, rating } = product;

  /**
   * Render star rating display
   * @param {number} rate - The rating value (0-5)
   * @returns {string} Star emoji string
   */
  const renderStars = (rate) => {
    const fullStars = Math.floor(rate);
    const hasHalfStar = rate % 1 >= 0.5;
    let stars = '★'.repeat(fullStars);
    if (hasHalfStar) stars += '½';
    stars += '☆'.repeat(5 - fullStars - (hasHalfStar ? 1 : 0));
    return stars;
  };

  return (
    <article 
      className="card" 
      role="article"
      style={{ animationDelay: `${(index % 12) * 0.08}s` }}
    >
      {/* Product Image */}
      <div className="card-image-wrapper">
        <img
          className="card-image"
          src={image}
          alt={title}
          loading="lazy"
        />
        {/* Favorite Button */}
        <button
          className={`card-favorite-btn ${isFavorited ? 'favorited' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite(id);
          }}
          aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
          title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorited ? '❤️' : '🤍'}
        </button>
      </div>

      {/* Card Body */}
      <div className="card-body">
        {/* Category Badge */}
        <span className="card-category">{category}</span>

        {/* Title */}
        <h3 className="card-title">{title}</h3>

        {/* Description */}
        <p className="card-description">{description}</p>

        {/* Price & Rating Row */}
        <div className="card-meta">
          <span className="card-price">${price.toFixed(2)}</span>
          <span className="card-rating">
            {renderStars(rating.rate)}{' '}
            <span>{rating.rate}</span>
            <span className="card-rating-count">({rating.count})</span>
          </span>
        </div>
      </div>

      {/* View Details Button */}
      <div className="card-actions">
        <Link to={`/details/${id}`} className="card-btn" aria-label={`View details for ${title}`}>
          View Details →
        </Link>
      </div>
    </article>
  );
};

export default Card;
