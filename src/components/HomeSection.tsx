import React from 'react';
import {
  Sparkles,
  BookOpen,
  MessageCircleHeart,
  Search,
  Library,
  Bot,
  Wind,
  ArrowRight,
  Heart,
  Zap,
  NotebookPen,
} from 'lucide-react';
import { CaregiverAffirmation } from './CaregiverAffirmation';
import { ProgressCompass } from './ProgressCompass';

interface HomeSectionProps {
  onNavigate: (tabId: string, sectionAnchor?: string) => void;
  onStartBreathe: () => void;
  completedDecoderCount: number;
  totalDecoderCount: number;
  completedScenarioCount: number;
  totalScenarioCount: number;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  onNavigate,
  onStartBreathe,
  completedDecoderCount,
  totalDecoderCount,
  completedScenarioCount,
  totalScenarioCount,
}) => {
  const totalDone = completedDecoderCount + completedScenarioCount;
  const totalAll = totalDecoderCount + totalScenarioCount;

  const decoderQuip =
    completedDecoderCount === 0
      ? 'Ready to swap tricky phrases for calm ones?'
      : completedDecoderCount === totalDecoderCount
        ? 'Voice of calm unlocked — every phrase practiced!'
        : `${totalDecoderCount - completedDecoderCount} more conversation ${
            totalDecoderCount - completedDecoderCount === 1 ? 'card' : 'cards'
          } waiting for you.`;

  const detectiveQuip =
    completedScenarioCount === 0
      ? 'Put on your sleuth hat & uncover hidden triggers!'
      : completedScenarioCount === totalScenarioCount
        ? 'Master Behavior Detective — all mysteries cracked!'
        : `${totalScenarioCount - completedScenarioCount} more case ${
            totalScenarioCount - completedScenarioCount === 1 ? 'file' : 'files'
          } to crack.`;

  const guideCards = [
    {
      id: 'understanding',
      title: 'Understanding Dementia',
      subtitle: 'See what lies beneath the surface',
      description:
        'Explore a gentle explanation of how dementia affects communication and interact with the Dementia Behavior Iceberg.',
      icon: BookOpen,
      cta: 'Explore the Iceberg',
    },
    {
      id: 'tips',
      title: 'Communication Tips',
      subtitle: 'Four everyday pillars of calm connection',
      description:
        'Learn practical guidance on patience, avoiding arguments, using simple language, and leading with empathy.',
      icon: MessageCircleHeart,
      cta: 'Read the 4 Tips',
    },
    {
      id: 'examples',
      title: 'Real-Life Examples',
      subtitle: 'Helpful vs. unhelpful things to say',
      description:
        'Compare everyday phrases in common situations and step through interactive Behavior Detective case studies.',
      icon: Search,
      cta: 'View Real Examples',
    },
    {
      id: 'journal',
      title: 'Private Caregiver Journal',
      subtitle: 'Quick daily observations on device',
      description:
        'Jot down moments, patterns, or questions for your doctor—saved privately right in your browser.',
      icon: NotebookPen,
      cta: 'Open Journal',
    },
    {
      id: 'resources',
      title: 'Additional Resources',
      subtitle: 'Research & trusted organizations',
      description:
        'Browse reliable articles, educational materials, 24/7 helplines, and the peer-reviewed sources behind this guide.',
      icon: Library,
      cta: 'Browse Sources',
    },
    {
      id: 'qa',
      title: 'Ask a Care Question (AI Q&A)',
      subtitle: 'Grounded in approved research',
      description:
        'Ask a question about a behavioral moment or communication challenge and receive gentle guidance from trusted sources.',
      icon: Bot,
      cta: 'Ask a Question',
    },
  ];

  return (
    <div className="space-y-5 sm:space-y-7">
      {/* Soft, Cloud-Curved Hero Welcome Banner */}
      <section className="bg-gradient-to-br from-white via-sky-50/90 to-blue-50/70 rounded-[1.75rem] sm:rounded-[2.5rem] border border-sky-100/90 p-4 sm:p-10 relative overflow-hidden shadow-sm shadow-sky-100/60">
        <div className="absolute right-0 top-0 -mt-12 -mr-12 w-64 h-64 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 -mb-10 w-48 h-48 bg-blue-100/40 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-sky-100/80 border border-sky-200/70 text-[11px] sm:text-xs font-semibold text-sky-800 mb-3 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>Welcome to Dementia Compass · Family Caregiver Learning Space</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
            Caring with Calm, Clarity, and{' '}
            <span className="text-sky-700 font-bold">Understanding</span>
          </h1>

          <p className="text-sm text-slate-600 mt-2.5 sm:mt-3 leading-relaxed max-w-2xl">
            Stepping into caregiving for a loved one with dementia—especially with little or no prior experience—can feel overwhelming. Dementia Compass was created to help family members understand <strong>why behavioral changes happen</strong>, how dementia affects communication, and how small, compassionate shifts can bring peace to everyday moments.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('understanding')}
              className="px-5 py-2.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition-all hover:scale-102"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Start Learning: Understanding Dementia</span>
            </button>

            <button
              onClick={() => onNavigate('qa')}
              className="px-5 py-2.5 rounded-full bg-white hover:bg-sky-50 text-sky-900 border border-sky-200/80 text-xs font-semibold flex items-center gap-2 shadow-2xs transition-all hover:scale-102"
            >
              <Bot className="w-3.5 h-3.5 text-sky-600" />
              <span>Ask a Question (AI Q&A)</span>
            </button>

            <button
              onClick={onStartBreathe}
              className="px-4 py-2.5 rounded-full bg-sky-100/80 hover:bg-sky-200/80 text-sky-900 text-xs font-medium flex items-center gap-1.5 border border-sky-200/60 transition-colors"
            >
              <Wind className="w-3.5 h-3.5 text-sky-700" />
              <span>60-Second Caregiver Breath</span>
            </button>
          </div>
        </div>
      </section>

      {/* Soft Daily Caregiver Affirmation directly below hero banner */}
      <CaregiverAffirmation />

      {/* Spunky, Attention-Grabbing Progress Compass Spotlight */}
      <section className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem] bg-gradient-to-br from-sky-100/90 via-cyan-50/85 to-indigo-100/80 border-2 border-sky-200/90 p-4 sm:p-8 shadow-md shadow-sky-200/50">
        {/* Playful ambient floating blobs & confetti dots */}
        <div className="absolute -top-10 -left-10 w-44 h-44 bg-cyan-300/30 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-8 w-52 h-52 bg-indigo-300/25 rounded-full blur-3xl pointer-events-none" />
        <span className="absolute top-6 right-10 w-2.5 h-2.5 rounded-full bg-cyan-400/70 animate-bounce pointer-events-none" />
        <span className="absolute bottom-7 left-1/2 w-2 h-2 rounded-full bg-indigo-400/60 animate-pulse pointer-events-none" />

        <div className="relative z-10 space-y-4 sm:space-y-5">
          {/* Spunky Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-sky-600 via-cyan-600 to-indigo-600 text-white text-[11px] font-bold tracking-wide shadow-sm -rotate-1 mb-2">
                <Zap className="w-3.5 h-3.5 fill-amber-300 text-amber-200" />
                <span>SCENARIO TRACKER</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Progress Compass
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Tap a compass to jump in—each solved scenario turns the arrow closer to True North!
              </p>
            </div>

            <div className="self-start sm:self-center inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-sky-200 shadow-xs text-xs font-extrabold text-sky-950">
              <Sparkles className="w-4 h-4 text-cyan-600" />
              <span>
                {totalDone} / {totalAll} Scenarios Completed
              </span>
            </div>
          </div>

          {/* Two Vibrant Interactive Progress Compasses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {/* PerspectiveDecoder Compass Pod */}
            <button
              type="button"
              onClick={() => onNavigate('examples', 'perspective-decoder')}
              className="group text-left bg-white/90 hover:bg-white rounded-[1.5rem] sm:rounded-[2rem] p-4 sm:p-5 border-2 border-cyan-200/80 hover:border-cyan-400 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-[0.99] transition-all flex items-center gap-3.5 sm:gap-5"
            >
              <ProgressCompass
                completed={completedDecoderCount}
                total={totalDecoderCount}
                size="lg"
                accent="aqua"
                caption="done"
              />
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-100/80 text-cyan-900 text-[10px] font-bold uppercase tracking-wider">
                  <Search className="w-3 h-3 text-cyan-700" />
                  <span>Perspective Decoder</span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                  Helpful Things to Say
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{decoderQuip}</p>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-700 group-hover:text-cyan-900 pt-0.5">
                  <span>Practice Phrases</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </button>

            {/* ScenarioDetective Compass Pod */}
            <button
              type="button"
              onClick={() => onNavigate('examples', 'scenario-detective')}
              className="group text-left bg-white/90 hover:bg-white rounded-[1.5rem] sm:rounded-[2rem] p-4 sm:p-5 border-2 border-indigo-200/80 hover:border-indigo-400 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-[0.99] transition-all flex items-center gap-3.5 sm:gap-5"
            >
              <ProgressCompass
                completed={completedScenarioCount}
                total={totalScenarioCount}
                size="lg"
                accent="violet"
                caption="solved"
              />
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-100/80 text-indigo-900 text-[10px] font-bold uppercase tracking-wider">
                  <Search className="w-3 h-3 text-indigo-700" />
                  <span>Scenario Detective</span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                  Behavior Mystery Cases
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{detectiveQuip}</p>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 group-hover:text-indigo-900 pt-0.5">
                  <span>Investigate Cases</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* App Purpose & Guided Learning Map */}
      <section className="bg-gradient-to-b from-white/95 via-sky-50/30 to-blue-50/20 rounded-[1.75rem] sm:rounded-[2.5rem] border border-sky-100/80 p-4 sm:p-9 shadow-sm shadow-sky-100/50 space-y-5 sm:space-y-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 mb-1">
            <Heart className="w-3.5 h-3.5 fill-sky-200 text-sky-600" />
            <span>How This Guide Helps Your Family</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
            Where Would You Like to Begin?
          </h2>
          <p className="text-sm text-slate-600 mt-1 leading-relaxed">
            Move at your own pace. Every section is written in plain language and grounded in trusted dementia care research.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {guideCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                onClick={() => onNavigate(card.id)}
                className="text-left bg-white/90 hover:bg-sky-50/60 rounded-[1.5rem] sm:rounded-[2rem] p-4 sm:p-5 border border-sky-100/90 hover:border-sky-300 shadow-2xs transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-sky-100/80 text-sky-700 flex items-center justify-center mb-2.5 sm:mb-3 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-xs font-medium text-sky-700">{card.subtitle}</div>
                  <h3 className="text-base font-bold text-slate-800 mt-0.5">{card.title}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{card.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-sky-100/70 flex items-center justify-between text-xs font-semibold text-sky-700 group-hover:text-sky-900">
                  <span>{card.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};

