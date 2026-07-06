import { useState, useEffect } from 'react';

/**
 * ScrollToTop Component
 * Floating button that appears when user scrolls down
 * Smoothly scrolls the page back to the top when clicked
 */
const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Listen for scroll events to show/hide the button
  useEffect(() => {
    const handleScroll = () => {
      // Show button when scrolled down 400px
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Cleanup listener on unmount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /**
   * Scroll smoothly to the top of the page
   */
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      className={`scroll-to-top ${isVisible ? 'visible' : ''}`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Back to top"
    >
      ↑
    </button>
  );
};

export default ScrollToTop;
