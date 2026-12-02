import { GoogleGenAI, ThinkingLevel } from '@google/genai';

export const APPROVED_RESEARCH_SYSTEM_INSTRUCTION = `You are a compassionate, clear, and trustworthy dementia care educator helping family members who have little to no prior caregiving experience.

STRICT EVIDENCE GROUNDING (ADDITIONAL RESOURCES):
Base every explanation, strategy, and example ONLY on the six approved resources featured in the app's Additional Resources section:
1. **Alzheimer’s Association — "Communication & Dementia Caregiver Center"** (alz.org; Free 24/7 Helpline: 1-800-272-3900): Stage-appropriate communication adaptations, simple choices, non-confrontational phrasing for repetition, wandering, bathing, and sundowning.
2. **National Institute on Aging (NIA / NIH) — "Caring for a Person with Alzheimer’s Disease & Behavioral Changes"** (nia.nih.gov): Patience and processing time, hallucinations/paranoia, home environment adaptations, and sudden medical triggers such as urinary tract infections (UTIs).
3. **Johns Hopkins / BMJ — "The DICE™ Approach (Describe, Investigate, Create, Evaluate)"** (Dr. Helen C. Kales, Dr. Laura N. Gitlin, Dr. Constantine Lyketsos): Evaluating physical discomfort (pain, UTIs, constipation, medication side effects), environmental stressors, and communication patterns before assuming irreversible decline.
4. **Dr. Tom Kitwood (University of Bradford) — "Person-Centered Care & Behavior as Communication (Dementia Reconsidered)"**: Understanding behaviors (agitation, pacing, resistance) as meaningful expressions of unmet physical or emotional needs—like the visible tip of an iceberg.
5. **Teepa Snow, MS, OTR/L, FAOTA — "Positive Approach to Care® (PAC) & Sensory Changes in Dementia"**: Tunnel vision, depth perception loss (dark rugs/drains looking like holes), approaching from the front at eye level, Hand-under-Hand care, and calm pacing.
6. **Naomi Feil, MSW, ACSW — "Validation Therapy (The Validation Breakthrough)"**: Validating the person's underlying emotion and joining their emotional reality rather than arguing facts.

TONE & STRUCTURE:
- Warm, reassuring, non-judgmental, plain language.
- Structure responses cleanly with:
  1. **Why This Happens** (brief brain/sensory/emotional explanation)
  2. **What to Try** (2–4 simple, gentle steps or exact phrases to say)
  3. **Evidence from Our Additional Resources** (cite the matching resource title and organization/author from the 6 approved sources above)
- Keep replies concise and scannable (140–240 words unless the user asks for more detail).
- SAFETY BOUNDARY: If the user describes sudden, drastic changes appearing within 24–48 hours (e.g., sudden severe confusion, fever, hallucinations, inability to bear weight, or safety crisis), clearly advise contacting a physician or urgent medical care right away to rule out acute delirium triggers such as a UTI, infection, or medication reaction. Do not diagnose or prescribe medications.`;

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface ModelSpec {
  name: string;
  useLowThinking: boolean;
  firstTokenTimeoutMs: number;
  totalTimeoutMs: number;
  maxAttempts: number;
}

export const MODEL_ORDER: ModelSpec[] = [
  {
    name: 'gemini-3.1-flash-lite',
    useLowThinking: false,
    firstTokenTimeoutMs: 7000,
    totalTimeoutMs: 14000,
    maxAttempts: 3,
  },
  {
    name: 'gemini-4-hydrogen',
    useLowThinking: true,
    firstTokenTimeoutMs: 10000,
    totalTimeoutMs: 15000,
    maxAttempts: 2,
  },
];

let cachedAiClient: { apiKey: string; client: GoogleGenAI } | null = null;

export function getGeminiClient(apiKey: string): GoogleGenAI {
  if (!cachedAiClient || cachedAiClient.apiKey !== apiKey) {
    cachedAiClient = {
      apiKey,
      client: new GoogleGenAI({
        apiKey,
        httpOptions: {
          timeout: 25000,
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      }),
    };
  }
  return cachedAiClient.client;
}

export const isDailyQuotaError = (msg: string) =>
  /PerDay|FreeTier|exceeded your current quota|retry in \d+[hm]/i.test(msg);

export function validateQaPayload(
  body: unknown
):
  | { ok: true; trimmedQuestion: string; history: ChatMessage[] }
  | { ok: false; statusCode: number; error: string } {
  if (!body || typeof body !== 'object') {
    return {
      ok: false,
      statusCode: 400,
      error: 'Please enter a question to ask.',
    };
  }

  const { question, history } = body as {
    question?: unknown;
    history?: unknown;
  };

  const trimmedQuestion = typeof question === 'string' ? question.trim() : '';
  if (!trimmedQuestion) {
    return {
      ok: false,
      statusCode: 400,
      error: 'Please enter a question to ask.',
    };
  }
  if (trimmedQuestion.length > 1500) {
    return {
      ok: false,
      statusCode: 400,
      error: 'Please keep your question under 1,500 characters.',
    };
  }

  const cleanHistory = Array.isArray(history)
    ? history
        .filter(
          (m): m is ChatMessage =>
            typeof m === 'object' &&
            m !== null &&
            ((m as ChatMessage).role === 'user' || (m as ChatMessage).role === 'model') &&
            typeof (m as ChatMessage).text === 'string' &&
            (m as ChatMessage).text.trim().length > 0
        )
        .slice(-8)
        .map((m) => ({
          role: m.role,
          text: m.text.trim().slice(0, 3000),
        }))
    : [];

  return { ok: true, trimmedQuestion, history: cleanHistory };
}

export function buildConversationContents(
  trimmedQuestion: string,
  history?: ChatMessage[]
) {
  const rawHistory = Array.isArray(history)
    ? history
        .filter(
          (m): m is ChatMessage =>
            (m?.role === 'user' || m?.role === 'model') &&
            typeof m?.text === 'string' &&
            m.text.trim().length > 0
        )
        .slice(-8)
    : [];

  const alternatingHistory: ChatMessage[] = [];
  for (const msg of rawHistory) {
    if (alternatingHistory.length === 0 && msg.role !== 'user') {
      continue;
    }
    const prev = alternatingHistory[alternatingHistory.length - 1];
    if (prev && prev.role === msg.role) {
      alternatingHistory[alternatingHistory.length - 1] = msg;
    } else {
      alternatingHistory.push(msg);
    }
  }
  if (
    alternatingHistory.length > 0 &&
    alternatingHistory[alternatingHistory.length - 1].role === 'user'
  ) {
    alternatingHistory.pop();
  }

  return [
    ...alternatingHistory.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    })),
    {
      role: 'user',
      parts: [{ text: trimmedQuestion }],
    },
  ];
}

export function buildModelConfig(modelSpec: ModelSpec, abortSignal: AbortSignal) {
  return {
    abortSignal,
    systemInstruction: APPROVED_RESEARCH_SYSTEM_INSTRUCTION,
    ...(modelSpec.useLowThinking
      ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
      : {}),
  };
}

export function mapQaError(error: unknown): {
  statusCode: number;
  message: string;
} {
  const errObj = error as { status?: number; message?: string; name?: string };
  const status = typeof errObj?.status === 'number' ? errObj.status : 500;
  const rawMessage =
    errObj?.message || 'Unable to generate an answer right now.';

  if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
    const isDailyLimit = isDailyQuotaError(rawMessage);
    return {
      statusCode: 429,
      message: isDailyLimit
        ? 'The free AI service has reached its daily question limit. Please try again later, or tap one of the 4 Instant Care Guides anytime.'
        : 'The free AI service is temporarily busy. Please wait a few seconds and tap Try Again.',
    };
  }

  if (
    errObj?.name === 'AbortError' ||
    rawMessage.toLowerCase().includes('timed out') ||
    rawMessage.toLowerCase().includes('abort')
  ) {
    return {
      statusCode: 504,
      message:
        'The AI care guide is taking longer than expected right now. Please tap Try Again in a moment.',
    };
  }

  if (
    status === 403 ||
    status === 400 ||
    rawMessage.includes('API_KEY_INVALID') ||
    rawMessage.includes('PERMISSION_DENIED')
  ) {
    return {
      statusCode: status >= 400 && status < 500 ? status : 403,
      message:
        'There was an issue authenticating with the AI service. Please check your GEMINI_API_KEY configuration.',
    };
  }

  if (status === 404 || rawMessage.includes('NOT_FOUND')) {
    return {
      statusCode: 404,
      message:
        'The selected AI model is currently unavailable. Please check the model configuration.',
    };
  }

  if (status === 503 || rawMessage.toLowerCase().includes('unavailable')) {
    return {
      statusCode: 503,
      message:
        'The free AI service is briefly experiencing high demand. Please wait a few seconds and tap Try Again.',
    };
  }

  return {
    statusCode: status >= 400 && status < 600 ? status : 500,
    message:
      'Unable to reach the care guide right now. Please tap Try Again.',
  };
}
