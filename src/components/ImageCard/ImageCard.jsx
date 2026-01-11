import { useState } from 'react';
import { Link } from 'react-router-dom';
import FavoriteButton from '../FavoriteButton';
import { useFavorites } from '../../hooks/useFavorites';

/**
 * Reusable ImageCard component with smooth hover effects
 * Clickable card that navigates to image detail page
 * Enhanced with favorite indicator
 * @param {Object} image - Image object with id, url, alt, title
 */
export default function ImageCard({ image }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { isFavorited } = useFavorites();
  const favorited = isFavorited(image.id);

  return (
    <Link
      to={`/image/${image.id}`}
      className="block focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg relative group"
      aria-label={`View ${image.title}`}
    >
      <article
        className="relative overflow-hidden rounded-lg bg-gray-200 aspect-square shadow-md transition-all duration-300 hover:shadow-xl cursor-pointer"
      >
      {/* Image */}
      {!imageError ? (
        <img
          src={image.url}
          alt={image.alt}
          loading="lazy"
          className={`
            w-full h-full object-cover transition-transform duration-500
            ${imageLoaded ? 'opacity-100' : 'opacity-0'}
            group-hover:scale-110
          `}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
        />
      ) : (
        /* Error State - Broken Image */
        <div className="w-full h-full flex flex-col items-center justify-center bg-gray-200 text-gray-400">
          <svg
            className="w-12 h-12 mb-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span className="text-sm">Image unavailable</span>
        </div>
      )}

      {/* Loading skeleton */}
      {!imageLoaded && !imageError && (
        <div className="absolute inset-0 bg-gray-300 animate-pulse" />
      )}

      {/* Favorite Indicator - Top Right */}
      {favorited && (
        <div className="absolute top-2 right-2 z-10">
          <div className="bg-red-500 rounded-full p-1.5 shadow-lg">
            <svg
              className="w-4 h-4 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </div>
        </div>
      )}

      {/* Overlay - only visible on hover (desktop) */}
      <div
        className="
          absolute inset-0 bg-black/60 opacity-0
          transition-opacity duration-300
          group-hover:opacity-100
          pointer-events-none
        "
        aria-hidden="true"
      />

      {/* Title overlay */}
      <div
        className="
          absolute bottom-0 left-0 right-0 p-4
          transform translate-y-full
          transition-transform duration-300
          group-hover:translate-y-0
          pointer-events-none
        "
      >
        <h3 className="text-white font-semibold text-lg">{image.title}</h3>
      </div>
    </article>
    </Link>
  );
}
