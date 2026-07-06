import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { ToastProvider } from './components/Toast';

// Pages
import Home from './pages/Home';
import Details from './pages/Details';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

/**
 * Main Application Component
 * Configures routing, providers, and main layout structure
 */
function App() {
  // Initialize theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  return (
    <ToastProvider>
      <BrowserRouter>
        <div className="app-container">
          {/* Global Navbar */}
          <Navbar />

          {/* Main Content Area */}
          <main className="main-content">
            <Routes>
              {/* Defined Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/details/:id" element={<Details />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              
              {/* 404 Catch-all Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          {/* Global Footer */}
          <Footer />

          {/* Global floating scroll-to-top button */}
          <ScrollToTop />
        </div>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
