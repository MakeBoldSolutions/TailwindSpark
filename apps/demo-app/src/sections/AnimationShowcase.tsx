import React, { useState } from 'react';

/**
 * Animation showcase section.
 *
 * Interactive demonstrations of Tailwind CSS animations including transitions,
 * keyframes, transforms, and complex multi-property animations with controls.
 *
 * @returns Animation showcase section component
 *
 * @example
 * ```tsx
 * <AnimationShowcase />
 * ```
 */
export const AnimationShowcase: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [pulseActive, setPulseActive] = useState(false);
  const [bounceActive, setBounceActive] = useState(false);

  const triggerLoading = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 3000);
  };

  return (
    <>
      {/* Transition Effects */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-text mb-4 text-3xl font-bold">Transition Effects</h2>
          <p className="text-text-muted mb-8">
            Smooth transitions for hover, focus, and state changes
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Scale Transition */}
          <div className="border-border bg-surface rounded-lg border p-6 shadow-md">
            <h3 className="text-text mb-4 text-lg font-semibold">Scale Transform</h3>
            <div className="flex justify-center">
              <div className="from-brand to-data-viz-3 flex h-24 w-24 cursor-pointer items-center justify-center rounded-lg bg-gradient-to-br transition-transform duration-300 hover:scale-110">
                <span className="font-medium text-white">Hover Me</span>
              </div>
            </div>
          </div>

          {/* Color Transition */}
          <div className="border-border bg-surface rounded-lg border p-6 shadow-md">
            <h3 className="text-text mb-4 text-lg font-semibold">Color Transition</h3>
            <div className="flex justify-center">
              <button className="bg-brand hover:bg-success-600 rounded-lg px-6 py-3 font-medium text-white transition-colors duration-500">
                Hover for Color Change
              </button>
            </div>
          </div>

          {/* Opacity Transition */}
          <div className="border-border bg-surface rounded-lg border p-6 shadow-md">
            <h3 className="text-text mb-4 text-lg font-semibold">Opacity Fade</h3>
            <div className="flex justify-center">
              <div className="from-error-600 to-data-viz-7 flex h-24 w-24 cursor-pointer items-center justify-center rounded-lg bg-gradient-to-br transition-opacity duration-700 hover:opacity-30">
                <span className="text-center font-medium text-white">Hover Me</span>
              </div>
            </div>
          </div>

          {/* Rotate Transition */}
          <div className="border-border bg-surface rounded-lg border p-6 shadow-md">
            <h3 className="text-text mb-4 text-lg font-semibold">Rotate Transform</h3>
            <div className="flex justify-center">
              <div className="from-success-600 to-data-viz-6 flex h-24 w-24 cursor-pointer items-center justify-center rounded-lg bg-gradient-to-br transition-transform duration-500 hover:rotate-180">
                <span className="font-medium text-white">🔄</span>
              </div>
            </div>
          </div>

          {/* Translate Transition */}
          <div className="border-border bg-surface rounded-lg border p-6 shadow-md">
            <h3 className="text-text mb-4 text-lg font-semibold">Slide Transform</h3>
            <div className="flex justify-center overflow-hidden">
              <div className="from-warning-500 to-data-viz-5 flex h-24 w-24 cursor-pointer items-center justify-center rounded-lg bg-gradient-to-br transition-transform duration-300 hover:translate-x-4">
                <span className="font-medium text-white">→</span>
              </div>
            </div>
          </div>

          {/* Shadow Transition */}
          <div className="border-border bg-surface rounded-lg border p-6 shadow-md">
            <h3 className="text-text mb-4 text-lg font-semibold">Shadow Growth</h3>
            <div className="flex justify-center">
              <div className="from-data-viz-1 to-data-viz-3 flex h-24 w-24 cursor-pointer items-center justify-center rounded-lg bg-gradient-to-br shadow-md transition-shadow duration-300 hover:shadow-2xl">
                <span className="font-medium text-white">✨</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Keyframe Animations */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-text mb-4 text-3xl font-bold">Keyframe Animations</h2>
          <p className="text-text-muted mb-8">
            Built-in CSS animations with Tailwind utility classes
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Spin Animation */}
          <div className="border-border bg-surface rounded-lg border p-6 text-center shadow-md">
            <h3 className="text-text mb-4 text-lg font-semibold">Spin</h3>
            <div className="mb-4 flex justify-center">
              <div className="border-brand h-12 w-12 animate-spin rounded-full border-4 border-t-transparent"></div>
            </div>
            <p className="text-text-muted text-sm">Loading spinner</p>
          </div>

          {/* Ping Animation */}
          <div className="border-border bg-surface rounded-lg border p-6 text-center shadow-md">
            <h3 className="text-text mb-4 text-lg font-semibold">Ping</h3>
            <div className="mb-4 flex justify-center">
              <div className="relative">
                <div className="bg-success-600 h-4 w-4 rounded-full"></div>
                <div className="bg-success-600 absolute inset-0 h-4 w-4 animate-ping rounded-full opacity-75"></div>
              </div>
            </div>
            <p className="text-text-muted text-sm">Notification dot</p>
          </div>

          {/* Pulse Animation */}
          <div className="border-border bg-surface rounded-lg border p-6 text-center shadow-md">
            <h3 className="text-text mb-4 text-lg font-semibold">Pulse</h3>
            <div className="mb-4 flex justify-center">
              <button
                onClick={() => setPulseActive(!pulseActive)}
                className={`bg-data-viz-3 h-16 w-16 rounded-lg font-medium text-white ${pulseActive ? 'animate-pulse' : ''}`}
              >
                {pulseActive ? 'ON' : 'OFF'}
              </button>
            </div>
            <p className="text-text-muted text-sm">Toggle pulse effect</p>
          </div>

          {/* Bounce Animation */}
          <div className="border-border bg-surface rounded-lg border p-6 text-center shadow-md">
            <h3 className="text-text mb-4 text-lg font-semibold">Bounce</h3>
            <div className="mb-4 flex justify-center">
              <button
                onClick={() => setBounceActive(!bounceActive)}
                className={`bg-error-600 h-12 w-12 rounded-full font-medium text-white ${bounceActive ? 'animate-bounce' : ''}`}
              >
                ⚽
              </button>
            </div>
            <p className="text-text-muted text-sm">Toggle bounce effect</p>
          </div>
        </div>
      </section>

      {/* Interactive Animations */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-text mb-4 text-3xl font-bold">Interactive Animations</h2>
          <p className="text-text-muted mb-8">
            User-triggered animations and state-based transitions
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Loading Button */}
          <div className="border-border bg-surface rounded-lg border p-8 shadow-md">
            <h3 className="text-text mb-6 text-xl font-semibold">Loading States</h3>
            <div className="space-y-4">
              <button
                onClick={triggerLoading}
                disabled={isLoading}
                className={`w-full rounded-lg px-6 py-3 font-medium transition-all duration-200 ${
                  isLoading
                    ? 'bg-border-strong cursor-not-allowed'
                    : 'bg-brand hover:bg-brand-hover hover:scale-105 active:scale-95'
                } flex items-center justify-center gap-2 text-white`}
              >
                {isLoading ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    Loading...
                  </>
                ) : (
                  'Start Loading Animation'
                )}
              </button>
            </div>
          </div>

          {/* Modal Animation */}
          <div className="border-border bg-surface rounded-lg border p-8 shadow-md">
            <h3 className="text-text mb-6 text-xl font-semibold">Modal Transitions</h3>
            <button
              onClick={() => setShowModal(true)}
              className="bg-success-600 hover:bg-success-700 w-full rounded-lg px-6 py-3 font-medium text-white transition-colors duration-200"
            >
              Open Animated Modal
            </button>
          </div>
        </div>
      </section>

      {/* Complex Animation Examples */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-text mb-4 text-3xl font-bold">Complex Animations</h2>
          <p className="text-text-muted mb-8">
            Combining multiple animation properties for sophisticated effects
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Floating Card */}
          <div className="border-border bg-surface rounded-lg border p-8 shadow-md">
            <h3 className="text-text mb-6 text-xl font-semibold">Floating Card</h3>
            <div className="flex justify-center">
              <div className="group relative">
                <div className="from-data-viz-7 via-data-viz-3 to-data-viz-1 flex h-32 w-32 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-br transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-2xl">
                  <span className="text-2xl font-bold text-white transition-transform duration-300 group-hover:scale-125">
                    ✨
                  </span>
                </div>
                <div className="from-data-viz-7 via-data-viz-3 to-data-viz-1 absolute inset-0 h-32 w-32 rounded-xl bg-gradient-to-br opacity-20 blur-xl transition-all duration-500 group-hover:opacity-40 group-hover:blur-2xl"></div>
              </div>
            </div>
          </div>

          {/* Morphing Button */}
          <div className="border-border bg-surface rounded-lg border p-8 shadow-md">
            <h3 className="text-text mb-6 text-xl font-semibold">Morphing Button</h3>
            <div className="flex justify-center">
              <button className="group from-brand to-data-viz-3 relative overflow-hidden rounded-full bg-gradient-to-r px-8 py-4 font-medium text-white transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <span className="relative z-10 transition-all duration-300 group-hover:scale-110">
                  Hover to Transform
                </span>
                <div className="from-data-viz-3 to-data-viz-7 absolute inset-0 origin-left scale-x-0 transform bg-gradient-to-r transition-transform duration-300 group-hover:scale-x-100"></div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
          <div
            className="bg-opacity-50 absolute inset-0 animate-pulse bg-black"
            onClick={() => setShowModal(false)}
          ></div>

          {/* Modal */}
          <div className="bg-surface relative w-full max-w-md transform animate-bounce rounded-xl p-8 shadow-2xl transition-all duration-300">
            <button
              onClick={() => setShowModal(false)}
              className="text-text-muted hover:text-text absolute top-4 right-4 transition-colors"
            >
              ✕
            </button>

            <div className="text-center">
              <div className="from-success-600 to-data-viz-6 mx-auto mb-4 flex h-16 w-16 animate-pulse items-center justify-center rounded-full bg-gradient-to-br">
                <span className="text-2xl text-white">🎉</span>
              </div>
              <h3 className="text-text mb-2 text-xl font-semibold">Animated Modal</h3>
              <p className="text-text-muted mb-6">
                This modal demonstrates entrance animations with bounce and backdrop effects.
              </p>
              <button
                onClick={() => setShowModal(false)}
                className="bg-brand hover:bg-brand-hover rounded-lg px-6 py-2 text-white transition-colors duration-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
