import { Moon, Sun } from 'lucide-react';
import { useApp, type Mode } from './AppContext';

export function ThemeToggle() {
  const { mode, setMode } = useApp();
  const next: Record<Mode, Mode> = { auto: 'light', light: 'dark', dark: 'auto' };
  const isDark = mode === 'dark' || (mode === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const Icon = isDark ? Moon : Sun;

  return (
    <button
      className="icon-btn"
      onClick={() => setMode(next[mode])}
      aria-label={`Theme: ${mode}. Tap to change`}
      title={`Theme: ${mode}`}
    >
      <Icon size={20} />
    </button>
  );
}
