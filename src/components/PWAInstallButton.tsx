import React, { useState } from 'react';
import { Download, Share, PlusSquare, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { AppLogoIcon } from './AppLogoIcon';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        title="Install Dementia Compass to your home screen"
        className="inline-flex items-center gap-1.5 rounded-full min-h-[38px] sm:min-h-[36px] bg-sky-600 hover:bg-sky-700 text-white px-2.5 sm:px-3 py-1.5 text-xs font-semibold shadow-xs transition-all active:scale-95 shrink-0"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Install</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          title="Add Dementia Compass to your iPhone or iPad home screen"
          className="inline-flex items-center gap-1.5 rounded-full min-h-[38px] sm:min-h-[36px] bg-sky-600 hover:bg-sky-700 text-white px-2.5 sm:px-3 py-1.5 text-xs font-semibold shadow-xs transition-all active:scale-95 shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Install</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/40 backdrop-blur-xs p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-t-[2rem] sm:rounded-[1.75rem] bg-white border border-sky-100 px-5 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-6 shadow-xl space-y-4 animate-ios-sheet-up"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-10 h-1.5 rounded-full bg-sky-200/90 mx-auto sm:hidden" aria-hidden="true" />
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <AppLogoIcon className="w-11 h-11 shrink-0" />
                  <div>
                    <h3 id="ios-install-title" className="text-base font-bold text-slate-900">
                      Add Dementia Compass
                    </h3>
                    <p className="text-xs text-slate-500">Save to your iPhone or iPad Home Screen</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install instructions"
                  className="w-10 h-10 rounded-full text-slate-400 hover:text-slate-700 hover:bg-sky-50 flex items-center justify-center transition-all active:scale-95"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ol className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5 bg-sky-50/70 p-3.5 rounded-2xl border border-sky-100">
                  <span className="w-5 h-5 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Tap the{' '}
                    <span className="inline-flex items-center gap-1 font-semibold text-sky-900">
                      <Share className="w-3.5 h-3.5 text-sky-600" />
                      Share
                    </span>{' '}
                    button in Safari’s toolbar.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 bg-sky-50/70 p-3.5 rounded-2xl border border-sky-100">
                  <span className="w-5 h-5 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Scroll down and tap{' '}
                    <span className="inline-flex items-center gap-1 font-semibold text-sky-900">
                      <PlusSquare className="w-3.5 h-3.5 text-sky-600" />
                      Add to Home Screen
                    </span>
                    .
                  </span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[48px] rounded-full bg-sky-600 hover:bg-sky-700 text-white py-2.5 text-sm font-semibold transition-all active:scale-[0.98]"
              >
                Got It
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
