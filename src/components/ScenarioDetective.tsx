import React, { useState } from 'react';
import { SCENARIOS } from '../data/learningContent';
import { EvidenceCitations } from './EvidenceCitations';
import { ProgressCompass } from './ProgressCompass';
import {
  Search,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  HeartHandshake,
  ArrowRight,
  Eye,
  Check,
  BrainCircuit,
  Sparkles,
} from 'lucide-react';

interface ScenarioDetectiveProps {
  onScenarioCompleted: (scenarioId: string) => void;
  completedScenarioIds: string[];
  onOpenResources?: () => void;
}

export const ScenarioDetective: React.FC<ScenarioDetectiveProps> = ({
  onScenarioCompleted,
  completedScenarioIds,
  onOpenResources,
}) => {
  const [activeScenarioId, setActiveScenarioId] = useState<string>(SCENARIOS[0].id);
  const [revealedClues, setRevealedClues] = useState<Record<string, boolean>>({});

  const activeScenario = SCENARIOS.find((s) => s.id === activeScenarioId) || SCENARIOS[0];

  const toggleClue = (clueKey: string) => {
    const updated = {
      ...revealedClues,
      [clueKey]: !revealedClues[clueKey],
    };
    setRevealedClues(updated);

    const clueCount = activeScenario.clues.filter((_, idx) => updated[`${activeScenario.id}-${idx}`]).length;
    if (clueCount >= 3 && !completedScenarioIds.includes(activeScenario.id)) {
      onScenarioCompleted(activeScenario.id);
    }
  };

  const isCompleted = completedScenarioIds.includes(activeScenario.id);
  const revealedForActive = activeScenario.clues.filter((_, idx) => revealedClues[`${activeScenario.id}-${idx}`]).length;

  return (
    <div
      id="scenario-detective"
      className="bg-gradient-to-b from-white/95 via-sky-50/30 to-blue-50/20 rounded-[1.75rem] sm:rounded-[2.5rem] border border-sky-100/80 p-4 sm:p-9 shadow-sm shadow-sky-100/50 space-y-5 sm:space-y-7 scroll-mt-24"
    >
      {/* Header + Circular Progress Ring */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/70 border border-sky-200/60 text-xs font-semibold text-sky-800 mb-2.5 shadow-2xs">
            <Search className="w-3.5 h-3.5 text-sky-600" />
            <span>Interactive Scenario Lab</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
            The Dementia Behavior Detective
          </h2>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed max-w-2xl">
            Put on your "detective glasses." Explore real family caregiving situations, uncover 3+ hidden clues per case, and discover gentle ways to respond.
          </p>
        </div>

        {/* Spunky Progress Compass Pill */}
        <div className="self-start sm:self-center inline-flex items-center gap-3 px-4 py-2.5 rounded-[1.75rem] bg-gradient-to-r from-sky-50 via-white to-indigo-50/80 border border-sky-200/80 shadow-xs shrink-0">
          <ProgressCompass
            completed={completedScenarioIds.length}
            total={SCENARIOS.length}
            size="sm"
            accent="violet"
          />
          <div className="leading-tight">
            <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-indigo-700">
              <Sparkles className="w-3 h-3 text-sky-500" />
              <span>Progress Compass</span>
            </div>
            <div className="text-xs font-bold text-slate-800 mt-0.5">
              {completedScenarioIds.length === SCENARIOS.length
                ? 'All cases solved!'
                : `${completedScenarioIds.length} of ${SCENARIOS.length} solved`}
            </div>
            <div className="text-[10px] text-slate-500">Reveal 3+ clues per case</div>
          </div>
        </div>
      </div>

      {/* Pillowed Scenario Selector Tabs */}
      <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 sm:gap-2 p-1.5 bg-sky-100/50 rounded-full border border-sky-200/50">
        {SCENARIOS.map((scenario) => {
          const isSelected = activeScenarioId === scenario.id;
          const isDone = completedScenarioIds.includes(scenario.id);
          return (
            <button
              key={scenario.id}
              onClick={() => setActiveScenarioId(scenario.id)}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full whitespace-nowrap shrink-0 transition-all duration-200 ${
                isSelected
                  ? 'bg-white text-sky-950 shadow-xs border border-sky-200/90 scale-101'
                  : 'text-slate-600 hover:text-sky-900 hover:bg-sky-50/70'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              ) : (
                <div className="w-2 h-2 rounded-full bg-sky-400 shrink-0" />
              )}
              <span>{scenario.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Scenario Case File Card */}
      <div className="bg-white/85 rounded-[1.5rem] sm:rounded-[2rem] p-4 sm:p-7 border border-sky-100 shadow-sm shadow-sky-100/40 space-y-5 sm:space-y-6">
        {/* Scenario Metadata & Observable Behavior */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-sky-100/80 pb-4">
          <div>
            <span className="text-[11px] text-sky-700 font-bold uppercase tracking-wider bg-sky-50 px-3 py-1 rounded-full border border-sky-200/60 inline-block mb-1">
              CASE FILE: {activeScenario.timeAndSetting}
            </span>
            <h3 className="text-xl font-bold text-slate-900 mt-1">{activeScenario.title}</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">{activeScenario.context}</p>
          </div>
          {isCompleted && (
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-emerald-200 shrink-0 self-start">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>Case Solved</span>
            </div>
          )}
        </div>

        {/* Observable Behavior Banner */}
        <div className="bg-sky-50/60 p-4 sm:p-5 rounded-2xl border border-sky-200/70 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
            <Eye className="w-4 h-4 text-sky-600" />
            <span>The Observable Behavior (What You See):</span>
          </div>
          <p className="text-sm text-slate-700 font-medium italic bg-white p-3.5 rounded-2xl border border-sky-100 leading-relaxed shadow-2xs">
            "{activeScenario.behavior}"
          </p>

          {/* Common Mistake Callout */}
          <div className="bg-amber-50/80 border border-amber-200/80 p-3.5 rounded-2xl flex items-start gap-2.5 text-sm text-amber-950">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <span className="font-bold">Common Natural Reaction (What Backfires): </span>
              {activeScenario.commonCaregiverMistake}
            </div>
          </div>
        </div>

        {/* Clue Exploration Deck */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <Search className="w-3.5 h-3.5 text-sky-600" />
              <span>Step 1: Investigate the 4 Hidden Clues</span>
            </div>
            <span className="text-[11px] text-sky-800 font-semibold bg-sky-100/70 px-3 py-1 rounded-full border border-sky-200/60 shrink-0">
              Revealed: {revealedForActive} of {activeScenario.clues.length}
            </span>
          </div>

          <p className="text-sm text-slate-500">
            Tap each category card to unlock the underlying factor driving this reaction:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
            {activeScenario.clues.map((clue, idx) => {
              const clueKey = `${activeScenario.id}-${idx}`;
              const isRevealed = !!revealedClues[clueKey];
              return (
                <button
                  key={idx}
                  onClick={() => toggleClue(clueKey)}
                  className={`text-left p-4 rounded-2xl border transition-all text-sm flex flex-col justify-between ${
                    isRevealed
                      ? 'bg-sky-50/70 border-sky-300 ring-2 ring-sky-200/60 shadow-xs'
                      : 'bg-white border-slate-200/80 hover:bg-sky-50/30 hover:border-sky-300 shadow-2xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-sky-800 bg-sky-100/80 px-2.5 py-0.5 rounded-full border border-sky-200/60">
                        {clue.category} Trigger
                      </span>
                      {clue.isPrimaryRootCause && isRevealed && (
                        <span className="text-[10px] text-amber-900 bg-amber-100/80 px-2.5 py-0.5 rounded-full border border-amber-300 font-semibold">
                          ★ Primary Driver
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1">{clue.label}</h4>
                    {isRevealed ? (
                      <p className="text-slate-600 text-sm leading-relaxed mt-1 animate-fade-in">
                        {clue.description}
                      </p>
                    ) : (
                      <p className="text-sky-700 text-xs italic mt-1.5 flex items-center gap-1 font-medium">
                        <span>Tap to investigate clue...</span>
                        <ArrowRight className="w-3 h-3 text-sky-500" />
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Unveiling The Brain's Reality */}
        <div className="bg-sky-50/50 p-4 sm:p-5 rounded-2xl border border-sky-200/70 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-sky-950 uppercase tracking-wider">
            <BrainCircuit className="w-4 h-4 text-sky-600" />
            <span>Step 2: The Brain Reality (Their Internal Experience)</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed bg-white p-3.5 sm:p-4 rounded-2xl border border-sky-100 shadow-2xs">
            {activeScenario.theBrainReality}
          </p>
        </div>

        {/* Step 3: Gentle Action Steps */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-sky-200/80 shadow-2xs space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            <span>Step 3: Gentle Evidence-Based Solutions (Try This Instead)</span>
          </div>
          <div className="space-y-2.5 mt-2">
            {activeScenario.gentleActionSteps.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 text-sm text-slate-700 bg-sky-50/50 p-3 rounded-2xl border border-sky-100/80"
              >
                <div className="w-5 h-5 rounded-full bg-sky-600 text-white flex items-center justify-center shrink-0 text-[11px] font-bold mt-0.5 shadow-2xs">
                  {idx + 1}
                </div>
                <span className="leading-relaxed">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Caregiver Self-Compassion Note */}
        <div className="bg-gradient-to-r from-sky-50 via-blue-50 to-indigo-50/40 p-4 rounded-2xl border border-sky-200/80 flex items-start gap-3">
          <HeartHandshake className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
          <div className="text-sm text-slate-700 leading-relaxed">
            <span className="font-bold text-slate-900">Caregiver Grace Note: </span>
            {activeScenario.caregiverSelfCompassionNote}
          </div>
        </div>

        {activeScenario.evidenceResourceIds && (
          <EvidenceCitations
            resourceIds={activeScenario.evidenceResourceIds}
            onOpenResources={onOpenResources}
          />
        )}
      </div>
    </div>
  );
};
