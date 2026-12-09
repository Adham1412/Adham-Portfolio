import { AudioLines, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useProjectTour } from '../hooks/useProjectTour';
import { useI18n } from '../i18n';

export function ProjectTourAgent() {
  const { t } = useI18n();
  const { phase, currentStep, startTour, stopTour } = useProjectTour();

  const travelingLabel =
    currentStep.kind === 'intro'
      ? t.tour.introJumpLabel
      : currentStep.kind === 'closing'
        ? t.tour.closingJumpLabel
        : currentStep.project.title;

  return (
    <div className="fixed right-4 bottom-[70px] md:bottom-6 md:right-6 z-40 pointer-events-none">
      <AnimatePresence mode="wait">
        {phase === 'idle' && (
          <motion.div
            key="agent-idle"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto relative flex items-center"
          >
            {/* Outer subtle breathing halo */}
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.34, 1], opacity: [0.42, 0, 0.42] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -inset-1 rounded-full bg-[var(--accent)]/35 blur-[2px] will-change-transform"
            />

            {/* Floating kinetic AI Agent trigger button */}
            <motion.button
              type="button"
              onClick={() => startTour(0)}
              aria-label={t.tour.agentAriaLabel}
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="group relative flex items-center gap-2.5 rounded-full p-1.5 pr-4 min-h-[48px] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-lg backdrop-blur-md cursor-pointer overflow-hidden will-change-transform"
            >
              {/* Rotating orbital cosmic ring around the orb core */}
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full shrink-0">
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full opacity-90 will-change-transform"
                  style={{
                    background:
                      'conic-gradient(from 0deg, var(--accent), rgba(196,181,253,0.95), transparent 55%, var(--accent))',
                  }}
                />
                <span className="relative z-10 flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[var(--bg-canvas)] text-[var(--accent)]">
                  <AudioLines className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                </span>
              </span>

              <span className="flex items-center gap-2 whitespace-nowrap">
                <span className="text-xs sm:text-sm font-bold tracking-tight">
                  {t.tour.agentButtonLabel}
                </span>
                {/* Subtle kinetic mini-wave */}
                <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
                  <motion.span
                    animate={{ scaleY: [0.45, 1, 0.5] }}
                    transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-[2px] h-full origin-bottom rounded-full bg-[var(--accent)]"
                  />
                  <motion.span
                    animate={{ scaleY: [0.95, 0.4, 0.95] }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut', delay: 0.15 }}
                    className="w-[2px] h-full origin-bottom rounded-full bg-[var(--accent)]"
                  />
                  <motion.span
                    animate={{ scaleY: [0.55, 0.95, 0.45] }}
                    transition={{ duration: 0.85, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                    className="w-[2px] h-full origin-bottom rounded-full bg-[var(--accent)]"
                  />
                </span>
              </span>
            </motion.button>
          </motion.div>
        )}

        {phase === 'traveling' && (
          <motion.div
            key="agent-traveling"
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 10 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[var(--accent)] bg-[var(--bg-surface)] px-3 py-2 min-h-[46px] shadow-xl backdrop-blur-md max-w-[84vw] sm:max-w-xs"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-fg)] shrink-0">
              <AudioLines className="w-3.5 h-3.5 animate-pulse" />
            </span>

            <div className="min-w-0 pr-1">
              <p className="text-[10px] font-semibold text-[var(--accent)] leading-none">
                {t.tour.movingTo}
              </p>
              <p className="text-xs font-bold text-[var(--text-primary)] truncate mt-0.5">
                {currentStep.index}. {travelingLabel}
              </p>
            </div>

            <button
              type="button"
              onClick={stopTour}
              aria-label={t.tour.closeTour}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
