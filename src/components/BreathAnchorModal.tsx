import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Wind,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
  CheckCircle2,
} from 'lucide-react';

interface BreathAnchorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type PatternId = 'calm-426' | 'box-4444' | 'easy-44';

interface BreathPhase {
  label: string;
  cue: string;
  seconds: number;
  scale: number;
}

interface BreathPattern {
  id: PatternId;
  name: string;
  shortDesc: string;
  phases: BreathPhase[];
}

const BREATH_PATTERNS: BreathPattern[] = [
  {
    id: 'calm-426',
    name: '4-2-6 Deep Calm',
    shortDesc: 'Longer exhale to settle nerves fast',
    phases: [
      { label: 'Inhale', cue: 'Breathe in softly through your nose', seconds: 4, scale: 1.24 },
      { label: 'Hold', cue: 'Rest gently at the top', seconds: 2, scale: 1.24 },
      { label: 'Exhale', cue: 'Let your shoulders drop as you breathe out', seconds: 6, scale: 0.92 },
    ],
  },
  {
    id: 'box-4444',
    name: '4-4-4-4 Box',
    shortDesc: 'Balanced grounding rhythm',
    phases: [
      { label: 'Inhale', cue: 'Breathe in slowly', seconds: 4, scale: 1.24 },
      { label: 'Hold', cue: 'Pause softly', seconds: 4, scale: 1.24 },
      { label: 'Exhale', cue: 'Breathe out all the tension', seconds: 4, scale: 0.92 },
      { label: 'Rest', cue: 'Empty & calm before the next breath', seconds: 4, scale: 0.92 },
    ],
  },
  {
    id: 'easy-44',
    name: '4-4 Easy Flow',
    shortDesc: 'Simple in & out pacing',
    phases: [
      { label: 'Inhale', cue: 'Slow breath in', seconds: 4, scale: 1.22 },
      { label: 'Exhale', cue: 'Soft breath out', seconds: 4, scale: 0.92 },
    ],
  },
];

const SESSION_DURATION_SECONDS = 60;

export const BreathAnchorModal: React.FC<BreathAnchorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [patternId, setPatternId] = useState<PatternId>('calm-426');
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const lastPhaseKeyRef = useRef<string>('');

  const pattern =
    BREATH_PATTERNS.find((p) => p.id === patternId) || BREATH_PATTERNS[0];
  const cycleSeconds = pattern.phases.reduce((sum, ph) => sum + ph.seconds, 0);
  const isFinished = elapsedSeconds >= SESSION_DURATION_SECONDS;

  const playSoftChime = useCallback((freq: number) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.65);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.7);
    } catch {
      // Ignore Web Audio errors on restricted devices
    }
  }, []);

  // Reset session when modal opens
  useEffect(() => {
    if (isOpen) {
      setElapsedSeconds(0);
      setIsRunning(true);
      lastPhaseKeyRef.current = '';
    }
  }, [isOpen]);

  // Escape key handler
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  // 1-second session ticker
  useEffect(() => {
    if (!isOpen || !isRunning || isFinished) return;

    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (next >= SESSION_DURATION_SECONDS) {
          setIsRunning(false);
          return SESSION_DURATION_SECONDS;
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isOpen, isRunning, isFinished]);

  // Compute current cycle, phase, and phase countdown
  const cycleIndex = Math.floor(elapsedSeconds / cycleSeconds) + 1;
  const totalCycles = Math.ceil(SESSION_DURATION_SECONDS / cycleSeconds);
  const posInCycle = elapsedSeconds % cycleSeconds;

  let accum = 0;
  let currentPhase = pattern.phases[0];
  let phaseElapsed = 0;
  let phaseIndex = 0;

  for (let i = 0; i < pattern.phases.length; i++) {
    const ph = pattern.phases[i];
    if (posInCycle < accum + ph.seconds) {
      currentPhase = ph;
      phaseElapsed = posInCycle - accum;
      phaseIndex = i;
      break;
    }
    accum += ph.seconds;
  }

  const phaseSecondsLeft = Math.max(1, currentPhase.seconds - phaseElapsed);
  const remainingTotal = Math.max(0, SESSION_DURATION_SECONDS - elapsedSeconds);
  const progressRatio = elapsedSeconds / SESSION_DURATION_SECONDS;

  // Optional soft chime on phase change
  useEffect(() => {
    if (!isOpen || !isRunning || !soundEnabled) return;
    const key = `${pattern.id}-${cycleIndex}-${phaseIndex}`;
    if (lastPhaseKeyRef.current !== key) {
      lastPhaseKeyRef.current = key;
      const freq =
        currentPhase.label === 'Inhale'
          ? 432
          : currentPhase.label === 'Exhale'
            ? 324
            : 384;
      playSoftChime(freq);
    }
  }, [
    isOpen,
    isRunning,
    soundEnabled,
    pattern.id,
    cycleIndex,
    phaseIndex,
    currentPhase.label,
    playSoftChime,
  ]);

  if (!isOpen) return null;

  const handleRestart = () => {
    setElapsedSeconds(0);
    setIsRunning(true);
    lastPhaseKeyRef.current = '';
  };

  const handleSwitchPattern = (id: PatternId) => {
    setPatternId(id);
    setElapsedSeconds(0);
    setIsRunning(true);
    lastPhaseKeyRef.current = '';
  };

  const ringRadius = 78;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progressRatio);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="breath-anchor-title"
      onClick={onClose}
    >
      <div
        className="bg-gradient-to-b from-white via-sky-50/40 to-blue-50/30 rounded-t-[2rem] sm:rounded-[2.25rem] max-w-md w-full max-h-[92dvh] overflow-y-auto overscroll-contain px-5 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-7 border border-sky-100 shadow-2xl space-y-4 sm:space-y-5 text-center relative animate-ios-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* iOS Sheet Drag Handle (mobile) */}
        <div className="w-10 h-1.5 rounded-full bg-sky-200/90 mx-auto sm:hidden" aria-hidden="true" />

        {/* Top Row: Sound Toggle & Close */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full text-xs font-semibold border transition-all active:scale-95 ${
              soundEnabled
                ? 'bg-sky-100 text-sky-900 border-sky-300'
                : 'bg-white/80 text-slate-600 border-sky-100 hover:text-sky-800'
            }`}
            aria-pressed={soundEnabled}
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-sky-600" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-slate-400" />
            )}
            <span>{soundEnabled ? 'Chime On' : 'Chime Off'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 rounded-full bg-white/90 hover:bg-sky-100 text-slate-500 hover:text-slate-800 border border-sky-100 flex items-center justify-center transition-all active:scale-95"
            aria-label="Close Caregiver Breath Anchor"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Title */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100/80 text-sky-800 text-[11px] font-semibold">
            <Wind className="w-3.5 h-3.5 text-sky-600" />
            <span>60-Second Reset Tool</span>
          </div>
          <h3
            id="breath-anchor-title"
            className="text-xl font-bold text-slate-800 tracking-tight"
          >
            Caregiver Breath Anchor
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">
            Your loved one senses your calm before your words. Drop your shoulders and follow the circle.
          </p>
        </div>

        {/* Pattern Selector Pills */}
        <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap justify-start sm:justify-center gap-1.5 p-1.5 bg-sky-100/50 rounded-full border border-sky-200/60">
          {BREATH_PATTERNS.map((p) => {
            const active = p.id === patternId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSwitchPattern(p.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all active:scale-95 ${
                  active
                    ? 'bg-white text-sky-950 shadow-2xs border border-sky-200'
                    : 'text-slate-600 hover:text-sky-900'
                }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>

        {/* Interactive Breathing Orb + 60s Progress Ring */}
        {isFinished ? (
          <div className="py-6 px-4 bg-gradient-to-br from-emerald-50/90 via-sky-50 to-white rounded-[2rem] border border-emerald-200/80 space-y-3 animate-fade-in">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-2xs">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="text-base font-bold text-slate-900">
              60 Seconds Complete
            </div>
            <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">
              You gave your nervous system a real pause. Take one gentle breath before stepping back in.
            </p>
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold shadow-xs transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Breathe Another Minute</span>
            </button>
          </div>
        ) : (
          <div className="py-2 flex flex-col items-center space-y-3">
            <div className="relative w-48 h-48 flex items-center justify-center">
              {/* Outer 60-second progress SVG ring */}
              <svg
                width="192"
                height="192"
                viewBox="0 0 192 192"
                className="absolute inset-0 -rotate-90"
              >
                <circle
                  cx="96"
                  cy="96"
                  r={ringRadius}
                  fill="none"
                  stroke="#e0f2fe"
                  strokeWidth="6"
                />
                <circle
                  cx="96"
                  cy="96"
                  r={ringRadius}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-1000 linear"
                />
              </svg>

              {/* Expanding / Contracting Breathing Sphere */}
              <div
                className="w-28 h-28 rounded-full bg-gradient-to-tr from-sky-400 via-cyan-300 to-blue-200 shadow-lg shadow-sky-200/80 flex flex-col items-center justify-center text-sky-950 transition-transform duration-1000 ease-in-out border-4 border-white/90"
                style={{
                  transform: `scale(${isRunning ? currentPhase.scale : 1})`,
                }}
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-900">
                  {currentPhase.label}
                </span>
                <span className="text-3xl font-black text-slate-900 leading-none mt-0.5 tabular-nums">
                  {phaseSecondsLeft}
                </span>
              </div>
            </div>

            {/* Live Spoken Cue + Remaining Session Time */}
            <div className="space-y-1 min-h-[42px]">
              <p className="text-sm font-bold text-sky-950">
                {currentPhase.cue}
              </p>
              <p className="text-[11px] text-slate-500 font-medium tabular-nums">
                {remainingTotal}s left · Breath {Math.min(cycleIndex, totalCycles)} of {totalCycles}
              </p>
            </div>

            {/* Play / Pause & Restart Controls */}
            <div className="flex items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setIsRunning((r) => !r)}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-6 py-2.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold shadow-xs transition-all active:scale-95"
              >
                {isRunning ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Resume</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full bg-white hover:bg-sky-50 text-sky-900 border border-sky-200 text-sm font-semibold transition-all active:scale-95"
              >
                <RotateCcw className="w-4 h-4 text-sky-600" />
                <span>Restart</span>
              </button>
            </div>
          </div>
        )}

        <div className="text-xs text-slate-500 italic pt-1 border-t border-sky-100/80">
          "You are doing the best you can in a deeply demanding moment."
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[48px] py-3 rounded-full bg-sky-100/85 hover:bg-sky-200/80 text-sky-950 text-sm font-semibold transition-all active:scale-[0.98]"
        >
          Return to Learning
        </button>
      </div>
    </div>
  );
};
