import type { ProjectId, ProjectItem } from './projects';

export type TourTrackId = 'intro' | ProjectId | 'closing';

export interface SubtitleCue {
  startSec: number;
  endSec: number;
  text: string;
}

export interface ProjectStageTiming {
  overviewStart: number;
  detailsStart: number;
  linksStart: number;
  slideCueTimes?: number[];
}

export interface ProjectVoiceAudio {
  projectId: TourTrackId;
  audioUrl: string;
  durationSec: number;
  stageTiming: ProjectStageTiming;
  cues: SubtitleCue[];
}

export type TourStep =
  | { kind: 'intro'; id: 'intro'; index: '00'; track: ProjectVoiceAudio }
  | { kind: 'project'; id: ProjectId; index: string; project: ProjectItem; track: ProjectVoiceAudio }
  | { kind: 'closing'; id: 'closing'; index: '09'; track: ProjectVoiceAudio };

export interface RawSpan {
  startSec: number;
  endSec: number;
  text: string;
}

export function splitLongSpans(spans: RawSpan[], maxWords = 8): SubtitleCue[] {
  const cues: SubtitleCue[] = [];

  for (const span of spans) {
    const words = span.text.trim().split(/\s+/);
    if (words.length <= maxWords || span.endSec - span.startSec < 2.2) {
      cues.push({
        startSec: Number(span.startSec.toFixed(2)),
        endSec: Number(span.endSec.toFixed(2)),
        text: span.text.trim(),
      });
      continue;
    }

    const chunkCount = Math.ceil(words.length / maxWords);
    const targetPerChunk = Math.ceil(words.length / chunkCount);
    const chunks: string[] = [];

    for (let i = 0; i < words.length; i += targetPerChunk) {
      chunks.push(words.slice(i, i + targetPerChunk).join(' '));
    }

    const totalChars = chunks.reduce((acc, c) => acc + Math.max(1, c.length), 0);
    const spanDur = span.endSec - span.startSec;
    let cursor = span.startSec;

    for (let i = 0; i < chunks.length; i++) {
      const weight = Math.max(1, chunks[i].length) / totalChars;
      const nextEnd = i === chunks.length - 1 ? span.endSec : cursor + spanDur * weight;
      cues.push({
        startSec: Number(cursor.toFixed(2)),
        endSec: Number(nextEnd.toFixed(2)),
        text: chunks[i],
      });
      cursor = nextEnd;
    }
  }

  return cues;
}
