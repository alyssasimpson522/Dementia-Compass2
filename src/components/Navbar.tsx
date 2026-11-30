import React from 'react';
import {
  Heart,
  Home,
  BookOpen,
  Search,
  Library,
  Bot,
  NotebookPen,
  Wind,
} from 'lucide-react';
import { AppLogoIcon } from './AppLogoIcon';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  completedScenariosCount: number;
  totalExamplesCount?: number;
  onOpenBreathe: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  completedScenariosCount,
  totalExamplesCount = 9,
  onOpenBreathe,
}) => {
  const tabs = [
    {
      id: 'home',
      label: 'Home',
      fullLabel: 'Home',
      icon: Home,
    },
    {
      id: 'learn',
      label: 'Learn',
      fullLabel: 'Learn: Dementia Iceberg & Communication Tips',
      icon: BookOpen,
    },
    {
      id: 'examples',
      label: 'Examples',
      fullLabel: 'Real-Life Examples',
      icon: Search,
      badge:
        completedScenariosCount > 0
          ? `${completedScenariosCount}/${totalExamplesCount}`
          : undefined,
    },
    {
      id: 'journal',
      label: 'Journal',
      fullLabel: 'Private Caregiver Journal',
      icon: NotebookPen,
    },
    {
      id: 'qa',
      label: 'Ask AI',
      fullLabel: 'Ask a Question (AI)',
      icon: Bot,
    },
  ];

  const isLearnActive =
    activeTab === 'learn' || activeTab === 'understanding' || activeTab === 'tips';
  const isResourcesActive = activeTab === 'resources';

  return (
    <>
      {/* Top Gentle Header (anchor on Home only so sub-pages have maximum phone reading space) */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-sky-100/70 transition-all shadow-2xs">
        {activeTab === 'home' && (
          <div className="bg-gradient-to-r from-sky-100/90 via-sky-50 to-blue-100/80 px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-sm text-sky-900 border-b border-sky-200/50">
            <div className="flex items-center gap-2 max-w-5xl mx-auto w-full">
              <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-600 shrink-0 fill-sky-200" />
              <p className="leading-snug">
                <span className="font-semibold text-sky-950">Caregiver Anchor: </span>
                <span className="text-sky-800">
                  Dementia behaviors are expressions of unmet physical or emotional needs — not intentional defiance.
                </span>
              </p>
            </div>
          </div>
        )}

        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2 sm:py-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2 sm:gap-3 text-left group focus-visible:outline-none min-w-0"
          >
            <AppLogoIcon className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 drop-shadow-xs" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-xl font-bold tracking-tight text-slate-800 group-hover:text-sky-800 transition-colors truncate">
                  Dementia Compass
                </span>
                <span className="hidden sm:inline-block text-[11px] text-sky-700 bg-sky-100/80 border border-sky-200/80 rounded-full px-2 py-0.5 font-medium shrink-0">
                  Learning Lab
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 line-clamp-1">
                For family caregivers
              </p>
            </div>
          </button>

          {/* Top-right compact quick actions: Sources, 60s Breathe, and Install App */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('resources')}
              aria-current={isResourcesActive ? 'page' : undefined}
              title="Additional Resources & Sources"
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 text-xs font-semibold border transition-colors ${
                isResourcesActive
                  ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                  : 'bg-white/90 hover:bg-sky-50 text-sky-900 border-sky-200/80'
              }`}
            >
              <Library className={`w-3.5 h-3.5 ${isResourcesActive ? 'text-white' : 'text-sky-600'}`} />
              <span>Sources</span>
            </button>

            <button
              type="button"
              onClick={onOpenBreathe}
              title="Open 60-Second Caregiver Breath Anchor"
              className="inline-flex items-center gap-1.5 rounded-full bg-sky-100/80 hover:bg-sky-200/80 text-sky-900 border border-sky-200/70 px-2.5 sm:px-3 py-1.5 text-xs font-semibold transition-colors"
            >
              <Wind className="w-3.5 h-3.5 text-sky-700" />
              <span>Breathe</span>
            </button>

            <PWAInstallButton />
          </div>
        </div>
      </header>

      {/* Bottom Accessible Tab Bar — spacious 5-column dock designed for thumbs */}
      <nav
        aria-label="Main learning sections"
        className="fixed bottom-0 inset-x-0 sm:inset-x-4 sm:bottom-3 sm:max-w-2xl sm:mx-auto z-40 bg-white/95 backdrop-blur-lg border-t sm:border border-sky-200/80 rounded-t-[1.5rem] sm:rounded-full shadow-[0_-6px_24px_-8px_rgba(14,165,233,0.18)] sm:shadow-lg sm:shadow-sky-200/40 px-1.5 sm:px-3 pt-1.5 pb-[calc(0.5rem+env(safe-area-inset-bottom))] sm:py-1.5"
      >
        <div className="grid grid-cols-5 gap-1 items-stretch">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive =
              tab.id === 'learn' ? isLearnActive : activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-label={tab.fullLabel}
                aria-current={isActive ? 'page' : undefined}
                title={tab.fullLabel}
                className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[54px] px-1 sm:px-2 py-1.5 rounded-2xl sm:rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isActive
                    ? 'bg-sky-100/90 text-sky-950 shadow-2xs'
                    : 'text-slate-500 hover:text-sky-900 hover:bg-sky-50/80 active:bg-sky-100/60'
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <Icon
                    className={`w-[19px] h-[19px] transition-transform duration-200 ${
                      isActive ? 'text-sky-600 scale-110' : 'text-slate-400'
                    }`}
                  />
                  {tab.badge && (
                    <span
                      className="absolute -top-1.5 -right-3 text-[9px] leading-none font-bold px-1.5 py-0.5 rounded-full bg-sky-600 text-white shadow-2xs"
                      aria-label={`${tab.badge} scenarios solved`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[11px] leading-tight tracking-tight text-center whitespace-nowrap ${
                    isActive ? 'font-bold text-sky-950' : 'font-medium'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

