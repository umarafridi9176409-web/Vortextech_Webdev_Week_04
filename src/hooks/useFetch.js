import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for data fetching with loading, error, and retry support
 * @param {Function} fetchFunction - Async function that returns data
 * @param {Array} dependencies - Dependencies array for re-fetching
 * @returns {{ data, loading, error, refetch }}
 */
const useFetch = (fetchFunction, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Memoized fetch function that can be called for retry
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFunction();
      setData(result);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }, [fetchFunction]);

  // Fetch data on mount and when dependencies change
  useEffect(() => {
    fetchData();
  }, [...dependencies, fetchData]);

  // Refetch/retry function exposed to components
  const refetch = () => {
    fetchData();
  };

  return { data, loading, error, refetch };
};

export default useFetch;
