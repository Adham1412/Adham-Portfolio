import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PERSONAL_CONFIG } from '../data/personal';
import { useI18n } from '../i18n';

type FocusMode = 'ai' | 'automation' | 'products';

const MODE_ORDER: FocusMode[] = ['ai', 'automation', 'products'];

export function HeroSignature() {
  const { t } = useI18n();
  const [mode, setMode] = useState<FocusMode>('ai');
  const [imgFailed, setImgFailed] = useState(false);

  const activeInfo = t.hero.signature.modes[mode];

  return (
    <div className="relative flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 sm:p-5 lg:h-full overflow-hidden shadow-sm dark:shadow-none">
      {/* Top row: Workspace label and interactive mode switcher */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-2.5 sm:pb-3.5">
        <span className="text-[11px] sm:text-xs font-medium text-[var(--text-secondary)] tracking-wide">
          {t.hero.signature.workspaceTag}
        </span>

        <div
          role="tablist"
          aria-label={t.hero.signature.workspaceTag}
          className="inline-flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-preview)] p-0.5"
        >
          {MODE_ORDER.map((item) => {
            const isActive = mode === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setMode(item)}
                className={`relative px-2 sm:px-2.5 py-1 sm:py-1.5 min-h-[28px] sm:min-h-[32px] text-[10px] sm:text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="hero-mode-active"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-hairline)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{t.hero.signature.modes[item].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile: compact row; Tablet & Desktop (sm+): uncropped 3:4 portrait beside editorial text */}
      <div className="relative z-10 flex flex-row sm:items-stretch items-center gap-3 sm:gap-5">
        <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#0A0B0F] w-24 h-28 sm:w-44 md:w-52 lg:w-44 xl:w-48 sm:h-auto sm:aspect-[3/4] shrink-0">
          {!imgFailed ? (
            <motion.img
              src={PERSONAL_CONFIG.portraitUrl}
              alt={t.a11y.authorPhotoAlt}
              onError={() => setImgFailed(true)}
              initial={{ scale: 1.02, opacity: 0.92 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full object-cover object-[50%_22%] sm:object-[50%_20%] grayscale contrast-[1.05]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#11141B] text-xl sm:text-3xl font-extrabold text-[#F5F6FA]">
              A<span className="text-[#8B7CFF]">.</span>
            </div>
          )}
        </div>

        {/* Author meta + quote (beside portrait across mobile, tablet & desktop) */}
        <div className="min-w-0 flex-1 flex flex-col justify-between gap-1.5 sm:gap-3">
          <div className="space-y-1.5 sm:space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs sm:border-b sm:border-[var(--border-hairline)] sm:pb-2">
              <span className="font-semibold text-[var(--text-primary)] truncate">
                {PERSONAL_CONFIG.fullName}
              </span>
              <span className="font-mono-code text-[10px] sm:text-[11px] font-medium text-[var(--accent)] shrink-0">
                ADHAM.
              </span>
            </div>

            <p className="text-xs sm:text-[15px] lg:text-[14px] xl:text-[15px] leading-snug sm:leading-relaxed text-[var(--text-primary)] font-medium">
              “{t.hero.philosophy}”
            </p>
          </div>

          {/* Tablet & Desktop mode readout inside the main editorial column */}
          <div className="hidden sm:block pt-2 border-t border-[var(--border-hairline)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-1 text-xs text-[var(--text-secondary)]"
              >
                <span>{activeInfo.caption}</span>
                <span className="font-mono-code text-[11px] font-medium text-[var(--accent)]">
                  {activeInfo.focus}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile-only bottom mode readout strip */}
      <div className="sm:hidden relative z-10 pt-2.5 mt-2.5 border-t border-[var(--border-hairline)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-[var(--text-secondary)]"
          >
            <span className="truncate max-w-full">{activeInfo.caption}</span>
            <span className="font-mono-code text-[10px] font-medium text-[var(--accent)]">
              {activeInfo.focus}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
