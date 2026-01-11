import { useState } from 'react';

/**
 * AI Content Section component
 * Displays AI-generated content with loading and error states
 * @param {Object} props
 * @param {string} props.title - Section title
 * @param {Promise<string>|string} props.content - Content (can be promise for async loading)
 * @param {boolean} props.loading - Loading state
 * @param {string} props.error - Error message
 * @param {string} props.className - Additional CSS classes
 */
export default function AIContentSection({ title, content, loading, error, className = '' }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
        aria-expanded={expanded}
      >
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <svg
          className={`w-5 h-5 text-gray-500 transform transition-transform ${expanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {expanded && (
        <div className="px-6 pb-6">
          {loading && (
            <div className="flex items-center gap-3 py-4">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
              <p className="text-gray-600">Generating content...</p>
            </div>
          )}

          {error && (
            <div className="py-4">
              <p className="text-red-600">{error}</p>
            </div>
          )}

          {!loading && !error && content && (
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {content}
            </p>
          )}

          {!loading && !error && !content && (
            <p className="text-gray-500 italic">No content available.</p>
          )}
        </div>
      )}
    </div>
  );
}
