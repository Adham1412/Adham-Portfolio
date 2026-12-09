import { useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { SubtitleCue } from '../data/projectTourAudio';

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
  currentTime: number;
}

export function LiveSubtitleText({
  cueKeyPrefix,
  activeCue,
  nextCue,
  currentTime,
}: LiveSubtitleTextProps) {
  const wordSpans = useMemo(() => {
    if (!activeCue) return [];
    return computeWordSpans(activeCue);
  }, [activeCue]);

  if (!activeCue) return null;

  return (
    <div className="min-h-[2.75rem] sm:min-h-[3.25rem] flex flex-col justify-center space-y-0.5">
      <AnimatePresence mode="wait">
        <motion.p
          key={`${cueKeyPrefix}-${activeCue.startSec}-${activeCue.text.slice(0, 16)}`}
          initial={{ opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -2 }}
          transition={{ duration: 0.14 }}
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
                  className={`transition-colors duration-100 ${
                    isCurrent
                      ? 'text-[var(--accent)] font-bold'
                      : isSpoken
                        ? 'text-[var(--text-primary)] font-semibold'
                        : 'text-[var(--text-muted)] font-medium'
                  }`}
                >
                  {span.word}
                </span>
              </span>
            );
          })}
        </motion.p>
      </AnimatePresence>

      {nextCue && (
        <p className="hidden sm:block text-xs text-[var(--text-muted)]/75 line-clamp-1">
          {nextCue.text}
        </p>
      )}
    </div>
  );
}
