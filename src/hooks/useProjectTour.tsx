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
  TOUR_STEPS,
  type ProjectVoiceAudio,
  type SubtitleCue,
  type TourStep,
} from '../data/projectTourAudio';
import type { ProjectId, ProjectItem } from '../data/projects';

export type TourPhase = 'idle' | 'traveling' | 'presenting';
export type TourStage = 'media' | 'overview' | 'details' | 'links';

// Tiny silent 8-bit PCM WAV data URI used once on first user click to unlock a secondary audio deck on mobile browsers
const SILENT_UNLOCK_WAV =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

interface ProjectTourContextValue {
  isActive: boolean;
  phase: TourPhase;
  currentStepIndex: number;
  currentStep: TourStep;
  currentProject: ProjectItem | null;
  isIntroHighlighted: boolean;
  isClosingHighlighted: boolean;
  activeHighlightProjectId: ProjectId | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  progress: number;
  stage: TourStage;
  activeCue: SubtitleCue | null;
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
}

const ProjectTourContext = createContext<ProjectTourContextValue | null>(null);

function computeStage(currentTime: number, track: ProjectVoiceAudio): TourStage {
  const { overviewStart, detailsStart, linksStart } = track.stageTiming;
  if (currentTime >= linksStart) return 'links';
  if (currentTime >= detailsStart) return 'details';
  if (currentTime >= overviewStart) return 'overview';
  return 'media';
}

function findActiveCue(currentTime: number, cues: SubtitleCue[]): SubtitleCue | null {
  if (cues.length === 0) return null;
  let active: SubtitleCue = cues[0];
  for (let i = 0; i < cues.length; i++) {
    if (currentTime >= cues[i].startSec - 0.06) {
      active = cues[i];
    } else {
      break;
    }
  }
  return active;
}

export function ProjectTourProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<TourPhase>('idle');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(TOUR_STEPS[0].track.durationSec);
  const [showSubtitles, setShowSubtitles] = useState(true);

  const deckARef = useRef<HTMLAudioElement | null>(null);
  const deckBRef = useRef<HTMLAudioElement | null>(null);
  const activeDeckKeyRef = useRef<'A' | 'B'>('A');
  const fadeRafRef = useRef<number | null>(null);
  const fadeInRafRef = useRef<number | null>(null);
  const travelTimerRef = useRef<number | null>(null);
  const audioStartTimerRef = useRef<number | null>(null);
  const sessionSeqRef = useRef(0);
  const unlockedRef = useRef(false);
  const navigateHandlersRef = useRef<Set<(step: TourStep) => void>>(new Set());

  const getDecks = useCallback(() => {
    if (typeof window === 'undefined') return { a: null, b: null };
    if (!deckARef.current) {
      deckARef.current = new Audio();
      deckARef.current.preload = 'auto';
    }
    if (!deckBRef.current) {
      deckBRef.current = new Audio();
      deckBRef.current.preload = 'auto';
    }
    return { a: deckARef.current, b: deckBRef.current };
  }, []);

  const getActiveAudio = useCallback(() => {
    const { a, b } = getDecks();
    return activeDeckKeyRef.current === 'A' ? a : b;
  }, [getDecks]);

  const clearTimers = useCallback(() => {
    if (travelTimerRef.current !== null) {
      window.clearTimeout(travelTimerRef.current);
      travelTimerRef.current = null;
    }
    if (audioStartTimerRef.current !== null) {
      window.clearTimeout(audioStartTimerRef.current);
      audioStartTimerRef.current = null;
    }
    if (fadeRafRef.current !== null) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
    if (fadeInRafRef.current !== null) {
      window.cancelAnimationFrame(fadeInRafRef.current);
      fadeInRafRef.current = null;
    }
  }, []);

  const fadeOutElement = useCallback((el: HTMLAudioElement | null, durationMs = 250) => {
    if (!el) return;
    if (fadeRafRef.current !== null) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }

    el.onended = null;
    el.ontimeupdate = null;
    el.onloadedmetadata = null;

    if (el.paused || el.volume <= 0.01) {
      el.pause();
      el.volume = 1;
      return;
    }

    const startVol = el.volume;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 2);
      try {
        el.volume = Math.max(0, startVol * (1 - eased));
      } catch {
        // Ignore read-only volume environments
      }
      if (t < 1 && !el.paused) {
        fadeRafRef.current = window.requestAnimationFrame(step);
      } else {
        fadeRafRef.current = null;
        el.pause();
        try {
          el.volume = 1;
        } catch {
          // Ignore
        }
      }
    };

    fadeRafRef.current = window.requestAnimationFrame(step);
  }, []);

  const fadeInElement = useCallback((el: HTMLAudioElement, durationMs = 130) => {
    if (fadeInRafRef.current !== null) {
      window.cancelAnimationFrame(fadeInRafRef.current);
      fadeInRafRef.current = null;
    }

    const startTime = performance.now();
    try {
      el.volume = 0;
    } catch {
      return;
    }

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      try {
        el.volume = Math.min(1, t);
      } catch {
        // Ignore
      }
      if (t < 1 && !el.paused) {
        fadeInRafRef.current = window.requestAnimationFrame(step);
      } else {
        fadeInRafRef.current = null;
      }
    };

    fadeInRafRef.current = window.requestAnimationFrame(step);
  }, []);

  const unlockSecondaryDeckOnce = useCallback(() => {
    if (unlockedRef.current) return;
    unlockedRef.current = true;
    const { b } = getDecks();
    if (!b) return;
    try {
      b.src = SILENT_UNLOCK_WAV;
      b.volume = 0;
      const p = b.play();
      if (p) {
        void p
          .then(() => {
            b.pause();
            b.currentTime = 0;
            b.volume = 1;
          })
          .catch(() => {
            // Safe ignore
          });
      }
    } catch {
      // Safe ignore
    }
  }, [getDecks]);

  const attachPlaybackAndStartRef = useRef<(index: number, fromUserGesture: boolean) => void>(
    () => {}
  );

  const navigateAndPresent = useCallback(
    (index: number, fromUserGesture: boolean, delayForFadeMs: number) => {
      const safeIndex = Math.max(0, Math.min(TOUR_STEPS.length - 1, index));
      const step = TOUR_STEPS[safeIndex];
      const track = step.track;
      const seq = ++sessionSeqRef.current;

      clearTimers();

      // Smoothly and quickly fade down whatever is currently speaking
      const currentAudio = getActiveAudio();
      const wasSpeaking = Boolean(currentAudio && !currentAudio.paused);
      if (currentAudio) {
        fadeOutElement(currentAudio, 250);
      }

      // Alternate decks so the outgoing audio finishes its 250ms fade-down cleanly
      activeDeckKeyRef.current = activeDeckKeyRef.current === 'A' ? 'B' : 'A';
      const nextAudio = getActiveAudio();

      setCurrentStepIndex(safeIndex);
      setCurrentTime(0);
      setDuration(track.durationSec);
      setIsPlaying(true);
      setPhase('traveling');

      navigateHandlersRef.current.forEach((handler) => handler(step));

      if (nextAudio) {
        nextAudio.src = track.audioUrl;
        nextAudio.load();

        if (fromUserGesture) {
          try {
            nextAudio.volume = 0;
            const playPromise = nextAudio.play();
            if (playPromise) {
              void playPromise.catch(() => {
                // Handled below
              });
            }
          } catch {
            // Ignore
          }
        }

        const effectiveStartDelay = wasSpeaking ? Math.max(230, delayForFadeMs) : delayForFadeMs;

        audioStartTimerRef.current = window.setTimeout(() => {
          if (sessionSeqRef.current !== seq) return;
          audioStartTimerRef.current = null;

          nextAudio.ontimeupdate = () => {
            if (sessionSeqRef.current !== seq) return;
            setCurrentTime(nextAudio.currentTime);
          };
          nextAudio.onloadedmetadata = () => {
            if (sessionSeqRef.current !== seq) return;
            if (Number.isFinite(nextAudio.duration) && nextAudio.duration > 0) {
              setDuration(nextAudio.duration);
            }
          };
          nextAudio.onended = () => {
            if (sessionSeqRef.current !== seq) return;
            if (safeIndex < TOUR_STEPS.length - 1) {
              attachPlaybackAndStartRef.current(safeIndex + 1, false);
            } else {
              setIsPlaying(false);
              setCurrentTime(0);
              setPhase('idle');
            }
          };

          try {
            nextAudio.currentTime = 0;
            nextAudio.volume = 0;
            void nextAudio
              .play()
              .then(() => {
                if (sessionSeqRef.current !== seq) {
                  nextAudio.pause();
                  return;
                }
                setIsPlaying(true);
                fadeInElement(nextAudio, 130);
              })
              .catch(() => {
                setIsPlaying(false);
              });
          } catch {
            setIsPlaying(false);
          }
        }, effectiveStartDelay);
      }

      const modalDelay = wasSpeaking ? 440 : 480;
      travelTimerRef.current = window.setTimeout(() => {
        if (sessionSeqRef.current !== seq) return;
        travelTimerRef.current = null;
        setPhase('presenting');
      }, modalDelay);
    },
    [clearTimers, fadeInElement, fadeOutElement, getActiveAudio]
  );

  useEffect(() => {
    attachPlaybackAndStartRef.current = (idx: number, fromUserGesture: boolean) => {
      navigateAndPresent(idx, fromUserGesture, fromUserGesture ? 220 : 320);
    };
  }, [navigateAndPresent]);

  const startTour = useCallback(
    (startStepIndex = 0) => {
      unlockSecondaryDeckOnce();
      navigateAndPresent(startStepIndex, true, 160);
    },
    [navigateAndPresent, unlockSecondaryDeckOnce]
  );

  const jumpToStep = useCallback(
    (stepIndex: number) => {
      unlockSecondaryDeckOnce();
      navigateAndPresent(stepIndex, true, 240);
    },
    [navigateAndPresent, unlockSecondaryDeckOnce]
  );

  const jumpToProject = useCallback(
    (projectIndex: number) => {
      unlockSecondaryDeckOnce();
      // Index 0 is intro; projects begin at TOUR_STEPS[1]
      navigateAndPresent(projectIndex + 1, true, 240);
    },
    [navigateAndPresent, unlockSecondaryDeckOnce]
  );

  const togglePlayPause = useCallback(() => {
    const audio = getActiveAudio();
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
  }, [getActiveAudio, isPlaying]);

  const nextStep = useCallback(() => {
    const nextIdx = currentStepIndex >= TOUR_STEPS.length - 1 ? 0 : currentStepIndex + 1;
    jumpToStep(nextIdx);
  }, [currentStepIndex, jumpToStep]);

  const prevStep = useCallback(() => {
    const prevIdx = currentStepIndex <= 0 ? TOUR_STEPS.length - 1 : currentStepIndex - 1;
    jumpToStep(prevIdx);
  }, [currentStepIndex, jumpToStep]);

  const stopTour = useCallback(() => {
    sessionSeqRef.current += 1;
    clearTimers();
    const currentAudio = getActiveAudio();
    fadeOutElement(currentAudio, 240);
    setIsPlaying(false);
    setCurrentTime(0);
    setPhase('idle');
  }, [clearTimers, fadeOutElement, getActiveAudio]);

  const seekToProgress = useCallback(
    (pct: number) => {
      const audio = getActiveAudio();
      const clamped = Math.max(0, Math.min(1, pct));
      const total = duration || TOUR_STEPS[currentStepIndex].track.durationSec;
      const targetTime = clamped * total;
      setCurrentTime(targetTime);
      if (audio && Number.isFinite(targetTime)) {
        audio.currentTime = targetTime;
      }
    },
    [currentStepIndex, duration, getActiveAudio]
  );

  const registerNavigateHandler = useCallback((handler: (step: TourStep) => void) => {
    navigateHandlersRef.current.add(handler);
    return () => {
      navigateHandlersRef.current.delete(handler);
    };
  }, []);

  const toggleSubtitles = useCallback(() => {
    setShowSubtitles((prev) => !prev);
  }, []);

  // 60fps clock sync while speaking so real-time subtitles & word highlights stay frame-accurate
  useEffect(() => {
    if (!isPlaying || phase === 'idle') return;
    let rafId = 0;

    const tick = () => {
      const audio = getActiveAudio();
      if (audio && !audio.paused) {
        setCurrentTime(audio.currentTime);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [getActiveAudio, isPlaying, phase, currentStepIndex]);

  useEffect(() => {
    return () => {
      clearTimers();
      deckARef.current?.pause();
      deckBRef.current?.pause();
    };
  }, [clearTimers]);

  const currentStep = TOUR_STEPS[currentStepIndex];
  const currentProject = currentStep.kind === 'project' ? currentStep.project : null;
  const effectiveDuration = duration || currentStep.track.durationSec;
  const progress =
    effectiveDuration > 0 ? Math.min(1, Math.max(0, currentTime / effectiveDuration)) : 0;
  const stage = computeStage(currentTime, currentStep.track);
  const activeCue = findActiveCue(currentTime, currentStep.track.cues);
  const isActive = phase !== 'idle';

  const value = useMemo<ProjectTourContextValue>(
    () => ({
      isActive,
      phase,
      currentStepIndex,
      currentStep,
      currentProject,
      isIntroHighlighted: isActive && currentStep.kind === 'intro',
      isClosingHighlighted: isActive && currentStep.kind === 'closing',
      activeHighlightProjectId: isActive && currentProject ? currentProject.id : null,
      isPlaying,
      currentTime,
      duration: effectiveDuration,
      progress,
      stage,
      activeCue,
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
    }),
    [
      isActive,
      phase,
      currentStepIndex,
      currentStep,
      currentProject,
      isPlaying,
      currentTime,
      effectiveDuration,
      progress,
      stage,
      activeCue,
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
    ]
  );

  return <ProjectTourContext.Provider value={value}>{children}</ProjectTourContext.Provider>;
}

export function useProjectTour(): ProjectTourContextValue {
  const ctx = useContext(ProjectTourContext);
  if (!ctx) {
    throw new Error('useProjectTour must be used inside ProjectTourProvider');
  }
  return ctx;
}
