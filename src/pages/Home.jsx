import { useState, useEffect, useCallback, useMemo } from 'react';
import { getAllProducts, getCategories } from '../services/api';
import useFetch from '../hooks/useFetch';
import { useToast } from '../components/Toast';
import SearchBar from '../components/SearchBar';
import Filter from '../components/Filter';
import Sort from '../components/Sort';
import CardList from '../components/CardList';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import Pagination from '../components/Pagination';

/**
 * Home Page
 * Main landing page displaying all products with search, filter, sort, and pagination
 */
const Home = () => {
  const toast = useToast();

  // Fetch all products
  const {
    data: products,
    loading: productsLoading,
    error: productsError,
    refetch: refetchProducts,
  } = useFetch(getAllProducts);

  // Fetch categories for the filter dropdown
  const { data: categories } = useFetch(getCategories);

  // Search, Filter, and Sort states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedRating, setSelectedRating] = useState('');
  const [selectedPriceRange, setSelectedPriceRange] = useState('');
  const [sortOption, setSortOption] = useState('');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Favorites state (loaded from localStorage)
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Show success toast when products are loaded
  useEffect(() => {
    if (products && products.length > 0) {
      toast.success('Products Loaded', `${products.length} products fetched successfully!`);
    }
  }, [products]);

  // Show error toast when API fails
  useEffect(() => {
    if (productsError) {
      toast.error('Error', productsError);
    }
  }, [productsError]);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  /**
   * Toggle a product in/out of favorites
   * @param {number} productId - The product ID to toggle
   */
  const toggleFavorite = useCallback((productId) => {
    setFavorites((prev) => {
      const isFavorited = prev.includes(productId);
      if (isFavorited) {
        toast.info('Removed', 'Product removed from favorites');
        return prev.filter((id) => id !== productId);
      } else {
        toast.success('Added', 'Product added to favorites! ❤️');
        return [...prev, productId];
      }
    });
  }, [toast]);

  /**
   * Filter, search, and sort products
   * Uses useMemo for performance optimization
   */
  const filteredProducts = useMemo(() => {
    if (!products) return [];

    let result = [...products];

    // 1. Search by title/name
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (product) =>
          product.title.toLowerCase().includes(term) ||
          product.description.toLowerCase().includes(term)
      );
    }

    // 2. Filter by category
    if (selectedCategory) {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    // 3. Filter by minimum rating
    if (selectedRating) {
      const minRating = parseFloat(selectedRating);
      result = result.filter(
        (product) => product.rating.rate >= minRating
      );
    }

    // 4. Filter by price range
    if (selectedPriceRange) {
      if (selectedPriceRange === '500+') {
        result = result.filter((product) => product.price >= 500);
      } else {
        const [min, max] = selectedPriceRange.split('-').map(Number);
        result = result.filter(
          (product) => product.price >= min && product.price <= max
        );
      }
    }

    // 5. Sort
    switch (sortOption) {
      case 'a-z':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'z-a':
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating-high':
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      default:
        break;
    }

    return result;
  }, [products, searchTerm, selectedCategory, selectedRating, selectedPriceRange, sortOption]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, selectedRating, selectedPriceRange, sortOption]);

  /**
   * Clear all filters and search
   */
  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedRating('');
    setSelectedPriceRange('');
    setSortOption('');
    setCurrentPage(1);
  };

  return (
    <div className="page-enter">
      <div className="container">
        {/* Page Header */}
        <header className="page-header">
          <h1>Explore Products</h1>
          <p>Discover amazing products from our curated collection. Search, filter, and find exactly what you need.</p>
          {products && (
            <span className="product-count">
              {filteredProducts.length} of {products.length} products
            </span>
          )}
        </header>

        {/* Controls Bar - Search, Filter, Sort */}
        <div className="controls-bar">
          <SearchBar
            searchTerm={searchTerm}
            onSearch={setSearchTerm}
          />
          <Filter
            categories={categories || []}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedRating={selectedRating}
            onRatingChange={setSelectedRating}
            selectedPriceRange={selectedPriceRange}
            onPriceRangeChange={setSelectedPriceRange}
          />
          <Sort
            sortOption={sortOption}
            onSortChange={setSortOption}
          />
        </div>

        {/* Content Area */}
        {productsLoading ? (
          /* Skeleton Loader while fetching */
          <Loader count={6} type="skeleton" />
        ) : productsError ? (
          /* Error Message with Retry */
          <ErrorMessage
            message={productsError}
            onRetry={refetchProducts}
          />
        ) : filteredProducts.length === 0 ? (
          /* No Results Found */
          <div className="no-results">
            <span className="no-results-icon">🔍</span>
            <h2 className="no-results-title">No results found</h2>
            <p className="no-results-message">
              We couldn't find any products matching your criteria. Try adjusting your search or filters.
            </p>
            <button className="no-results-btn" onClick={clearAllFilters}>
              Clear All Filters
            </button>
          </div>
        ) : (
          /* Product Cards Grid */
          <>
            <CardList
              products={paginatedProducts}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
