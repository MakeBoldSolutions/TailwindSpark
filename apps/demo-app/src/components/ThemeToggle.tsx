import { Moon, Sun } from 'lucide-react';
import React from 'react';
import type { ThemeId, ThemeMode, ThemeProfile } from '../types/theme';

/**
 * Theme toggle button properties.
 */
interface ThemeToggleProps {
  /** Current theme identifier. */
  themeId: ThemeId;
  /** Current light or dark mode. */
  mode: ThemeMode;
  /** Available theme options. */
  themes: readonly ThemeProfile[];
  /** Callback for changing the active named theme. */
  onThemeChange: (themeId: ThemeId) => void;
  /** Callback to toggle the active light or dark mode. */
  onModeToggle: () => void;
}

/**
 * Theme control for switching both the named theme and the active mode.
 *
 * @param root0 - Component props
 * @param root0.themeId - Current named theme identifier
 * @param root0.mode - Current light or dark mode
 * @param root0.themes - Available theme options
 * @param root0.onThemeChange - Theme change callback
 * @param root0.onModeToggle - Theme mode toggle callback
 * @returns Theme selector and mode toggle controls
 *
 * @example
 * ```tsx
 * <ThemeToggle
 *   themeId={themeId}
 *   mode={mode}
 *   themes={themes}
 *   onThemeChange={setTheme}
 *   onModeToggle={toggleTheme}
 * />
 * ```
 */
export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  themeId,
  mode,
  themes,
  onThemeChange,
  onModeToggle,
}) => {
  const selectId = React.useId();

  return (
    <div className="border-border bg-surface-alt/80 flex items-center gap-2 rounded-xl border p-1.5 shadow-sm backdrop-blur-sm">
      <label htmlFor={selectId} className="sr-only">
        Select theme
      </label>
      <select
        id={selectId}
        value={themeId}
        onChange={event => onThemeChange(event.target.value as ThemeId)}
        className="border-border bg-surface text-text focus:border-focus-ring focus:ring-focus-ring/30 min-w-32 rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus:ring-2 focus:outline-none"
        aria-label="Select theme"
      >
        {themes.map(theme => (
          <option key={theme.id} value={theme.id}>
            {theme.label}
          </option>
        ))}
      </select>

      <button
        onClick={onModeToggle}
        className="bg-surface hover:bg-border rounded-lg p-2 transition-colors"
        aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        type="button"
      >
        {mode === 'dark' ? (
          <Sun className="text-text-muted h-5 w-5" />
        ) : (
          <Moon className="text-text-muted h-5 w-5" />
        )}
      </button>
    </div>
  );
};
