import { useState, useEffect, useCallback } from 'react';
import {
  getFavorites,
  addToFavorites,
  removeFromFavorites,
  toggleFavorite,
  isFavorited as checkIsFavorited,
} from '../utils/localStorageService';

/**
 * Custom hook for managing favorites
 * @returns {Object} Favorites state and methods
 */
export function useFavorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const add = useCallback((imageId) => {
    if (addToFavorites(imageId)) {
      setFavorites(getFavorites());
      return true;
    }
    return false;
  }, []);

  const remove = useCallback((imageId) => {
    if (removeFromFavorites(imageId)) {
      setFavorites(getFavorites());
      return true;
    }
    return false;
  }, []);

  const toggle = useCallback((imageId) => {
    const newStatus = toggleFavorite(imageId);
    setFavorites(getFavorites());
    return newStatus;
  }, []);

  const isFavoritedCheck = useCallback((imageId) => {
    return favorites.includes(imageId);
  }, [favorites]);

  return {
    favorites,
    add,
    remove,
    toggle,
    isFavorited: isFavoritedCheck,
    count: favorites.length,
  };
}
