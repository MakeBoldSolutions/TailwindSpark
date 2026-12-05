import React from 'react';
import { ButtonShowcase } from '../sections/ButtonShowcase';
import { CardShowcase } from '../sections/CardShowcase';
import { FormShowcase } from '../sections/FormShowcase';
import { ModalShowcase } from '../sections/ModalShowcase';

/**
 * Design system showcase page displaying all UI components.
 *
 * Comprehensive component library demonstration featuring buttons, forms,
 * cards, and modals with interactive examples and variant showcases.
 *
 * @returns Design system page component
 *
 * @example
 * ```tsx
 * <DesignSystemShowcase />
 * ```
 */
export const DesignSystemShowcase: React.FC = () => {
  return (
    <div className="bg-surface min-h-screen transition-colors">
      <div className="container mx-auto max-w-6xl px-4 py-8">
        <div className="mb-12 text-center">
          <h1 className="text-text mb-4 text-4xl font-bold">TailwindSpark Component Library</h1>
          <p className="text-text-muted mx-auto mb-6 max-w-3xl text-xl">
            A comprehensive showcase of production-ready React components built with Tailwind CSS,
            TypeScript, and accessibility best practices. Featuring buttons, forms, cards, and
            modals with all variants and interactive states.
          </p>
          <div className="flex justify-center gap-3 text-sm">
            <span className="rounded-control border-border bg-surface-alt text-text inline-flex items-center border px-3 py-1 font-medium">
              ✨ TailwindSpark
            </span>
            <a
              href="https://web.makeboldspark.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-control border-border bg-surface-alt text-text hover:bg-surface-hover inline-flex items-center border px-3 py-1 font-medium transition-colors"
            >
              🌐 WebSpark Portfolio
            </a>
          </div>
        </div>

        <div className="space-y-16">
          <ButtonShowcase />
          <FormShowcase />
          <CardShowcase />
          <ModalShowcase />
        </div>
      </div>
    </div>
  );
};
