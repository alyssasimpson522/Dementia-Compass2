import 'dotenv/config';
import express from 'express';
import { createServer as createHttpServer } from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const APPROVED_RESEARCH_SYSTEM_INSTRUCTION = `You are a compassionate, clear, and trustworthy dementia care educator helping family members who have little to no prior caregiving experience.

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

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

let cachedAiClient: { apiKey: string; client: GoogleGenAI } | null = null;

function getGeminiClient(apiKey: string): GoogleGenAI {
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

const isDailyQuotaError = (msg: string) =>
  /PerDay|FreeTier|exceeded your current quota|retry in \d+[hm]/i.test(msg);

const MODEL_ORDER: Array<{
  name: string;
  useLowThinking: boolean;
  firstTokenTimeoutMs: number;
  totalTimeoutMs: number;
  maxAttempts: number;
}> = [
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

function buildConversationContents(trimmedQuestion: string, history?: ChatMessage[]) {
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

function mapQaError(error: unknown): { statusCode: number; message: string } {
  const errObj = error as { status?: number; message?: string; name?: string };
  const status = typeof errObj?.status === 'number' ? errObj.status : 500;
  const rawMessage = errObj?.message || 'Unable to generate an answer right now.';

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
        'There was an issue authenticating with the AI service. Please check your API key in Settings > Secrets.',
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
    message: 'Unable to reach the care guide right now. Please tap Try Again.',
  };
}

async function startServer() {
  const app = express();
  const httpServer = createHttpServer(app);
  app.use(express.json({ limit: '1mb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // Streaming AI Q&A endpoint (SSE) for near-instant first-word feedback
  app.post('/api/qa/stream', async (req, res) => {
    const reqStart = Date.now();
    const TOTAL_DEADLINE_MS = 30000;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({
        error:
          'The AI service is not configured yet. Please ensure GEMINI_API_KEY is set in Settings > Secrets.',
      });
      return;
    }

    const { question, history } = req.body as {
      question?: string;
      history?: ChatMessage[];
    };

    const trimmedQuestion = typeof question === 'string' ? question.trim() : '';
    if (!trimmedQuestion) {
      res.status(400).json({ error: 'Please enter a question to ask.' });
      return;
    }
    if (trimmedQuestion.length > 1500) {
      res.status(400).json({ error: 'Please keep your question under 1,500 characters.' });
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const sendEvent = (payload: Record<string, unknown>) => {
      if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }
    };

    let clientDisconnected = false;
    res.on('close', () => {
      if (!res.writableFinished) {
        clientDisconnected = true;
      }
    });

    const ai = getGeminiClient(apiKey);
    const contents = buildConversationContents(trimmedQuestion, history);
    let lastErr: unknown;
    let streamedAnyText = false;

    try {
      outerLoop: for (let modelIdx = 0; modelIdx < MODEL_ORDER.length; modelIdx++) {
        const modelSpec = MODEL_ORDER[modelIdx];
        for (let attempt = 0; attempt < modelSpec.maxAttempts; attempt++) {
          if (clientDisconnected) {
            throw new Error('Request cancelled by client.');
          }
          const remainingMs = TOTAL_DEADLINE_MS - (Date.now() - reqStart);
          if (remainingMs <= 1500) {
            throw lastErr ?? new Error('Upstream AI request timed out');
          }

          const attemptStart = Date.now();
          const controller = new AbortController();
          let gotFirstChunk = false;

          // Abort quickly if no first token arrives within firstTokenTimeoutMs so we can fall back fast
          const firstTokenTimer = setTimeout(() => {
            if (!gotFirstChunk) {
              controller.abort(new Error('Upstream AI first-token timed out'));
            }
          }, Math.min(modelSpec.firstTokenTimeoutMs, remainingMs));

          const hardTimer = setTimeout(() => {
            controller.abort(new Error('Upstream AI request timed out'));
          }, Math.min(modelSpec.totalTimeoutMs, remainingMs));

          try {
            const stream = await ai.models.generateContentStream({
              model: modelSpec.name,
              contents,
              config: {
                abortSignal: controller.signal,
                systemInstruction: APPROVED_RESEARCH_SYSTEM_INSTRUCTION,
                ...(modelSpec.useLowThinking
                  ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                  : {}),
              },
            });

            for await (const chunk of stream) {
              if (clientDisconnected) {
                break;
              }
              const delta = chunk.text;
              if (delta) {
                if (!gotFirstChunk) {
                  gotFirstChunk = true;
                  clearTimeout(firstTokenTimer);
                }
                streamedAnyText = true;
                sendEvent({ chunk: delta });
              }
            }

            clearTimeout(firstTokenTimer);
            clearTimeout(hardTimer);

            if (streamedAnyText) {
              console.log(
                `[/api/qa/stream] ${modelSpec.name} completed in ${Date.now() - attemptStart}ms`
              );
              sendEvent({ done: true });
              res.end();
              return;
            }

            lastErr = new Error('Empty stream received from AI model');
          } catch (err: unknown) {
            clearTimeout(firstTokenTimer);
            clearTimeout(hardTimer);
            lastErr = err;

            // If partial text already streamed to the user, stop gracefully without overwriting
            if (streamedAnyText) {
              sendEvent({ done: true });
              res.end();
              return;
            }

            const errObj = err as { status?: number; name?: string; message?: string };
            const errStatus = errObj?.status;
            const errMsg = errObj?.message ?? '';
            const isAbort = errObj?.name === 'AbortError' || controller.signal.aborted;
            const dailyQuotaHit =
              (errStatus === 429 || errMsg.includes('RESOURCE_EXHAUSTED')) &&
              isDailyQuotaError(errMsg);

            const hasFallback = modelIdx < MODEL_ORDER.length - 1;
            console.log(
              `[/api/qa/stream] ${modelSpec.name} attempt ${attempt + 1} failed after ${Date.now() - attemptStart}ms (fallback=${hasFallback}):`,
              JSON.stringify({ status: errStatus, dailyQuotaHit, aborted: isAbort })
            );

            if (dailyQuotaHit || isAbort) {
              break;
            }

            const isTransient = errStatus === undefined || errStatus === 429 || errStatus >= 500;
            const jitter = Math.floor(Math.random() * 250);
            const backoffMs = (errStatus === 429 ? 900 : 600) + jitter;
            const hasTimeToRetry = TOTAL_DEADLINE_MS - (Date.now() - reqStart) > backoffMs + 3000;
            if (
              attempt < modelSpec.maxAttempts - 1 &&
              isTransient &&
              hasTimeToRetry &&
              !clientDisconnected
            ) {
              await new Promise((r) => setTimeout(r, backoffMs));
              continue;
            }
            break;
          }
        }

        const lastErrObj = lastErr as { status?: number; name?: string; message?: string };
        const lastStatus = lastErrObj?.status;
        const lastMsg = lastErrObj?.message ?? '';
        const wasAborted =
          lastErrObj?.name === 'AbortError' || lastMsg.toLowerCase().includes('abort');
        const shouldTryFallback =
          wasAborted ||
          lastStatus === 429 ||
          lastStatus === 404 ||
          lastStatus === undefined ||
          lastStatus >= 500 ||
          lastMsg.includes('RESOURCE_EXHAUSTED');

        if (!shouldTryFallback || clientDisconnected) {
          break outerLoop;
        }
      }

      const mapped = mapQaError(lastErr ?? new Error('Unable to generate an answer right now.'));
      console.error(`Error in /api/qa/stream after ${Date.now() - reqStart}ms:`, mapped.message);
      sendEvent({ error: mapped.message, status: mapped.statusCode });
      res.end();
    } catch (error: unknown) {
      if (!clientDisconnected) {
        const mapped = mapQaError(error);
        console.error(`Error in /api/qa/stream after ${Date.now() - reqStart}ms:`, mapped.message);
        sendEvent({ error: mapped.message, status: mapped.statusCode });
      }
      if (!res.writableEnded) {
        res.end();
      }
    }
  });

  // Standard JSON AI Q&A endpoint grounded in approved dementia care research sources
  app.post('/api/qa', async (req, res) => {
    const reqStart = Date.now();
    const TOTAL_DEADLINE_MS = 30000;
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({
          error: 'The AI service is not configured yet. Please ensure GEMINI_API_KEY is set in Settings > Secrets.',
        });
        return;
      }

      const { question, history } = req.body as {
        question?: string;
        history?: ChatMessage[];
      };

      const trimmedQuestion = typeof question === 'string' ? question.trim() : '';
      if (!trimmedQuestion) {
        res.status(400).json({ error: 'Please enter a question to ask.' });
        return;
      }

      if (trimmedQuestion.length > 1500) {
        res.status(400).json({ error: 'Please keep your question under 1,500 characters.' });
        return;
      }

      const ai = getGeminiClient(apiKey);
      const contents = buildConversationContents(trimmedQuestion, history);

      let clientDisconnected = false;
      res.on('close', () => {
        if (!res.writableFinished) {
          clientDisconnected = true;
        }
      });

      const generateWithFallback = async () => {
        let lastErr: unknown;

        for (let modelIdx = 0; modelIdx < MODEL_ORDER.length; modelIdx++) {
          const modelSpec = MODEL_ORDER[modelIdx];
          for (let attempt = 0; attempt < modelSpec.maxAttempts; attempt++) {
            if (clientDisconnected) {
              throw new Error('Request cancelled by client.');
            }
            const remainingMs = TOTAL_DEADLINE_MS - (Date.now() - reqStart);
            if (remainingMs <= 1500) {
              throw lastErr ?? new Error('Upstream AI request timed out');
            }
            const attemptStart = Date.now();
            const controller = new AbortController();
            const attemptTimeoutMs = Math.min(modelSpec.totalTimeoutMs, remainingMs);
            const timeoutId = setTimeout(
              () => controller.abort(new Error('Upstream AI request timed out')),
              attemptTimeoutMs
            );
            try {
              const result = await ai.models.generateContent({
                model: modelSpec.name,
                contents,
                config: {
                  abortSignal: controller.signal,
                  systemInstruction: APPROVED_RESEARCH_SYSTEM_INSTRUCTION,
                  ...(modelSpec.useLowThinking
                    ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                    : {}),
                },
              });
              clearTimeout(timeoutId);
              console.log(
                `[/api/qa] ${modelSpec.name} succeeded in ${Date.now() - attemptStart}ms`
              );
              return result;
            } catch (err: unknown) {
              clearTimeout(timeoutId);
              lastErr = err;
              const errObj = err as { status?: number; name?: string; message?: string };
              const errStatus = errObj?.status;
              const errMsg = errObj?.message ?? '';
              const isAbort = errObj?.name === 'AbortError' || controller.signal.aborted;
              const dailyQuotaHit =
                (errStatus === 429 || errMsg.includes('RESOURCE_EXHAUSTED')) &&
                isDailyQuotaError(errMsg);

              const hasFallback = modelIdx < MODEL_ORDER.length - 1;
              console.log(
                `[/api/qa] ${modelSpec.name} attempt ${attempt + 1} failed after ${Date.now() - attemptStart}ms (fallback=${hasFallback}):`,
                JSON.stringify({
                  status: errStatus,
                  name: errObj?.name,
                  dailyQuotaHit,
                  aborted: isAbort,
                })
              );

              if (dailyQuotaHit || isAbort) {
                break;
              }

              const isTransient = errStatus === undefined || errStatus === 429 || errStatus >= 500;
              const jitter = Math.floor(Math.random() * 250);
              const backoffMs = (errStatus === 429 ? 900 : 600) + jitter;
              const hasTimeToRetry = TOTAL_DEADLINE_MS - (Date.now() - reqStart) > backoffMs + 3000;
              if (attempt < modelSpec.maxAttempts - 1 && isTransient && hasTimeToRetry && !clientDisconnected) {
                await new Promise((r) => setTimeout(r, backoffMs));
                continue;
              }
              break;
            }
          }

          const lastErrObj = lastErr as { status?: number; name?: string; message?: string };
          const lastStatus = lastErrObj?.status;
          const lastMsg = lastErrObj?.message ?? '';
          const wasAborted =
            lastErrObj?.name === 'AbortError' || lastMsg.toLowerCase().includes('abort');
          const shouldTryFallback =
            wasAborted ||
            lastStatus === 429 ||
            lastStatus === 404 ||
            lastStatus === undefined ||
            lastStatus >= 500 ||
            lastMsg.includes('RESOURCE_EXHAUSTED');

          if (!shouldTryFallback || clientDisconnected) {
            break;
          }
        }

        throw lastErr;
      };

      const response = await generateWithFallback();

      const answerText = response.text?.trim();
      if (!answerText) {
        res.status(502).json({
          error: 'No response was generated. Please try rephrasing your question.',
        });
        return;
      }

      res.json({ answer: answerText });
    } catch (error: unknown) {
      const mapped = mapQaError(error);
      console.error(`Error in /api/qa after ${Date.now() - reqStart}ms:`, mapped.message);
      res.status(mapped.statusCode).json({ error: mapped.message });
    }
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        allowedHosts: true,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Dementia Compass server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
