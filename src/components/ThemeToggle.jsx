/**
 * ThemeToggle Component
 * Toggles between light and dark mode
 * Persists user preference in localStorage
 */
const ThemeToggle = () => {
  // Check current theme from the document
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  /**
   * Toggle theme between light and dark
   * Updates the data-theme attribute and saves preference to localStorage
   */
  const toggleTheme = () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  );
};

export default ThemeToggle;
