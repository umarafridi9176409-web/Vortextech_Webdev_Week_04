/**
 * Pagination Component
 * Provides Previous/Next navigation and page number buttons
 *
 * @param {number} currentPage - Currently active page
 * @param {number} totalPages - Total number of pages
 * @param {Function} onPageChange - Page change handler
 */
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  // Don't render if there's only one page or no pages
  if (totalPages <= 1) return null;

  /**
   * Generate array of page numbers to display
   * Shows current page ± 1, plus first and last pages
   */
  const getPageNumbers = () => {
    const pages = [];
    const showPages = 5; // Max visible page buttons
    let startPage = Math.max(1, currentPage - Math.floor(showPages / 2));
    let endPage = Math.min(totalPages, startPage + showPages - 1);

    // Adjust start if end is at max
    if (endPage - startPage < showPages - 1) {
      startPage = Math.max(1, endPage - showPages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <nav className="pagination" role="navigation" aria-label="Pagination">
      {/* Previous Button */}
      <button
        className="pagination-btn"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Go to previous page"
      >
        ← Prev
      </button>

      {/* First Page (if not visible) */}
      {pageNumbers[0] > 1 && (
        <>
          <button
            className="pagination-btn"
            onClick={() => onPageChange(1)}
            aria-label="Go to page 1"
          >
            1
          </button>
          {pageNumbers[0] > 2 && (
            <span className="pagination-info">...</span>
          )}
        </>
      )}

      {/* Page Number Buttons */}
      {pageNumbers.map((page) => (
        <button
          key={page}
          className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
          onClick={() => onPageChange(page)}
          aria-label={`Go to page ${page}`}
          aria-current={currentPage === page ? 'page' : undefined}
        >
          {page}
        </button>
      ))}

      {/* Last Page (if not visible) */}
      {pageNumbers[pageNumbers.length - 1] < totalPages && (
        <>
          {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
            <span className="pagination-info">...</span>
          )}
          <button
            className="pagination-btn"
            onClick={() => onPageChange(totalPages)}
            aria-label={`Go to page ${totalPages}`}
          >
            {totalPages}
          </button>
        </>
      )}

      {/* Next Button */}
      <button
        className="pagination-btn"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Go to next page"
      >
        Next →
      </button>
    </nav>
  );
};

export default Pagination;
