import { Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme, type Theme } from '../hooks/useTheme';
import { useI18n } from '../i18n';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { t } = useI18n();

  const options: { id: Theme; label: string; icon: typeof Moon }[] = [
    { id: 'glass', label: t.a11y.themeGlass, icon: Moon },
    { id: 'light', label: t.a11y.themeLight, icon: Sun },
  ];

  return (
    <div
      role="group"
      aria-label={t.a11y.themeSelector}
      className="inline-flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5 shrink-0"
    >
      {options.map((opt) => {
        const Icon = opt.icon;
        const isActive = theme === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setTheme(opt.id)}
            aria-label={opt.label}
            aria-pressed={isActive}
            title={opt.label}
            className={`relative flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-md transition-colors duration-150 cursor-pointer shrink-0 ${
              isActive
                ? 'text-[var(--bg-canvas)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="theme-active-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-md bg-[var(--text-primary)]"
                aria-hidden="true"
              />
            )}
            <Icon className="relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2} />
          </button>
        );
      })}
    </div>
  );
}
