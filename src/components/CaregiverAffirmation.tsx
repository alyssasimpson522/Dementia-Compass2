import React, { useState } from 'react';
import { Heart, RefreshCw } from 'lucide-react';

interface Affirmation {
  text: string;
  reflection: string;
}

const CAREGIVER_AFFIRMATIONS: Affirmation[] = [
  {
    text: 'You do not have to be a dementia expert today. Your warmth, patience, and willingness to pause are already more healing than perfect words.',
    reflection: 'Progress over perfection',
  },
  {
    text: 'When a behavioral storm rises, remember: your loved one is not giving you a hard time — they are having a hard time navigating a confusing world.',
    reflection: 'Seeing the unmet need',
  },
  {
    text: 'It is completely okay to step out of the room for sixty seconds to catch your breath. Caring for your own nervous system is caring for them, too.',
    reflection: 'Gentle self-compassion',
  },
  {
    text: 'You are allowed to grieve the person you remember while learning new, tender ways to connect with who they are right now.',
    reflection: 'Honoring your heart',
  },
  {
    text: 'A small moment of calm — a shared cup of warm tea, a gentle hand hold, a quiet smile — counts as a complete caregiving success.',
    reflection: 'Celebrating small moments',
  },
  {
    text: 'When your loved one forgets your name or says something hurtful out of fear, that is the disease speaking — never the love they carry for you.',
    reflection: 'Protecting your peace',
  },
  {
    text: 'You do not need to win an argument or correct every memory. Choosing peace over factual accuracy is an act of deep kindness for both of you.',
    reflection: 'Choosing connection',
  },
  {
    text: 'Every caregiver starts with zero experience. Every clue you notice and every gentle pause you practice makes tomorrow a little lighter.',
    reflection: 'Learning as you go',
  },
  {
    text: 'Notice how your shoulders feel right now. Drop them gently away from your ears, soften your jaw, and remind yourself you are doing enough.',
    reflection: 'A quiet exhale',
  },
  {
    text: 'Your loved one may forget what happened ten minutes ago, yet the feeling of safety your calm voice gives them lingers deep inside.',
    reflection: 'The power of presence',
  },
  {
    text: 'Hard afternoons do not erase the care you have given all day. Be as gentle with yourself tonight as you are trying to be with them.',
    reflection: 'Releasing guilt',
  },
  {
    text: 'Asking for help or reading to understand what is happening in their brain is a sign of strength and devotion, never weakness.',
    reflection: 'Growing in clarity',
  },
];

const LAST_INDEX_KEY = 'gentleclarity_last_affirmation_idx';

function pickRandomIndex(): number {
  if (CAREGIVER_AFFIRMATIONS.length <= 1) return 0;
  let lastIdx: number | null = null;
  try {
    const stored = sessionStorage.getItem(LAST_INDEX_KEY);
    if (stored !== null) {
      lastIdx = parseInt(stored, 10);
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }

  let nextIdx = Math.floor(Math.random() * CAREGIVER_AFFIRMATIONS.length);
  if (lastIdx !== null && nextIdx === lastIdx) {
    nextIdx = (nextIdx + 1 + Math.floor(Math.random() * (CAREGIVER_AFFIRMATIONS.length - 1))) % CAREGIVER_AFFIRMATIONS.length;
  }

  try {
    sessionStorage.setItem(LAST_INDEX_KEY, String(nextIdx));
  } catch {
    // Ignore storage access errors
  }

  return nextIdx;
}

export const CaregiverAffirmation: React.FC = () => {
  const [index, setIndex] = useState<number>(() => pickRandomIndex());

  const handleNextAffirmation = () => {
    setIndex((prev) => {
      let next = Math.floor(Math.random() * CAREGIVER_AFFIRMATIONS.length);
      if (next === prev && CAREGIVER_AFFIRMATIONS.length > 1) {
        next = (prev + 1) % CAREGIVER_AFFIRMATIONS.length;
      }
      try {
        sessionStorage.setItem(LAST_INDEX_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const current = CAREGIVER_AFFIRMATIONS[index];

  return (
    <aside
      aria-label="Daily Caregiver Affirmation"
      className="p-4 sm:px-8 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 bg-gradient-to-r from-sky-50/75 via-white/70 to-blue-50/75 rounded-[1.5rem] sm:rounded-[2rem] border border-sky-100/80 shadow-2xs"
    >
      <div className="flex items-start sm:items-center gap-3 sm:gap-3.5 max-w-4xl">
        <div className="w-8 h-8 rounded-full bg-sky-100/90 text-sky-600 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
          <Heart className="w-4 h-4 fill-sky-200 text-sky-600" />
        </div>
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-sky-700 font-medium">
            <span>Daily Caregiver Affirmation</span>
            <span aria-hidden="true" className="text-sky-300">·</span>
            <span className="text-slate-500">{current.reflection}</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed italic">
            “{current.text}”
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={handleNextAffirmation}
        aria-label="Show another caregiver affirmation"
        className="self-end sm:self-center shrink-0 inline-flex items-center gap-1.5 text-[11px] font-medium text-sky-700 hover:text-sky-900 px-3 py-1.5 rounded-full hover:bg-sky-100/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      >
        <RefreshCw className="w-3 h-3" />
        <span>Another note</span>
      </button>
    </aside>
  );
};
