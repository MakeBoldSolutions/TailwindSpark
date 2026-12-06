import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { DEFAULT_THEME_ID, THEME_IDS, THEME_MODES } from '../types/theme';
import { THEME_PROFILES } from './themeRegistry';
import { LEGACY_THEME_STORAGE_KEY, THEME_STORAGE_KEY } from './themeStorage';

/*
 * The theme list, storage keys and runtime version are duplicated in files the type checker
 * cannot see (the pre-paint script in index.html, the service worker, theme.css) or in another
 * package. These tests fail when a copy drifts from the typed source of truth in types/theme.ts.
 * See .knowledge/entities/theme-platform/operations.md ("Adding a theme").
 */

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.resolve(currentDirectory, '../..');
const repoRoot = path.resolve(appRoot, '../..');

const read = (relativePath: string, root = appRoot): string =>
  fs.readFileSync(path.resolve(root, relativePath), 'utf8');

/**
 * Extracts a single-quoted string array assigned to `name` (e.g. `var themes = [...]`).
 *
 * @param source - Source text to search.
 * @param name - Variable name the array is assigned to.
 * @returns The quoted entries in order.
 */
const readStringArray = (source: string, name: string): string[] => {
  const match = source.match(new RegExp(`${name}\\s*=\\s*\\[(?<items>[^\\]]*)\\]`));
  expect(match, `array "${name}" not found`).not.toBeNull();
  return Array.from(match?.groups?.items.matchAll(/'([^']+)'/g) ?? [], item => item[1]);
};

/**
 * Extracts the single-quoted string value assigned to `name`.
 *
 * @param source - Source text to search.
 * @param name - Variable or property name the string is assigned to.
 * @returns The quoted value.
 */
const readString = (source: string, name: string): string => {
  const match = source.match(new RegExp(`${name}\\s*[=:]\\s*'(?<value>[^']+)'`));
  expect(match, `string "${name}" not found`).not.toBeNull();
  return match?.groups?.value ?? '';
};

const indexDocument = new DOMParser().parseFromString(read('index.html'), 'text/html');
// The pre-paint boot script is the inline script that publishes window.__TAILWINDSPARK_THEME__.
const bootScript =
  Array.from(
    indexDocument.querySelectorAll('script:not([src])'),
    script => script.textContent
  ).find(body => body.includes('__TAILWINDSPARK_THEME__')) ?? '';

describe('theme platform duplicated constants', () => {
  it('finds the pre-paint boot script in index.html', () => {
    expect(bootScript).toContain('root.dataset.theme');
  });

  it('keeps the index.html boot script theme list in sync with THEME_IDS', () => {
    expect(readStringArray(bootScript, 'var themes')).toEqual([...THEME_IDS]);
    expect(readStringArray(bootScript, 'var modes')).toEqual([...THEME_MODES]);
  });

  it('keeps the index.html boot script defaults and storage keys in sync', () => {
    expect(readString(bootScript, 'themeId')).toBe(DEFAULT_THEME_ID);
    expect(readString(bootScript, 'var storageKey')).toBe(THEME_STORAGE_KEY);
    expect(readString(bootScript, 'var legacyKey')).toBe(LEGACY_THEME_STORAGE_KEY);
  });

  it('registers exactly one profile per theme ID', () => {
    expect(THEME_PROFILES.map(profile => profile.id)).toEqual([...THEME_IDS]);
  });

  it('keeps the design-tokens contract theme list in sync with THEME_IDS', () => {
    const contract = read('packages/design-tokens/tokens/theme-contract.ts', repoRoot);
    expect(readStringArray(contract, 'requiredThemeIds')).toEqual([...THEME_IDS]);
  });

  it('defines theme.css token blocks for every theme and supported mode', () => {
    const themeCss = read('packages/design-tokens/theme.css', repoRoot);

    for (const profile of THEME_PROFILES) {
      for (const mode of profile.supportedModes) {
        expect(
          themeCss,
          `theme.css is missing html[data-theme='${profile.id}'][data-theme-mode='${mode}']`
        ).toContain(`html[data-theme='${profile.id}'][data-theme-mode='${mode}']`);
      }
    }
  });

  it('uses the same THEME_RUNTIME_VERSION in the service worker and main.tsx', () => {
    const serviceWorkerVersion = readString(read('public/sw.js'), 'const THEME_RUNTIME_VERSION');
    const mainVersion = readString(read('src/main.tsx'), 'const THEME_RUNTIME_VERSION');

    expect(serviceWorkerVersion).toBe(mainVersion);
  });
});
