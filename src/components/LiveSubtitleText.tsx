import { useMemo } from 'react';
import type { SubtitleCue } from '../data/projectTourAudio';
import { useProjectTourClock } from '../hooks/useProjectTour';

interface WordSpan {
  word: string;
  startSec: number;
  endSec: number;
}

function computeWordSpans(cue: SubtitleCue): WordSpan[] {
  const words = cue.text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const totalChars = words.reduce((sum, w) => sum + Math.max(1, w.length), 0);
  const spanDur = Math.max(0.2, cue.endSec - cue.startSec);
  let cursor = cue.startSec;

  return words.map((word, idx) => {
    const ratio = Math.max(1, word.length) / totalChars;
    const end = idx === words.length - 1 ? cue.endSec : cursor + spanDur * ratio;
    const item: WordSpan = { word, startSec: cursor, endSec: end };
    cursor = end;
    return item;
  });
}

interface LiveSubtitleTextProps {
  cueKeyPrefix: string;
  activeCue: SubtitleCue | null;
  nextCue: SubtitleCue | null;
}

export function LiveSubtitleText({
  cueKeyPrefix,
  activeCue,
  nextCue,
}: LiveSubtitleTextProps) {
  const { currentTime } = useProjectTourClock();

  const wordSpans = useMemo(() => {
    if (!activeCue) return [];
    return computeWordSpans(activeCue);
  }, [activeCue]);

  if (!activeCue) return null;

  return (
    <div className="min-h-[2.75rem] sm:min-h-[3.25rem] flex flex-col justify-center space-y-0.5">
      <p
        key={`${cueKeyPrefix}-${activeCue.startSec}`}
        className="text-[13px] sm:text-[15px] leading-snug sm:leading-relaxed"
      >
        {wordSpans.map((span, idx) => {
          const isCurrent =
            currentTime >= span.startSec - 0.04 && currentTime <= span.endSec + 0.04;
          const isSpoken = currentTime > span.endSec + 0.04;
          return (
            <span key={`${span.startSec}-${idx}`}>
              {idx > 0 ? ' ' : ''}
              <span
                className={
                  isCurrent
                    ? 'text-[var(--accent)] font-bold'
                    : isSpoken
                      ? 'text-[var(--text-primary)] font-semibold'
                      : 'text-[var(--text-muted)] font-medium'
                }
              >
                {span.word}
              </span>
            </span>
          );
        })}
      </p>

      {nextCue && (
        <p className="hidden sm:block text-xs text-[var(--text-muted)]/75 line-clamp-1">
          {nextCue.text}
        </p>
      )}
    </div>
  );
}
