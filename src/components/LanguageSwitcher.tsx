import { motion } from 'motion/react';
import { useI18n } from '../i18n';
import type { Language } from '../i18n/types';

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'uz', label: 'UZ' },
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
];

interface LanguageSwitcherProps {
  idPrefix: string;
}

export function LanguageSwitcher({ idPrefix }: LanguageSwitcherProps) {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.a11y.languageSelector}
      className="inline-flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5 shrink-0"
    >
      {LANGUAGES.map((item) => {
        const isActive = lang === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLang(item.code)}
            aria-pressed={isActive}
            className={`relative px-1.5 sm:px-2.5 py-1 sm:py-1.5 min-h-[28px] min-w-[28px] sm:min-h-[32px] sm:min-w-[32px] text-[10px] sm:text-xs font-semibold tracking-wide rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              isActive
                ? 'text-[var(--bg-canvas)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={`${idPrefix}-lang-pill`}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-md bg-[var(--text-primary)]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
