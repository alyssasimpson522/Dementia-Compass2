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
  ChevronRight,
  Heart,
  NotebookPen,
} from 'lucide-react';
import { ProgressCompass } from './ProgressCompass';

interface HomeSectionProps {
  onNavigate: (tabId: string, sectionAnchor?: string) => void;
  onStartBreathe: () => void;
  completedDecoderCount: number;
  totalDecoderCount: number;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  onNavigate,
  onStartBreathe,
  completedDecoderCount,
  totalDecoderCount,
}) => {
  const decoderQuip =
    completedDecoderCount === 0
      ? 'Ready to swap tricky phrases for calm ones?'
      : completedDecoderCount === totalDecoderCount
        ? 'Voice of calm unlocked — every phrase practiced!'
        : `${totalDecoderCount - completedDecoderCount} more conversation ${
            totalDecoderCount - completedDecoderCount === 1 ? 'card' : 'cards'
          } waiting for you.`;

  const guideCards = [
    {
      id: 'understanding',
      group: 'learn' as const,
      title: 'Understanding Dementia',
      shortTitle: 'Understanding',
      subtitle: 'See what lies beneath the surface',
      shortSubtitle: 'Behavior Iceberg',
      description:
        'Explore a gentle explanation of how dementia affects communication and interact with the Dementia Behavior Iceberg.',
      icon: BookOpen,
      cta: 'Explore the Iceberg',
    },
    {
      id: 'tips',
      group: 'learn' as const,
      title: 'Communication Tips',
      shortTitle: 'Comm. Tips',
      subtitle: 'Four everyday pillars of calm connection',
      shortSubtitle: '4 calm pillars',
      description:
        'Learn practical guidance on patience, avoiding arguments, using simple language, and leading with empathy.',
      icon: MessageCircleHeart,
      cta: 'Read the 4 Tips',
    },
    {
      id: 'examples',
      group: 'learn' as const,
      title: 'Real-Life Examples',
      shortTitle: 'Examples',
      subtitle: 'What to say instead in everyday moments',
      shortSubtitle: 'Phrase guide',
      description:
        'Compare common responses and practice calm, supportive phrases for everyday caregiving moments.',
      icon: Search,
      cta: 'View Real Examples',
    },
    {
      id: 'journal',
      group: 'tools' as const,
      title: 'Private Caregiver Journal',
      shortTitle: 'Journal',
      subtitle: 'Quick daily observations on device',
      shortSubtitle: 'Daily notes',
      description:
        'Jot down moments, patterns, or questions for your doctor—saved privately right in your browser.',
      icon: NotebookPen,
      cta: 'Open Journal',
    },
    {
      id: 'resources',
      group: 'tools' as const,
      title: 'Additional Resources',
      shortTitle: 'Sources',
      subtitle: 'Research & trusted organizations',
      shortSubtitle: 'Helplines',
      description:
        'Browse reliable articles, educational materials, 24/7 helplines, and the peer-reviewed sources behind this guide.',
      icon: Library,
      cta: 'Browse Sources',
    },
    {
      id: 'qa',
      group: 'tools' as const,
      title: 'Ask a Care Question (AI Q&A)',
      shortTitle: 'Ask AI',
      subtitle: 'Grounded in approved research',
      shortSubtitle: 'Care Q&A',
      description:
        'Ask a question about a behavioral moment or communication challenge and receive gentle guidance from trusted sources.',
      icon: Bot,
      cta: 'Ask a Question',
    },
  ];

  const learnGuides = guideCards.filter((c) => c.group === 'learn');
  const toolGuides = guideCards.filter((c) => c.group === 'tools');

  return (
    <div className="space-y-5 sm:space-y-7">
      {/* Soft, Cloud-Curved Hero Welcome Banner */}
      <section className="bg-gradient-to-br from-white via-sky-50/90 to-blue-50/70 rounded-[1.75rem] sm:rounded-[2.5rem] border border-sky-100/90 p-4 sm:p-10 relative overflow-hidden shadow-sm shadow-sky-100/60">
        <div className="absolute right-0 top-0 -mt-12 -mr-12 w-64 h-64 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 -mb-10 w-48 h-48 bg-blue-100/40 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
            Caring with Calm, Clarity, and{' '}
            <span className="text-sky-700 font-bold">Understanding</span>
          </h1>

          <p className="text-sm text-slate-600 mt-2.5 sm:mt-3 leading-relaxed max-w-2xl">
            Stepping into caregiving for a loved one with dementia—especially with little or no prior experience—can feel overwhelming. Dementia Compass was created to help family members understand <strong>why behavioral changes happen</strong>, how dementia affects communication, and how small, compassionate shifts can bring peace to everyday moments.
          </p>

          <div className="mt-5 sm:mt-6 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              onClick={() => onNavigate('understanding')}
              className="col-span-2 sm:col-span-1 min-h-[46px] px-5 py-3 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-sm sm:text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-all active:scale-[0.98] sm:hover:scale-102"
            >
              <BookOpen className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span>Start Learning: Understanding Dementia</span>
            </button>

            <button
              onClick={() => onNavigate('qa')}
              className="min-h-[44px] px-3.5 sm:px-5 py-2.5 rounded-full bg-white hover:bg-sky-50 text-sky-900 border border-sky-200/80 text-xs font-semibold flex items-center justify-center gap-1.5 sm:gap-2 shadow-2xs transition-all active:scale-[0.98] sm:hover:scale-102"
            >
              <Bot className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span className="truncate">Ask AI Q&A</span>
            </button>

            <button
              onClick={onStartBreathe}
              className="min-h-[44px] px-3.5 sm:px-4 py-2.5 rounded-full bg-sky-100/80 hover:bg-sky-200/80 text-sky-900 text-xs font-semibold flex items-center justify-center gap-1.5 border border-sky-200/60 transition-all active:scale-[0.98]"
            >
              <Wind className="w-3.5 h-3.5 text-sky-700 shrink-0" />
              <span className="truncate">60s Breath</span>
            </button>
          </div>
        </div>
      </section>

      {/* Progress Compass Spotlight */}
      <section className="rounded-[1.75rem] sm:rounded-[2.5rem] bg-pastel-stripes border border-sky-200/90 p-4 sm:p-8 shadow-sm shadow-sky-100/60">
        <div className="space-y-4 sm:space-y-5">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="inline-block rounded-2xl bg-white/95 px-3.5 py-2 border border-sky-100/90 shadow-2xs">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Progress Compass
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Tap the compass to jump in.
              </p>
            </div>

            <div className="self-start sm:self-center inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-sky-200 shadow-xs text-xs font-extrabold text-sky-950">
              <Sparkles className="w-4 h-4 text-cyan-600" />
              <span className="tabular-nums">
                {completedDecoderCount} / {totalDecoderCount} Practiced
              </span>
            </div>
          </div>

          {/* Interactive Progress Compass Pod */}
          <button
            type="button"
            onClick={() => onNavigate('examples')}
            className="w-full group text-left bg-white hover:bg-sky-50/40 rounded-[1.5rem] sm:rounded-[2rem] p-4 sm:p-6 border border-sky-200/90 hover:border-sky-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-[0.99] transition-all flex items-center gap-4 sm:gap-6"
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
                <span>Real-Life Examples</span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                What to Say Instead
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{decoderQuip}</p>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-700 group-hover:text-cyan-900 pt-0.5">
                <span>Practice Phrases</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </button>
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

        {/* Mobile Hybrid Layout: iOS Grouped List Rows (Learn) + Quick-Tap Tiles (Tools) */}
        <div className="md:hidden space-y-4">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-sky-800 px-1">
              Core Learning Guides
            </div>
            <div className="bg-white/95 rounded-[1.5rem] border border-sky-100/90 shadow-2xs divide-y divide-sky-100/80 overflow-hidden">
              {learnGuides.map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => onNavigate(card.id)}
                    className="w-full min-h-[64px] px-3.5 py-3 flex items-center gap-3 text-left hover:bg-sky-50/70 active:bg-sky-100/60 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-sky-100/85 text-sky-700 flex items-center justify-center shrink-0 group-active:bg-sky-600 group-active:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-slate-800 leading-snug truncate">
                        {card.title}
                      </div>
                      <div className="text-xs text-slate-600 leading-snug line-clamp-1 mt-0.5">
                        {card.subtitle}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-sky-400 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-sky-800 px-1">
              Everyday Tools
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {toolGuides.map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => onNavigate(card.id)}
                    className="min-h-[96px] p-3 rounded-[1.35rem] bg-white/95 hover:bg-sky-50/70 active:bg-sky-100/70 active:scale-[0.97] border border-sky-100/90 shadow-2xs transition-all flex flex-col items-center justify-center text-center gap-1.5 group"
                  >
                    <div className="w-9 h-9 rounded-xl bg-sky-100/85 text-sky-700 flex items-center justify-center shrink-0 group-active:bg-sky-600 group-active:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="text-xs font-bold text-slate-800 whitespace-nowrap leading-tight">
                      {card.shortTitle}
                    </div>
                    <div className="text-[11px] text-slate-500 whitespace-nowrap leading-tight">
                      {card.shortSubtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tablet & Desktop Multi-Column Card Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {guideCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                onClick={() => onNavigate(card.id)}
                className="text-left bg-white/90 hover:bg-sky-50/60 rounded-[2rem] p-5 border border-sky-100/90 hover:border-sky-300 shadow-2xs transition-all active:scale-[0.99] flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-sky-100/80 text-sky-700 flex items-center justify-center mb-3 group-hover:bg-sky-600 group-hover:text-white transition-colors">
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

