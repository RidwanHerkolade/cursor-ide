import { Link, useLocation } from 'react-router-dom';
import { useComparison } from '../../hooks/useComparison';
import { useFavorites } from '../../hooks/useFavorites';

/**
 * Main layout component for consistent page structure
 * Provides navigation and container styling
 */
export default function Layout({ children }) {
  const location = useLocation();
  const { count: comparisonCount } = useComparison();
  const { count: favoritesCount } = useFavorites();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors"
              aria-label="Go to gallery home"
            >
              Photo Gallery
            </Link>
            
            {/* Navigation Links */}
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className={`text-sm font-medium transition-colors ${
                  location.pathname === '/'
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Gallery
              </Link>
              
              {comparisonCount > 0 && (
                <Link
                  to="/comparison"
                  className="relative text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Compare
                  <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {comparisonCount}
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="flex-1">{children}</main>
    </div>
  );
}
