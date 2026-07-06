/**
 * ErrorMessage Component
 * Displays a user-friendly error message with a retry button
 *
 * @param {string} message - Error message to display
 * @param {Function} onRetry - Retry handler function
 */
const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="error-container" role="alert">
      <span className="error-icon">❌</span>
      <h2 className="error-title">Something went wrong</h2>
      <p className="error-message">
        {message || 'An unexpected error occurred. Please try again later.'}
      </p>
      {onRetry && (
        <button
          className="retry-btn"
          onClick={onRetry}
          aria-label="Retry loading"
        >
          🔄 Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
