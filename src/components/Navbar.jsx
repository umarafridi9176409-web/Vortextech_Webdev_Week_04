import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

/**
 * Navbar Component
 * Responsive navigation bar with logo, links, hamburger menu, and dark mode toggle
 * Uses NavLink for active route highlighting
 */
const Navbar = () => {
  // State for mobile hamburger menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  /**
   * Toggle the mobile menu open/closed
   */
  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  /**
   * Close the mobile menu (used when a link is clicked)
   */
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <div className="navbar-container">
          {/* Logo */}
          <Link to="/" className="navbar-logo" aria-label="Home">
            <span className="navbar-logo-icon">🎬</span>
            <span>MovieExplorer</span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="navbar-links">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `navbar-link ${isActive ? 'active' : ''}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `navbar-link ${isActive ? 'active' : ''}`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `navbar-link ${isActive ? 'active' : ''}`
              }
            >
              Contact
            </NavLink>
          </div>

          {/* Right Side Actions */}
          <div className="navbar-actions">
            {/* GitHub Link */}
            <a
              href="https://github.com/hazratumar"
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-github-link"
              aria-label="View on GitHub"
            >
              ⭐ GitHub
            </a>

            {/* Dark Mode Toggle */}
            <ThemeToggle />

            {/* Hamburger Button (Mobile) */}
            <button
              className={`hamburger ${isMenuOpen ? 'open' : ''}`}
              onClick={toggleMenu}
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`}
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `mobile-menu-link ${isActive ? 'active' : ''}`
          }
          onClick={closeMenu}
        >
          🏠 Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `mobile-menu-link ${isActive ? 'active' : ''}`
          }
          onClick={closeMenu}
        >
          ℹ️ About
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `mobile-menu-link ${isActive ? 'active' : ''}`
          }
          onClick={closeMenu}
        >
          📧 Contact
        </NavLink>
        <a
          href="https://github.com/hazratumar"
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-menu-link"
          onClick={closeMenu}
        >
          ⭐ GitHub
        </a>
      </div>
    </>
  );
};

export default Navbar;
