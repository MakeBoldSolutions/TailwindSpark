import { Button } from '@tailwindspark/ui-components';
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TailwindSparkBrand } from '../components/TailwindSparkBrand';
import { useSEO } from '../contexts/SEOContext';

/**
 * Home page component showcasing TailwindSpark features and navigation.
 *
 * Displays project overview, feature highlights, demo links, and the Make Bold Spark family
 * integration. Serves as the main landing page for the application.
 *
 * @returns Home page component
 *
 * @example
 * ```tsx
 * <HomePage />
 * ```
 */
export const HomePage: React.FC = () => {
  const { setSEO } = useSEO();

  useEffect(() => {
    setSEO({
      title: 'TailwindSpark - Modern React Components',
      description:
        'Interactive showcase of Tailwind CSS components, design system, and mini-apps built with React, TypeScript, and Vite.',
      canonicalUrl: 'https://makeboldsolutions.github.io/TailwindSpark/',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'TailwindSpark',
        url: 'https://makeboldsolutions.github.io/TailwindSpark/',
        description: 'Modern React components with Tailwind CSS',
        author: { '@type': 'Person', name: 'Mark Hazleton' },
      },
    });
  }, [setSEO]);

  return (
    <div className="bg-surface py-16">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="mb-12">
          <TailwindSparkBrand variant="hero" logoTitleTogether={true} />
          <div className="mt-8 text-center">
            <p className="text-lg text-text-muted italic">
              "Making technology work for business - lifelong learner, not sidetracked by sizzle."
            </p>
          </div>

          {/* Technology Stack Icons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            {[
              { name: 'React', icon: '⚛️' },
              { name: 'TypeScript', icon: '🔷' },
              { name: 'Tailwind CSS', icon: '🎨' },
              { name: 'Vite', icon: '⚡' },
            ].map(({ name, icon }) => (
              <span
                key={name}
                className="inline-flex items-center gap-1.5 rounded-full bg-surface-alt px-3 py-1 text-sm font-medium text-text-muted"
              >
                <span aria-hidden="true">{icon}</span>
                {name}
              </span>
            ))}
          </div>
        </div>

        {/* Make Bold Spark family */}
        <div className="mb-12 rounded-lg border border-border bg-surface-alt p-6">
          <h3 className="mb-3 text-lg font-semibold text-text">🌐 Part of Make Bold Spark</h3>
          <p className="mb-4 text-text-muted">
            TailwindSpark is one of the Make Bold Spark design sites. The others build the same
            kinds of screens with different tools, so you can compare them.
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              { name: 'All sites', url: 'https://makeboldspark.com' },
              { name: 'Bootstrap Showcase', url: 'https://bootstrap.makeboldspark.com' },
              { name: 'UI Sample', url: 'https://ui.makeboldspark.com' },
              { name: 'Demos', url: 'https://demo.makeboldspark.com' },
            ].map(site => (
              <a
                key={site.url}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-brand/10 px-3 py-1 text-sm font-medium text-brand transition-colors hover:bg-brand/20"
              >
                {site.name}
              </a>
            ))}
          </div>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border border-border bg-surface p-6 shadow-md">
            <h3 className="mb-2 text-lg font-semibold text-text">Component Library</h3>
            <p className="text-text-muted">
              Production-ready UI components built with Tailwind CSS, TypeScript, and accessibility
              best practices.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-surface p-6 shadow-md">
            <h3 className="mb-2 text-lg font-semibold text-text">Dark Mode & Accessibility</h3>
            <p className="text-text-muted">
              WCAG compliant components with automatic dark mode support and system preference
              detection.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-surface p-6 shadow-md">
            <h3 className="mb-2 text-lg font-semibold text-text">TailwindSpark Dashboard</h3>
            <p className="mb-3 text-text-muted">
              Full-featured SaaS dashboard showcasing modern UI patterns with responsive design and
              interactive analytics.
            </p>
            <Link to="/dashboard" className="text-sm font-medium text-brand hover:text-brand-hover">
              View Dashboard →
            </Link>
          </div>

          <div className="rounded-lg border border-border bg-surface p-6 shadow-md">
            <h3 className="mb-2 text-lg font-semibold text-text">E-commerce Store</h3>
            <p className="mb-3 text-text-muted">
              Modern online store with product grids, filtering, shopping cart, and responsive
              checkout flow.
            </p>
            <Link to="/ecommerce" className="text-sm font-medium text-brand hover:text-brand-hover">
              View Store →
            </Link>
          </div>

          <div className="rounded-lg border border-border bg-surface p-6 shadow-md">
            <h3 className="mb-2 text-lg font-semibold text-text">Marketing Landing Page</h3>
            <p className="mb-3 text-text-muted">
              Agency-style landing page with hero sections, testimonials, portfolio gallery, and
              contact forms.
            </p>
            <Link to="/marketing" className="text-sm font-medium text-brand hover:text-brand-hover">
              View Landing Page →
            </Link>
          </div>

          <div className="rounded-lg border border-border bg-surface p-6 shadow-md">
            <h3 className="mb-2 text-lg font-semibold text-text">Animation Showcase</h3>
            <p className="mb-3 text-text-muted">
              Interactive animations, transitions, and micro-interactions demonstrating Tailwind's
              animation utilities.
            </p>
            <Link
              to="/animations"
              className="text-sm font-medium text-brand hover:text-brand-hover"
            >
              View Animations →
            </Link>
          </div>
        </div>

        <div className="text-center">
          <div className="inline-flex flex-wrap justify-center gap-4">
            <Link to="/design-system">
              <Button variant="primary" size="lg">
                Explore Components
              </Button>
            </Link>
            <Link to="/apps">
              <Button variant="secondary" size="lg">
                Explore Apps
              </Button>
            </Link>
            <Link to="/why-tailwind">
              <Button variant="secondary" size="lg">
                Why Tailwind CSS
              </Button>
            </Link>
            <Link to="/tailwind-history">
              <Button variant="secondary" size="lg">
                Tailwind CSS History
              </Button>
            </Link>
            <a href="https://makeboldspark.com" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="lg">
                Make Bold Spark ↗
              </Button>
            </a>
          </div>
          <div className="mt-6">
            <a
              href="https://makeboldspark.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand hover:text-brand-hover"
            >
              See all the sites →
            </a>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-20">
          <div className="mb-12 text-center">
            <h3 className="mb-4 text-2xl font-bold text-text">TailwindSpark Features</h3>
            <p className="text-text-muted">
              Professional-grade components and patterns for modern web applications
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand">
                  <span className="font-semibold text-white">🎨</span>
                </div>
              </div>
              <div>
                <h4 className="mb-2 text-lg font-semibold text-text">Professional Design System</h4>
                <p className="text-text-muted">
                  Production-ready component library with buttons, forms, cards, modals, and
                  animations. All components include TypeScript definitions and accessibility
                  features.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-success flex h-8 w-8 items-center justify-center rounded-lg">
                  <span className="font-semibold text-white">⚡</span>
                </div>
              </div>
              <div>
                <h4 className="mb-2 text-lg font-semibold text-text">Performance & Modern Stack</h4>
                <p className="text-text-muted">
                  Built with React 19, TypeScript 5.3, Tailwind CSS 4.1, and Vite 7 for optimal
                  performance. Monorepo architecture with Turborepo for efficient builds.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-500">
                  <span className="font-semibold text-white">🌙</span>
                </div>
              </div>
              <div>
                <h4 className="mb-2 text-lg font-semibold text-text">Dark Mode Support</h4>
                <p className="text-text-muted">
                  Seamless dark mode with system preference detection and manual toggle. All
                  components adapt automatically.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-warning flex h-8 w-8 items-center justify-center rounded-lg">
                  <span className="font-semibold text-white">📦</span>
                </div>
              </div>
              <div>
                <h4 className="mb-2 text-lg font-semibold text-text">Monorepo Architecture</h4>
                <p className="text-text-muted">
                  Organized with Turborepo for efficient development. Shared design tokens and UI
                  components across projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
