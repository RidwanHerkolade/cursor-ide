import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';

/**
 * 404 Not Found page component
 * Essential for MVP - handles invalid routes gracefully
 */
export default function NotFound() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-md mx-auto">
          <div className="mb-6">
            <h1 className="text-9xl font-bold text-gray-300">404</h1>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Page Not Found
          </h2>
          <p className="text-gray-600 mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go to Gallery
          </Link>
        </div>
      </div>
    </Layout>
  );
}
