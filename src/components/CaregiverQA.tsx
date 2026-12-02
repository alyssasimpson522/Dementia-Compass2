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
  ChevronDown,
  ChevronUp,
  Zap,
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  isInstantGuide?: boolean;
  followUpChips?: string[];
}

interface StarterQuestion {
  label: string;
  subtitle: string;
  question: string;
  instantAnswer: string;
  followUpChips: string[];
}

const DEFAULT_FOLLOW_UP_CHIPS = [
  'Exact words to say right now',
  'What if they get more upset?',
  'Could this be a medical trigger?',
];

const STARTER_QUESTIONS: StarterQuestion[] = [
  {
    label: 'Asking to go home',
    subtitle: 'Instant guide · Already home',
    question:
      'Why does my mom keep asking to "go home" when she is already in her own house?',
    instantAnswer: `Hearing your mom ask to go home while sitting in her own house can be exhausting and heartbreaking. Remember, **"home" usually means a feeling rather than a physical address.**

### 1. Why This Happens
Dementia makes short-term surroundings feel unfamiliar—especially late in the afternoon—and triggers feelings of vulnerability. Asking to "go home" is her way of asking for safety, comfort, and reassurance.

### 2. What to Try
* **Validate the feeling first:** Avoid arguing facts like *"You've lived here 30 years!"* Instead say: *"It sounds like you're really missing the comfort of home right now. I'm right here with you, and you are safe."*
* **Invite a warm memory:** Ask gently, *"Tell me what your home looked like—what was your favorite room?"*
* **Comfort, then redirect:** Offer a warm drink, fold towels together, or step into another brightly lit room before evening shadows grow.

### 3. Evidence from Our Additional Resources
* **Naomi Feil, MSW, ACSW — "Validation Therapy (The Validation Breakthrough)"**
* **Dr. Tom Kitwood (University of Bradford) — "Person-Centered Care & Behavior as Communication"**
* **Alzheimer’s Association — "Communication & Dementia Caregiver Center"**`,
    followUpChips: [
      'What if she insists on putting her coat on?',
      'How do I redirect gently in the evening?',
      'What should I say if she asks for her parents?',
    ],
  },
  {
    label: 'Accusations',
    subtitle: 'Instant guide · Missing items',
    question:
      'What should I say when my dad accuses me of stealing his wallet?',
    instantAnswer: `Being accused of stealing by someone you care for hurts deeply, even when you know it is the dementia talking.

### 1. Why This Happens
When memory gaps make it impossible to recall where an important item was placed, the brain fills in the blank with the only explanation that makes sense to them in that moment: *"Someone took it."* Anxiety or tunnel vision makes it feel even more urgent.

### 2. What to Try
* **Join his feeling, not the argument:** Avoid defending yourself with logic. Try: *"That must feel awful to think your wallet is missing—anyone would be worried. Let me help you look for it."*
* **Look together calmly:** Check favorite hiding spots (coat pockets, dresser drawers, sofa cushions) side by side without blaming.
* **Keep calm backups:** Consider keeping an extra wallet with a few small bills or harmless expired cards ready if misplaced items cause daily panic.

### 3. Evidence from Our Additional Resources
* **National Institute on Aging (NIA / NIH) — "Caring for a Person with Alzheimer’s Disease & Behavioral Changes"**
* **Naomi Feil, MSW, ACSW — "Validation Therapy (The Validation Breakthrough)"**
* **Johns Hopkins / BMJ — "The DICE™ Approach (Describe, Investigate, Create, Evaluate)"**`,
    followUpChips: [
      'What if he still blames me after we look?',
      'How can I prevent important items from getting lost?',
      'Exact calming words to say right now',
    ],
  },
  {
    label: 'Bathing stress',
    subtitle: 'Instant guide · Calm routine',
    question:
      'How can I help my loved one bathe without triggering panic or anger?',
    instantAnswer: `Bathing resistance is rarely stubbornness—it is an instinctual reaction to feeling cold, exposed, and visually disoriented.

### 1. Why This Happens
Sensory changes in dementia narrow peripheral sight ("tunnel vision") and flatten depth perception, making dark bathmats or drains look like deep holes. Overhead water spray, echoing tile, and undressing in a chilly room can trigger genuine fear.

### 2. What to Try
* **Warm the room & use high contrast:** Pre-warm the bathroom, lay down a white or light-colored non-slip towel/mat, and cover shiny mirrors if reflections startle them.
* **Approach calmly from the front:** Stay at eye level, keep them draped in a warm towel for modesty, and use **Hand-under-Hand** guidance with a warm washcloth rather than rushing.
* **Try a no-rinse towel bath:** When a full shower causes panic, a warm seated sponge or towel bath in a bedroom keeps them clean and calm.

### 3. Evidence from Our Additional Resources
* **Teepa Snow, MS, OTR/L, FAOTA — "Positive Approach to Care® (PAC) & Sensory Changes in Dementia"**
* **Alzheimer’s Association — "Communication & Dementia Caregiver Center"**`,
    followUpChips: [
      'How do I do a calm towel bath instead?',
      'What words help when they refuse the bathroom?',
      'How often is a full shower actually needed?',
    ],
  },
  {
    label: 'Sudden changes',
    subtitle: 'Instant guide · Medical check',
    question:
      'When does a sudden behavior change mean we should call a doctor right away?',
    instantAnswer: `Dementia normally progresses slowly over months or years. **A dramatic shift happening over 24 to 48 hours is often a medical issue—not dementia progressing.**

### 1. Why This Happens
In older adults, sudden confusion, severe agitation, unusual drowsiness, or brand-new hallucinations can signal **acute delirium** triggered by an underlying physical illness or medication reaction before typical symptoms (like a high fever) ever show up.

### 2. What to Try — Call a Doctor Right Away If You Notice:
* **Sudden change within 24–48 hours:** New paranoia, severe restlessness, or sudden sleepiness.
* **Possible infection or pain:** Urinary tract infections (UTIs), constipation, dehydration, or dental/joint pain are top hidden triggers.
* **Emergency red flags:** Fever, trouble breathing, inability to bear weight, facial drooping, or sudden slurred speech require urgent medical care immediately.

### 3. Evidence from Our Additional Resources
* **Johns Hopkins / BMJ — "The DICE™ Approach (Describe, Investigate, Create, Evaluate)"**
* **National Institute on Aging (NIA / NIH) — "Caring for a Person with Alzheimer’s Disease & Behavioral Changes"**`,
    followUpChips: [
      'What symptoms point to a UTI in dementia?',
      'What should I write down before calling the doctor?',
      'How can I keep them calm while waiting for care?',
    ],
  },
];

interface CaregiverQAProps {
  onOpenResources?: () => void;
}

const QA_CACHE_STORAGE_KEY = 'gentleclarity_qa_cache_v1';

function loadPersistedQaCache(): Map<string, string> {
  const map = new Map<string, string>();
  try {
    const raw = localStorage.getItem(QA_CACHE_STORAGE_KEY);
    if (!raw) return map;
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      for (const entry of parsed) {
        if (
          Array.isArray(entry) &&
          typeof entry[0] === 'string' &&
          typeof entry[1] === 'string'
        ) {
          map.set(entry[0], entry[1]);
        }
      }
    }
  } catch {
    // ignore storage errors
  }
  return map;
}

function savePersistedQaCache(cache: Map<string, string>) {
  try {
    localStorage.setItem(QA_CACHE_STORAGE_KEY, JSON.stringify([...cache.entries()]));
  } catch {
    // ignore storage quota errors
  }
}

export const CaregiverQA: React.FC<CaregiverQAProps> = ({
  onOpenResources,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isStreamingReply, setIsStreamingReply] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [failedQuestion, setFailedQuestion] = useState<string | null>(null);
  const [showInfo, setShowInfo] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const sessionCacheRef = useRef<Map<string, string>>(loadPersistedQaCache());

  useEffect(() => {
    if (messages.length > 0 || isLoading) {
      messagesEndRef.current?.scrollIntoView({
        behavior: isStreamingReply ? 'auto' : 'smooth',
      });
    }
  }, [messages, isLoading, isStreamingReply]);

  const buildCacheKey = (question: string, history: Message[]) => {
    const normalizedQ = question.trim().toLowerCase().replace(/\s+/g, ' ');
    const lastModel = [...history].reverse().find((m) => m.role === 'model');
    const contextHint = lastModel ? lastModel.text.slice(0, 80) : 'root';
    return `${normalizedQ}::${history.length}::${contextHint}`;
  };

  const openInstantStarterGuide = (starter: StarterQuestion) => {
    if (isLoading) return;
    setErrorMessage(null);
    setFailedQuestion(null);
    setInput('');

    const now = Date.now();
    const userMsg: Message = {
      id: `user-${now}`,
      role: 'user',
      text: starter.question,
    };
    const guideMsg: Message = {
      id: `guide-${now}`,
      role: 'model',
      text: starter.instantAnswer,
      isInstantGuide: true,
      followUpChips: starter.followUpChips,
    };
    setMessages((prev) => [...prev, userMsg, guideMsg]);
  };

  const submitQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isLoading) return;

    const priorMessages = messages;
    const cacheKey = buildCacheKey(trimmed, priorMessages);
    const cachedReply = sessionCacheRef.current.get(cacheKey);

    // Return cached successful AI reply instantaneously within the same session
    if (cachedReply) {
      setErrorMessage(null);
      setFailedQuestion(null);
      setInput('');
      const now = Date.now();
      setMessages([
        ...priorMessages,
        { id: `user-${now}`, role: 'user', text: trimmed },
        {
          id: `model-${now}`,
          role: 'model',
          text: cachedReply,
          followUpChips: DEFAULT_FOLLOW_UP_CHIPS,
        },
      ]);
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setFailedQuestion(trimmed);
      setErrorMessage(
        'You appear to be offline. Connect to the internet to ask a custom question—the 4 instant guides, learning sections, journal, and breathing exercise work offline.'
      );
      return;
    }

    setErrorMessage(null);
    setFailedQuestion(null);

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const modelMsgId = `model-${Date.now()}`;

    setMessages([...priorMessages, userMsg]);
    setInput('');
    setIsLoading(true);
    setIsStreamingReply(false);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 35000);

    try {
      const response = await fetch('/api/qa/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          question: trimmed,
          history: priorMessages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const contentType = response.headers.get('content-type') || '';

      if (!response.ok || !contentType.includes('text/event-stream') || !response.body) {
        const rawBody = await response.text();
        let data: { answer?: string; error?: string } = {};
        try {
          data = JSON.parse(rawBody) as { answer?: string; error?: string };
        } catch {
          data = {};
        }

        if (response.ok && data.answer) {
          if (sessionCacheRef.current.size >= 30) {
            const oldestKey = sessionCacheRef.current.keys().next().value;
            if (oldestKey) sessionCacheRef.current.delete(oldestKey);
          }
          sessionCacheRef.current.set(cacheKey, data.answer);
          savePersistedQaCache(sessionCacheRef.current);
          setMessages([
            ...priorMessages,
            userMsg,
            {
              id: modelMsgId,
              role: 'model',
              text: data.answer,
              followUpChips: DEFAULT_FOLLOW_UP_CHIPS,
            },
          ]);
          return;
        }

        throw new Error(
          data.error || 'Unable to reach the care guide right now. Please try again.'
        );
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let assembledText = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const evt of events) {
          const line = evt
            .split('\n')
            .find((l) => l.startsWith('data: '));
          if (!line) continue;

          let parsed: { chunk?: string; done?: boolean; error?: string } = {};
          try {
            parsed = JSON.parse(line.slice(6)) as {
              chunk?: string;
              done?: boolean;
              error?: string;
            };
          } catch {
            continue;
          }

          if (parsed.error) {
            throw new Error(parsed.error);
          }

          if (parsed.chunk) {
            assembledText += parsed.chunk;
            setIsStreamingReply(true);
            setMessages([
              ...priorMessages,
              userMsg,
              { id: modelMsgId, role: 'model', text: assembledText },
            ]);
          }
        }
      }

      const finalAnswer = assembledText.trim();
      if (!finalAnswer) {
        throw new Error('No response was generated. Please try rephrasing your question.');
      }

      // Cache only verified, complete AI responses across sessions
      if (sessionCacheRef.current.size >= 30) {
        const oldestKey = sessionCacheRef.current.keys().next().value;
        if (oldestKey) sessionCacheRef.current.delete(oldestKey);
      }
      sessionCacheRef.current.set(cacheKey, finalAnswer);
      savePersistedQaCache(sessionCacheRef.current);

      setMessages([
        ...priorMessages,
        userMsg,
        {
          id: modelMsgId,
          role: 'model',
          text: finalAnswer,
          followUpChips: DEFAULT_FOLLOW_UP_CHIPS,
        },
      ]);
    } catch (err: unknown) {
      setMessages(priorMessages);
      setFailedQuestion(trimmed);

      const isTimeout = err instanceof DOMException && err.name === 'AbortError';
      const msg = isTimeout
        ? 'The AI care guide is taking longer than expected right now. Please tap Try Again.'
        : err instanceof Error
          ? err.message
          : 'Unable to reach the care guide right now. Please try again.';
      setErrorMessage(msg);
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoading(false);
      setIsStreamingReply(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitQuestion(input);
  };

  const handleReset = () => {
    setMessages([]);
    setErrorMessage(null);
    setFailedQuestion(null);
    setInput('');
  };

  // Render simple markdown headings, bullets, bolding, and italics gently
  const renderInlineFormatting = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className="font-bold text-slate-900">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
        return (
          <em key={idx} className="italic text-slate-800">
            {part.slice(1, -1)}
          </em>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  const renderFormattedText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, lineIdx) => {
      const trimmed = line.trim();
      if (trimmed === '') {
        return <div key={lineIdx} className="h-1.5" />;
      }
      if (trimmed.startsWith('#### ')) {
        return (
          <h5 key={lineIdx} className="text-sm font-semibold text-sky-950 pt-1">
            {renderInlineFormatting(trimmed.slice(5))}
          </h5>
        );
      }
      if (trimmed.startsWith('### ')) {
        return (
          <h4 key={lineIdx} className="text-sm font-bold text-sky-950 pt-1.5">
            {renderInlineFormatting(trimmed.slice(4))}
          </h4>
        );
      }
      if (trimmed.startsWith('## ')) {
        return (
          <h3 key={lineIdx} className="text-base font-bold text-sky-950 pt-1.5">
            {renderInlineFormatting(trimmed.slice(3))}
          </h3>
        );
      }
      if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
        return (
          <div key={lineIdx} className="flex items-start gap-2 pl-1">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-2 shrink-0" />
            <p className="leading-relaxed flex-1">
              {renderInlineFormatting(trimmed.slice(2))}
            </p>
          </div>
        );
      }
      return (
        <p key={lineIdx} className="leading-relaxed">
          {renderInlineFormatting(trimmed)}
        </p>
      );
    });
  };

  const hasConversation = messages.length > 0;
  const lastMessage = messages[messages.length - 1];
  const activeFollowUpChips =
    !isLoading && lastMessage?.role === 'model' && lastMessage.followUpChips?.length
      ? lastMessage.followUpChips
      : null;

  return (
    <div className="space-y-3.5 sm:space-y-5">
      {/* Streamlined Header (Auto-collapses intro description once chat begins) */}
      <div className="flex items-start justify-between gap-3 px-1 sm:px-0">
        <div className="min-w-0">
          <h2 className="text-xl sm:text-3xl font-bold text-slate-800 tracking-tight">
            {hasConversation ? 'Care Q&A' : 'Ask a Dementia Care Question'}
          </h2>
          {!hasConversation && (
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed max-w-2xl">
              Tap an instant guide for immediate answers, or ask your own question below.
            </p>
          )}
        </div>

        {hasConversation && (
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-sky-50 text-sky-800 border border-sky-200/80 text-xs font-semibold transition-colors shadow-2xs shrink-0 active:scale-95"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>New Chat</span>
          </button>
        )}
      </div>

      {/* Compact Collapsible Sources & Safety Strip */}
      <div className="bg-white/95 rounded-2xl border border-sky-100/90 shadow-2xs overflow-hidden">
        <button
          type="button"
          onClick={() => setShowInfo((prev) => !prev)}
          aria-expanded={showInfo}
          className="w-full min-h-[44px] px-3.5 sm:px-4 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-sky-50/50 transition-colors"
        >
          <div className="flex items-center gap-2 min-w-0 text-xs text-slate-700">
            <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
            <span className="truncate font-medium">
              Grounded in 6 trusted sources · Educational support only
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 shrink-0">
            <span>{showInfo ? 'Hide' : 'Details'}</span>
            {showInfo ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </span>
        </button>

        {showInfo && (
          <div className="px-3.5 sm:px-4 pb-3.5 pt-2.5 border-t border-sky-100/80 space-y-2.5 text-xs text-slate-600 leading-relaxed bg-sky-50/35">
            <div className="flex items-start gap-2">
              <BookCheck className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-800">Approved sources: </span>
                Alzheimer’s Association, National Institute on Aging (NIA/NIH), Johns Hopkins DICE™ Approach, Tom Kitwood’s Person-Centered Care, Teepa Snow’s Positive Approach to Care, and Naomi Feil’s Validation Therapy.{' '}
                {onOpenResources && (
                  <button
                    type="button"
                    onClick={onOpenResources}
                    className="text-sky-700 hover:text-sky-950 font-semibold underline underline-offset-2 ml-1"
                  >
                    View full sources
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-start gap-2 text-slate-500">
              <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <p>
                Not a substitute for medical diagnosis. If your loved one has a sudden behavioral shift within 24–48 hours, fever, or safety crisis, please contact a doctor promptly to check for medical causes such as infections (UTIs) or medication side effects.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Main Chat Container */}
      <div className="bg-white rounded-[1.5rem] sm:rounded-[2rem] border border-sky-100/90 shadow-sm shadow-sky-100/40 overflow-hidden flex flex-col">
        {!hasConversation ? (
          <div className="p-3.5 sm:p-6 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Zap className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span>Instant guides (no wait) — or type any question below:</span>
            </div>

            {/* Mobile: 2x2 Quick-Tap Instant Guide Grid (zero horizontal scroll) */}
            <div className="grid grid-cols-2 sm:hidden gap-2.5">
              {STARTER_QUESTIONS.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => openInstantStarterGuide(item)}
                  disabled={isLoading}
                  className="text-left p-3 min-h-[70px] rounded-2xl bg-sky-50/75 hover:bg-sky-100/70 border border-sky-100 text-slate-800 transition-all active:scale-[0.98] flex flex-col justify-center"
                >
                  <span className="text-xs font-bold leading-snug text-sky-950">
                    {item.label}
                  </span>
                  <span className="text-[11px] text-slate-600 leading-snug mt-0.5 line-clamp-1">
                    {item.subtitle}
                  </span>
                </button>
              ))}
            </div>

            {/* Tablet/Desktop: 2-column instant guide grid */}
            <div className="hidden sm:grid sm:grid-cols-2 gap-2.5">
              {STARTER_QUESTIONS.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => openInstantStarterGuide(item)}
                  disabled={isLoading}
                  className="text-left p-4 min-h-[60px] rounded-2xl bg-sky-50/60 hover:bg-sky-100/60 border border-sky-100 hover:border-sky-300 text-xs text-slate-700 font-medium leading-relaxed transition-all active:scale-[0.99] space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sky-950">{item.label}</span>
                    <span className="text-[11px] font-semibold text-sky-700 shrink-0">
                      Instant
                    </span>
                  </div>
                  <p className="text-slate-600">“{item.question}”</p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-3.5 sm:p-6 space-y-3.5 max-h-[54dvh] sm:max-h-[480px] overflow-y-auto overscroll-contain">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.role === 'model' && (
                  <div className="hidden sm:flex w-8 h-8 rounded-full bg-sky-600 text-white items-center justify-center shrink-0 mt-1 shadow-2xs">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[92%] sm:max-w-[82%] rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-sm space-y-1.5 ${
                    msg.role === 'user'
                      ? 'bg-sky-600 text-white rounded-tr-xs shadow-2xs'
                      : 'bg-sky-50/80 text-slate-700 border border-sky-100 rounded-tl-xs'
                  }`}
                >
                  {msg.isInstantGuide && (
                    <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 pb-0.5">
                      <Zap className="w-3 h-3 shrink-0" />
                      <span>Instant Care Guide · Ask a custom follow-up below</span>
                    </div>
                  )}
                  {msg.role === 'user' ? (
                    <p className="leading-relaxed">{msg.text}</p>
                  ) : (
                    renderFormattedText(msg.text)
                  )}
                </div>

                {msg.role === 'user' && (
                  <div className="hidden sm:flex w-8 h-8 rounded-full bg-sky-100 text-sky-700 items-center justify-center shrink-0 mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && !isStreamingReply && (
              <div className="flex items-start gap-2.5">
                <div className="hidden sm:flex w-8 h-8 rounded-full bg-sky-600 text-white items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 animate-pulse" />
                </div>
                <div className="bg-sky-50/80 border border-sky-100 rounded-2xl rounded-tl-xs px-4 py-2.5 text-sm text-sky-800">
                  Reviewing approved dementia care sources...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Quick One-Tap Follow-Up Chips (wraps cleanly with zero horizontal scrolling) */}
        {activeFollowUpChips && (
          <div className="px-3.5 sm:px-6 py-2.5 border-t border-sky-100/80 bg-sky-50/40 space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
              <Sparkles className="w-3 h-3 text-sky-600 shrink-0" />
              <span>Ask AI a quick follow-up:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeFollowUpChips.map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => void submitQuestion(chip)}
                  className="min-h-[36px] px-3 py-1.5 rounded-full bg-white hover:bg-sky-100/70 border border-sky-200/80 text-xs font-medium text-sky-950 transition-colors active:scale-95 text-left"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        )}

        {errorMessage && (
          <div className="mx-3.5 sm:mx-6 my-2.5 bg-rose-50/85 border border-rose-200 p-3 rounded-2xl flex items-center justify-between gap-2.5 text-xs sm:text-sm text-rose-900">
            <div className="flex items-start gap-2 min-w-0">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span className="leading-snug">{errorMessage}</span>
            </div>
            {failedQuestion && (
              <button
                type="button"
                onClick={() => void submitQuestion(failedQuestion)}
                disabled={isLoading}
                className="min-h-[36px] px-3 py-1.5 rounded-full bg-white hover:bg-rose-100/70 text-rose-900 border border-rose-200 text-xs font-semibold shrink-0 transition-colors active:scale-95"
              >
                Try Again
              </button>
            )}
          </div>
        )}

        {/* Single-Row Native Chat Input + Circular Send Button */}
        <form
          onSubmit={handleFormSubmit}
          className="flex items-center gap-2 p-2.5 sm:p-3.5 border-t border-sky-100 bg-white"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about a behavior or what to say..."
            disabled={isLoading}
            maxLength={1500}
            className="flex-1 min-w-0 min-h-[44px] px-4 py-2.5 rounded-full bg-sky-50/70 border border-sky-200/80 text-base sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white transition-all"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label={isLoading ? 'Answering question' : 'Send question'}
            className="w-11 h-11 rounded-full bg-sky-600 hover:bg-sky-700 disabled:bg-sky-200 text-white flex items-center justify-center shrink-0 shadow-xs transition-all active:scale-95"
          >
            <Send className={`w-4 h-4 ${isLoading ? 'animate-pulse' : ''}`} />
          </button>
        </form>
      </div>
    </div>
  );
};
