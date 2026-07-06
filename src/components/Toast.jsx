import { useState, createContext, useContext, useCallback } from 'react';

/**
 * Toast Context for global toast notifications
 * Supports success, error, info, and warning types
 */
const ToastContext = createContext();

// Custom hook for consuming toast context
export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

/**
 * Toast Provider Component
 * Wraps the app and provides toast notification functionality
 */
export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  // Add a new toast notification
  const addToast = useCallback((title, message, type = 'info') => {
    const id = Date.now() + Math.random();
    const newToast = { id, title, message, type };

    setToasts((prev) => [...prev, newToast]);

    // Auto-remove after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  }, []);

  // Remove a toast by ID with exit animation
  const removeToast = useCallback((id) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, removing: true } : t))
    );
    // Wait for exit animation then remove from DOM
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 300);
  }, []);

  // Convenience methods for different toast types
  const success = useCallback((title, message) => addToast(title, message, 'success'), [addToast]);
  const error = useCallback((title, message) => addToast(title, message, 'error'), [addToast]);
  const info = useCallback((title, message) => addToast(title, message, 'info'), [addToast]);
  const warning = useCallback((title, message) => addToast(title, message, 'warning'), [addToast]);

  return (
    <ToastContext.Provider value={{ addToast, success, error, info, warning }}>
      {children}
      {/* Toast Container - renders all active toasts */}
      <div className="toast-container" role="alert" aria-live="polite">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast ${toast.type} ${toast.removing ? 'removing' : ''}`}
          >
            <span className="toast-icon">
              {toast.type === 'success' && '✅'}
              {toast.type === 'error' && '❌'}
              {toast.type === 'info' && 'ℹ️'}
              {toast.type === 'warning' && '⚠️'}
            </span>
            <div className="toast-body">
              <div className="toast-title">{toast.title}</div>
              {toast.message && (
                <div className="toast-message">{toast.message}</div>
              )}
            </div>
            <button
              className="toast-close"
              onClick={() => removeToast(toast.id)}
              aria-label="Close notification"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
