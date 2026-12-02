import 'dotenv/config';
import express from 'express';
import { createServer as createHttpServer } from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  MODEL_ORDER,
  buildConversationContents,
  buildModelConfig,
  getGeminiClient,
  isDailyQuotaError,
  mapQaError,
  validateQaPayload,
} from './lib/qaServer.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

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

    const validation = validateQaPayload(req.body);
    if (validation.ok === false) {
      res.status(validation.statusCode).json({ error: validation.error });
      return;
    }
    const { trimmedQuestion, history } = validation;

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
              config: buildModelConfig(modelSpec, controller.signal),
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

      const validation = validateQaPayload(req.body);
      if (validation.ok === false) {
        res.status(validation.statusCode).json({ error: validation.error });
        return;
      }
      const { trimmedQuestion, history } = validation;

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
                config: buildModelConfig(modelSpec, controller.signal),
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
