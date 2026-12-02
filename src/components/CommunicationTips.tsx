import React, { useState, useEffect, useRef } from 'react';
import { COMMUNICATION_TIPS } from '../data/learningContent';
import { EvidenceCitations } from './EvidenceCitations';
import {
  Clock,
  ShieldCheck,
  MessageSquare,
  HeartHandshake,
  Brain,
  CheckCircle2,
  XCircle,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface CommunicationTipsProps {
  onOpenResources?: () => void;
}

type TipId = 'patience' | 'avoiding-arguments' | 'simple-language' | 'empathy';

export const CommunicationTips: React.FC<CommunicationTipsProps> = ({
  onOpenResources,
}) => {
  const [activeTipId, setActiveTipId] = useState<TipId>('patience');
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState<boolean>(false);
  const sheetBodyRef = useRef<HTMLDivElement | null>(null);

  const icons: Record<TipId, React.ComponentType<{ className?: string }>> = {
    patience: Clock,
    'avoiding-arguments': ShieldCheck,
    'simple-language': MessageSquare,
    empathy: HeartHandshake,
  };

  const activeTipIndex = Math.max(
    0,
    COMMUNICATION_TIPS.findIndex((t) => t.id === activeTipId)
  );
  const activeTip = COMMUNICATION_TIPS[activeTipIndex] || COMMUNICATION_TIPS[0];
  const ActiveIcon = icons[activeTip.id];

  const handleSelectTip = (tipId: TipId) => {
    setActiveTipId(tipId);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setIsMobileSheetOpen(true);
    }
  };

  const handleStepTip = (direction: -1 | 1) => {
    const nextIdx = Math.min(
      COMMUNICATION_TIPS.length - 1,
      Math.max(0, activeTipIndex + direction)
    );
    setActiveTipId(COMMUNICATION_TIPS[nextIdx].id);
    sheetBodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenResourcesFromSheet = () => {
    setIsMobileSheetOpen(false);
    onOpenResources?.();
  };

  useEffect(() => {
    if (!isMobileSheetOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileSheetOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const prevOverflow = document.body.style.overflow;
    if (window.innerWidth < 1024) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isMobileSheetOpen]);

  const renderTipDetails = (forSheet = false) => (
    <div className="divide-y divide-sky-100/90">
      {/* Why It Helps */}
      <div className="pb-4 sm:pb-5">
        <p className="text-sm text-slate-700 leading-relaxed">{activeTip.whyItHelps}</p>
      </div>

      {/* Try Saying vs Avoid Saying */}
      <div className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-emerald-50/85 p-3.5 sm:p-4 rounded-2xl space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Try Saying (Builds Calm & Safety)</span>
          </div>
          <p className="text-sm text-emerald-950 font-medium leading-relaxed">
            {activeTip.phraseComparison.helpful}
          </p>
        </div>

        <div className="bg-rose-50/70 p-3.5 sm:p-4 rounded-2xl space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-rose-900">
            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>Avoid Saying (Increases Stress)</span>
          </div>
          <p className="text-sm text-rose-950 italic leading-relaxed">
            {activeTip.phraseComparison.unhelpful}
          </p>
        </div>
      </div>

      {/* Gentle Practices (Clean numbered list, no nested boxes) */}
      <div className="py-4 sm:py-5 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Gentle Practices to Try
        </h4>
        <ol className="divide-y divide-sky-100/70">
          {activeTip.practicalStrategies.map((strategy, idx) => (
            <li
              key={idx}
              className="py-2.5 first:pt-0 last:pb-0 flex items-start gap-3"
            >
              <span className="w-6 h-6 rounded-full bg-sky-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 tabular-nums">
                {idx + 1}
              </span>
              <div className="min-w-0 space-y-0.5">
                <div className="text-sm font-bold text-slate-900">{strategy.title}</div>
                <p className="text-sm text-slate-600 leading-relaxed">{strategy.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Brain Science Note */}
      <div className="py-4 sm:py-5">
        <div className="bg-sky-50/85 p-3.5 sm:p-4 rounded-2xl flex items-start gap-3">
          <Brain className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
          <div className="text-sm text-slate-700 leading-relaxed">
            <span className="font-bold text-sky-950 block mb-0.5">
              What Is Happening in the Brain
            </span>
            {activeTip.brainScienceNote}
          </div>
        </div>
      </div>

      {/* Evidence Attribution */}
      <div className="pt-4">
        <EvidenceCitations
          resourceIds={activeTip.evidenceResourceIds || []}
          onOpenResources={forSheet ? handleOpenResourcesFromSheet : onOpenResources}
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Clean Header (No extra bubble or heavy outer box) */}
      <div className="px-1 sm:px-0 max-w-3xl">
        <h2 className="text-xl sm:text-3xl font-bold text-slate-800 tracking-tight">
          How to Communicate with Calm and Kindness
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
          When dementia changes how your loved one processes words, small adjustments in how we speak make the biggest difference.{' '}
          <span className="lg:hidden">Tap any tip below to read.</span>
        </p>
      </div>

      {/* Mobile iOS Grouped List Rows (Tap to open solid white sheet) */}
      <div className="lg:hidden bg-white rounded-[1.5rem] border border-sky-100/90 shadow-xs divide-y divide-sky-100/80 overflow-hidden">
        {COMMUNICATION_TIPS.map((tip, idx) => {
          const Icon = icons[tip.id];
          const isSelected = activeTipId === tip.id;
          return (
            <button
              key={tip.id}
              type="button"
              onClick={() => handleSelectTip(tip.id)}
              className={`w-full min-h-[70px] px-4 py-3.5 flex items-center gap-3.5 text-left transition-colors active:bg-sky-100/60 group ${
                isSelected ? 'bg-sky-50/60' : 'hover:bg-sky-50/40'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-sky-600 text-white'
                    : 'bg-sky-100/85 text-sky-700'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-sky-700 tabular-nums">
                  Tip {idx + 1} of {COMMUNICATION_TIPS.length}
                </div>
                <div className="text-sm font-bold text-slate-900 leading-snug truncate mt-0.5">
                  {tip.title}
                </div>
                <div className="text-xs text-slate-600 leading-snug line-clamp-1 mt-0.5">
                  {tip.subtitle}
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-sky-400 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </button>
          );
        })}
      </div>

      {/* Desktop Selector Tabs + Single Clean White Reading Panel */}
      <div className="hidden lg:block space-y-5">
        <div className="grid grid-cols-4 gap-3">
          {COMMUNICATION_TIPS.map((tip) => {
            const Icon = icons[tip.id];
            const isSelected = activeTipId === tip.id;
            return (
              <button
                key={tip.id}
                type="button"
                onClick={() => handleSelectTip(tip.id)}
                className={`text-left p-4 rounded-[1.5rem] border transition-all flex items-start gap-3 ${
                  isSelected
                    ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                    : 'bg-white text-slate-700 border-sky-100 hover:bg-sky-50/60 hover:border-sky-300 shadow-2xs'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-sky-100/85 text-sky-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3
                    className={`text-sm font-bold leading-snug ${
                      isSelected ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {tip.title}
                  </h3>
                  <p
                    className={`text-xs mt-1 leading-snug line-clamp-2 ${
                      isSelected ? 'text-sky-100' : 'text-slate-500'
                    }`}
                  >
                    {tip.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-[2rem] p-8 border border-sky-100/90 shadow-xs space-y-5">
          <div className="flex items-center gap-4 pb-4 border-b border-sky-100">
            <div className="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <ActiveIcon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">{activeTip.title}</h3>
              <p className="text-sm text-sky-800 font-medium mt-0.5">{activeTip.subtitle}</p>
            </div>
          </div>

          {renderTipDetails(false)}
        </div>
      </div>

      {/* Mobile iOS Solid-White Slide-Up Bottom Sheet */}
      {isMobileSheetOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-slate-900/55 backdrop-blur-xs flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="comm-tip-sheet-title"
          onClick={() => setIsMobileSheetOpen(false)}
        >
          <div
            className="bg-white rounded-t-[2rem] w-full max-w-xl max-h-[88dvh] flex flex-col border-t border-sky-100 shadow-2xl animate-ios-sheet-up overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Grab Handle & Tip Header */}
            <div className="px-4 pt-2.5 pb-3 border-b border-sky-100 bg-white shrink-0">
              <div
                className="w-10 h-1.5 rounded-full bg-sky-200/90 mx-auto mb-2.5"
                aria-hidden="true"
              />
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-sky-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-sky-700 truncate">
                      {activeTip.subtitle}
                    </div>
                    <h3
                      id="comm-tip-sheet-title"
                      className="text-base font-bold text-slate-900 leading-snug"
                    >
                      {activeTip.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsMobileSheetOpen(false)}
                  aria-label="Close communication tip"
                  className="w-11 h-11 rounded-full bg-sky-50 hover:bg-sky-100 text-slate-600 border border-sky-100 flex items-center justify-center shrink-0 active:scale-95 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Tip Content */}
            <div
              ref={sheetBodyRef}
              className="flex-1 overflow-y-auto overscroll-contain bg-white px-4 py-4"
            >
              {renderTipDetails(true)}
            </div>

            {/* Sticky Bottom Stepper Footer */}
            <div className="border-t border-sky-100 bg-white px-4 pt-2.5 pb-[calc(0.85rem+env(safe-area-inset-bottom))] shrink-0">
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 mb-2 px-0.5 tabular-nums">
                <span>
                  Tip {activeTipIndex + 1} of {COMMUNICATION_TIPS.length}
                </span>
                <span className="truncate max-w-[60%] text-right">{activeTip.title}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleStepTip(-1)}
                  disabled={activeTipIndex === 0}
                  className="min-h-[46px] px-4 py-2.5 rounded-full bg-white hover:bg-sky-50 border border-sky-200/90 text-sky-900 text-xs font-semibold flex items-center justify-center gap-1.5 shadow-2xs transition-all active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
                >
                  <ChevronLeft className="w-4 h-4 shrink-0" />
                  <span>Previous Tip</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleStepTip(1)}
                  disabled={activeTipIndex === COMMUNICATION_TIPS.length - 1}
                  className="min-h-[46px] px-4 py-2.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-all active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
                >
                  <span>Next Tip</span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
