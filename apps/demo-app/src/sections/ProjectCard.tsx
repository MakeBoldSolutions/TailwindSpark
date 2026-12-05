import type { Project } from '../types/projects-api';

interface ProjectCardProps {
  project: Project;
}

const statusClasses: Record<string, string> = {
  Active: 'bg-success-100 text-success-800',
  Completed: 'bg-brand/10 text-brand',
  Archived: 'bg-secondary-200 text-secondary-700',
};

/**
 * Displays a portfolio project summary card.
 *
 * @param props - Project card props
 * @param props.project - Project data to render
 * @returns Project card UI
 */
export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <article className="rounded-panel shadow-card flex flex-col border border-border bg-[var(--card-bg)] transition-shadow hover:shadow-lg">
      {project.image_url && (
        <img
          src={project.image_url}
          alt={project.name}
          className="rounded-t-panel h-48 w-full object-cover"
          loading="lazy"
        />
      )}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-3 flex items-start gap-3">
          {!project.image_url && project.icon && (
            <div
              className="rounded-panel flex h-11 w-11 shrink-0 items-center justify-center bg-brand/10 text-2xl"
              aria-hidden="true"
            >
              {project.icon}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h2
              className="text-lg font-semibold text-text"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {project.name}
            </h2>
            {project.tagline && <p className="mt-1 text-sm text-text-muted">{project.tagline}</p>}
          </div>
        </div>

        <div className="mb-3 flex flex-wrap gap-2">
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusClasses[project.status] ?? 'bg-surface-alt text-text-muted'}`}
          >
            {project.status}
          </span>
          {project.category && (
            <span className="rounded-full bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand">
              {project.category}
            </span>
          )}
          {project.host_tag && (
            <span className="rounded-full bg-surface-alt px-2 py-0.5 text-xs font-medium text-text-muted">
              {project.host_tag}
            </span>
          )}
        </div>
        <p className="mb-4 flex-1 text-sm text-text-muted">{project.description}</p>
        {project.delivery_pattern && (
          <p className="rounded-panel mb-4 bg-surface-alt px-3 py-2 text-xs font-medium text-text">
            {project.delivery_pattern}
          </p>
        )}
        {project.technologies && project.technologies.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-1">
            {project.technologies.map(tech => (
              <span
                key={tech}
                className="rounded-control bg-surface-alt px-2 py-0.5 text-xs text-text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
        {project.related_initiatives && project.related_initiatives.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-1">
            {project.related_initiatives.slice(0, 3).map(initiative => (
              <span
                key={initiative}
                className="rounded-control border border-border px-2 py-0.5 text-xs text-text-muted"
              >
                {initiative}
              </span>
            ))}
          </div>
        )}
        <a
          href={project.project_url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-control inline-flex items-center justify-center bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
        >
          Open Site
        </a>
      </div>
    </article>
  );
};
