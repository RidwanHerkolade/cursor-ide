/**
 * Local Storage Service
 * Manages favorites, viewing history, and comparison features
 * All data stored in browser's localStorage
 */

const STORAGE_KEYS = {
  FAVORITES: 'photo_gallery_favorites',
  HISTORY: 'photo_gallery_history',
  COMPARISON: 'photo_gallery_comparison',
};

const MAX_HISTORY_ITEMS = 50;

// ============================================================================
// Favorites Management
// ============================================================================

/**
 * Get all favorite image IDs
 * @returns {Array<number>} Array of favorite image IDs
 */
export function getFavorites() {
  try {
    const favorites = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('Error getting favorites:', error);
    return [];
  }
}

/**
 * Add image to favorites
 * @param {number} imageId - Image ID to add
 * @returns {boolean} Success status
 */
export function addToFavorites(imageId) {
  try {
    const favorites = getFavorites();
    if (!favorites.includes(imageId)) {
      favorites.push(imageId);
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error adding to favorites:', error);
    return false;
  }
}

/**
 * Remove image from favorites
 * @param {number} imageId - Image ID to remove
 * @returns {boolean} Success status
 */
export function removeFromFavorites(imageId) {
  try {
    const favorites = getFavorites();
    const filtered = favorites.filter((id) => id !== imageId);
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error removing from favorites:', error);
    return false;
  }
}

/**
 * Check if image is favorited
 * @param {number} imageId - Image ID to check
 * @returns {boolean} True if favorited
 */
export function isFavorited(imageId) {
  const favorites = getFavorites();
  return favorites.includes(imageId);
}

/**
 * Toggle favorite status
 * @param {number} imageId - Image ID to toggle
 * @returns {boolean} New favorite status (true if now favorited)
 */
export function toggleFavorite(imageId) {
  if (isFavorited(imageId)) {
    removeFromFavorites(imageId);
    return false;
  } else {
    addToFavorites(imageId);
    return true;
  }
}

/**
 * Clear all favorites
 */
export function clearFavorites() {
  try {
    localStorage.removeItem(STORAGE_KEYS.FAVORITES);
  } catch (error) {
    console.error('Error clearing favorites:', error);
  }
}

// ============================================================================
// Viewing History Management
// ============================================================================

/**
 * Get viewing history
 * @returns {Array<Object>} Array of history items with id and timestamp
 */
export function getHistory() {
  try {
    const history = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error('Error getting history:', error);
    return [];
  }
}

/**
 * Add image to viewing history
 * @param {number} imageId - Image ID to add
 */
export function addToHistory(imageId) {
  try {
    let history = getHistory();
    
    // Remove existing entry if present
    history = history.filter((item) => item.id !== imageId);
    
    // Add to beginning
    history.unshift({
      id: imageId,
      timestamp: Date.now(),
    });
    
    // Keep only last MAX_HISTORY_ITEMS
    if (history.length > MAX_HISTORY_ITEMS) {
      history = history.slice(0, MAX_HISTORY_ITEMS);
    }
    
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  } catch (error) {
    console.error('Error adding to history:', error);
  }
}

/**
 * Clear viewing history
 */
export function clearHistory() {
  try {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
  } catch (error) {
    console.error('Error clearing history:', error);
  }
}

/**
 * Get recent history (last N items)
 * @param {number} limit - Number of items to return
 * @returns {Array<number>} Array of image IDs
 */
export function getRecentHistory(limit = 10) {
  const history = getHistory();
  return history.slice(0, limit).map((item) => item.id);
}

// ============================================================================
// Comparison Management
// ============================================================================

/**
 * Get comparison items
 * @returns {Array<number>} Array of image IDs in comparison
 */
export function getComparison() {
  try {
    const comparison = localStorage.getItem(STORAGE_KEYS.COMPARISON);
    return comparison ? JSON.parse(comparison) : [];
  } catch (error) {
    console.error('Error getting comparison:', error);
    return [];
  }
}

/**
 * Add image to comparison (max 4 images)
 * @param {number} imageId - Image ID to add
 * @returns {boolean} Success status
 */
export function addToComparison(imageId) {
  try {
    const comparison = getComparison();
    if (comparison.length >= 4) {
      return false; // Max 4 images
    }
    if (!comparison.includes(imageId)) {
      comparison.push(imageId);
      localStorage.setItem(STORAGE_KEYS.COMPARISON, JSON.stringify(comparison));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error adding to comparison:', error);
    return false;
  }
}

/**
 * Remove image from comparison
 * @param {number} imageId - Image ID to remove
 * @returns {boolean} Success status
 */
export function removeFromComparison(imageId) {
  try {
    const comparison = getComparison();
    const filtered = comparison.filter((id) => id !== imageId);
    localStorage.setItem(STORAGE_KEYS.COMPARISON, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error removing from comparison:', error);
    return false;
  }
}

/**
 * Check if image is in comparison
 * @param {number} imageId - Image ID to check
 * @returns {boolean} True if in comparison
 */
export function isInComparison(imageId) {
  const comparison = getComparison();
  return comparison.includes(imageId);
}

/**
 * Toggle comparison status
 * @param {number} imageId - Image ID to toggle
 * @returns {boolean} New comparison status (true if now in comparison)
 */
export function toggleComparison(imageId) {
  if (isInComparison(imageId)) {
    removeFromComparison(imageId);
    return false;
  } else {
    return addToComparison(imageId);
  }
}

/**
 * Clear comparison
 */
export function clearComparison() {
  try {
    localStorage.removeItem(STORAGE_KEYS.COMPARISON);
  } catch (error) {
    console.error('Error clearing comparison:', error);
  }
}
