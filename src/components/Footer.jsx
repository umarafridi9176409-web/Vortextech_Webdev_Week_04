/**
 * Footer Component
 * Displays developer info, social links, and copyright
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-content">
        {/* Developer Info */}
        <div className="footer-info">
          <h3>Hazrat Umar</h3>
          <p>Frontend Developer</p>
        </div>

        {/* Social Links */}
        <div className="footer-links">
          <a
            href="https://github.com/hazratumar"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            aria-label="Visit GitHub profile"
          >
            🔗 GitHub
          </a>
          <a
            href="https://linkedin.com/in/hazratumar"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            aria-label="Visit LinkedIn profile"
          >
            💼 LinkedIn
          </a>
        </div>

        {/* Copyright */}
        <div className="footer-copyright">
          <p>© {currentYear} Hazrat Umar. All rights reserved. Built with React + Vite ⚡</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
