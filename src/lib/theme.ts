// Appearance preferences. Two independent axes — colour theme and text size —
// stored on <html> as data-theme / data-text and persisted to localStorage.
// A tiny inline script in app.html applies them before first paint (no flash);
// this module is what the in-page controls use to change them live.

export const THEME_KEY = 'darkade-theme';
export const TEXT_KEY = 'darkade-text';

export type ThemeId = 'default' | 'high-contrast' | 'light' | 'colorblind';
export type TextId = 'normal' | 'large';

export const THEMES: { id: ThemeId; label: string }[] = [
  { id: 'default', label: 'Dark' },
  { id: 'high-contrast', label: 'High contrast' },
  { id: 'light', label: 'Light' },
  { id: 'colorblind', label: 'Colour-blind friendly' }
];

export const TEXT_SIZES: { id: TextId; label: string }[] = [
  { id: 'normal', label: 'Normal' },
  { id: 'large', label: 'Large' }
];

export function applyTheme(value: string) {
  const el = document.documentElement;
  if (value && value !== 'default') el.dataset.theme = value;
  else delete el.dataset.theme;
  try {
    localStorage.setItem(THEME_KEY, value);
  } catch {
    /* private mode / storage disabled — preference just won't persist */
  }
}

export function applyTextSize(value: string) {
  const el = document.documentElement;
  if (value && value !== 'normal') el.dataset.text = value;
  else delete el.dataset.text;
  try {
    localStorage.setItem(TEXT_KEY, value);
  } catch {
    /* ignore */
  }
}

export function currentTheme(): string {
  return document.documentElement.dataset.theme || 'default';
}

export function currentTextSize(): string {
  return document.documentElement.dataset.text || 'normal';
}
