/**
 * Image Service - Comprehensive image data management service
 * 
 * Features:
 * - CRUD operations for images
 * - Advanced filtering and search
 * - Caching and performance optimization
 * - Error handling
 * - API-ready structure
 * - Statistics and analytics
 */

import { getAllImages, getImageById } from '../data/images';

// ============================================================================
// Configuration & Constants
// ============================================================================

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
let imageCache = {
  data: null,
  timestamp: null,
};

// ============================================================================
// Cache Management
// ============================================================================

/**
 * Get cached images or fetch fresh data
 * @returns {Promise<Array>} Array of image objects
 */
async function getCachedImages() {
  const now = Date.now();
  
  if (imageCache.data && imageCache.timestamp && (now - imageCache.timestamp) < CACHE_DURATION) {
    return imageCache.data;
  }
  
  const images = getAllImages();
  imageCache = {
    data: images,
    timestamp: now,
  };
  
  return images;
}

/**
 * Clear the image cache
 */
export function clearCache() {
  imageCache = {
    data: null,
    timestamp: null,
  };
}

// ============================================================================
// Core CRUD Operations
// ============================================================================

/**
 * Fetch all images with optional caching
 * @param {Object} options - Fetch options
 * @param {boolean} options.useCache - Whether to use cache (default: true)
 * @returns {Promise<Array>} Array of image objects
 */
export async function fetchAllImages(options = { useCache: true }) {
  try {
    if (options.useCache) {
      return await getCachedImages();
    }
    
    const images = getAllImages();
    clearCache();
    imageCache = {
      data: images,
      timestamp: Date.now(),
    };
    return images;
  } catch (error) {
    console.error('Error fetching all images:', error);
    throw new Error('Failed to fetch images. Please try again later.');
  }
}

/**
 * Fetch image by ID
 * @param {string|number} id - Image ID
 * @returns {Promise<Object|null>} Image object or null if not found
 */
export async function fetchImageById(id) {
  try {
    const numericId = typeof id === 'string' ? parseInt(id, 10) : id;
    
    if (isNaN(numericId)) {
      return null;
    }
    
    const image = getImageById(numericId);
    return image || null;
  } catch (error) {
    console.error(`Error fetching image ${id}:`, error);
    throw new Error(`Failed to fetch image with ID: ${id}`);
  }
}

/**
 * Fetch multiple images by their IDs
 * @param {Array<string|number>} ids - Array of image IDs
 * @returns {Promise<Array>} Array of image objects
 */
export async function fetchImagesByIds(ids) {
  try {
    const results = await Promise.all(
      ids.map((id) => fetchImageById(id))
    );
    return results.filter((image) => image !== null);
  } catch (error) {
    console.error('Error fetching multiple images:', error);
    throw new Error('Failed to fetch images');
  }
}

// ============================================================================
// Search & Filter Operations
// ============================================================================

/**
 * Search images by query string
 * @param {string} query - Search query
 * @param {Object} options - Search options
 * @param {Array<string>} options.fields - Fields to search in
 * @returns {Promise<Array>} Filtered array of images
 */
export async function searchImages(query, options = {}) {
  try {
    if (!query || typeof query !== 'string') {
      return [];
    }
    
    const images = await getCachedImages();
    const normalizedQuery = query.toLowerCase().trim();
    const fieldsToSearch = options.fields || [
      'title',
      'alt',
      'description',
      'metadata.category',
      'metadata.location',
    ];
    
    return images.filter((image) => {
      // Search in title and alt
      if (fieldsToSearch.includes('title') && image.title?.toLowerCase().includes(normalizedQuery)) {
        return true;
      }
      if (fieldsToSearch.includes('alt') && image.alt?.toLowerCase().includes(normalizedQuery)) {
        return true;
      }
      
      // Search in description
      if (fieldsToSearch.includes('description') && image.description?.toLowerCase().includes(normalizedQuery)) {
        return true;
      }
      
      // Search in metadata
      if (image.metadata) {
        if (fieldsToSearch.includes('metadata.category') && 
            image.metadata.category?.toLowerCase().includes(normalizedQuery)) {
          return true;
        }
        if (fieldsToSearch.includes('metadata.location') && 
            image.metadata.location?.toLowerCase().includes(normalizedQuery)) {
          return true;
        }
        
        // Search in tags
        if (image.metadata.tags && Array.isArray(image.metadata.tags)) {
          if (image.metadata.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))) {
            return true;
          }
        }
      }
      
      return false;
    });
  } catch (error) {
    console.error('Error searching images:', error);
    throw new Error('Search failed. Please try again.');
  }
}

/**
 * Filter images by category
 * @param {string} category - Category to filter by
 * @returns {Promise<Array>} Filtered array of images
 */
export async function getImagesByCategory(category) {
  try {
    if (!category) return [];
    
    const images = await getCachedImages();
    const normalizedCategory = category.toLowerCase();
    
    return images.filter((image) => 
      image.metadata?.category?.toLowerCase() === normalizedCategory
    );
  } catch (error) {
    console.error('Error filtering by category:', error);
    throw new Error('Failed to filter images by category');
  }
}

/**
 * Filter images by tags
 * @param {string|Array<string>} tags - Tag(s) to filter by
 * @param {Object} options - Filter options
 * @param {boolean} options.matchAll - If true, image must have all tags (default: false)
 * @returns {Promise<Array>} Filtered array of images
 */
export async function getImagesByTags(tags, options = { matchAll: false }) {
  try {
    if (!tags || (Array.isArray(tags) && tags.length === 0)) {
      return [];
    }
    
    const images = await getCachedImages();
    const tagArray = Array.isArray(tags) ? tags : [tags];
    const normalizedTags = tagArray.map((tag) => tag.toLowerCase());
    
    return images.filter((image) => {
      if (!image.metadata?.tags || !Array.isArray(image.metadata.tags)) {
        return false;
      }
      
      const imageTags = image.metadata.tags.map((tag) => tag.toLowerCase());
      
      if (options.matchAll) {
        return normalizedTags.every((tag) => imageTags.includes(tag));
      } else {
        return normalizedTags.some((tag) => imageTags.includes(tag));
      }
    });
  } catch (error) {
    console.error('Error filtering by tags:', error);
    throw new Error('Failed to filter images by tags');
  }
}

/**
 * Get random images
 * @param {number} count - Number of random images to return
 * @returns {Promise<Array>} Array of random images
 */
export async function getRandomImages(count = 4) {
  try {
    const images = await getCachedImages();
    const shuffled = [...images].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, images.length));
  } catch (error) {
    console.error('Error getting random images:', error);
    throw new Error('Failed to get random images');
  }
}

/**
 * Get related images based on category or tags
 * @param {string|number} imageId - Current image ID
 * @param {number} limit - Maximum number of related images (default: 4)
 * @returns {Promise<Array>} Array of related images
 */
export async function getRelatedImages(imageId, limit = 4) {
  try {
    const currentImage = await fetchImageById(imageId);
    if (!currentImage) {
      return [];
    }
    
    const images = await getCachedImages();
    const related = images
      .filter((img) => img.id !== currentImage.id)
      .map((img) => {
        let score = 0;
        
        // Same category
        if (img.metadata?.category === currentImage.metadata?.category) {
          score += 3;
        }
        
        // Common tags
        if (currentImage.metadata?.tags && img.metadata?.tags) {
          const commonTags = currentImage.metadata.tags.filter((tag) =>
            img.metadata.tags.includes(tag)
          );
          score += commonTags.length;
        }
        
        return { image: img, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((item) => item.image);
    
    return related;
  } catch (error) {
    console.error('Error getting related images:', error);
    throw new Error('Failed to get related images');
  }
}

// ============================================================================
// Statistics & Analytics
// ============================================================================

/**
 * Get all available categories
 * @returns {Promise<Array>} Array of unique categories
 */
export async function getAllCategories() {
  try {
    const images = await getCachedImages();
    const categories = new Set();
    
    images.forEach((image) => {
      if (image.metadata?.category) {
        categories.add(image.metadata.category);
      }
    });
    
    return Array.from(categories).sort();
  } catch (error) {
    console.error('Error getting categories:', error);
    throw new Error('Failed to get categories');
  }
}

/**
 * Get all available tags
 * @returns {Promise<Array>} Array of unique tags
 */
export async function getAllTags() {
  try {
    const images = await getCachedImages();
    const tagsSet = new Set();
    
    images.forEach((image) => {
      if (image.metadata?.tags && Array.isArray(image.metadata.tags)) {
        image.metadata.tags.forEach((tag) => tagsSet.add(tag));
      }
    });
    
    return Array.from(tagsSet).sort();
  } catch (error) {
    console.error('Error getting tags:', error);
    throw new Error('Failed to get tags');
  }
}

/**
 * Get image statistics
 * @returns {Promise<Object>} Statistics object
 */
export async function getImageStatistics() {
  try {
    const images = await getCachedImages();
    
    const categories = {};
    const tags = {};
    
    images.forEach((image) => {
      // Count categories
      if (image.metadata?.category) {
        categories[image.metadata.category] = (categories[image.metadata.category] || 0) + 1;
      }
      
      // Count tags
      if (image.metadata?.tags) {
        image.metadata.tags.forEach((tag) => {
          tags[tag] = (tags[tag] || 0) + 1;
        });
      }
    });
    
    return {
      total: images.length,
      categories: Object.keys(categories).length,
      tags: Object.keys(tags).length,
      categoryCounts: categories,
      tagCounts: tags,
    };
  } catch (error) {
    console.error('Error getting statistics:', error);
    throw new Error('Failed to get image statistics');
  }
}

/**
 * Get images count
 * @returns {Promise<number>} Total number of images
 */
export async function getImagesCount() {
  try {
    const images = await getCachedImages();
    return images.length;
  } catch (error) {
    console.error('Error getting images count:', error);
    throw new Error('Failed to get images count');
  }
}

// ============================================================================
// Image Validation
// ============================================================================

/**
 * Validate image object structure
 * @param {Object} image - Image object to validate
 * @returns {boolean} True if valid, false otherwise
 */
export function validateImage(image) {
  if (!image || typeof image !== 'object') {
    return false;
  }
  
  const requiredFields = ['id', 'url', 'alt', 'title'];
  return requiredFields.every((field) => image[field] !== undefined && image[field] !== null);
}

/**
 * Check if image exists
 * @param {string|number} id - Image ID
 * @returns {Promise<boolean>} True if image exists
 */
export async function imageExists(id) {
  try {
    const image = await fetchImageById(id);
    return image !== null;
  } catch (error) {
    return false;
  }
}

// ============================================================================
// AI & Advanced Features (Ready for integration)
// ============================================================================

/**
 * Generate AI description for image
 * Ready for AI service integration (OpenAI, Claude, etc.)
 * @param {Object} image - Image object
 * @param {Object} options - AI options
 * @returns {Promise<string>} AI-generated description
 */
export async function generateAIDescription(image, options = {}) {
  try {
    if (!validateImage(image)) {
      throw new Error('Invalid image object');
    }
    
    // TODO: Implement AI service integration
    // Example implementation:
    // const response = await fetch('/api/ai/describe', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     imageUrl: image.url,
    //     metadata: image.metadata,
    //     options,
    //   }),
    // });
    // const data = await response.json();
    // return data.description;
    
    // Fallback to existing description
    return image.description || 'No description available.';
  } catch (error) {
    console.error('Error generating AI description:', error);
    return image.description || 'No description available.';
  }
}

/**
 * Generate AI story for image
 * Ready for AI service integration
 * @param {Object} image - Image object
 * @param {Object} options - AI options
 * @returns {Promise<string>} AI-generated story
 */
export async function generateAIStory(image, options = {}) {
  try {
    if (!validateImage(image)) {
      throw new Error('Invalid image object');
    }
    
    // Simulate async AI generation with delay
    await new Promise((resolve) => setTimeout(resolve, options.delay || 800));
    
    // TODO: Implement AI service integration
    // const response = await fetch('/api/ai/story', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ imageUrl: image.url, metadata: image.metadata }),
    // });
    // const data = await response.json();
    // return data.story;
    
    // Fallback story based on image data
    const location = image.metadata?.location || 'this location';
    const category = image.metadata?.category || 'scene';
    return `This ${category.toLowerCase()} captures the essence of ${location}, telling a visual story of ${image.title.toLowerCase()}. The composition invites viewers to explore the details and immerse themselves in the moment captured here.`;
  } catch (error) {
    console.error('Error generating AI story:', error);
    return 'Unable to generate story at this time.';
  }
}

/**
 * Generate AI context for image
 * Ready for AI service integration
 * @param {Object} image - Image object
 * @param {Object} options - AI options
 * @returns {Promise<string>} AI-generated context
 */
export async function generateAIContext(image, options = {}) {
  try {
    if (!validateImage(image)) {
      throw new Error('Invalid image object');
    }
    
    await new Promise((resolve) => setTimeout(resolve, options.delay || 600));
    
    // TODO: Implement AI service integration
    // const response = await fetch('/api/ai/context', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ imageUrl: image.url, metadata: image.metadata }),
    // });
    // const data = await response.json();
    // return data.context;
    
    // Fallback context
    const tags = image.metadata?.tags?.join(', ') || 'various elements';
    const category = image.metadata?.category || 'nature';
    return `This image presents a ${category.toLowerCase()} scene featuring ${tags}. The context reveals the interplay of natural elements and composition, creating a meaningful visual experience that resonates with viewers.`;
  } catch (error) {
    console.error('Error generating AI context:', error);
    return 'Unable to generate context at this time.';
  }
}

/**
 * Generate AI technical insight for image
 * Ready for AI service integration
 * @param {Object} image - Image object
 * @param {Object} options - AI options
 * @returns {Promise<string>} AI-generated technical insight
 */
export async function generateAITechnicalInsight(image, options = {}) {
  try {
    if (!validateImage(image)) {
      throw new Error('Invalid image object');
    }
    
    await new Promise((resolve) => setTimeout(resolve, options.delay || 700));
    
    // TODO: Implement AI service integration
    // const response = await fetch('/api/ai/technical', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ imageUrl: image.url, metadata: image.metadata }),
    // });
    // const data = await response.json();
    // return data.technicalInsight;
    
    // Fallback technical insight
    return `The technical composition of this image demonstrates effective use of framing and perspective. The visual elements are carefully balanced, creating depth and drawing the viewer's attention to key focal points within the scene.`;
  } catch (error) {
    console.error('Error generating AI technical insight:', error);
    return 'Unable to generate technical insight at this time.';
  }
}

/**
 * Generate all AI content sections for an image
 * @param {Object} image - Image object
 * @returns {Promise<Object>} Object with all AI-generated content
 */
export async function generateAllAIContent(image) {
  try {
    // Generate all sections in parallel for better performance
    const [description, story, context, technicalInsight] = await Promise.all([
      generateAIDescription(image),
      generateAIStory(image),
      generateAIContext(image),
      generateAITechnicalInsight(image),
    ]);
    
    return {
      description,
      story,
      context,
      technicalInsight,
    };
  } catch (error) {
    console.error('Error generating AI content:', error);
    throw new Error('Failed to generate AI content');
  }
}

/**
 * Analyze image content (for future AI integration)
 * @param {Object} image - Image object
 * @returns {Promise<Object>} Analysis results
 */
export async function analyzeImage(image) {
  try {
    if (!validateImage(image)) {
      throw new Error('Invalid image object');
    }
    
    // TODO: Implement image analysis
    // This could include: color detection, object recognition, etc.
    
    return {
      hasDescription: !!image.description,
      hasMetadata: !!image.metadata,
      tagCount: image.metadata?.tags?.length || 0,
    };
  } catch (error) {
    console.error('Error analyzing image:', error);
    throw new Error('Failed to analyze image');
  }
}

// ============================================================================
// Export default service object (optional, for convenience)
// ============================================================================

export default {
  // Core operations
  fetchAllImages,
  fetchImageById,
  fetchImagesByIds,
  
  // Search & filter
  searchImages,
  getImagesByCategory,
  getImagesByTags,
  getRandomImages,
  getRelatedImages,
  
  // Statistics
  getAllCategories,
  getAllTags,
  getImageStatistics,
  getImagesCount,
  
  // Validation
  validateImage,
  imageExists,
  
  // AI features
  generateAIDescription,
  generateAIStory,
  generateAIContext,
  generateAITechnicalInsight,
  generateAllAIContent,
  analyzeImage,
  
  // Cache management
  clearCache,
};
