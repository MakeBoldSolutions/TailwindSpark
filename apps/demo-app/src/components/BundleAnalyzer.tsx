import React, { useEffect, useState } from 'react';

/**
 * Bundle information data structure.
 */
interface BundleInfo {
  /**
   * Total JavaScript size in kilobytes.
   */
  jsSize: number;
  /**
   * Total CSS size in kilobytes.
   */
  cssSize: number;
  /**
   * Combined total size in kilobytes.
   */
  totalSize: number;
  /**
   * List of loaded resource chunks.
   */
  chunks: Array<{
    /**
     * Resource filename.
     */
    name: string;
    /**
     * Resource size in kilobytes.
     */
    size: number;
    /**
     * Resource type (JavaScript or CSS).
     */
    type: 'js' | 'css';
  }>;
}

/**
 * Development-only bundle analyzer component
 * Shows real-time bundle information during development
 *
 * @returns Bundle analyzer component
 */
export const BundleAnalyzer: React.FC = () => {
  const [bundleInfo, setBundleInfo] = useState<BundleInfo | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const openBundleReport = (): void => {
    const reportWindow = window.open(
      '/reports/bundle-analysis.html',
      '_blank',
      'noopener,noreferrer'
    );
    if (reportWindow) {
      reportWindow.opener = null;
    }
  };

  useEffect(() => {
    // Only show in development
    if (process.env.NODE_ENV !== 'development') {
      return;
    }

    const analyzeBundleInfo = () => {
      const jsChunks: Array<{ name: string; size: number; type: 'js' | 'css' }> = [];
      const cssChunks: Array<{ name: string; size: number; type: 'js' | 'css' }> = [];

      // Analyze loaded scripts
      document.querySelectorAll('script[src]').forEach(script => {
        const src = (script as HTMLScriptElement).src;
        if (src.includes('/assets/') || src.includes('/src/')) {
          jsChunks.push({
            name: src.split('/').pop() || 'unknown',
            size: 0, // Size estimation would require additional API
            type: 'js',
          });
        }
      });

      // Analyze loaded stylesheets
      document.querySelectorAll('link[rel="stylesheet"]').forEach(link => {
        const href = (link as HTMLLinkElement).href;
        if (href.includes('/assets/') || href.includes('/src/')) {
          cssChunks.push({
            name: href.split('/').pop() || 'unknown',
            size: 0, // Size estimation would require additional API
            type: 'css',
          });
        }
      });

      const allChunks = [...jsChunks, ...cssChunks];

      setBundleInfo({
        jsSize: jsChunks.length * 100, // Rough estimate
        cssSize: cssChunks.length * 50, // Rough estimate
        totalSize: allChunks.length * 75, // Rough estimate
        chunks: allChunks,
      });
    };

    // Initial analysis
    analyzeBundleInfo();

    // Re-analyze when new resources are loaded
    const observer = new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        if (mutation.type === 'childList') {
          const addedNodes = Array.from(mutation.addedNodes);
          const hasNewResources = addedNodes.some(
            node =>
              node.nodeType === Node.ELEMENT_NODE &&
              ((node as Element).tagName === 'SCRIPT' || (node as Element).tagName === 'LINK')
          );

          if (hasNewResources) {
            setTimeout(analyzeBundleInfo, 100);
          }
        }
      });
    });

    observer.observe(document.head, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  // Don't render in production
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  if (!bundleInfo) {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-20 z-40">
      {/* Toggle Button */}
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="bg-brand hover:bg-brand-hover focus:ring-focus-ring mb-2 rounded-full p-3 text-white shadow-lg transition-all focus:ring-2 focus:ring-offset-2 focus:outline-none"
        aria-label={isVisible ? 'Hide bundle analyzer' : 'Show bundle analyzer'}
        title="Bundle Analyzer"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      </button>

      {/* Bundle Info Panel */}
      {isVisible && (
        <div className="border-border bg-surface min-w-80 rounded-lg border p-4 shadow-lg">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-text text-sm font-semibold">Bundle Analyzer</h3>
            <span className="bg-brand/10 text-brand rounded-full px-2 py-1 text-xs font-medium">
              DEV
            </span>
          </div>

          {/* Bundle Summary */}
          <div className="mb-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-text-muted">JavaScript:</span>
              <span className="text-data-viz-1 font-mono">{bundleInfo.jsSize}KB</span>
            </div>

            <div className="flex justify-between">
              <span className="text-text-muted">CSS:</span>
              <span className="text-data-viz-2 font-mono">{bundleInfo.cssSize}KB</span>
            </div>

            <div className="border-border border-t pt-2">
              <div className="flex justify-between font-medium">
                <span className="text-text">Total:</span>
                <span className="text-brand font-mono">{bundleInfo.totalSize}KB</span>
              </div>
            </div>
          </div>

          {/* Chunk List */}
          <div>
            <h4 className="text-text mb-2 text-xs font-medium">
              Loaded Resources ({bundleInfo.chunks.length})
            </h4>

            <div className="max-h-40 space-y-1 overflow-y-auto text-xs">
              {bundleInfo.chunks.map((chunk, index) => (
                <div
                  key={index}
                  className="bg-surface-alt flex items-center justify-between rounded px-2 py-1"
                >
                  <span className="text-text truncate">{chunk.name}</span>
                  <span
                    className={`font-mono ${
                      chunk.type === 'js' ? 'text-data-viz-1' : 'text-data-viz-2'
                    }`}
                  >
                    {chunk.type.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="border-border mt-3 border-t pt-3">
            <div className="flex space-x-2 text-xs">
              <button
                onClick={openBundleReport}
                className="bg-brand hover:bg-brand-hover focus:ring-focus-ring rounded px-2 py-1 text-white focus:ring-2 focus:outline-none"
              >
                View Report
              </button>

              <button
                onClick={() => {
                  console.warn('Bundle Info:', bundleInfo);
                }}
                className="bg-surface-alt text-text hover:bg-surface-alt/80 focus:ring-focus-ring rounded px-2 py-1 focus:ring-2 focus:outline-none"
              >
                Log Info
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
