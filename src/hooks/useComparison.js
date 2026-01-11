import { useState, useEffect, useCallback } from 'react';
import {
  getComparison,
  addToComparison,
  removeFromComparison,
  toggleComparison,
  isInComparison as checkIsInComparison,
} from '../utils/localStorageService';

/**
 * Custom hook for managing comparison
 * @returns {Object} Comparison state and methods
 */
export function useComparison() {
  const [comparison, setComparison] = useState([]);

  useEffect(() => {
    setComparison(getComparison());
    
    // Listen for storage changes (for cross-tab sync)
    const handleStorageChange = () => {
      setComparison(getComparison());
    };
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const add = useCallback((imageId) => {
    const success = addToComparison(imageId);
    if (success) {
      setComparison(getComparison());
    }
    return success;
  }, []);

  const remove = useCallback((imageId) => {
    if (removeFromComparison(imageId)) {
      setComparison(getComparison());
      return true;
    }
    return false;
  }, []);

  const toggle = useCallback((imageId) => {
    const newStatus = toggleComparison(imageId);
    setComparison(getComparison());
    return newStatus;
  }, []);

  const isInComparison = useCallback((imageId) => {
    return comparison.includes(imageId);
  }, [comparison]);

  return {
    comparison,
    add,
    remove,
    toggle,
    isInComparison,
    count: comparison.length,
    maxReached: comparison.length >= 4,
  };
}
