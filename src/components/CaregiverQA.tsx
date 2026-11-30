import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  RotateCcw,
  User,
  BookCheck,
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const STARTER_QUESTIONS = [
  'Why does my mom keep asking to "go home" when she is already in her own house?',
  'What should I say when my dad accuses me of stealing his wallet?',
  'How can I help my loved one bathe without triggering panic or anger?',
  'When does a sudden behavior change mean we should call a doctor right away?',
];

interface CaregiverQAProps {
  onOpenResources?: () => void;
}

export const CaregiverQA: React.FC<CaregiverQAProps> = ({
  onOpenResources,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const submitQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isLoading) return;

    setErrorMessage(null);
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/qa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await response.json()) as { answer?: string; error?: string };

      if (!response.ok || !data.answer) {
        throw new Error(
          data.error || 'Unable to reach the care guide right now. Please try again.'
        );
      }

      const aiMsg: Message = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.answer,
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Something went wrong while answering your question.';
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitQuestion(input);
  };

  const handleReset = () => {
    setMessages([]);
    setErrorMessage(null);
    setInput('');
  };

  // Render simple markdown bolding and line breaks gently without external dependencies
  const renderFormattedText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, lineIdx) => {
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      return (
        <p key={lineIdx} className={line.trim() === '' ? 'h-2' : 'leading-relaxed'}>
          {parts.map((part, partIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={partIdx} className="font-bold text-slate-900">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return <React.Fragment key={partIdx}>{part}</React.Fragment>;
          })}
        </p>
      );
    });
  };

  return (
    <div className="bg-gradient-to-b from-white/95 via-sky-50/30 to-blue-50/20 rounded-[1.75rem] sm:rounded-[2.5rem] border border-sky-100/80 p-4 sm:p-9 shadow-sm shadow-sky-100/50 space-y-5 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-sky-100/70 border border-sky-200/60 text-xs font-semibold text-sky-800 mb-2 shadow-2xs">
            <Bot className="w-3.5 h-3.5 text-sky-600" />
            <span>AI Question-and-Answer Feature</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
            Ask a Dementia Care Question
          </h2>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            Have a question about a specific moment, behavior, or phrase? Ask below to receive calm, beginner-friendly guidance grounded strictly in our approved dementia research sources.
          </p>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="self-start inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-sky-50 text-sky-800 border border-sky-200/80 text-xs font-semibold transition-colors shadow-2xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>New Conversation</span>
          </button>
        )}
      </div>

      {/* Approved Sources Banner */}
      <div className="bg-sky-50/80 rounded-2xl p-3.5 sm:p-4 border border-sky-200/70 flex items-start gap-3 text-xs sm:text-sm text-sky-950">
        <BookCheck className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <span className="font-bold">Evidence Grounded in Our Additional Resources: </span>
          Alzheimer’s Association, National Institute on Aging (NIA/NIH), Johns Hopkins DICE™ Approach, Tom Kitwood’s Person-Centered Care, Teepa Snow’s Positive Approach to Care, and Naomi Feil’s Validation Therapy.{' '}
          {onOpenResources && (
            <button
              type="button"
              onClick={onOpenResources}
              className="text-sky-700 hover:text-sky-950 font-semibold underline underline-offset-2 ml-1"
            >
              View full sources & articles
            </button>
          )}
        </div>
      </div>

      {/* Chat & Q&A Area */}
      <div className="bg-white/90 rounded-[1.5rem] sm:rounded-[2rem] border border-sky-100 shadow-sm shadow-sky-100/40 p-4 sm:p-6 space-y-4 sm:space-y-5">
        {messages.length === 0 ? (
          <div className="space-y-4 py-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>Common questions from family caregivers (click any to ask):</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {STARTER_QUESTIONS.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => void submitQuestion(q)}
                  disabled={isLoading}
                  className="text-left p-3.5 rounded-2xl bg-sky-50/50 hover:bg-sky-100/60 border border-sky-100 hover:border-sky-300 text-xs text-slate-700 font-medium leading-relaxed transition-all"
                >
                  “{q}”
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.role === 'model' && (
                  <div className="w-8 h-8 rounded-full bg-sky-600 text-white flex items-center justify-center shrink-0 mt-1 shadow-2xs">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[88%] sm:max-w-[85%] rounded-2xl px-3.5 py-3 sm:px-4 sm:py-3.5 text-sm space-y-1.5 ${
                    msg.role === 'user'
                      ? 'bg-sky-600 text-white rounded-tr-sm shadow-2xs'
                      : 'bg-sky-50/70 text-slate-700 border border-sky-100 rounded-tl-sm'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <p className="leading-relaxed">{msg.text}</p>
                  ) : (
                    renderFormattedText(msg.text)
                  )}
                </div>

                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-sky-600 text-white flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 animate-pulse" />
                </div>
                <div className="bg-sky-50/70 border border-sky-100 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-sky-800">
                  Reviewing approved dementia care sources...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}

        {errorMessage && (
          <div className="bg-rose-50/80 border border-rose-200 p-3.5 rounded-2xl flex items-start gap-2.5 text-xs sm:text-sm text-rose-900">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Question Form — 16px text on mobile prevents iOS Safari auto-zoom */}
        <form onSubmit={handleFormSubmit} className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-sky-100/80">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question about communication, behaviors, or what to say..."
            disabled={isLoading}
            maxLength={1500}
            className="flex-1 px-4 py-3 rounded-full bg-sky-50/60 border border-sky-200/80 text-base sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white transition-all"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-5 py-3 rounded-full bg-sky-600 hover:bg-sky-700 disabled:bg-sky-300 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-xs transition-colors shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isLoading ? 'Answering...' : 'Ask Question'}</span>
          </button>
        </form>
      </div>

      {/* Medical Safety Reminder */}
      <div className="flex items-start gap-2.5 text-[11px] text-slate-500 px-2">
        <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          For educational support only—not a substitute for medical diagnosis. If your loved one has a sudden behavioral shift within 24–48 hours, fever, or safety crisis, please contact a doctor promptly to check for medical causes such as infections (UTIs) or medication side effects.
        </p>
      </div>
    </div>
  );
};
