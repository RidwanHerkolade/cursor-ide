import { useCallback } from 'react';
import { addToHistory } from '../utils/localStorageService';

/**
 * Custom hook for managing viewing history
 * @returns {Object} History methods
 */
export function useHistory() {
  const trackView = useCallback((imageId) => {
    addToHistory(imageId);
  }, []);

  return {
    trackView,
  };
}
