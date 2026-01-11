import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useComparison } from '../../hooks/useComparison';
import { fetchImagesByIds } from '../../utils/imageService';
import Layout from '../../components/Layout';
import ImageCard from '../../components/ImageCard';
import ComparisonButton from '../../components/ComparisonButton';

/**
 * Comparison page component
 * Allows users to compare up to 4 images side by side
 * Fully responsive design
 */
export default function Comparison() {
  const navigate = useNavigate();
  const { comparison, remove, clearComparison } = useComparison();
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadComparisonImages() {
      try {
        setLoading(true);
        if (comparison.length === 0) {
          setImages([]);
          return;
        }
        const comparisonImages = await fetchImagesByIds(comparison);
        setImages(comparisonImages);
      } catch (error) {
        console.error('Error loading comparison images:', error);
      } finally {
        setLoading(false);
      }
    }

    loadComparisonImages();
  }, [comparison]);

  if (loading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16">
          <div className="flex justify-center items-center min-h-[60vh]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading comparison...</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Image Comparison</h1>
            <p className="text-gray-600">
              Compare up to 4 images side by side
            </p>
          </div>
          {comparison.length > 0 && (
            <button
              onClick={clearComparison}
              className="px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors"
            >
              Clear All
            </button>
          )}
        </div>

        {comparison.length === 0 ? (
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
                d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
              />
            </svg>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              No images selected
            </h2>
            <p className="text-gray-600 mb-6">
              Add images to comparison from the gallery or detail pages.
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Go to Gallery
            </button>
          </div>
        ) : (
          /* Comparison Grid */
          <div className="space-y-6">
            {/* Comparison Grid - Responsive */}
            <div
              className={`
                grid gap-4 md:gap-6
                ${comparison.length === 1 ? 'grid-cols-1 max-w-2xl mx-auto' : ''}
                ${comparison.length === 2 ? 'grid-cols-1 md:grid-cols-2' : ''}
                ${comparison.length >= 3 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4' : ''}
              `}
            >
              {images.map((image) => (
                <div key={image.id} className="relative">
                  {/* Remove Button */}
                  <button
                    onClick={() => remove(image.id)}
                    className="absolute top-2 right-2 z-20 bg-red-500 text-white rounded-full p-2 shadow-lg hover:bg-red-600 transition-colors"
                    aria-label={`Remove ${image.title} from comparison`}
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                  <ImageCard image={image} />
                </div>
              ))}
            </div>

            {/* Comparison Actions */}
            <div className="flex flex-wrap gap-4 justify-center pt-6 border-t border-gray-200">
              <button
                onClick={() => navigate('/')}
                className="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Add More Images
              </button>
              <button
                onClick={clearComparison}
                className="px-6 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors"
              >
                Clear Comparison
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
