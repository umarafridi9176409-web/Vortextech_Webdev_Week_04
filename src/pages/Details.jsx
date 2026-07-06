import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/api';
import useFetch from '../hooks/useFetch';
import { useToast } from '../components/Toast';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import Breadcrumb from '../components/Breadcrumb';

/**
 * Details Page
 * Displays full details for a single product based on ID in the URL
 */
const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  // Fetch product details
  const {
    data: product,
    loading,
    error,
    refetch,
  } = useFetch(() => getProductById(id), [id]);

  // Favorites state
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const isFavorited = favorites.includes(Number(id));

  // Save favorites to localStorage when changed
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  /**
   * Toggle current product in favorites
   */
  const toggleFavorite = () => {
    const numId = Number(id);
    setFavorites((prev) => {
      if (prev.includes(numId)) {
        toast.info('Removed', 'Product removed from favorites');
        return prev.filter((favId) => favId !== numId);
      } else {
        toast.success('Added', 'Product added to favorites! ❤️');
        return [...prev, numId];
      }
    });
  };

  /**
   * Copy product link to clipboard
   */
  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => toast.success('Link Copied', 'Product link copied to clipboard!'))
      .catch(() => toast.error('Error', 'Failed to copy link'));
  };

  /**
   * Use Web Share API if available, else fallback to copy link
   */
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product?.title || 'Check out this product',
        text: product?.description || 'Found this on React Movie Explorer',
        url: window.location.href,
      })
      .catch((error) => {
        // Ignore AbortError (user cancelled share)
        if (error.name !== 'AbortError') {
          toast.error('Error', 'Failed to share');
        }
      });
    } else {
      copyLink();
    }
  };

  // Render Loader
  if (loading) {
    return (
      <div className="container details-page">
        <Loader type="spinner" />
      </div>
    );
  }

  // Render Error
  if (error) {
    return (
      <div className="container details-page">
        <ErrorMessage message={error} onRetry={refetch} />
        <button
          className="details-btn details-btn-secondary"
          onClick={() => navigate('/')}
          style={{ marginTop: '1rem' }}
        >
          ← Back to Home
        </button>
      </div>
    );
  }

  // Render Not Found if API returns null
  if (!product) {
    return (
      <div className="container details-page">
        <ErrorMessage message="Product not found" />
      </div>
    );
  }

  // Destructure product properties
  const { title, price, description, category, image, rating } = product;

  return (
    <div className="page-enter">
      <div className="container details-page">
        {/* Breadcrumb Navigation */}
        <Breadcrumb productTitle={title} />

        {/* Product Details Content */}
        <div className="details-content">
          {/* Left Column: Image */}
          <div className="details-image-wrapper">
            <img src={image} alt={title} className="details-image" />
          </div>

          {/* Right Column: Info */}
          <div className="details-info">
            <span className="details-category">{category}</span>
            <h1 className="details-title">{title}</h1>
            <p className="details-description">{description}</p>

            {/* Meta Info Grid */}
            <div className="details-meta">
              <div className="details-meta-item">
                <span className="details-meta-label">Price</span>
                <span className="details-meta-value price">${price.toFixed(2)}</span>
              </div>
              
              <div className="details-meta-item">
                <span className="details-meta-label">Rating</span>
                <span className="details-meta-value rating">
                  ⭐ {rating.rate} <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>({rating.count} reviews)</span>
                </span>
              </div>

              <div className="details-meta-item">
                <span className="details-meta-label">Status</span>
                <span className="details-availability in-stock">
                  ✓ In Stock
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="details-actions">
              <button
                className="details-btn details-btn-secondary"
                onClick={() => navigate(-1)}
              >
                ← Back
              </button>

              <button
                className={`details-btn details-btn-favorite ${isFavorited ? 'favorited' : ''}`}
                onClick={toggleFavorite}
              >
                {isFavorited ? '❤️ Favorited' : '🤍 Add to Favorites'}
              </button>

              <button
                className="details-btn details-btn-primary"
                onClick={handleShare}
              >
                🔗 Share
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
