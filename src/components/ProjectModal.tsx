import { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, Github, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProjectItem } from '../data/projects';
import { useProjectTour, type TourStage } from '../hooks/useProjectTour';
import { useI18n } from '../i18n';
import { LiveSubtitleText } from './LiveSubtitleText';
import { ProjectPreview } from './ProjectPreview';
import { TelegramQrCard } from './TelegramQrCard';
import { TourDock } from './TourDock';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t } = useI18n();
  const tour = useProjectTour();

  const mediaRef = useRef<HTMLDivElement | null>(null);
  const overviewRef = useRef<HTMLDivElement | null>(null);
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const linksRef = useRef<HTMLDivElement | null>(null);

  const isTourControlling =
    Boolean(project) &&
    tour.phase === 'presenting' &&
    tour.currentProject?.id === project?.id;

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  // Smoothly scroll inside the modal to the exact project part currently being narrated
  useEffect(() => {
    if (!isTourControlling) return;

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
  }, [isTourControlling, tour.stage, tour.showSubtitles, project?.id]);

  // Exact audio-timestamped slide selection for multi-screenshot projects
  const audioMeta =
    project && tour.currentStep.kind === 'project' && tour.currentStep.id === project.id
      ? tour.currentStep.track
      : null;
  const screenshotCount = project?.screenshots?.length ?? (project?.screenshotUrl ? 1 : 0);
  let forcedSlideIndex: number | undefined;
  if (isTourControlling && audioMeta && screenshotCount > 1 && audioMeta.stageTiming.slideCueTimes) {
    const times = audioMeta.stageTiming.slideCueTimes;
    let slideIdx = 0;
    for (let i = 0; i < times.length; i++) {
      if (tour.currentTime >= times[i]) {
        slideIdx = i;
      }
    }
    forcedSlideIndex = Math.min(screenshotCount - 1, slideIdx);
  }

  // Exact timestamp-driven feature highlight cursor during the 'details' stage
  const activeStage = isTourControlling ? tour.stage : null;
  const highlightsCount = project
    ? project.hasImplementedVsPlanned && t.projects.items[project.id].implemented
      ? (t.projects.items[project.id].implemented?.length ?? 0) +
        (t.projects.items[project.id].planned?.length ?? 0)
      : t.projects.items[project.id].highlights.length
    : 0;

  let activeFeatureIdx = -1;
  if (isTourControlling && activeStage === 'details' && audioMeta && highlightsCount > 0) {
    const start = audioMeta.stageTiming.detailsStart;
    const span = Math.max(1, audioMeta.stageTiming.linksStart - start);
    const ratio = Math.max(0, Math.min(0.999, (tour.currentTime - start) / span));
    activeFeatureIdx = Math.floor(ratio * highlightsCount);
  }

  const nextCue = useMemo(() => {
    if (!audioMeta || !tour.activeCue) return null;
    const idx = audioMeta.cues.findIndex((c) => c.startSec === tour.activeCue?.startSec);
    if (idx >= 0 && idx + 1 < audioMeta.cues.length) {
      return audioMeta.cues[idx + 1];
    }
    return null;
  }, [audioMeta, tour.activeCue]);

  const stageLabelMap: Record<TourStage, string> = {
    media: t.tour.stageMedia,
    overview: t.tour.stageOverview,
    details: t.tour.stageDetails,
    links: t.tour.stageLinks,
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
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
                    <span className="font-mono-code text-[var(--accent)]">
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{t.projects.items[project.id].categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[var(--text-primary)] font-medium">
                      {t.projects.statuses[project.status]}
                    </span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="text-lg sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] truncate"
                  >
                    {project.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.a11y.closeModal}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Pinned Non-Scrolling Live Subtitles Dock (always visible, never overlaps content below) */}
            {isTourControlling && tour.showSubtitles && tour.activeCue && (
              <div
                aria-live="polite"
                className={`shrink-0 border-b px-4 py-2.5 sm:px-6 sm:py-3 transition-colors duration-200 ${
                  activeStage === 'overview'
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
                  cueKeyPrefix={project.id}
                  activeCue={tour.activeCue}
                  nextCue={nextCue}
                  currentTime={tour.currentTime}
                />
              </div>
            )}

            {/* Scrollable Project Parts */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">

              {/* Part 1: Visual Architecture Preview or Real Screenshots */}
              <div
                ref={mediaRef}
                className={`space-y-2 rounded-xl p-2 border transition-all duration-300 ${
                  activeStage === 'media'
                    ? 'border-[var(--accent)] bg-[var(--bg-elevated)]/45 ring-1 ring-[var(--accent)]/40'
                    : 'border-transparent'
                }`}
              >
                <ProjectPreview
                  variant={project.previewVariant}
                  title={project.title}
                  screenshotUrl={project.screenshotUrl}
                  screenshotWidth={project.screenshotWidth}
                  screenshotHeight={project.screenshotHeight}
                  screenshotAspectClass={project.screenshotAspectClass}
                  screenshotBgClass={project.screenshotBgClass}
                  screenshots={project.screenshots}
                  showThumbnails
                  forcedSlideIndex={forcedSlideIndex}
                  label={
                    project.screenshotUrl || project.screenshots?.length
                      ? t.projects.liveScreenshotLabel
                      : t.projects.designPreviewLabel
                  }
                  compact
                />
                {!project.screenshotUrl && !project.screenshots?.length && (
                  <p className="text-xs text-[var(--text-muted)]">
                    {t.projects.details.previewNotice}
                  </p>
                )}
              </div>

              {/* Part 2: Static Overview (shown when captions are off or outside the voice tour) */}
              {!(isTourControlling && tour.showSubtitles && tour.activeCue) && (
                <div
                  ref={overviewRef}
                  className={`space-y-2 rounded-xl border p-3.5 sm:p-4 transition-all duration-300 ${
                    activeStage === 'overview'
                      ? 'border-[var(--accent)]/80 bg-[var(--bg-elevated)]/55'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)]/30'
                  }`}
                >
                  <h4 className="text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
                    {t.projects.details.overview}
                  </h4>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-primary)]">
                    {t.projects.items[project.id].fullDescription}
                  </p>
                </div>
              )}

              {/* Part 3: Implemented vs Planned or Key Highlights */}
              <div
                ref={detailsRef}
                className={`rounded-xl border p-3 transition-all duration-300 ${
                  activeStage === 'details'
                    ? 'border-[var(--accent)]/80 bg-[var(--bg-elevated)]/55 ring-1 ring-[var(--accent)]/35'
                    : 'border-transparent'
                }`}
              >
                {project.hasImplementedVsPlanned &&
                t.projects.items[project.id].implemented &&
                t.projects.items[project.id].planned ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--border-hairline)]">
                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-[var(--accent)]">
                        {t.projects.details.implemented}
                      </h4>
                      <ul className="space-y-1.5 text-sm text-[var(--text-primary)]">
                        {t.projects.items[project.id].implemented!.map((item, idx) => {
                          const isHighlighted = activeFeatureIdx === idx;
                          return (
                            <li
                              key={item}
                              className={`flex items-start gap-2 rounded-md px-1.5 py-0.5 -mx-1.5 transition-colors duration-200 ${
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
                        {t.projects.details.planned}
                      </h4>
                      <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                        {t.projects.items[project.id].planned!.map((item, idx) => {
                          const offset =
                            t.projects.items[project.id].implemented?.length ?? 0;
                          const isHighlighted = activeFeatureIdx === offset + idx;
                          return (
                            <li
                              key={item}
                              className={`flex items-start gap-2 rounded-md px-1.5 py-0.5 -mx-1.5 transition-colors duration-200 ${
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
                ) : (
                  <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
                    <h4 className="text-xs font-semibold text-[var(--text-secondary)]">
                      {t.projects.details.highlights}
                    </h4>
                    <ul className="space-y-1.5 text-sm text-[var(--text-primary)]">
                      {t.projects.items[project.id].highlights.map((item, idx) => {
                        const isHighlighted = activeFeatureIdx === idx;
                        return (
                          <li
                            key={item}
                            className={`flex items-start gap-2 rounded-md px-2 py-1 -mx-2 transition-colors duration-200 ${
                              isHighlighted
                                ? 'bg-[var(--accent)]/15 text-[var(--text-primary)] font-semibold'
                                : ''
                            }`}
                          >
                            <span aria-hidden="true" className="text-[var(--accent)]">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>

              {/* Part 4: External Links & QR Access */}
              <div
                ref={linksRef}
                className={`pt-3 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl p-3 transition-all duration-300 ${
                  activeStage === 'links'
                    ? 'ring-2 ring-[var(--accent)]/80 bg-[var(--bg-elevated)]/55'
                    : ''
                }`}
              >
                {project.liveUrl || project.githubUrl ? (
                  <div className="flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
                      >
                        <span>
                          {project.liveLabel?.startsWith('@')
                            ? `Telegram: ${project.liveLabel}`
                            : t.a11y.visitWebsite}
                        </span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 min-h-[44px] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>{t.a11y.viewGithub}</span>
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-[var(--text-muted)]">
                    {t.projects.details.noExternalLinks}
                  </p>
                )}

                {project.qrCodeUrl && (
                  <div className="flex items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-2.5 self-start sm:self-auto">
                    <a
                      href={project.liveUrl ?? '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} — ${t.projects.details.scanQr}`}
                      className="w-24 sm:w-28 shrink-0 block"
                    >
                      <TelegramQrCard
                        src={project.qrCodeUrl}
                        alt={`${project.title} — ${t.projects.details.scanQr}`}
                      />
                    </a>
                    <div className="space-y-1 pr-1">
                      <p className="text-xs font-semibold text-[var(--text-primary)]">
                        {t.projects.details.scanQr}
                      </p>
                      {project.liveLabel && (
                        <p className="font-mono-code text-[11px] text-[var(--accent)]">
                          {project.liveLabel}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Integrated AI Voice Tour Control Dock */}
            {isTourControlling && (
              <TourDock
                stepBadge={`${project.index}/09`}
                stageLabel={stageLabelMap[tour.stage]}
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
