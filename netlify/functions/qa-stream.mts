import {
  MODEL_ORDER,
  buildConversationContents,
  buildModelConfig,
  getGeminiClient,
  isDailyQuotaError,
  mapQaError,
  validateQaPayload,
} from '../../lib/qaServer.ts';

export default async (req: Request): Promise<Response> => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        error:
          'The AI service is not configured yet. Please ensure GEMINI_API_KEY is set in your site environment variables.',
      },
      { status: 500 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json(
      { error: 'Please send a valid JSON request.' },
      { status: 400 }
    );
  }

  const validation = validateQaPayload(body);
  if (validation.ok === false) {
    return Response.json(
      { error: validation.error },
      { status: validation.statusCode }
    );
  }

  const reqStart = Date.now();
  const TOTAL_DEADLINE_MS = 30000;
  const ai = getGeminiClient(apiKey);
  const contents = buildConversationContents(
    validation.trimmedQuestion,
    validation.history
  );

  const encoder = new TextEncoder();
  let clientCancelled = false;

  const streamBody = new ReadableStream<Uint8Array>({
    async start(controller) {
      const sendEvent = (payload: Record<string, unknown>) => {
        if (!clientCancelled && !req.signal?.aborted) {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(payload)}\n\n`)
          );
        }
      };

      let lastErr: unknown;
      let streamedAnyText = false;

      try {
        outerLoop: for (let modelIdx = 0; modelIdx < MODEL_ORDER.length; modelIdx++) {
          const modelSpec = MODEL_ORDER[modelIdx];
          for (let attempt = 0; attempt < modelSpec.maxAttempts; attempt++) {
            if (clientCancelled || req.signal?.aborted) {
              throw new Error('Request cancelled by client.');
            }

            const remainingMs = TOTAL_DEADLINE_MS - (Date.now() - reqStart);
            if (remainingMs <= 1500) {
              throw lastErr ?? new Error('Upstream AI request timed out');
            }

            const abortController = new AbortController();
            let gotFirstChunk = false;

            const firstTokenTimer = setTimeout(() => {
              if (!gotFirstChunk) {
                abortController.abort(
                  new Error('Upstream AI first-token timed out')
                );
              }
            }, Math.min(modelSpec.firstTokenTimeoutMs, remainingMs));

            const hardTimer = setTimeout(() => {
              abortController.abort(new Error('Upstream AI request timed out'));
            }, Math.min(modelSpec.totalTimeoutMs, remainingMs));

            try {
              const stream = await ai.models.generateContentStream({
                model: modelSpec.name,
                contents,
                config: buildModelConfig(modelSpec, abortController.signal),
              });

              for await (const chunk of stream) {
                if (clientCancelled || req.signal?.aborted) {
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
                sendEvent({ done: true });
                controller.close();
                return;
              }

              lastErr = new Error('Empty stream received from AI model');
            } catch (err: unknown) {
              clearTimeout(firstTokenTimer);
              clearTimeout(hardTimer);
              lastErr = err;

              if (streamedAnyText) {
                sendEvent({ done: true });
                controller.close();
                return;
              }

              const errObj = err as {
                status?: number;
                name?: string;
                message?: string;
              };
              const errStatus = errObj?.status;
              const errMsg = errObj?.message ?? '';
              const isAbort =
                errObj?.name === 'AbortError' || abortController.signal.aborted;
              const dailyQuotaHit =
                (errStatus === 429 || errMsg.includes('RESOURCE_EXHAUSTED')) &&
                isDailyQuotaError(errMsg);

              if (dailyQuotaHit || isAbort) {
                break;
              }

              const isTransient =
                errStatus === undefined ||
                errStatus === 429 ||
                errStatus >= 500;
              const jitter = Math.floor(Math.random() * 250);
              const backoffMs = (errStatus === 429 ? 900 : 600) + jitter;
              const hasTimeToRetry =
                TOTAL_DEADLINE_MS - (Date.now() - reqStart) > backoffMs + 3000;

              if (
                attempt < modelSpec.maxAttempts - 1 &&
                isTransient &&
                hasTimeToRetry &&
                !clientCancelled &&
                !req.signal?.aborted
              ) {
                await new Promise((r) => setTimeout(r, backoffMs));
                continue;
              }
              break;
            }
          }

          const lastErrObj = lastErr as {
            status?: number;
            name?: string;
            message?: string;
          };
          const lastStatus = lastErrObj?.status;
          const lastMsg = lastErrObj?.message ?? '';
          const wasAborted =
            lastErrObj?.name === 'AbortError' ||
            lastMsg.toLowerCase().includes('abort');
          const shouldTryFallback =
            wasAborted ||
            lastStatus === 429 ||
            lastStatus === 404 ||
            lastStatus === undefined ||
            lastStatus >= 500 ||
            lastMsg.includes('RESOURCE_EXHAUSTED');

          if (!shouldTryFallback || clientCancelled || req.signal?.aborted) {
            break outerLoop;
          }
        }

        const mapped = mapQaError(
          lastErr ?? new Error('Unable to generate an answer right now.')
        );
        sendEvent({ error: mapped.message, status: mapped.statusCode });
        controller.close();
      } catch (error: unknown) {
        if (!clientCancelled && !req.signal?.aborted) {
          const mapped = mapQaError(error);
          sendEvent({ error: mapped.message, status: mapped.statusCode });
        }
        try {
          controller.close();
        } catch {
          // Stream already closed
        }
      }
    },
    cancel() {
      clientCancelled = true;
    },
  });

  return new Response(streamBody, {
    status: 200,
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
    },
  });
};

export const config = {
  path: '/api/qa/stream',
};
