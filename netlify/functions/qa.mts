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
  let lastErr: unknown;

  try {
    for (let modelIdx = 0; modelIdx < MODEL_ORDER.length; modelIdx++) {
      const modelSpec = MODEL_ORDER[modelIdx];
      for (let attempt = 0; attempt < modelSpec.maxAttempts; attempt++) {
        if (req.signal?.aborted) {
          throw new Error('Request cancelled by client.');
        }

        const remainingMs = TOTAL_DEADLINE_MS - (Date.now() - reqStart);
        if (remainingMs <= 1500) {
          throw lastErr ?? new Error('Upstream AI request timed out');
        }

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

          const answerText = result.text?.trim();
          if (!answerText) {
            return Response.json(
              {
                error:
                  'No response was generated. Please try rephrasing your question.',
              },
              { status: 502 }
            );
          }

          return Response.json({ answer: answerText });
        } catch (err: unknown) {
          clearTimeout(timeoutId);
          lastErr = err;

          const errObj = err as {
            status?: number;
            name?: string;
            message?: string;
          };
          const errStatus = errObj?.status;
          const errMsg = errObj?.message ?? '';
          const isAbort =
            errObj?.name === 'AbortError' || controller.signal.aborted;
          const dailyQuotaHit =
            (errStatus === 429 || errMsg.includes('RESOURCE_EXHAUSTED')) &&
            isDailyQuotaError(errMsg);

          if (dailyQuotaHit || isAbort) {
            break;
          }

          const isTransient =
            errStatus === undefined || errStatus === 429 || errStatus >= 500;
          const jitter = Math.floor(Math.random() * 250);
          const backoffMs = (errStatus === 429 ? 900 : 600) + jitter;
          const hasTimeToRetry =
            TOTAL_DEADLINE_MS - (Date.now() - reqStart) > backoffMs + 3000;

          if (
            attempt < modelSpec.maxAttempts - 1 &&
            isTransient &&
            hasTimeToRetry &&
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

      if (!shouldTryFallback || req.signal?.aborted) {
        break;
      }
    }

    const mapped = mapQaError(
      lastErr ?? new Error('Unable to generate an answer right now.')
    );
    return Response.json(
      { error: mapped.message },
      { status: mapped.statusCode }
    );
  } catch (error: unknown) {
    const mapped = mapQaError(error);
    return Response.json(
      { error: mapped.message },
      { status: mapped.statusCode }
    );
  }
};

export const config = {
  path: '/api/qa',
};
