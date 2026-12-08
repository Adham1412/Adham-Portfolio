import { AudioLines, Captions, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { TOUR_STEPS } from '../data/projectTourAudio';
import { useProjectTour } from '../hooks/useProjectTour';
import { useI18n } from '../i18n';

function formatSec(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const s = Math.floor(sec);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

interface TourDockProps {
  stepBadge: string;
  stageLabel: string;
}

export function TourDock({ stepBadge, stageLabel }: TourDockProps) {
  const { t } = useI18n();
  const tour = useProjectTour();

  return (
    <div className="shrink-0 border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-3 sm:px-6 sm:py-3.5 space-y-2.5">
      {/* Interactive Scrubber */}
      <div className="flex items-center gap-2">
        <span className="font-mono-code text-[10px] sm:text-[11px] tabular-nums text-[var(--text-muted)] w-9 shrink-0">
          {formatSec(tour.currentTime)}
        </span>
        <div className="relative flex-1 flex items-center h-4">
          <div className="w-full h-1.5 rounded-full bg-[var(--border-hairline)] overflow-hidden pointer-events-none">
            <div
              className="h-full bg-[var(--accent)] transition-[width] duration-75"
              style={{ width: `${tour.progress * 100}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.002}
            value={tour.progress}
            onChange={(e) => tour.seekToProgress(Number(e.target.value))}
            aria-label={t.tour.activeBadge}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>
        <span className="font-mono-code text-[10px] sm:text-[11px] tabular-nums text-[var(--text-muted)] w-9 text-right shrink-0">
          {formatSec(tour.duration)}
        </span>
      </div>

      {/* Controls + Current Stage Indicator */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-fg)] shrink-0">
            <AudioLines className={`w-4 h-4 ${tour.isPlaying ? 'animate-pulse' : ''}`} />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-[var(--accent)] truncate">
              {t.tour.activeBadge} · {stepBadge}
            </p>
            <p className="text-xs font-semibold text-[var(--text-primary)] truncate">{stageLabel}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={tour.toggleSubtitles}
            aria-label={t.tour.toggleSubtitles}
            aria-pressed={tour.showSubtitles}
            className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              tour.showSubtitles
                ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Captions className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={tour.prevStep}
            aria-label={t.tour.previousProject}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={tour.togglePlayPause}
            aria-label={tour.isPlaying ? t.tour.pause : t.tour.play}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
          >
            {tour.isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current translate-x-[1px]" />
            )}
          </button>

          <button
            type="button"
            onClick={tour.nextStep}
            aria-label={t.tour.nextProject}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Jump Strip: 00 Intro + 01..08 Projects (smoothly fades down active voice & switches) */}
      <div
        aria-label={t.tour.switchProjectHint}
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5"
      >
        {TOUR_STEPS.map((step, idx) => {
          const isCurrent = idx === tour.currentStepIndex;
          const label =
            step.kind === 'intro'
              ? t.tour.introJumpLabel
              : step.kind === 'closing'
                ? t.tour.closingJumpLabel
                : step.project.title;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                if (!isCurrent) {
                  tour.jumpToStep(idx);
                }
              }}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 min-h-[32px] text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isCurrent
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span className="font-mono-code">{step.index}</span>
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
