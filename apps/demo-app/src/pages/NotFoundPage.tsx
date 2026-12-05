import type { FC } from 'react';
import { Link } from 'react-router-dom';

/**
 * Renders the fallback page for unknown routes.
 *
 * @returns Not found page element
 */
const NotFoundPage: FC = (): React.JSX.Element => {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <span className="mb-4 text-6xl" aria-hidden="true">
        🔍
      </span>
      <h1 className="text-text mb-2 text-3xl font-bold">Page Not Found</h1>
      <p className="text-text-muted mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex gap-4">
        <Link
          to="/"
          className="bg-brand hover:bg-brand/90 rounded-lg px-6 py-2.5 font-medium text-white transition"
        >
          Go Home
        </Link>
        <Link
          to="/apps"
          className="border-border bg-surface text-text hover:bg-surface-alt rounded-lg border px-6 py-2.5 font-medium transition"
        >
          Explore Apps
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
