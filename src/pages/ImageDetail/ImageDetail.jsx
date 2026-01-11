import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  fetchImageById,
  getRelatedImages,
  generateAIStory,
  generateAIContext,
  generateAITechnicalInsight,
} from '../../utils/imageService';
import Layout from '../../components/Layout';
import FavoriteButton from '../../components/FavoriteButton';
import ComparisonButton from '../../components/ComparisonButton';
import AIContentSection from '../../components/AIContentSection';
import ImageCard from '../../components/ImageCard';
import { useHistory } from '../../hooks/useHistory';

/**
 * ImageDetail page component
 * Enhanced with AI content sections, related images, favorites, and comparison
 * Fully responsive and mobile-first design
 */
export default function ImageDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { trackView } = useHistory();

  const [image, setImage] = useState(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [loading, setLoading] = useState(true);

  // AI Content States
  const [story, setStory] = useState('');
  const [storyLoading, setStoryLoading] = useState(true);
  const [storyError, setStoryError] = useState(null);

  const [context, setContext] = useState('');
  const [contextLoading, setContextLoading] = useState(true);
  const [contextError, setContextError] = useState(null);

  const [technicalInsight, setTechnicalInsight] = useState('');
  const [technicalLoading, setTechnicalLoading] = useState(true);
  const [technicalError, setTechnicalError] = useState(null);

  // Related Images
  const [relatedImages, setRelatedImages] = useState([]);
  const [relatedLoading, setRelatedLoading] = useState(true);

  // Load image data
  useEffect(() => {
    async function loadImage() {
      try {
        setLoading(true);
        const imageData = await fetchImageById(id);
        if (imageData) {
          setImage(imageData);
          trackView(imageData.id); // Track viewing history

          // Load AI content sections asynchronously
          loadAIContent(imageData);

          // Load related images
          loadRelatedImages(imageData.id);
        } else {
          navigate('/', { replace: true });
        }
      } catch (error) {
        console.error('Error loading image:', error);
        navigate('/', { replace: true });
      } finally {
        setLoading(false);
      }
    }

    loadImage();
  }, [id, navigate, trackView]);

  // Load AI content sections
  async function loadAIContent(imageData) {
    // Load story
    generateAIStory(imageData)
      .then((content) => {
        setStory(content);
        setStoryError(null);
      })
      .catch((error) => {
        console.error('Error generating story:', error);
        setStoryError('Failed to generate story.');
      })
      .finally(() => setStoryLoading(false));

    // Load context
    generateAIContext(imageData)
      .then((content) => {
        setContext(content);
        setContextError(null);
      })
      .catch((error) => {
        console.error('Error generating context:', error);
        setContextError('Failed to generate context.');
      })
      .finally(() => setContextLoading(false));

    // Load technical insight
    generateAITechnicalInsight(imageData)
      .then((content) => {
        setTechnicalInsight(content);
        setTechnicalError(null);
      })
      .catch((error) => {
        console.error('Error generating technical insight:', error);
        setTechnicalError('Failed to generate technical insight.');
      })
      .finally(() => setTechnicalLoading(false));
  }

  // Load related images
  async function loadRelatedImages(imageId) {
    try {
      setRelatedLoading(true);
      const related = await getRelatedImages(imageId, 4);
      setRelatedImages(related);
    } catch (error) {
      console.error('Error loading related images:', error);
    } finally {
      setRelatedLoading(false);
    }
  }

  // Show loading state
  if (loading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16">
          <div className="flex justify-center items-center min-h-[60vh]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading image...</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!image) {
    return null;
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          aria-label="Go back"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Gallery
        </button>

        {/* Main Content Grid - Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Image Section */}
          <div className="w-full">
            <div className="relative aspect-square lg:aspect-auto lg:max-h-[80vh] bg-gray-200 rounded-lg overflow-hidden shadow-lg">
              {/* Favorite Button - Floating */}
              <div className="absolute top-4 right-4 z-10">
                <FavoriteButton imageId={image.id} size="lg" />
              </div>

              {!imageError ? (
                <>
                  <img
                    src={image.url}
                    alt={image.alt}
                    className={`
                      w-full h-full object-contain
                      transition-opacity duration-300
                      ${imageLoaded ? 'opacity-100' : 'opacity-0'}
                    `}
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageError(true)}
                  />

                  {/* Loading skeleton */}
                  {!imageLoaded && (
                    <div className="absolute inset-0 bg-gray-300 animate-pulse flex items-center justify-center">
                      <div className="text-gray-400">Loading image...</div>
                    </div>
                  )}
                </>
              ) : (
                /* Error State - Broken Image */
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-200 text-gray-400 p-8">
                  <svg
                    className="w-16 h-16 mb-4"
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
                  <p className="text-lg font-medium">Image unavailable</p>
                  <p className="text-sm mt-2 text-center">
                    The image could not be loaded.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Details Section */}
          <div className="w-full flex flex-col">
            {/* Title and Actions */}
            <div className="mb-6">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {image.title}
              </h1>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <ComparisonButton imageId={image.id} />
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                Description
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {image.description}
              </p>
            </div>

            {/* Metadata */}
            {image.metadata && (
              <div className="border-t border-gray-200 pt-6 space-y-4 mb-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">
                  Details
                </h2>

                <div className="space-y-3">
                  {image.metadata.location && (
                    <div>
                      <span className="text-sm font-medium text-gray-500 block mb-1">
                        Location
                      </span>
                      <span className="text-gray-900">{image.metadata.location}</span>
                    </div>
                  )}

                  {image.metadata.category && (
                    <div>
                      <span className="text-sm font-medium text-gray-500 block mb-1">
                        Category
                      </span>
                      <span className="text-gray-900">{image.metadata.category}</span>
                    </div>
                  )}

                  {image.metadata.date && (
                    <div>
                      <span className="text-sm font-medium text-gray-500 block mb-1">
                        Date
                      </span>
                      <span className="text-gray-900">{image.metadata.date}</span>
                    </div>
                  )}

                  {image.metadata.tags && image.metadata.tags.length > 0 && (
                    <div>
                      <span className="text-sm font-medium text-gray-500 block mb-2">
                        Tags
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {image.metadata.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* AI Content Sections */}
        <div className="space-y-6 mb-12">
          <h2 className="text-2xl font-bold text-gray-900">AI-Generated Content</h2>

          <AIContentSection
            title="Story"
            content={story}
            loading={storyLoading}
            error={storyError}
          />

          <AIContentSection
            title="Context"
            content={context}
            loading={contextLoading}
            error={contextError}
          />

          <AIContentSection
            title="Technical Insight"
            content={technicalInsight}
            loading={technicalLoading}
            error={technicalError}
          />
        </div>

        {/* Related Images Section */}
        {relatedImages.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Images</h2>
            {relatedLoading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
                {relatedImages.map((relatedImage) => (
                  <div key={relatedImage.id}>
                    <ImageCard image={relatedImage} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
