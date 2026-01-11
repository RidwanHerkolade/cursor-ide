// Image data structure designed to support AI-generated descriptions
// Structure allows for easy API integration and AI service extension

/**
 * Image data structure with metadata
 * Structured to support dynamic content and AI-generated descriptions
 */
export const images = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200",
    alt: "Mountain landscape with peaks against blue sky",
    title: "Mountain Vista",
    description: "A breathtaking view of majestic mountain peaks stretching toward the horizon, with dramatic cloud formations painting the sky. The rugged terrain showcases nature's raw beauty and the grandeur of alpine landscapes.",
    metadata: {
      location: "Alpine Region",
      category: "Nature",
      tags: ["mountains", "landscape", "sky", "nature"],
      date: "2024",
    },
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200",
    alt: "Ocean waves crashing on sandy beach",
    title: "Ocean Waves",
    description: "Powerful ocean waves crash onto a pristine sandy beach, creating rhythmic patterns of foam and water. The endless horizon merges sea and sky in a display of natural tranquility and oceanic might.",
    metadata: {
      location: "Coastal",
      category: "Ocean",
      tags: ["ocean", "waves", "beach", "water"],
      date: "2024",
    },
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
    alt: "Forest path winding through tall trees",
    title: "Forest Path",
    description: "A serene forest path meanders through towering trees, dappled sunlight filtering through the canopy. The natural trail invites exploration and offers a peaceful escape into the heart of woodland tranquility.",
    metadata: {
      location: "Forest",
      category: "Nature",
      tags: ["forest", "trees", "path", "nature"],
      date: "2024",
    },
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200",
    alt: "Night sky filled with stars and Milky Way",
    title: "Starry Night",
    description: "A magnificent view of the night sky reveals the Milky Way galaxy arching across the cosmos. Thousands of stars twinkle in the darkness, offering a glimpse into the vastness of the universe.",
    metadata: {
      location: "Remote Location",
      category: "Astronomy",
      tags: ["stars", "night", "milky way", "astronomy"],
      date: "2024",
    },
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200",
    alt: "Sunset over mountain peaks with orange and pink sky",
    title: "Sunset Mountains",
    description: "A spectacular sunset paints the mountain peaks in vibrant hues of orange, pink, and purple. The dramatic sky creates a stunning backdrop for the silhouetted mountain range, capturing a moment of natural wonder.",
    metadata: {
      location: "Mountain Range",
      category: "Landscape",
      tags: ["sunset", "mountains", "sky", "landscape"],
      date: "2024",
    },
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200",
    alt: "Calm lake reflecting surrounding mountains and trees",
    title: "Lake Reflection",
    description: "A tranquil lake mirrors the surrounding mountains and trees in perfect reflection. The glassy water surface creates a symmetrical composition that blurs the line between reality and reflection.",
    metadata: {
      location: "Mountain Lake",
      category: "Nature",
      tags: ["lake", "reflection", "mountains", "water"],
      date: "2024",
    },
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200",
    alt: "Desert landscape with sand dunes",
    title: "Desert Landscape",
    description: "Rolling sand dunes stretch across the desert landscape, sculpted by wind into graceful curves. The vast expanse of sand creates patterns of light and shadow under the bright desert sun.",
    metadata: {
      location: "Desert",
      category: "Landscape",
      tags: ["desert", "sand", "dunes", "landscape"],
      date: "2024",
    },
  },
  {
    id: 8,
    url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200",
    alt: "Mountain lake surrounded by peaks and forests",
    title: "Mountain Lake",
    description: "A pristine mountain lake sits nestled among towering peaks and lush forests. The crystal-clear water reflects the dramatic alpine scenery, creating a picture-perfect mountain paradise.",
    metadata: {
      location: "Alpine",
      category: "Nature",
      tags: ["lake", "mountains", "alpine", "nature"],
      date: "2024",
    },
  },
  {
    id: 9,
    url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200",
    alt: "Tropical beach with palm trees and turquoise water",
    title: "Tropical Beach",
    description: "A tropical paradise awaits with powdery white sand, swaying palm trees, and turquoise waters. The idyllic beach setting embodies relaxation and the beauty of tropical coastal environments.",
    metadata: {
      location: "Tropical",
      category: "Beach",
      tags: ["beach", "tropical", "ocean", "paradise"],
      date: "2024",
    },
  },
  {
    id: 10,
    url: "https://images.unsplash.com/photo-1464822759844-d150ad6e9755?w=1200",
    alt: "Snow-covered mountain peaks",
    title: "Snow Peaks",
    description: "Majestic snow-capped peaks rise against a clear blue sky, their pristine white slopes glistening in the sunlight. The dramatic alpine landscape showcases the beauty of winter mountain scenery.",
    metadata: {
      location: "Alpine",
      category: "Mountain",
      tags: ["snow", "mountains", "winter", "alpine"],
      date: "2024",
    },
  },
  {
    id: 11,
    url: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200",
    alt: "River flowing through dense forest",
    title: "River Flow",
    description: "A crystal-clear river winds its way through a dense forest, its gentle flow creating soothing sounds. Sunlight filters through the trees, illuminating the water and creating a magical woodland atmosphere.",
    metadata: {
      location: "Forest",
      category: "Nature",
      tags: ["river", "forest", "water", "nature"],
      date: "2024",
    },
  },
  {
    id: 12,
    url: "https://images.unsplash.com/photo-1511497584788-876760111969?w=1200",
    alt: "City skyline illuminated at night with lights",
    title: "City Lights",
    description: "A vibrant city skyline comes alive at night, with countless lights illuminating buildings and streets. The urban landscape glows against the dark sky, showcasing the energy and dynamism of city life.",
    metadata: {
      location: "Urban",
      category: "City",
      tags: ["city", "night", "lights", "urban"],
      date: "2024",
    },
  },
];

/**
 * Get image by ID - useful for routing and detail pages
 * Can be easily replaced with API call in the future
 */
export function getImageById(id) {
  return images.find((image) => image.id === Number(id));
}

/**
 * Get all images - useful for gallery and listings
 * Can be easily replaced with API call in the future
 */
export function getAllImages() {
  return images;
}
