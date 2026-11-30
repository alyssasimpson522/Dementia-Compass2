import React, { useState } from 'react';
import { MICRO_QUIZ } from '../data/learningContent';
import { HelpCircle, CheckCircle, RefreshCw, Sparkles, AlertCircle } from 'lucide-react';

export const MicroQuiz: React.FC = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [currentIdx, setCurrentIdx] = useState<number>(0);

  const question = MICRO_QUIZ[currentIdx];
  const userChoiceId = selectedAnswers[question.id];

  const handleSelectOption = (optionId: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [question.id]: optionId,
    }));
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setCurrentIdx(0);
  };

  const totalAnswered = Object.keys(selectedAnswers).length;

  return (
    <div className="bg-gradient-to-b from-white/95 via-sky-50/30 to-blue-50/20 rounded-[2.5rem] border border-sky-100/80 p-6 sm:p-9 shadow-sm shadow-sky-100/50 space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/70 border border-sky-200/60 text-xs font-semibold text-sky-800 mb-2.5 shadow-2xs">
            <HelpCircle className="w-3.5 h-3.5 text-sky-600" />
            <span>Gentle Knowledge Check</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
            Caregiver Mindset & Knowledge Reflection
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
            No grades or pressure. These 3 quick scenarios reinforce clinical best practices in real-world moments.
          </p>
        </div>

        {totalAnswered > 0 && (
          <div className="text-xs text-sky-900 bg-sky-100/70 border border-sky-200/80 px-4 py-2 rounded-full flex items-center gap-2.5 self-start sm:self-auto shadow-2xs">
            <span>Completed:</span>
            <span className="font-bold">{totalAnswered} of {MICRO_QUIZ.length}</span>
            <span className="text-sky-300">·</span>
            <button
              onClick={resetQuiz}
              className="text-sky-700 hover:text-sky-900 underline flex items-center gap-1 font-medium"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        )}
      </div>

      {/* Pill Question Stepper Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-sky-100/50 rounded-full border border-sky-200/50">
        {MICRO_QUIZ.map((q, idx) => {
          const isAnswered = !!selectedAnswers[q.id];
          const isCurrent = currentIdx === idx;
          return (
            <button
              key={q.id}
              onClick={() => setCurrentIdx(idx)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                isCurrent
                  ? 'bg-sky-600 text-white shadow-xs scale-101'
                  : isAnswered
                  ? 'bg-white text-sky-900 shadow-2xs'
                  : 'text-slate-600 hover:text-sky-900 hover:bg-sky-50/70'
              }`}
            >
              <span>Scenario {idx + 1}</span>
              {isAnswered && <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />}
            </button>
          );
        })}
      </div>

      {/* Active Question Box with soft 2rem curves */}
      <div className="bg-white/90 rounded-[2rem] p-6 sm:p-7 border border-sky-100 shadow-sm shadow-sky-100/40 space-y-5">
        <div>
          <span className="text-[11px] font-bold text-sky-700 uppercase tracking-wider bg-sky-50 px-3 py-1 rounded-full border border-sky-200/60 inline-block mb-1">
            Clinical Scenario {currentIdx + 1}
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-slate-800 mt-2 leading-snug">
            {question.question}
          </h3>
          <p className="text-xs text-slate-500 mt-1 italic">{question.context}</p>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option) => {
            const isChosen = userChoiceId === option.id;
            return (
              <button
                key={option.id}
                onClick={() => handleSelectOption(option.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all text-xs flex flex-col gap-2 ${
                  isChosen
                    ? option.isCorrect
                      ? 'bg-emerald-50/80 border-emerald-400 ring-2 ring-emerald-200 shadow-xs'
                      : 'bg-amber-50/80 border-amber-400 ring-2 ring-amber-200 shadow-xs'
                    : 'bg-sky-50/40 border-slate-200/80 hover:bg-white hover:border-sky-300 shadow-2xs'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-semibold text-xs sm:text-sm ${isChosen ? 'text-slate-900' : 'text-slate-700'}`}>
                    {option.text}
                  </span>
                  {isChosen && (
                    <span
                      className={`text-[10px] font-bold px-3 py-1 rounded-full shrink-0 ${
                        option.isCorrect
                          ? 'bg-emerald-200/70 text-emerald-900'
                          : 'bg-amber-200/70 text-amber-900'
                      }`}
                    >
                      {option.isCorrect ? 'Recommended Care Practice' : 'Common Misconception'}
                    </span>
                  )}
                </div>

                {isChosen && (
                  <div
                    className={`mt-2 pt-2.5 border-t text-xs leading-relaxed animate-fade-in ${
                      option.isCorrect
                        ? 'border-emerald-200 text-emerald-950 font-medium'
                        : 'border-amber-200 text-amber-950'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {option.isCorrect ? (
                        <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      )}
                      <div>{option.explanation}</div>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Stepper buttons */}
        <div className="flex items-center justify-between pt-3 border-t border-sky-100/70">
          <button
            onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
            disabled={currentIdx === 0}
            className="px-4 py-2 rounded-full border border-slate-200 text-xs text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-sky-50 font-medium transition-colors"
          >
            ← Previous
          </button>

          {currentIdx < MICRO_QUIZ.length - 1 ? (
            <button
              onClick={() => setCurrentIdx((prev) => Math.min(MICRO_QUIZ.length - 1, prev + 1))}
              className="px-5 py-2 rounded-full bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 shadow-xs transition-colors"
            >
              Next Scenario →
            </button>
          ) : (
            <div className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-200 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>All 3 scenarios explored!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
