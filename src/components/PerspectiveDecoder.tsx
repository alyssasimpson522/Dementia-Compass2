import React, { useState, useRef } from 'react';
import { PERSPECTIVE_DECODERS } from '../data/learningContent';
import { EvidenceCitations } from './EvidenceCitations';
import { ProgressCompass } from './ProgressCompass';
import {
  Search,
  MessageCircle,
  AlertCircle,
  Heart,
  ArrowRightLeft,
  CheckCircle2,
  Circle,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface PerspectiveDecoderProps {
  onOpenResources?: () => void;
  completedCardIds?: string[];
  onToggleCardCompleted?: (cardId: string) => void;
}

export const PerspectiveDecoder: React.FC<PerspectiveDecoderProps> = ({
  onOpenResources,
  completedCardIds = [],
  onToggleCardCompleted,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'cards' | 'sideBySide'>('cards');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Situations' },
    { id: 'repetitive', label: 'Repetitive Questions & Names' },
    { id: 'wandering', label: 'Wanting to Go Home' },
    { id: 'shadowing', label: 'Shadowing / Following' },
    { id: 'resistance', label: 'Care Resistance' },
    { id: 'paranoia', label: 'Accusations / Paranoia' },
  ];

  const filteredCards =
    selectedCategory === 'all'
      ? PERSPECTIVE_DECODERS
      : PERSPECTIVE_DECODERS.filter((c) => c.category === selectedCategory);

  const safeIndex =
    filteredCards.length > 0 ? Math.min(currentIndex, filteredCards.length - 1) : 0;
  const activeCard = filteredCards[safeIndex];

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentIndex(0);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(filteredCards.length - 1, prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    const dy = e.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0 && safeIndex < filteredCards.length - 1) {
        handleNext();
      } else if (dx > 0 && safeIndex > 0) {
        handlePrev();
      }
    }
  };

  const completedCount = completedCardIds.length;
  const totalCount = PERSPECTIVE_DECODERS.length;

  const renderDecoderCard = (card: (typeof PERSPECTIVE_DECODERS)[number]) => {
    const isDone = completedCardIds.includes(card.id);
    return (
      <div
        key={card.id}
        className={`bg-white/95 rounded-[1.5rem] sm:rounded-[2rem] border p-4 sm:p-6 shadow-sm shadow-sky-100/40 transition-all flex flex-col justify-between space-y-3.5 sm:space-y-4 ${
          isDone ? 'border-emerald-200/90 ring-1 ring-emerald-100' : 'border-sky-100/90 hover:border-sky-200'
        }`}
      >
        <div className="space-y-3 sm:space-y-4">
          {/* Category indicator */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-sky-700 font-semibold">
            <span className="uppercase tracking-wider text-[10px] bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200/60 font-bold">
              {card.category}
            </span>
            <span className="bg-sky-100/70 px-3 py-1 rounded-full border border-sky-200/60 text-sky-900 text-[11px]">
              {card.underlyingNeed}
            </span>
          </div>

          {/* Behavior vs Internal Experience */}
          <div className="space-y-2.5 sm:space-y-3">
            <div className="bg-sky-50/50 p-3 sm:p-4 rounded-2xl border border-sky-100/80">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1">
                <span className="w-2 h-2 rounded-full bg-slate-400" />
                <span>What You Hear or See:</span>
              </div>
              <p className="text-sm text-slate-700 italic font-medium">"{card.observableBehavior}"</p>
            </div>

            <div className="bg-gradient-to-r from-sky-50 via-blue-50/60 to-sky-50 p-3 sm:p-4 rounded-2xl border border-sky-200/70">
              <div className="flex items-center gap-1.5 text-xs font-bold text-sky-900 mb-1">
                <Heart className="w-3.5 h-3.5 text-sky-600 fill-sky-200" />
                <span>What Their Brain is Truly Experiencing:</span>
              </div>
              <p className="text-sm text-sky-950 leading-relaxed font-normal">
                {card.internalExperience}
              </p>
            </div>
          </div>
        </div>

        {/* Response Section */}
        <div className="pt-2.5 sm:pt-3 border-t border-sky-100/80 space-y-2.5">
          <div className="bg-emerald-50/80 border border-emerald-200/80 p-3 sm:p-3.5 rounded-2xl">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 mb-1">
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>Try Saying:</span>
            </div>
            <p className="text-sm text-emerald-950 font-medium leading-relaxed">{card.whatToSay}</p>
          </div>

          <div className="bg-rose-50/60 border border-rose-200/60 p-3 sm:p-3.5 rounded-2xl">
            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-900 mb-0.5">
              <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
              <span>Avoid Saying:</span>
            </div>
            <p className="text-sm text-rose-900 line-through opacity-80">{card.whatToAvoid}</p>
          </div>

          {onToggleCardCompleted && (
            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={() => onToggleCardCompleted(card.id)}
                className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold transition-all active:scale-[0.98] ${
                  isDone
                    ? 'bg-emerald-100/90 text-emerald-900 border border-emerald-300 shadow-2xs'
                    : 'bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200/80'
                }`}
              >
                {isDone ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Practiced!</span>
                  </>
                ) : (
                  <>
                    <Circle className="w-3.5 h-3.5 text-sky-500" />
                    <span>Got it · Mark Practiced</span>
                  </>
                )}
              </button>
            </div>
          )}

          {card.evidenceResourceIds && (
            <EvidenceCitations
              resourceIds={card.evidenceResourceIds}
              onOpenResources={onOpenResources}
              label="Evidence:"
            />
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      id="perspective-decoder"
      className="bg-gradient-to-b from-white/95 via-sky-50/30 to-blue-50/20 rounded-[1.75rem] sm:rounded-[2.5rem] border border-sky-100/80 p-3.5 sm:p-9 shadow-sm shadow-sky-100/50 space-y-4 sm:space-y-7 scroll-mt-24"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-sky-100/70 border border-sky-200/60 text-[11px] sm:text-xs font-semibold text-sky-800 mb-2 shadow-2xs">
            <Search className="w-3.5 h-3.5 text-sky-600" />
            <span>Real-Life Examples · Everyday Conversations</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-bold text-slate-800 tracking-tight">
            What to Say Instead in Common Situations
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
            Compare how a natural instinct to correct facts can escalate fear, and practice gentle phrases that bring calm.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-center">
          {/* Progress Compass Badge */}
          <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-[1.5rem] sm:rounded-[1.75rem] bg-gradient-to-r from-cyan-50/80 via-white to-sky-50 border border-sky-200/80 shadow-xs">
            <ProgressCompass
              completed={completedCount}
              total={totalCount}
              size="sm"
              accent="aqua"
            />
            <div className="leading-tight">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-sky-700">
                <Sparkles className="w-3 h-3 text-cyan-500" />
                <span>Progress Compass</span>
              </div>
              <div className="text-xs font-bold text-slate-800 mt-0.5 tabular-nums">
                {completedCount === totalCount
                  ? 'All situations practiced!'
                  : `${completedCount} of ${totalCount} practiced`}
              </div>
              <div className="text-[10px] text-slate-500">Tap “Got it” on any card</div>
            </div>
          </div>

          {/* Desktop View toggle pill (hidden on phones since mobile uses the single-card stepper) */}
          <div className="hidden md:flex items-center gap-1 p-1 bg-sky-100/50 rounded-full border border-sky-200/60 text-xs">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`px-3.5 py-1.5 rounded-full font-semibold transition-all ${
                viewMode === 'cards'
                  ? 'bg-white text-sky-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Stacked Cards
            </button>
            <button
              type="button"
              onClick={() => setViewMode('sideBySide')}
              className={`px-3.5 py-1.5 rounded-full font-semibold transition-all ${
                viewMode === 'sideBySide'
                  ? 'bg-white text-sky-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Side-by-Side
            </button>
          </div>
        </div>
      </div>

      {/* Category filter pill buttons */}
      <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 sm:gap-2 p-1.5 bg-sky-100/50 rounded-full border border-sky-200/50">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleSelectCategory(cat.id)}
              className={`min-h-[40px] sm:min-h-[36px] px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] ${
                isSelected
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-sky-900 hover:bg-sky-50/70'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Mobile One-at-a-Time Card Deck / Stepper */}
      {activeCard && (
        <div className="md:hidden space-y-3">
          {/* Compact Stepper Header + Interactive Dots */}
          <div className="flex items-center justify-between gap-3 px-1">
            <span className="text-xs font-semibold text-slate-600 tabular-nums">
              Situation {safeIndex + 1} of {filteredCards.length}
            </span>

            {filteredCards.length > 1 && (
              <div className="flex items-center gap-0.5" role="tablist" aria-label="Choose situation card">
                {filteredCards.map((card, idx) => {
                  const isActive = idx === safeIndex;
                  const isCardDone = completedCardIds.includes(card.id);
                  return (
                    <button
                      key={card.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Situation ${idx + 1}${isCardDone ? ' (practiced)' : ''}`}
                      onClick={() => setCurrentIndex(idx)}
                      className="min-w-[24px] min-h-[32px] flex items-center justify-center"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all ${
                          isActive
                            ? 'w-5 bg-sky-600'
                            : isCardDone
                              ? 'w-2 bg-emerald-400'
                              : 'w-2 bg-sky-200'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Swipeable Active Card */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="touch-pan-y"
          >
            {renderDecoderCard(activeCard)}
          </div>

          {/* Thumb-Friendly Previous / Next Stepper Buttons */}
          {filteredCards.length > 1 && (
            <div className="grid grid-cols-2 gap-2.5 pt-0.5">
              <button
                type="button"
                onClick={handlePrev}
                disabled={safeIndex === 0}
                className="min-h-[46px] px-4 py-2.5 rounded-full bg-white hover:bg-sky-50 border border-sky-200/90 text-sky-900 text-xs font-semibold flex items-center justify-center gap-1.5 shadow-2xs transition-all active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={safeIndex === filteredCards.length - 1}
                className="min-h-[46px] px-4 py-2.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-all active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
              >
                <span>Next Situation</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tablet & Desktop Card Grid */}
      <div
        className={
          viewMode === 'cards'
            ? 'hidden md:grid md:grid-cols-2 gap-5'
            : 'hidden md:block space-y-5'
        }
      >
        {filteredCards.map((card) => renderDecoderCard(card))}
      </div>

      {/* Dementia Communication Rule of Thumb */}
      <div className="bg-gradient-to-r from-sky-100/70 via-sky-50 to-blue-50/60 rounded-2xl p-4 sm:p-5 border border-sky-200/70 flex items-start gap-3.5">
        <ArrowRightLeft className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
        <div className="text-sm text-sky-900 leading-relaxed">
          <span className="font-bold text-sky-950">The Golden Rule of Dementia Communication: </span>
          Never try to bring them into your reality; enter theirs. Validate the emotion first (fear, love, confusion)
          before gently redirecting to a comforting sensory activity.
        </div>
      </div>
    </div>
  );
};

