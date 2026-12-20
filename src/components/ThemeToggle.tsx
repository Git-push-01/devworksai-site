import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'light' | 'dark';

// <html data-theme> (set before first paint by index.html) is the single source of truth,
// so every toggle on the page stays in sync.
const getRoot = () => (typeof document === 'undefined' ? null : document.documentElement);

function subscribe(onChange: () => void) {
  const root = getRoot();
  if (!root) return () => {};
  const observer = new MutationObserver(onChange);
  observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

const getTheme = (): Theme => (getRoot()?.dataset.theme === 'dark' ? 'dark' : 'light');
const getServerTheme = (): Theme => 'light';

function syncThemeColor() {
  const root = getRoot();
  if (!root) return;
  const paper = getComputedStyle(root).getPropertyValue('--paper').trim();
  if (paper) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', paper);
}
syncThemeColor();

function setTheme(theme: Theme) {
  const root = getRoot();
  if (!root) return;
  root.dataset.theme = theme;
  syncThemeColor();
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage blocked: the choice just won't persist.
  }
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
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
