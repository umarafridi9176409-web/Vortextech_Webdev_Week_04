import Card from './Card';

/**
 * CardList Component
 * Renders a grid of product cards
 *
 * @param {Array} products - Array of product objects to display
 * @param {Array} favorites - Array of favorited product IDs
 * @param {Function} onToggleFavorite - Toggle favorite handler
 */
const CardList = ({ products, favorites, onToggleFavorite }) => {
  return (
    <div className="card-grid" role="list">
      {products.map((product, index) => (
        <Card
          key={product.id}
          product={product}
          index={index}
          isFavorited={favorites.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};

export default CardList;
