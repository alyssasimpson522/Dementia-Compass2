import React, { useState, useRef, useEffect } from 'react';
import {
  Heart,
  Home,
  BookOpen,
  Search,
  Library,
  Bot,
  NotebookPen,
  Wind,
  LogIn,
  LogOut,
  Cloud,
  Loader2,
  ChevronDown,
  AlertCircle,
  X,
  ExternalLink,
} from 'lucide-react';
import { AppLogoIcon } from './AppLogoIcon';
import { PWAInstallButton } from './PWAInstallButton';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  completedExamplesCount: number;
  totalExamplesCount?: number;
  onOpenBreathe: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  completedExamplesCount,
  totalExamplesCount = 6,
  onOpenBreathe,
}) => {
  const {
    user,
    isAuthReady,
    isProfileReady,
    isSigningIn,
    isEmbeddedFrame,
    authError,
    clearAuthError,
    signInWithGoogle,
    signOutUser,
  } = useAuth();

  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [avatarLoadError, setAvatarLoadError] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setAvatarLoadError(false);
  }, [user?.photoURL]);

  useEffect(() => {
    if (!accountMenuOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        setAccountMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAccountMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [accountMenuOpen]);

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
        completedExamplesCount > 0
          ? `${completedExamplesCount}/${totalExamplesCount}`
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

  const firstName =
    user?.displayName?.trim().split(/\s+/)[0] ||
    user?.email?.split('@')[0] ||
    'Account';
  const userInitial = (
    user?.displayName?.trim()[0] ||
    user?.email?.trim()[0] ||
    'C'
  ).toUpperCase();

  return (
    <>
      {/* Top Gentle Header (anchor on Home only so sub-pages have maximum phone reading space) */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-sky-100/80 pt-[env(safe-area-inset-top)] transition-all shadow-2xs">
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

        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-2 min-h-[54px]">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2 sm:gap-3 text-left group focus-visible:outline-none min-w-0 min-h-[44px] active:scale-[0.98] transition-transform"
          >
            <AppLogoIcon className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 drop-shadow-xs" />
            <div className="min-w-0">
              <div className="text-[15px] sm:text-xl font-bold tracking-tight text-slate-800 group-hover:text-sky-800 transition-colors truncate">
                Dementia Compass
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 line-clamp-1">
                For family caregivers
              </p>
            </div>
          </button>

          {/* Top-right compact quick actions: Sources, Breathe, Install App, and Google Sign-In */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('resources')}
              aria-current={isResourcesActive ? 'page' : undefined}
              aria-label="Additional Resources & Sources"
              title="Additional Resources & Sources"
              className={`inline-flex items-center justify-center gap-1.5 rounded-full min-h-[38px] min-w-[38px] sm:min-h-[36px] px-2.5 sm:px-3 py-1.5 text-xs font-semibold border transition-all active:scale-95 ${
                isResourcesActive
                  ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                  : 'bg-white/90 hover:bg-sky-50 text-sky-900 border-sky-200/80'
              }`}
            >
              <Library className={`w-3.5 h-3.5 shrink-0 ${isResourcesActive ? 'text-white' : 'text-sky-600'}`} />
              <span className="hidden sm:inline">Sources</span>
            </button>

            <button
              type="button"
              onClick={onOpenBreathe}
              title="Open 60-Second Caregiver Breath Anchor"
              className="inline-flex items-center gap-1.5 rounded-full min-h-[38px] sm:min-h-[36px] bg-sky-100/85 hover:bg-sky-200/80 text-sky-900 border border-sky-200/70 px-2.5 sm:px-3 py-1.5 text-xs font-semibold transition-all active:scale-95"
            >
              <Wind className="w-3.5 h-3.5 text-sky-700 shrink-0" />
              <span>Breathe</span>
            </button>

            <PWAInstallButton />

            {isAuthReady && !user && (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                disabled={isSigningIn}
                title="Sign in with Google to back up your journal and progress"
                className="inline-flex items-center gap-1.5 rounded-full min-h-[38px] sm:min-h-[36px] bg-sky-600 hover:bg-sky-700 disabled:bg-sky-400 text-white px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold shadow-2xs transition-all active:scale-95 whitespace-nowrap"
              >
                {isSigningIn ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                ) : (
                  <LogIn className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{isSigningIn ? 'Signing in...' : 'Sign In'}</span>
              </button>
            )}

            {isAuthReady && user && (
              <div className="relative" ref={menuContainerRef}>
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((prev) => !prev)}
                  aria-expanded={accountMenuOpen}
                  aria-haspopup="menu"
                  title={user.email || 'Account & Cloud Backup'}
                  className="inline-flex items-center gap-1.5 rounded-full min-h-[38px] sm:min-h-[36px] bg-white hover:bg-sky-50 text-slate-800 border border-sky-200/90 pl-1 pr-2 sm:pr-2.5 py-1 text-xs font-semibold shadow-2xs transition-all active:scale-95"
                >
                  {user.photoURL && !avatarLoadError ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'Account avatar'}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarLoadError(true)}
                      className="w-7 h-7 sm:w-6 sm:h-6 rounded-full object-cover border border-sky-200 shrink-0"
                    />
                  ) : (
                    <span className="w-7 h-7 sm:w-6 sm:h-6 rounded-full bg-sky-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                      {userInitial}
                    </span>
                  )}
                  <span className="hidden sm:inline max-w-[96px] truncate">
                    {firstName}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </button>

                {accountMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-sky-100 shadow-xl shadow-sky-900/10 p-3.5 z-50 space-y-3"
                  >
                    <div className="space-y-0.5 pb-2.5 border-b border-sky-100">
                      <p className="text-sm font-bold text-slate-800 truncate">
                        {user.displayName || 'Caregiver Account'}
                      </p>
                      {user.email && (
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-sky-50/80 border border-sky-100 text-xs text-sky-900">
                      <Cloud className="w-4 h-4 text-sky-600 shrink-0" />
                      <span className="leading-snug font-medium">
                        {isProfileReady
                          ? 'Notes & progress backed up to Google'
                          : 'Connecting your cloud backup...'}
                      </span>
                    </div>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        void signOutUser();
                      }}
                      className="w-full min-h-[40px] flex items-center justify-center gap-2 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-700 text-xs font-semibold transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {authError && (
          <div className="bg-amber-50 border-t border-amber-200/80 px-3 sm:px-6 py-2 text-xs text-amber-950">
            <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="leading-snug">{authError}</span>
                {isEmbeddedFrame && (
                  <a
                    href={window.location.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:text-sky-900 underline underline-offset-2 shrink-0"
                  >
                    <span>Open in New Tab</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={clearAuthError}
                aria-label="Dismiss sign-in message"
                className="p-1 rounded-full hover:bg-amber-100 text-amber-800 shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Bottom Accessible Tab Bar — frosted iOS dock designed for thumbs */}
      <nav
        aria-label="Main learning sections"
        className="fixed bottom-0 inset-x-0 sm:inset-x-4 sm:bottom-3 sm:max-w-2xl sm:mx-auto z-40 bg-white/85 backdrop-blur-xl border-t sm:border border-sky-200/80 rounded-t-[1.5rem] sm:rounded-full shadow-[0_-6px_24px_-8px_rgba(14,165,233,0.18)] sm:shadow-lg sm:shadow-sky-200/40 px-1.5 sm:px-3 pt-1.5 pb-[calc(0.45rem+env(safe-area-inset-bottom))] sm:py-1.5"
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
                className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[54px] px-1 sm:px-2 py-1.5 rounded-2xl sm:rounded-full transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isActive
                    ? 'bg-sky-100/90 text-sky-950 shadow-2xs'
                    : 'text-slate-500 hover:text-sky-900 hover:bg-sky-50/80 active:bg-sky-100/60'
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <Icon
                    className={`w-[20px] h-[20px] transition-transform duration-150 ${
                      isActive ? 'text-sky-600 scale-110' : 'text-slate-400'
                    }`}
                  />
                  {tab.badge && (
                    <span
                      className="absolute -top-1.5 -right-3 text-[9px] leading-none font-bold px-1.5 py-0.5 rounded-full bg-sky-600 text-white shadow-2xs tabular-nums"
                      aria-label={`${tab.badge} examples practiced`}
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

