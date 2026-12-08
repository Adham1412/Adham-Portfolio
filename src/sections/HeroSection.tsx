import { ArrowRight, AudioLines } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroSignature } from '../components/HeroSignature';
import { useProjectTour } from '../hooks/useProjectTour';
import { useI18n } from '../i18n';

export function HeroSection() {
  const { t } = useI18n();
  const { startTour } = useProjectTour();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-3.5 pb-7 sm:pt-8 sm:pb-12 lg:py-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-9 items-center">
        {/* Left: Typographic Identity & Primary Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col gap-4 sm:gap-6"
        >
          <div className="space-y-2.5 sm:space-y-4">
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11px] sm:text-sm font-bold text-[var(--accent)] tracking-wide"
            >
              {t.hero.label}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[1.42rem] leading-[1.16] sm:text-[2.35rem] md:text-[2.7rem] lg:text-[2.8rem] xl:text-[3.1rem] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] [text-wrap:balance]"
            >
              {t.hero.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl text-[13px] sm:text-[17px] font-medium leading-relaxed text-[var(--text-secondary)]"
            >
              {t.hero.description}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3.5 sm:space-y-5"
          >
            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-lg sm:rounded-xl bg-[var(--accent)] px-3.5 py-2 min-h-[36px] sm:px-5 sm:py-3 sm:min-h-[44px] text-xs sm:text-sm font-bold text-[var(--accent-fg)] transition-colors duration-150 hover:bg-[var(--accent-hover)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.hero.ctaProjects}</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => startTour(0)}
                aria-label={t.tour.agentAriaLabel}
                className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-lg sm:rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 min-h-[36px] sm:px-5 sm:py-3 sm:min-h-[44px] text-xs sm:text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--bg-elevated)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <AudioLines className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent)] transition-transform duration-150 group-hover:scale-110" />
                <span>{t.hero.ctaConnect}</span>
              </motion.button>
            </div>

            {/* Clean unboxed location & identity metadata */}
            <p className="text-[11px] sm:text-sm font-medium text-[var(--text-secondary)] pt-2 sm:pt-3 border-t border-[var(--border-hairline)]">
              <span className="font-bold text-[var(--text-primary)]">Adham Ochilov</span>
              <span aria-hidden="true" className="mx-1.5 sm:mx-2 text-[var(--text-muted)]">·</span>
              <span>{t.hero.locationLine}</span>
            </p>
          </motion.div>
        </motion.div>

        {/* Right: Editorial Author Portrait & Workspace Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <HeroSignature />
        </motion.div>
      </div>
    </section>
  );
}
