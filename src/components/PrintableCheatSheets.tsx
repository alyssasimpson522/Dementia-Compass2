import React, { useState } from 'react';
import {
  FileText,
  Printer,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Wind,
  Layers,
  Heart,
} from 'lucide-react';

export const PrintableCheatSheets: React.FC = () => {
  const steps = [
    {
      num: 1,
      title: 'Stop & Breathe (5 Seconds)',
      icon: Wind,
      description: 'Do not react immediately. Drop your shoulders, unclench your jaw, and take 1 deep breath. When you are calm, they feel safer.',
      doThis: 'Breathe in for 4 seconds, exhale for 6 seconds.',
    },
    {
      num: 2,
      title: 'Approach from the Front at Eye Level',
      icon: EyeIcon,
      description: 'Never speak from behind, from around a corner, or from standing towering over them. Step into their field of view and crouch down.',
      doThis: 'Smile gently, make eye contact, and pause for 3 seconds before speaking.',
    },
    {
      num: 3,
      title: 'Validate the Emotion (Never the Facts)',
      icon: Heart,
      description: 'Even if the story makes no factual sense ("Someone took my horse!"), the emotion is 100% genuine fear or worry.',
      doThis: '"You are worried about the horse. That must feel so scary! I am right here with you."',
    },
    {
      num: 4,
      title: 'Gentle Redirection with Purpose',
      icon: Layers,
      description: 'Transition their attention to a sensory, comforting, or purposeful task that restores their feeling of capability.',
      doThis: '"Could you hold this warm cup of tea for me while we check on that?"',
    },
  ];

  function EyeIcon(props: { className?: string }) {
    return <Sparkles {...props} />;
  }

  const triggerWords = [
    {
      trigger: '"I already told you that five times!"',
      triggerReason: 'Shames their memory loss and raises anxiety.',
      connect: '"We have plenty of time. You are safe here with me."',
      connectWhy: 'Replaces panic with unconditional reassurance.',
    },
    {
      trigger: '"You can’t drive anymore, remember?"',
      triggerReason: 'Forces them to confront devastating loss of independence.',
      connect: '"I’d love to do the driving today so you can navigate or pick the music."',
      connectWhy: 'Preserves dignity and shared purpose.',
    },
    {
      trigger: '"Mom, you need to shower right now. You stink."',
      triggerReason: 'Humiliating, confrontational, triggers defensive fight-or-flight.',
      connect: '"Let’s wash up with this lovely warm scented washcloth and get cozy."',
      connectWhy: 'Breaks the scary multi-step shower into comforting warmth.',
    },
    {
      trigger: '"Don’t you remember your grandson’s name?"',
      triggerReason: 'Turns family encounters into stressful recall tests.',
      connect: '"Look, here comes your wonderful grandson David! He brought you fresh flowers."',
      connectWhy: 'Gracefully feeds the information without testing them.',
    },
  ];

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="bg-gradient-to-b from-white/95 via-sky-50/30 to-blue-50/20 rounded-[2.5rem] border border-sky-100/80 p-6 sm:p-9 shadow-sm shadow-sky-100/50">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/70 border border-sky-200/60 text-xs font-semibold text-sky-800 mb-2.5 shadow-2xs">
              <FileText className="w-3.5 h-3.5 text-sky-600" />
              <span>Infographics & Quick Guides</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
              Easy-to-Read Pocket Infographics
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Visual, logical quick-reference charts you can print or screenshot for your refrigerator and care station.
            </p>
          </div>

          <button
            onClick={() => window.print()}
            className="self-start sm:self-auto flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-sky-50 text-sky-900 border border-sky-200 text-xs font-semibold transition-all shadow-2xs hover:scale-102"
          >
            <Printer className="w-4 h-4" />
            <span>Print Quick Guides</span>
          </button>
        </div>
      </div>

      {/* Infographic 1: The 4-Step De-escalation Protocol */}
      <div className="bg-white/90 rounded-[2.5rem] border border-sky-100/80 p-6 sm:p-9 shadow-sm shadow-sky-100/40 space-y-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200/60 inline-block mb-1">
            Infographic #1
          </span>
          <h3 className="text-xl font-bold text-slate-800 mt-1">
            The 4-Step Gentle De-escalation Protocol
          </h3>
          <p className="text-xs text-slate-500">
            Use this sequence when agitation or resistance begins. Follow the steps in order:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.num}
                className="bg-sky-50/50 rounded-2xl p-5 border border-sky-200/60 flex flex-col justify-between relative shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-8 h-8 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                      {st.num}
                    </span>
                    <Icon className="w-4 h-4 text-sky-600" />
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900 mb-1.5">{st.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">{st.description}</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-sky-100 text-[11px] text-sky-950 font-medium">
                  <span className="font-bold text-sky-800">Say/Do: </span>
                  {st.doThis}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Infographic 2: Words that Trigger vs Words that Connect */}
      <div className="bg-white/90 rounded-[2.5rem] border border-sky-100/80 p-6 sm:p-9 shadow-sm shadow-sky-100/40 space-y-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200/60 inline-block mb-1">
            Infographic #2
          </span>
          <h3 className="text-xl font-bold text-slate-800 mt-1">
            Words That Trigger vs. Words That Connect
          </h3>
          <p className="text-xs text-slate-500">
            A small shift in vocabulary changes how the brain perceives safety and dignity:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {triggerWords.map((item, idx) => (
            <div
              key={idx}
              className="bg-sky-50/40 rounded-2xl p-5 border border-sky-100/90 space-y-3.5 shadow-2xs"
            >
              {/* Trigger */}
              <div className="bg-rose-50/70 p-3.5 rounded-2xl border border-rose-200/70">
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-900 mb-1">
                  <XCircle className="w-3.5 h-3.5 text-rose-600" />
                  <span>Instead of this (Triggers Defense):</span>
                </div>
                <p className="text-xs text-rose-950 font-semibold italic">{item.trigger}</p>
                <p className="text-[11px] text-rose-800/80 mt-1">{item.triggerReason}</p>
              </div>

              {/* Connect */}
              <div className="bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-200/70">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Try this (Builds Safety & Calm):</span>
                </div>
                <p className="text-xs text-emerald-950 font-semibold">{item.connect}</p>
                <p className="text-[11px] text-emerald-800/80 mt-1">{item.connectWhy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
