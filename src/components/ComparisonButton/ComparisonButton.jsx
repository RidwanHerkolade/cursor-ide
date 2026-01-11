import { useComparison } from '../../hooks/useComparison';

/**
 * ComparisonButton component
 * Toggle comparison status for an image
 * @param {Object} props
 * @param {number} props.imageId - Image ID
 * @param {string} props.className - Additional CSS classes
 */
export default function ComparisonButton({ imageId, className = '' }) {
  const { isInComparison, toggle, maxReached } = useComparison();
  const inComparison = isInComparison(imageId);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inComparison && maxReached) {
      alert('Maximum 4 images can be compared at once. Please remove one first.');
      return;
    }
    toggle(imageId);
  };

  return (
    <button
      onClick={handleClick}
      disabled={!inComparison && maxReached}
      className={`
        px-4 py-2 rounded-lg
        ${inComparison
          ? 'bg-blue-600 text-white hover:bg-blue-700'
          : maxReached
          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
          : 'bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50'
        }
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
        ${className}
      `}
      aria-label={inComparison ? 'Remove from comparison' : 'Add to comparison'}
      title={maxReached && !inComparison ? 'Maximum 4 images can be compared' : (inComparison ? 'Remove from comparison' : 'Add to comparison')}
    >
      <span className="flex items-center gap-2">
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
          />
        </svg>
        {inComparison ? 'Remove from Compare' : 'Compare'}
      </span>
    </button>
  );
}
