import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  getTourSteps,
  type ProjectVoiceAudio,
  type SubtitleCue,
  type TourStep,
} from '../data/projectTourAudio';
import type { ProjectId, ProjectItem } from '../data/projects';
import { useI18n } from '../i18n';

export type TourPhase = 'idle' | 'traveling' | 'presenting';
export type TourStage = 'media' | 'overview' | 'details' | 'links';

export interface ProjectTourClockValue {
  currentTime: number;
  duration: number;
  progress: number;
}

interface ProjectTourContextValue {
  isActive: boolean;
  phase: TourPhase;
  steps: TourStep[];
  currentStepIndex: number;
  currentStep: TourStep;
  currentProject: ProjectItem | null;
  isIntroHighlighted: boolean;
  isClosingHighlighted: boolean;
  activeHighlightProjectId: ProjectId | null;
  isPlaying: boolean;
  duration: number;
  stage: TourStage;
  activeCue: SubtitleCue | null;
  forcedSlideIndex: number | undefined;
  showSubtitles: boolean;
  toggleSubtitles: () => void;
  startTour: (startStepIndex?: number) => void;
  jumpToStep: (stepIndex: number) => void;
  jumpToProject: (projectIndex: number) => void;
  togglePlayPause: () => void;
  nextStep: () => void;
  prevStep: () => void;
  stopTour: () => void;
  seekToProgress: (pct: number) => void;
  registerNavigateHandler: (handler: (step: TourStep) => void) => () => void;
  subscribeClock: (listener: (time: number) => void) => () => void;
  getCurrentTimeSnapshot: () => number;
}

const ProjectTourContext = createContext<ProjectTourContextValue | null>(null);
const ProjectTourClockContext = createContext<ProjectTourClockValue | null>(null);

function computeStage(currentTime: number, track: ProjectVoiceAudio): TourStage {
  const { overviewStart, detailsStart, linksStart } = track.stageTiming;
  if (currentTime >= linksStart) return 'links';
  if (currentTime >= detailsStart) return 'details';
  if (currentTime >= overviewStart) return 'overview';
  return 'media';
}

function findActiveCueIndex(currentTime: number, cues: SubtitleCue[]): number {
  if (cues.length === 0) return -1;
  let activeIdx = 0;
  for (let i = 0; i < cues.length; i++) {
    if (currentTime >= cues[i].startSec - 0.06) {
      activeIdx = i;
    } else {
      break;
    }
  }
  return activeIdx;
}

function computeSlideIndex(
  currentTime: number,
  step: TourStep
): number | undefined {
  if (step.kind !== 'project') return undefined;
  const screenshotCount =
    step.project.screenshots?.length ?? (step.project.screenshotUrl ? 1 : 0);
  const times = step.track.stageTiming.slideCueTimes;
  if (screenshotCount <= 1 || !times) return undefined;

  let slideIdx = 0;
  for (let i = 0; i < times.length; i++) {
    if (currentTime >= times[i]) {
      slideIdx = i;
    }
  }
  return Math.min(screenshotCount - 1, slideIdx);
}

const prefetchedAudioUrls = new Set<string>();

function prefetchAudioUrl(url: string) {
  if (typeof window === 'undefined' || prefetchedAudioUrls.has(url)) return;
  prefetchedAudioUrls.add(url);
  try {
    void fetch(url, { credentials: 'same-origin' }).catch(() => {
      prefetchedAudioUrls.delete(url);
    });
  } catch {
    prefetchedAudioUrls.delete(url);
  }
}

export function ProjectTourProvider({ children }: { children: ReactNode }) {
  const { lang } = useI18n();
  const steps = useMemo(() => getTourSteps(lang), [lang]);

  const [phase, setPhase] = useState<TourPhase>('idle');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(steps[0].track.durationSec);
  const [stage, setStage] = useState<TourStage>('media');
  const [activeCueIdx, setActiveCueIdx] = useState<number>(0);
  const [forcedSlideIndex, setForcedSlideIndex] = useState<number | undefined>(() =>
    computeSlideIndex(0, steps[0])
  );
  const [clockTime, setClockTime] = useState(0);
  const [showSubtitles, setShowSubtitles] = useState(true);

  const stepsRef = useRef(steps);
  stepsRef.current = steps;
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const currentStepIndexRef = useRef(currentStepIndex);
  currentStepIndexRef.current = currentStepIndex;
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  // Discrete tracking refs so background sections & modals NEVER re-render on time ticks unless a stage/cue/slide actually changes
  const stageRef = useRef<TourStage>(stage);
  const cueIdxRef = useRef<number>(activeCueIdx);
  const slideIdxRef = useRef<number | undefined>(forcedSlideIndex);
  const currentTimeRef = useRef(0);
  const durationRef = useRef(duration);
  durationRef.current = duration;

  // Single reused HTMLAudioElement guarantees iOS Safari preserves gesture unlock across tracks without dual-decoder stutter
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const travelTimerRef = useRef<number | null>(null);
  const sessionSeqRef = useRef(0);
  const navigateHandlersRef = useRef<Set<(step: TourStep) => void>>(new Set());
  const clockListenersRef = useRef<Set<(time: number) => void>>(new Set());

  const getAudio = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = 'auto';
      audio.setAttribute('playsinline', '');
      audio.setAttribute('webkit-playsinline', '');
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const clearTravelTimer = useCallback(() => {
    if (travelTimerRef.current !== null) {
      window.clearTimeout(travelTimerRef.current);
      travelTimerRef.current = null;
    }
  }, []);

  const syncDiscreteStateForTime = useCallback((time: number, step: TourStep) => {
    currentTimeRef.current = time;

    const nextStage = computeStage(time, step.track);
    if (nextStage !== stageRef.current) {
      stageRef.current = nextStage;
      setStage(nextStage);
    }

    const nextCueIdx = findActiveCueIndex(time, step.track.cues);
    if (nextCueIdx !== cueIdxRef.current) {
      cueIdxRef.current = nextCueIdx;
      setActiveCueIdx(nextCueIdx);
    }

    const nextSlideIdx = computeSlideIndex(time, step);
    if (nextSlideIdx !== slideIdxRef.current) {
      slideIdxRef.current = nextSlideIdx;
      setForcedSlideIndex(nextSlideIdx);
    }

    clockListenersRef.current.forEach((listener) => listener(time));
  }, []);

  const navigateAndPresentRef = useRef<(index: number, modalDelayMs: number) => void>(() => {});

  const attachAudioListeners = useCallback(
    (audio: HTMLAudioElement, safeIndex: number, step: TourStep, seq: number) => {
      audio.onloadedmetadata = () => {
        if (sessionSeqRef.current !== seq) return;
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          durationRef.current = audio.duration;
          setDuration(audio.duration);
        }
      };

      audio.onplay = () => {
        if (sessionSeqRef.current !== seq) return;
        setIsPlaying(true);
      };

      audio.onpause = () => {
        if (sessionSeqRef.current !== seq) return;
        if (!audio.ended) {
          setIsPlaying(false);
        }
      };

      audio.onerror = () => {
        if (sessionSeqRef.current !== seq) return;
        setIsPlaying(false);
      };

      audio.ontimeupdate = () => {
        if (sessionSeqRef.current !== seq) return;
        syncDiscreteStateForTime(audio.currentTime, step);
      };

      audio.onended = () => {
        if (sessionSeqRef.current !== seq) return;
        if (safeIndex < stepsRef.current.length - 1) {
          navigateAndPresentRef.current(safeIndex + 1, 140);
        } else {
          setIsPlaying(false);
          setClockTime(0);
          syncDiscreteStateForTime(0, step);
          setPhase('idle');
        }
      };
    },
    [syncDiscreteStateForTime]
  );

  const navigateAndPresent = useCallback(
    (index: number, modalDelayMs: number) => {
      const currentSteps = stepsRef.current;
      const safeIndex = Math.max(0, Math.min(currentSteps.length - 1, index));
      const step = currentSteps[safeIndex];
      const track = step.track;
      const seq = ++sessionSeqRef.current;

      clearTravelTimer();

      const nextStage = computeStage(0, track);
      const nextCueIdx = findActiveCueIndex(0, track.cues);
      const nextSlideIdx = computeSlideIndex(0, step);
      stageRef.current = nextStage;
      cueIdxRef.current = nextCueIdx;
      slideIdxRef.current = nextSlideIdx;
      currentTimeRef.current = 0;

      setCurrentStepIndex(safeIndex);
      setStage(nextStage);
      setActiveCueIdx(nextCueIdx);
      setForcedSlideIndex(nextSlideIdx);
      setDuration(track.durationSec);
      setClockTime(0);
      setPhase('traveling');

      navigateHandlersRef.current.forEach((handler) => handler(step));

      const audio = getAudio();
      if (audio) {
        audio.pause();
        audio.onended = null;
        audio.ontimeupdate = null;
        audio.onloadedmetadata = null;
        audio.onplay = null;
        audio.onpause = null;
        audio.onerror = null;

        const isSameUrl = Boolean(audio.getAttribute('src') === track.audioUrl);
        if (!isSameUrl) {
          audio.src = track.audioUrl;
        } else {
          try {
            audio.currentTime = 0;
          } catch {
            audio.src = track.audioUrl;
          }
        }
        audio.volume = 1;
        attachAudioListeners(audio, safeIndex, step, seq);

        try {
          // Call play() synchronously inside the tap handler so iOS Safari & Android Chrome unlock cleanly
          const playPromise = audio.play();
          setIsPlaying(true);
          if (playPromise) {
            void playPromise.catch(() => {
              if (sessionSeqRef.current === seq) {
                setIsPlaying(false);
              }
            });
          }
        } catch {
          setIsPlaying(false);
        }
      }

      // Immediately warm the next track in HTTP cache so auto-advance has zero gap on cellular connections
      const upcomingStep = currentSteps[safeIndex + 1];
      if (upcomingStep) {
        prefetchAudioUrl(upcomingStep.track.audioUrl);
      }

      // Open modal swiftly (~160ms) so there is zero sluggish freeze while transitioning
      travelTimerRef.current = window.setTimeout(() => {
        if (sessionSeqRef.current !== seq) return;
        travelTimerRef.current = null;
        setPhase('presenting');
      }, modalDelayMs);
    },
    [attachAudioListeners, clearTravelTimer, getAudio]
  );

  useEffect(() => {
    navigateAndPresentRef.current = navigateAndPresent;
  }, [navigateAndPresent]);

  const prevLangRef = useRef(lang);
  useEffect(() => {
    if (prevLangRef.current === lang) return;
    prevLangRef.current = lang;

    const idx = currentStepIndexRef.current;
    const step = stepsRef.current[idx] ?? stepsRef.current[0];

    if (phaseRef.current === 'idle') {
      setDuration(step.track.durationSec);
      return;
    }

    if (isPlayingRef.current) {
      navigateAndPresent(idx, 120);
    } else {
      const seq = ++sessionSeqRef.current;
      clearTravelTimer();
      const audio = getAudio();
      if (audio) {
        audio.pause();
        audio.src = step.track.audioUrl;
        audio.load();
        audio.volume = 1;
        attachAudioListeners(audio, idx, step, seq);
      }
      setClockTime(0);
      syncDiscreteStateForTime(0, step);
      setDuration(step.track.durationSec);
    }
  }, [lang, attachAudioListeners, clearTravelTimer, getAudio, navigateAndPresent, syncDiscreteStateForTime]);

  const startTour = useCallback(
    (startStepIndex = 0) => {
      navigateAndPresent(startStepIndex, 160);
    },
    [navigateAndPresent]
  );

  const jumpToStep = useCallback(
    (stepIndex: number) => {
      navigateAndPresent(stepIndex, 140);
    },
    [navigateAndPresent]
  );

  const jumpToProject = useCallback(
    (projectIndex: number) => {
      // Index 0 is intro; projects begin at steps[1]
      navigateAndPresent(projectIndex + 1, 140);
    },
    [navigateAndPresent]
  );

  const togglePlayPause = useCallback(() => {
    const audio = getAudio();
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      void audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [getAudio, isPlaying]);

  const nextStep = useCallback(() => {
    const total = stepsRef.current.length;
    const nextIdx = currentStepIndex >= total - 1 ? 0 : currentStepIndex + 1;
    jumpToStep(nextIdx);
  }, [currentStepIndex, jumpToStep]);

  const prevStep = useCallback(() => {
    const total = stepsRef.current.length;
    const prevIdx = currentStepIndex <= 0 ? total - 1 : currentStepIndex - 1;
    jumpToStep(prevIdx);
  }, [currentStepIndex, jumpToStep]);

  const stopTour = useCallback(() => {
    sessionSeqRef.current += 1;
    clearTravelTimer();
    const audio = getAudio();
    if (audio) {
      audio.onended = null;
      audio.ontimeupdate = null;
      audio.onloadedmetadata = null;
      audio.onplay = null;
      audio.onpause = null;
      audio.onerror = null;
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {
        // Ignore
      }
    }
    currentTimeRef.current = 0;
    setIsPlaying(false);
    setClockTime(0);
    setPhase('idle');
  }, [clearTravelTimer, getAudio]);

  const seekToProgress = useCallback(
    (pct: number) => {
      const audio = getAudio();
      const clamped = Math.max(0, Math.min(1, pct));
      const step = stepsRef.current[currentStepIndex] ?? stepsRef.current[0];
      const total = durationRef.current || step.track.durationSec;
      const targetTime = clamped * total;
      setClockTime(targetTime);
      syncDiscreteStateForTime(targetTime, step);
      if (audio && Number.isFinite(targetTime)) {
        audio.currentTime = targetTime;
      }
    },
    [currentStepIndex, getAudio, syncDiscreteStateForTime]
  );

  const registerNavigateHandler = useCallback((handler: (step: TourStep) => void) => {
    navigateHandlersRef.current.add(handler);
    return () => {
      navigateHandlersRef.current.delete(handler);
    };
  }, []);

  const subscribeClock = useCallback((listener: (time: number) => void) => {
    clockListenersRef.current.add(listener);
    return () => {
      clockListenersRef.current.delete(listener);
    };
  }, []);

  const getCurrentTimeSnapshot = useCallback(() => currentTimeRef.current, []);

  const toggleSubtitles = useCallback(() => {
    setShowSubtitles((prev) => !prev);
  }, []);

  // Crisp ~15fps clock ticker that ONLY updates lightweight clock subscribers (TourDock & LiveSubtitleText),
  // zero main-section or card re-renders while speaking
  useEffect(() => {
    if (!isPlaying || phase === 'idle') return;
    let timerId = 0;

    const tick = () => {
      const audio = getAudio();
      const step = stepsRef.current[currentStepIndexRef.current] ?? stepsRef.current[0];
      if (audio && !audio.paused) {
        const t = audio.currentTime;
        setClockTime(t);
        syncDiscreteStateForTime(t, step);
      }
      timerId = window.setTimeout(tick, 68);
    };

    timerId = window.setTimeout(tick, 68);
    return () => window.clearTimeout(timerId);
  }, [getAudio, isPlaying, phase, currentStepIndex, syncDiscreteStateForTime]);

  // Pre-allocate audio element & warm-cache the first track gently after page load for zero-delay tap response on mobile networks
  useEffect(() => {
    getAudio();
    const introUrl = steps[0]?.track.audioUrl;
    if (!introUrl) return;
    const warmTimer = window.setTimeout(() => {
      prefetchAudioUrl(introUrl);
    }, 900);
    return () => window.clearTimeout(warmTimer);
  }, [getAudio, steps]);

  useEffect(() => {
    return () => {
      clearTravelTimer();
      audioRef.current?.pause();
    };
  }, [clearTravelTimer]);

  const currentStep = steps[currentStepIndex] ?? steps[0];
  const currentProject = currentStep.kind === 'project' ? currentStep.project : null;
  const effectiveDuration = duration || currentStep.track.durationSec;
  const activeCue = currentStep.track.cues[activeCueIdx] ?? currentStep.track.cues[0] ?? null;
  const isActive = phase !== 'idle';

  const value = useMemo<ProjectTourContextValue>(
    () => ({
      isActive,
      phase,
      steps,
      currentStepIndex,
      currentStep,
      currentProject,
      isIntroHighlighted: isActive && currentStep.kind === 'intro',
      isClosingHighlighted: isActive && currentStep.kind === 'closing',
      activeHighlightProjectId: isActive && currentProject ? currentProject.id : null,
      isPlaying,
      duration: effectiveDuration,
      stage,
      activeCue,
      forcedSlideIndex,
      showSubtitles,
      toggleSubtitles,
      startTour,
      jumpToStep,
      jumpToProject,
      togglePlayPause,
      nextStep,
      prevStep,
      stopTour,
      seekToProgress,
      registerNavigateHandler,
      subscribeClock,
      getCurrentTimeSnapshot,
    }),
    [
      isActive,
      phase,
      steps,
      currentStepIndex,
      currentStep,
      currentProject,
      isPlaying,
      effectiveDuration,
      stage,
      activeCue,
      forcedSlideIndex,
      showSubtitles,
      toggleSubtitles,
      startTour,
      jumpToStep,
      jumpToProject,
      togglePlayPause,
      nextStep,
      prevStep,
      stopTour,
      seekToProgress,
      registerNavigateHandler,
      subscribeClock,
      getCurrentTimeSnapshot,
    ]
  );

  const clockValue = useMemo<ProjectTourClockValue>(
    () => ({
      currentTime: clockTime,
      duration: effectiveDuration,
      progress:
        effectiveDuration > 0 ? Math.min(1, Math.max(0, clockTime / effectiveDuration)) : 0,
    }),
    [clockTime, effectiveDuration]
  );

  return (
    <ProjectTourContext.Provider value={value}>
      <ProjectTourClockContext.Provider value={clockValue}>
        {children}
      </ProjectTourClockContext.Provider>
    </ProjectTourContext.Provider>
  );
}

export function useProjectTour(): ProjectTourContextValue {
  const ctx = useContext(ProjectTourContext);
  if (!ctx) {
    throw new Error('useProjectTour must be used inside ProjectTourProvider');
  }
  return ctx;
}

export function useProjectTourClock(): ProjectTourClockValue {
  const ctx = useContext(ProjectTourClockContext);
  if (!ctx) {
    throw new Error('useProjectTourClock must be used inside ProjectTourProvider');
  }
  return ctx;
}

/**
 * Returns the active item index within a timed highlight list, updating React state
 * ONLY when the discrete integer index actually changes.
 */
export function useTourDetailCursor(
  enabled: boolean,
  startSec: number,
  endSec: number,
  itemCount: number
): number {
  const { subscribeClock, getCurrentTimeSnapshot } = useProjectTour();

  const computeIdx = useCallback(
    (time: number) => {
      if (!enabled || itemCount <= 0) return -1;
      const span = Math.max(1, endSec - startSec);
      const ratio = Math.max(0, Math.min(0.999, (time - startSec) / span));
      return Math.floor(ratio * itemCount);
    },
    [enabled, startSec, endSec, itemCount]
  );

  const [activeIdx, setActiveIdx] = useState(() => computeIdx(getCurrentTimeSnapshot()));

  useEffect(() => {
    setActiveIdx(computeIdx(getCurrentTimeSnapshot()));
    if (!enabled || itemCount <= 0) return;

    return subscribeClock((time) => {
      const next = computeIdx(time);
      setActiveIdx((prev) => (prev === next ? prev : next));
    });
  }, [enabled, itemCount, computeIdx, getCurrentTimeSnapshot, subscribeClock]);

  return activeIdx;
}
