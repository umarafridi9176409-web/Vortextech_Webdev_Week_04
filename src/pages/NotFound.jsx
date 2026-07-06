import { Link } from 'react-router-dom';

/**
 * NotFound Page
 * Displayed for any route that does not exist (404)
 */
const NotFound = () => {
  return (
    <div className="page-enter">
      <div className="container not-found-page">
        <h1 className="not-found-code">404</h1>
        <h2 className="not-found-title">Page Not Found</h2>
        <p className="not-found-message">
          Oops! The page you are looking for doesn't exist, has been removed, or is temporarily unavailable.
        </p>
        <Link to="/" className="not-found-btn">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
