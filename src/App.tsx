import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HomeSection } from './components/HomeSection';
import { IcebergInfographic } from './components/IcebergInfographic';
import { CommunicationTips } from './components/CommunicationTips';
import { ScenarioDetective } from './components/ScenarioDetective';
import { PerspectiveDecoder } from './components/PerspectiveDecoder';
import { AdditionalResources } from './components/AdditionalResources';
import { CaregiverQA } from './components/CaregiverQA';
import { CaregiverJournal } from './components/CaregiverJournal';
import { BreathAnchorModal } from './components/BreathAnchorModal';
import { AppLogoIcon } from './components/AppLogoIcon';
import { OfflineIndicator } from './components/OfflineIndicator';
import { SCENARIOS, PERSPECTIVE_DECODERS } from './data/learningContent';
import { Brain, MessageCircleHeart, Search } from 'lucide-react';

const SCENARIOS_STORAGE_KEY = 'gentleclarity_completed_scenarios';
const DECODERS_STORAGE_KEY = 'gentleclarity_completed_decoders';

function loadStoredIds(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [learnView, setLearnView] = useState<'iceberg' | 'tips'>('iceberg');
  const [examplesView, setExamplesView] = useState<'phrases' | 'detective'>('phrases');
  const [completedScenarios, setCompletedScenarios] = useState<string[]>(() =>
    loadStoredIds(SCENARIOS_STORAGE_KEY)
  );
  const [completedDecoders, setCompletedDecoders] = useState<string[]>(() =>
    loadStoredIds(DECODERS_STORAGE_KEY)
  );
  const [showCalmModal, setShowCalmModal] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(SCENARIOS_STORAGE_KEY, JSON.stringify(completedScenarios));
    } catch {
      // ignore storage quota/privacy mode errors
    }
  }, [completedScenarios]);

  useEffect(() => {
    try {
      localStorage.setItem(DECODERS_STORAGE_KEY, JSON.stringify(completedDecoders));
    } catch {
      // ignore storage quota/privacy mode errors
    }
  }, [completedDecoders]);

  const handleScenarioCompleted = (scenarioId: string) => {
    setCompletedScenarios((prev) =>
      prev.includes(scenarioId) ? prev : [...prev, scenarioId]
    );
  };

  const handleToggleDecoderCompleted = (cardId: string) => {
    setCompletedDecoders((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  const handleStartBreathe = () => {
    setShowCalmModal(true);
  };

  const handleNavigate = (tabId: string, sectionAnchor?: string) => {
    if (tabId === 'understanding') {
      setActiveTab('learn');
      setLearnView('iceberg');
    } else if (tabId === 'tips') {
      setActiveTab('learn');
      setLearnView('tips');
    } else {
      setActiveTab(tabId);
      if (sectionAnchor === 'iceberg') {
        setLearnView('iceberg');
      } else if (sectionAnchor === 'tips') {
        setLearnView('tips');
      } else if (sectionAnchor === 'scenario-detective') {
        setExamplesView('detective');
      } else if (sectionAnchor === 'perspective-decoder') {
        setExamplesView('phrases');
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCompletedExamples = completedScenarios.length + completedDecoders.length;
  const totalAvailableExamples = SCENARIOS.length + PERSPECTIVE_DECODERS.length;

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-100/60 via-blue-50/30 to-slate-50 text-slate-800 flex flex-col font-sans selection:bg-sky-200 selection:text-sky-950">
      {/* Navbar with 5-tab mobile dock + top quick actions */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleNavigate}
        completedScenariosCount={totalCompletedExamples}
        totalExamplesCount={totalAvailableExamples}
        onOpenBreathe={handleStartBreathe}
      />

      {/* Main Content Area — slimmer horizontal padding on phones for wider reading columns */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-8 space-y-5 sm:space-y-8">
        {/* 1. Home Page */}
        {activeTab === 'home' && (
          <section className="animate-fade-in">
            <HomeSection
              onNavigate={handleNavigate}
              onStartBreathe={handleStartBreathe}
              completedDecoderCount={completedDecoders.length}
              totalDecoderCount={PERSPECTIVE_DECODERS.length}
              completedScenarioCount={completedScenarios.length}
              totalScenarioCount={SCENARIOS.length}
            />
          </section>
        )}

        {/* 2. Learn Hub (2-pill switcher: Understanding Dementia / Iceberg vs Communication Tips) */}
        {(activeTab === 'learn' || activeTab === 'understanding' || activeTab === 'tips') && (
          <section className="space-y-4 sm:space-y-6 animate-fade-in">
            <div
              role="tablist"
              aria-label="Learn sections"
              className="grid grid-cols-2 gap-1.5 p-1.5 bg-sky-100/70 rounded-full border border-sky-200/70 max-w-lg mx-auto shadow-2xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={learnView === 'iceberg'}
                onClick={() => setLearnView('iceberg')}
                className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-3 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  learnView === 'iceberg'
                    ? 'bg-white text-sky-950 shadow-xs border border-sky-200/80'
                    : 'text-slate-600 hover:text-sky-900'
                }`}
              >
                <Brain className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Behavior Iceberg</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={learnView === 'tips'}
                onClick={() => setLearnView('tips')}
                className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-3 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  learnView === 'tips'
                    ? 'bg-white text-sky-950 shadow-xs border border-sky-200/80'
                    : 'text-slate-600 hover:text-sky-900'
                }`}
              >
                <MessageCircleHeart className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Comm. Tips</span>
              </button>
            </div>

            {learnView === 'iceberg' ? (
              <div className="space-y-4 sm:space-y-6">
                <div className="bg-gradient-to-r from-white/95 via-sky-50/70 to-blue-50/60 rounded-[1.5rem] sm:rounded-[2rem] border border-sky-100/90 p-4 sm:p-7 shadow-2xs flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="text-base sm:text-xl font-bold text-slate-800 tracking-tight">
                      What Is Dementia & How Does It Affect Communication?
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Dementia is a physical condition that gradually weakens brain pathways responsible for recent memory, finding the right words, and processing fast speech or noisy rooms. Because your loved one often cannot explain discomfort, hunger, or fear in sentences anymore, their feelings come out through actions instead—which is why looking beneath the surface of the iceberg helps so much.
                    </p>
                  </div>
                </div>

                <IcebergInfographic onOpenResources={() => handleNavigate('resources')} />
              </div>
            ) : (
              <CommunicationTips onOpenResources={() => handleNavigate('resources')} />
            )}
          </section>
        )}

        {/* 4. Real-Life Examples (2-pill switcher on mobile & desktop: Phrases vs Behavior Detective) */}
        {activeTab === 'examples' && (
          <section className="space-y-4 sm:space-y-6 animate-fade-in">
            <div
              role="tablist"
              aria-label="Real-Life Examples sections"
              className="grid grid-cols-2 gap-1.5 p-1.5 bg-sky-100/70 rounded-full border border-sky-200/70 max-w-lg mx-auto shadow-2xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={examplesView === 'phrases'}
                onClick={() => setExamplesView('phrases')}
                className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-3 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  examplesView === 'phrases'
                    ? 'bg-white text-sky-950 shadow-xs border border-sky-200/80'
                    : 'text-slate-600 hover:text-sky-900'
                }`}
              >
                <MessageCircleHeart className="w-4 h-4 text-cyan-600 shrink-0" />
                <span>Phrases</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-cyan-100/90 text-cyan-900">
                  {completedDecoders.length}/{PERSPECTIVE_DECODERS.length}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={examplesView === 'detective'}
                onClick={() => setExamplesView('detective')}
                className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-3 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  examplesView === 'detective'
                    ? 'bg-white text-sky-950 shadow-xs border border-sky-200/80'
                    : 'text-slate-600 hover:text-sky-900'
                }`}
              >
                <Search className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Detective</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-indigo-100/90 text-indigo-900">
                  {completedScenarios.length}/{SCENARIOS.length}
                </span>
              </button>
            </div>

            {examplesView === 'phrases' ? (
              <PerspectiveDecoder
                onOpenResources={() => handleNavigate('resources')}
                completedCardIds={completedDecoders}
                onToggleCardCompleted={handleToggleDecoderCompleted}
              />
            ) : (
              <ScenarioDetective
                onScenarioCompleted={handleScenarioCompleted}
                completedScenarioIds={completedScenarios}
                onOpenResources={() => handleNavigate('resources')}
              />
            )}
          </section>
        )}

        {/* 5. Private Journal */}
        {activeTab === 'journal' && (
          <section className="animate-fade-in">
            <CaregiverJournal />
          </section>
        )}

        {/* 6. Additional Resources */}
        {activeTab === 'resources' && (
          <section className="animate-fade-in">
            <AdditionalResources />
          </section>
        )}

        {/* 6. AI Question-and-Answer Feature */}
        {activeTab === 'qa' && (
          <section className="animate-fade-in">
            <CaregiverQA onOpenResources={() => handleNavigate('resources')} />
          </section>
        )}
      </main>

      {/* Interactive 60-Second Caregiver Breath Anchor Tool */}
      <BreathAnchorModal
        isOpen={showCalmModal}
        onClose={() => setShowCalmModal(false)}
      />

      {/* Offline Mode Status Banner */}
      <OfflineIndicator />

      {/* Soft Pillowed Footer with clearance for fixed bottom tab bar */}
      <footer className="mt-auto border-t border-sky-100/70 bg-white/70 pt-6 pb-24 sm:pb-28 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <AppLogoIcon className="w-7 h-7 shrink-0" />
            <span className="font-semibold text-slate-700">Dementia Compass</span>
            <span className="text-slate-300">·</span>
            <span>Educational companion for family caregivers</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-slate-500">
            <span>Grounded in DICE™ & Kitwood Person-Centered Care</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
