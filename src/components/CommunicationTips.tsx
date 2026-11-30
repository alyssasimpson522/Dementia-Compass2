import React, { useState } from 'react';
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
  Sparkles,
} from 'lucide-react';

interface CommunicationTipsProps {
  onOpenResources?: () => void;
}

export const CommunicationTips: React.FC<CommunicationTipsProps> = ({
  onOpenResources,
}) => {
  const [activeTipId, setActiveTipId] = useState<'patience' | 'avoiding-arguments' | 'simple-language' | 'empathy'>('patience');

  const icons = {
    patience: Clock,
    'avoiding-arguments': ShieldCheck,
    'simple-language': MessageSquare,
    empathy: HeartHandshake,
  };

  const activeTip = COMMUNICATION_TIPS.find((t) => t.id === activeTipId) || COMMUNICATION_TIPS[0];
  const ActiveIcon = icons[activeTip.id];

  return (
    <div className="bg-gradient-to-b from-white/95 via-sky-50/30 to-blue-50/20 rounded-[1.75rem] sm:rounded-[2.5rem] border border-sky-100/80 p-4 sm:p-9 shadow-sm shadow-sky-100/50 space-y-5 sm:space-y-7">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/70 border border-sky-200/60 text-xs font-semibold text-sky-800 mb-2.5 shadow-2xs">
          <MessageSquare className="w-3.5 h-3.5 text-sky-600" />
          <span>Communication Tips · 4 Core Pillars</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
          How to Communicate with Calm and Kindness
        </h2>
        <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
          When dementia changes how your loved one processes words, small adjustments in how we speak make the biggest difference. Explore all four key principles below.
        </p>
      </div>

      {/* 4 Interactive Tip Selector Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
        {COMMUNICATION_TIPS.map((tip) => {
          const Icon = icons[tip.id];
          const isSelected = activeTipId === tip.id;
          return (
            <button
              key={tip.id}
              onClick={() => setActiveTipId(tip.id)}
              className={`text-left p-3.5 sm:p-4 rounded-[1.25rem] sm:rounded-[1.75rem] border transition-all flex flex-col justify-between ${
                isSelected
                  ? 'bg-sky-600 text-white border-sky-600 shadow-sm scale-101'
                  : 'bg-white/90 text-slate-700 border-sky-100 hover:bg-sky-50/70 hover:border-sky-300 shadow-2xs'
              }`}
            >
              <div>
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center mb-2.5 sm:mb-3 ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-sky-100/80 text-sky-700'
                  }`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h3 className={`text-sm font-bold leading-snug ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                  {tip.title}
                </h3>
                <p className={`text-xs mt-1 leading-snug ${isSelected ? 'text-sky-100' : 'text-slate-500'}`}>
                  {tip.subtitle}
                </p>
              </div>
              <div
                className={`mt-2.5 sm:mt-3 pt-2 border-t text-[11px] font-semibold ${
                  isSelected ? 'border-white/20 text-sky-100' : 'border-sky-100 text-sky-700'
                }`}
              >
                {isSelected ? 'Currently viewing' : 'Read guide →'}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Section Deep Dive */}
      <div className="bg-white/90 rounded-[1.5rem] sm:rounded-[2rem] p-4 sm:p-8 border border-sky-100 shadow-sm shadow-sky-100/40 space-y-5 sm:space-y-6">
        <div className="flex items-start gap-3.5 sm:gap-4 border-b border-sky-100/80 pb-4 sm:pb-5">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-sky-400 to-blue-500 text-white flex items-center justify-center shrink-0 shadow-xs">
            <ActiveIcon className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">{activeTip.title}</h3>
            <p className="text-sm text-sky-800 font-medium mt-0.5">{activeTip.subtitle}</p>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{activeTip.whyItHelps}</p>
          </div>
        </div>

        {/* Brain Science Note */}
        <div className="bg-gradient-to-r from-sky-50 via-blue-50/60 to-sky-50 p-4 rounded-2xl border border-sky-200/70 flex items-start gap-3">
          <Brain className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
          <div className="text-sm text-slate-700 leading-relaxed">
            <span className="font-bold text-sky-950 block mb-0.5">What Is Happening in the Brain:</span>
            {activeTip.brainScienceNote}
          </div>
        </div>

        {/* Practical Strategies */}
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>Gentle Practices to Try</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-3.5">
            {activeTip.practicalStrategies.map((strategy, idx) => (
              <div
                key={idx}
                className="bg-sky-50/50 p-4 rounded-2xl border border-sky-100/90 space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-sky-600 text-white flex items-center justify-center text-[11px] font-bold shrink-0">
                    {idx + 1}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900">{strategy.title}</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{strategy.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Side-by-Side Unhelpful vs Helpful Phrasing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 pt-1">
          <div className="bg-rose-50/60 border border-rose-200/70 p-4 rounded-2xl space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-900">
              <XCircle className="w-4 h-4 text-rose-600" />
              <span>Unhelpful (Increases Stress)</span>
            </div>
            <p className="text-sm text-rose-950 italic leading-relaxed">
              {activeTip.phraseComparison.unhelpful}
            </p>
          </div>

          <div className="bg-emerald-50/75 border border-emerald-200/80 p-4 rounded-2xl space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Helpful (Builds Calm & Safety)</span>
            </div>
            <p className="text-sm text-emerald-950 font-medium leading-relaxed">
              {activeTip.phraseComparison.helpful}
            </p>
          </div>
        </div>

        {/* Evidence attribution linked to Additional Resources */}
        <EvidenceCitations
          resourceIds={activeTip.evidenceResourceIds || []}
          onOpenResources={onOpenResources}
        />
      </div>
    </div>
  );
};
