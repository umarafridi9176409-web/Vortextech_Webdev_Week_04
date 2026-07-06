import { Link } from 'react-router-dom';

/**
 * Breadcrumb Component
 * Shows navigation path on the details page
 *
 * @param {string} productTitle - The title of the current product
 */
const Breadcrumb = ({ productTitle }) => {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      <span className="breadcrumb-separator" aria-hidden="true">›</span>
      <Link to="/">Products</Link>
      <span className="breadcrumb-separator" aria-hidden="true">›</span>
      <span className="breadcrumb-current" title={productTitle}>
        {productTitle}
      </span>
    </nav>
  );
};

export default Breadcrumb;
