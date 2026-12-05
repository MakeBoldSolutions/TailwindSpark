import React from 'react';
import { AnimationShowcase } from '../sections/AnimationShowcase';

/**
 * Animation gallery page showcasing Tailwind CSS animations.
 *
 * Interactive demonstration of CSS animations and transitions including
 * hover effects, keyframes, and complex multi-property animations.
 *
 * @returns Animation page component
 *
 * @example
 * ```tsx
 * <AnimationPage />
 * ```
 */
export const AnimationPage: React.FC = () => {
  return (
    <div className="bg-surface min-h-screen transition-colors">
      <div className="container mx-auto max-w-6xl px-4 py-8">
        <div className="mb-12 text-center">
          <h1 className="text-text mb-4 text-4xl font-bold">TailwindSpark Animation Gallery</h1>
          <p className="text-text-muted mx-auto mb-6 max-w-3xl text-xl">
            Discover the power of Tailwind CSS animations and transitions through interactive
            examples. From subtle hover effects to complex keyframe animations, see how
            utility-first CSS creates smooth, performant animations.
          </p>
          <div className="flex justify-center gap-3 text-sm">
            <span className="bg-brand/10 text-brand inline-flex items-center rounded-full px-3 py-1 font-medium">
              ✨ Interactive Examples
            </span>
            <span className="bg-success-100/50 text-success-700 inline-flex items-center rounded-full px-3 py-1 font-medium">
              🎬 CSS Animations
            </span>
            <a
              href="https://tailwindcss.com/docs/animation"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-surface-alt text-text hover:bg-border inline-flex items-center rounded-full px-3 py-1 font-medium transition-colors"
            >
              📚 Tailwind Docs
            </a>
          </div>
        </div>

        <div className="space-y-16">
          <AnimationShowcase />
        </div>
      </div>
    </div>
  );
};
