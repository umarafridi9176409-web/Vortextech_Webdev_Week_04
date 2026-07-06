/**
 * About Page
 * Information about the project, features, and tech stack
 */
const About = () => {
  return (
    <div className="page-enter">
      <div className="container about-page">
        {/* Hero Section */}
        <section className="about-hero">
          <h1>About React Movie Explorer</h1>
          <p>
            This project is a modern, production-ready React application built as part of a Frontend Development Internship. 
            It demonstrates advanced React concepts, custom hooks, context API, and beautiful UI design using Plain CSS.
          </p>
        </section>

        {/* Features Grid */}
        <section className="about-features">
          <div className="about-feature-card">
            <div className="about-feature-icon">⚡</div>
            <h3>Fast & Modern</h3>
            <p>Built with React 18 and Vite for lightning-fast development and optimized production builds.</p>
          </div>
          
          <div className="about-feature-card">
            <div className="about-feature-icon">🔍</div>
            <h3>Advanced Filtering</h3>
            <p>Live search, category filtering, rating filters, and multiple sorting options that update instantly.</p>
          </div>

          <div className="about-feature-card">
            <div className="about-feature-icon">🌙</div>
            <h3>Dark Mode</h3>
            <p>Built-in theme toggling with localStorage persistence for a comfortable viewing experience at night.</p>
          </div>

          <div className="about-feature-card">
            <div className="about-feature-icon">📱</div>
            <h3>Fully Responsive</h3>
            <p>Custom CSS Grid and Flexbox layouts ensure the app looks perfect on desktop, tablet, and mobile devices.</p>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="about-tech-stack">
          <h2>Technologies Used</h2>
          <div className="tech-badges">
            <span className="tech-badge">React 18</span>
            <span className="tech-badge">Vite</span>
            <span className="tech-badge">React Router v6</span>
            <span className="tech-badge">Axios</span>
            <span className="tech-badge">Plain CSS</span>
            <span className="tech-badge">Context API</span>
            <span className="tech-badge">Fake Store API</span>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
