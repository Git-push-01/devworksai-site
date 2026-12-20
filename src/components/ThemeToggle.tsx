import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'light' | 'dark';

// <html data-theme> (set before first paint by index.html) is the single source of truth,
// so every toggle on the page stays in sync.
const root = document.documentElement;

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

const getTheme = (): Theme => (root.dataset.theme === 'dark' ? 'dark' : 'light');

function syncThemeColor() {
  const paper = getComputedStyle(root).getPropertyValue('--paper').trim();
  if (paper) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', paper);
}
syncThemeColor(); // a saved dark theme was applied before paint; match the browser chrome to it

function setTheme(theme: Theme) {
  root.dataset.theme = theme;
  syncThemeColor();
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage blocked: the choice just won't persist.
  }
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme);
  const next: Theme = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      className="grid size-10 place-items-center text-ink-2 transition-colors hover:text-ink"
      aria-label={`Switch to ${next} mode`}
      onClick={() => setTheme(next)}
    >
      {theme === 'dark' ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  );
}
