import { useState, useEffect, useMemo } from 'react';
import ImageCard from '../ImageCard';
import Layout from '../Layout';
import { fetchAllImages } from '../../utils/imageService';

/**
 * Gallery component with responsive grid layout and search functionality
 * Mobile-first approach with breakpoints:
 * - Mobile: 1 column
 * - Tablet (md): 2 columns
 * - Desktop (lg): 3 columns
 * - Large (xl): 4 columns
 */
export default function Gallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function loadImages() {
      try {
        setError(null);
        const imageData = await fetchAllImages();
        setImages(imageData);
      } catch (err) {
        console.error('Error loading images:', err);
        setError('Failed to load images. Please try again later.');
      } finally {
        setLoading(false);
      }
    }

    loadImages();
  }, []);

  // Filter images based on search query
  const filteredImages = useMemo(() => {
    if (!searchQuery.trim()) {
      return images;
    }

    const query = searchQuery.toLowerCase();
    return images.filter(
      (image) =>
        image.title.toLowerCase().includes(query) ||
        image.alt.toLowerCase().includes(query) ||
        image.description?.toLowerCase().includes(query) ||
        image.metadata?.tags?.some((tag) =>
          tag.toLowerCase().includes(query)
        ) ||
        image.metadata?.category?.toLowerCase().includes(query) ||
        image.metadata?.location?.toLowerCase().includes(query)
    );
  }, [images, searchQuery]);

  return (
    <Layout>
      <section
        className="container mx-auto px-4 py-8"
        aria-label="Photo gallery"
      >
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Photo Gallery</h1>
          <p className="text-gray-600">Beautiful moments captured in time</p>
        </header>

        {/* Search Bar */}
        <div className="mb-8 max-w-md mx-auto">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search images by title, tags, or category..."
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              aria-label="Search images"
            />
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex">
              <svg
                className="h-5 w-5 text-red-400 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-red-800">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center min-h-[60vh]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading gallery...</p>
            </div>
          </div>
        ) : filteredImages.length === 0 ? (
          /* Empty State */
          <div className="text-center py-16">
            <svg
              className="mx-auto h-16 w-16 text-gray-400 mb-4"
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
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {searchQuery ? 'No images found' : 'No images available'}
            </h2>
            <p className="text-gray-600 mb-4">
              {searchQuery
                ? `Try adjusting your search terms.`
                : 'Check back later for new images.'}
            </p>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear search
              </button>
            )}
          </div>
        ) : (
          /* Image Grid */
          <>
            {searchQuery && (
              <p className="text-gray-600 mb-4 text-center">
                Found {filteredImages.length} image{filteredImages.length !== 1 ? 's' : ''}
              </p>
            )}
            <div
              className="
                grid grid-cols-1
                md:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-4
                gap-4
                md:gap-5
                lg:gap-6
              "
              role="list"
            >
              {filteredImages.map((image) => (
                <div key={image.id} role="listitem">
                  <ImageCard image={image} />
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </Layout>
  );
}
