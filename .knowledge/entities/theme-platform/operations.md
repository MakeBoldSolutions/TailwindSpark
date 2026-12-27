---
layer: operations
title: Theme Platform Operations
source_of_truth:
  - apps/demo-app/index.html
  - apps/demo-app/src/main.tsx
  - apps/demo-app/public/sw.js
  - apps/demo-app/src/utils/themeBoot.ts
  - apps/demo-app/src/utils/themeStorage.ts
  - apps/demo-app/src/utils/themeRuntimeCache.ts
  - apps/demo-app/src/utils/themeRegistry.ts
  - apps/demo-app/src/types/theme.ts
  - packages/design-tokens/tokens/theme-contract.ts
  - packages/design-tokens/theme.css
  - apps/demo-app/src/utils/themeConsistency.test.ts
last_verified: 2026-12-05
---

# Theme Platform Operations

How the theme platform behaves at runtime and what to change, in which places, to add a theme or roll out a theme runtime change. For the data model and token contract, see [architecture.md](architecture.md). The reasoning behind the boot and cache design is in the [theme-bootstrap-rollout](../../governance/decisions/theme-bootstrap-rollout.md) decision.

## Startup sequence

1. **Inline boot script** (`apps/demo-app/index.html`, in `<head>`, before any CSS or JS bundle loads). It reads the stored preference and sets `data-theme`, `data-theme-mode`, the `dark` class and `color-scheme` on `<html>`, so the first paint already uses the right theme. It also exposes the result as `window.__TAILWINDSPARK_THEME__`.
2. **`initializeThemeBoot()`** (`src/main.tsx` → `src/utils/themeBoot.ts`). It resolves the preference again through the typed code path (stored, then legacy migration, then system default) and re-applies it before React mounts.
3. **`ThemeProvider`** (`src/contexts/ThemeContext.tsx`). It initializes from the DOM state and writes every change back to storage and to `<html>`.

`theme.css` targets `html[data-theme='…'][data-theme-mode='…']`, and Tailwind's `dark:` variant follows the `.dark` class (`@custom-variant` in `apps/demo-app/src/index.css`). Both therefore follow the attributes set in step 1; the OS colour-scheme setting only matters when no preference is stored.

## Persisted state

| Key (localStorage)                                 | Contents                                             | Notes                                                                                          |
| -------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `tailwindspark:theme-preference`                   | JSON `{ themeId, mode, source, version, updatedAt }` | Canonical. `version` is `THEME_STORAGE_VERSION` (currently `2`).                               |
| `theme`                                            | `light` or `dark`                                    | Legacy key from the original toggle. Read once for migration, still written for compatibility. |
| `tailwindspark:force-cache-clear` (sessionStorage) | `1`                                                  | Set on a hard refresh (Ctrl/Shift/Cmd+F5) so the next load clears owned caches.                |

Invalid or unknown stored values never block startup: an unknown `themeId` falls back to the default theme, `makebold`, and a mode the theme does not support falls back to that theme's `defaultMode`.

`makebold` replaced `material` as the default in storage version 3. A saved `material` choice from an older version moves to `makebold` once, unless the record shows the visitor chose it (`source` is `stored`).

## Service worker and cache rollout

- `public/sw.js` and `src/main.tsx` each define `THEME_RUNTIME_VERSION` (currently `theme-platform-v2`). The service worker names its caches from it: `tailwindspark-`, `static-`, `runtime-` and `images-` followed by the version.
- On activate, the worker deletes any cache that is not one of its current four, claims open clients, and posts `TAILWINDSPARK_SW_VERSION`. If the page's version differs, `main.tsx` deletes every TailwindSpark-owned cache (matched by namespace prefix in `themeRuntimeCache.ts`, so unrelated caches on the origin are untouched).
- New workers are told to `SKIP_WAITING`, so a deploy takes effect on the next navigation without users clearing caches.
- Navigations are network-first (falling back to cache offline). `/data/*.json` snapshots and analytics are never cached. Hashed assets are cache-first with expiry (static 30 days, images 14 days, other runtime responses 7 days).

**When to bump `THEME_RUNTIME_VERSION`:** when a change would break if old cached assets were mixed with new ones, for example renamed tokens, changed storage shape or new boot logic. Routine content and component changes do not need it, because Vite emits content-hashed file names. Bump it to the same value in **both** `public/sw.js` and `src/main.tsx`; `themeConsistency.test.ts` fails if they differ.

## Adding a theme

A theme ID appears in five places, and only some are type-checked. `apps/demo-app/src/utils/themeConsistency.test.ts` compares every copy (plus the boot script's default theme and storage keys) against `THEME_IDS`, so `npm run test` fails if one is missed. Update all of them in one change:

1. `apps/demo-app/src/types/theme.ts`: add the ID to `THEME_IDS`.
2. `apps/demo-app/src/utils/themeRegistry.ts`: add a `ThemeProfile` (label, description, `defaultMode`, `supportedModes`, metadata).
3. `packages/design-tokens/theme.css`: add `html[data-theme='<id>'][data-theme-mode='light']` (and `dark` if supported) blocks that define every token group the contract requires.
4. `packages/design-tokens/tokens/theme-contract.ts`: add the ID to `requiredThemeIds`.
5. `apps/demo-app/index.html`: add the ID to the boot script's `themes` array. Not type-checked, but covered by the consistency test. If it were missed, a user who saved the new theme gets a first paint in `makebold` (or their legacy mode) until the main bundle runs `initializeThemeBoot()` and corrects it: the wrong-theme flash this boot script exists to prevent.

Then run `npm run test` (the theme matrix tests in page tests cover rendering under each theme) and check the theme in the browser in both modes.

## Troubleshooting

- **Wrong theme flashes on load:** the boot script in `index.html` rejected the stored value. Check that the theme ID is in its `themes` array and that the stored JSON is valid.
- **Users see old styling after a deploy:** confirm the service worker activated (DevTools → Application → Service Workers). If a theme runtime change shipped without a `THEME_RUNTIME_VERSION` bump, bump it in both files and redeploy.
- **Reset a browser to defaults:** remove the two localStorage keys above (or call `clearThemePreference()`), then hard refresh.
