import { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, ExternalLink, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PERSONAL_CONFIG } from '../data/personal';
import { INTRO_VOICE_AUDIO } from '../data/projectTourAudio';
import { useProjectTour, type TourStage } from '../hooks/useProjectTour';
import { useI18n } from '../i18n';
import { LiveSubtitleText } from './LiveSubtitleText';
import { TourDock } from './TourDock';

export function IntroTourModal() {
  const { t } = useI18n();
  const tour = useProjectTour();

  const mediaRef = useRef<HTMLDivElement | null>(null);
  const overviewRef = useRef<HTMLDivElement | null>(null);
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const linksRef = useRef<HTMLDivElement | null>(null);

  const isOpen = tour.phase === 'presenting' && tour.currentStep.kind === 'intro';

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') tour.stopTour();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, tour.stopTour]);

  useEffect(() => {
    if (!isOpen) return;

    const targetMap: Record<TourStage, HTMLDivElement | null> = {
      media: mediaRef.current,
      overview: tour.showSubtitles ? null : overviewRef.current,
      details: detailsRef.current,
      links: linksRef.current,
    };

    const target = targetMap[tour.stage];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [isOpen, tour.stage, tour.showSubtitles]);

  const totalHighlights = t.about.capabilities.length + t.about.helpItems.length;
  let activeHighlightIdx = -1;
  if (isOpen && tour.stage === 'details' && totalHighlights > 0) {
    const start = INTRO_VOICE_AUDIO.stageTiming.detailsStart;
    const span = Math.max(1, INTRO_VOICE_AUDIO.stageTiming.linksStart - start);
    const ratio = Math.max(0, Math.min(0.999, (tour.currentTime - start) / span));
    activeHighlightIdx = Math.floor(ratio * totalHighlights);
  }

  const nextCue = useMemo(() => {
    if (!tour.activeCue) return null;
    const idx = INTRO_VOICE_AUDIO.cues.findIndex(
      (c) => c.startSec === tour.activeCue?.startSec
    );
    if (idx >= 0 && idx + 1 < INTRO_VOICE_AUDIO.cues.length) {
      return INTRO_VOICE_AUDIO.cues[idx + 1];
    }
    return null;
  }, [tour.activeCue]);

  const stageLabelMap: Record<TourStage, string> = {
    media: t.tour.introStageIdentity,
    overview: t.tour.introStageVibeCoding,
    details: t.tour.introStageCapabilities,
    links: t.tour.introStageTransition,
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-6"
          onClick={tour.stopTour}
          role="dialog"
          aria-modal="true"
          aria-labelledby="intro-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-2xl max-h-[92dvh] flex flex-col overflow-hidden rounded-t-3xl sm:rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl"
          >
            {/* Pinned Compact Header with Always-Visible Close Button */}
            <div className="shrink-0 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 pt-2 pb-3 sm:px-6 sm:py-4">
              <div className="sm:hidden pb-2 flex justify-center" aria-hidden="true">
                <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs text-[var(--text-secondary)]">
                    <span className="font-mono-code text-[var(--accent)]">00</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.tour.introBadge}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[var(--text-primary)] font-medium">
                      {t.about.facts.experienceValue}
                    </span>
                  </div>
                  <h3
                    id="intro-modal-title"
                    className="text-lg sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] truncate"
                  >
                    {t.tour.introTitle}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={tour.stopTour}
                  aria-label={t.a11y.closeModal}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Pinned Non-Scrolling Live Subtitles Dock (always visible, never overlaps content below) */}
            {tour.showSubtitles && tour.activeCue && (
              <div
                aria-live="polite"
                className={`shrink-0 border-b px-4 py-2.5 sm:px-6 sm:py-3 transition-colors duration-200 ${
                  tour.stage === 'overview'
                    ? 'border-[var(--accent)] bg-[var(--bg-elevated)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)]/85'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                  <span className="font-semibold tracking-wide text-[var(--text-secondary)]">
                    {t.projects.details.overview}
                  </span>
                  <span className="font-medium text-[var(--accent)]">
                    {t.tour.liveExplanation}
                  </span>
                </div>

                <LiveSubtitleText
                  cueKeyPrefix="intro"
                  activeCue={tour.activeCue}
                  nextCue={nextCue}
                  currentTime={tour.currentTime}
                />
              </div>
            )}

            {/* Scrollable Intro Parts */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">

              {/* Part 1: Identity, 4 Years Experience & Vibe Coding Profile */}
              <div
                ref={mediaRef}
                className={`rounded-xl border bg-[var(--bg-elevated)] p-4 sm:p-5 transition-all duration-300 ${
                  tour.stage === 'media'
                    ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]/45 shadow-sm'
                    : 'border-[var(--border-hairline)]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <span className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl overflow-hidden border border-[var(--border-hairline)] shrink-0">
                    <img
                      src={PERSONAL_CONFIG.portraitUrl}
                      alt={t.a11y.authorPhotoAlt}
                      width={80}
                      height={80}
                      className="h-full w-full object-cover object-[50%_54%] scale-[1.3] origin-[50%_52%] grayscale"
                    />
                  </span>

                  <div className="min-w-0 space-y-2 flex-1">
                    <div>
                      <p className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                        {PERSONAL_CONFIG.fullName}
                      </p>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                        {t.hero.locationLine}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 pt-2 border-t border-[var(--border-hairline)] text-xs">
                      <div>
                        <span className="block text-[11px] text-[var(--text-muted)]">
                          {t.about.facts.experienceLabel}
                        </span>
                        <span className="font-semibold text-[var(--accent)]">
                          {t.about.facts.experienceValue}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[11px] text-[var(--text-muted)]">
                          {t.about.facts.focusLabel}
                        </span>
                        <span className="font-semibold text-[var(--text-primary)]">
                          {t.about.facts.focusValue}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Part 2: Static Bio (shown when live captions are toggled off) */}
              {!(tour.showSubtitles && tour.activeCue) && (
                <div
                  ref={overviewRef}
                  className={`space-y-2 rounded-xl border p-3.5 sm:p-4 transition-all duration-300 ${
                    tour.stage === 'overview'
                      ? 'border-[var(--accent)]/80 bg-[var(--bg-elevated)]/55'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)]/30'
                  }`}
                >
                  <h4 className="text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
                    {t.projects.details.overview}
                  </h4>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-primary)]">
                    {t.about.bio}
                  </p>
                </div>
              )}

              {/* Part 3: Capabilities & How I Can Help */}
              <div
                ref={detailsRef}
                className={`rounded-xl border p-3 transition-all duration-300 ${
                  tour.stage === 'details'
                    ? 'border-[var(--accent)]/80 bg-[var(--bg-elevated)]/55 ring-1 ring-[var(--accent)]/35'
                    : 'border-transparent'
                }`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--border-hairline)]">
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-[var(--accent)]">
                      {t.about.capabilitiesTitle}
                    </h4>
                    <ul className="space-y-1.5 text-sm text-[var(--text-primary)]">
                      {t.about.capabilities.map((item, idx) => {
                        const isHighlighted = activeHighlightIdx === idx;
                        return (
                          <li
                            key={item}
                            className={`flex items-start gap-2 rounded-md px-1.5 py-0.5 transition-colors duration-200 ${
                              isHighlighted
                                ? 'bg-[var(--accent)]/15 text-[var(--text-primary)] font-semibold'
                                : ''
                            }`}
                          >
                            <span aria-hidden="true" className="text-[var(--accent)] mt-0.5">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-[var(--text-secondary)]">
                      {t.about.helpTitle}
                    </h4>
                    <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                      {t.about.helpItems.map((item, idx) => {
                        const offset = t.about.capabilities.length;
                        const isHighlighted = activeHighlightIdx === offset + idx;
                        return (
                          <li
                            key={item}
                            className={`flex items-start gap-2 rounded-md px-1.5 py-0.5 transition-colors duration-200 ${
                              isHighlighted
                                ? 'bg-[var(--accent)]/15 text-[var(--text-primary)] font-semibold'
                                : ''
                            }`}
                          >
                            <span aria-hidden="true" className="text-[var(--text-muted)] mt-0.5">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Part 4: Transition to Projects & Direct Contact */}
              <div
                ref={linksRef}
                className={`pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3 rounded-xl p-3 transition-all duration-300 ${
                  tour.stage === 'links'
                    ? 'ring-2 ring-[var(--accent)]/80 bg-[var(--bg-elevated)]/55'
                    : ''
                }`}
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => tour.jumpToStep(1)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
                  >
                    <span>{t.hero.ctaProjects}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={PERSONAL_CONFIG.contact.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 min-h-[44px] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
                  >
                    <Send className="w-4 h-4 text-[var(--accent)]" />
                    <span>Telegram</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  </a>
                </div>
              </div>
            </div>

            <TourDock stepBadge="00/09" stageLabel={stageLabelMap[tour.stage]} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
