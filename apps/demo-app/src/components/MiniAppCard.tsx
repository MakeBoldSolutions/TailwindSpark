import { Link } from 'react-router-dom';
import type { MiniApp } from '../types/miniapp';

interface MiniAppCardProps {
  app: MiniApp;
}

/**
 * Renders a launch card for a mini-app entry.
 *
 * @param props - Component props
 * @param props.app - Mini-app metadata to display
 * @returns Mini-app card element
 */
export const MiniAppCard: React.FC<MiniAppCardProps> = props => {
  const { app } = props;

  return (
    <div className="border-border bg-surface flex flex-col rounded-lg border p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-4 text-4xl">{app.icon}</div>
      <h2 className="text-text mb-2 text-xl font-semibold">{app.name}</h2>
      <p className="text-text-muted mb-6 flex-1">{app.description}</p>
      <Link
        to={app.route}
        className="bg-brand hover:bg-brand-hover inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-white transition-colors"
        aria-label={`Launch ${app.name}`}
      >
        Launch
      </Link>
    </div>
  );
};
