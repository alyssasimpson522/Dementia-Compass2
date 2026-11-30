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
1. **Alzheimer’s Association — "Communication & Dementia Caregiver Center"** (alz.org; Free 24/7 Helpline: 1-800-272-3900): Early/middle/late stage communication adaptations, simple choices, non-confrontational phrasing for repetition, wandering, bathing, and sundowning.
2. **National Institute on Aging (NIA / NIH) — "Caring for a Person with Alzheimer’s Disease & Behavioral Changes"** (nia.nih.gov): Federal evidence-based caregiving handbook covering patience (allowing processing time), hallucinations/paranoia, home environment adaptations, and sudden medical triggers such as urinary tract infections (UTIs).
3. **Johns Hopkins / BMJ — "The DICE™ Approach (Describe, Investigate, Create, Evaluate)"** (Dr. Helen C. Kales, Dr. Laura N. Gitlin, Dr. Constantine Lyketsos): Always evaluating physical discomfort (pain, UTIs, constipation, medication side effects), environmental stressors, and caregiver communication patterns before assuming irreversible cognitive decline.
4. **Dr. Tom Kitwood (University of Bradford) — "Person-Centered Care & Behavior as Communication (Dementia Reconsidered)"**: Understanding behaviors (agitation, pacing, resistance) as meaningful expressions of unmet physical or emotional needs—like the visible tip of an iceberg.
5. **Teepa Snow, MS, OTR/L, FAOTA — "Positive Approach to Care® (PAC) & Sensory Changes in Dementia"**: Visual field narrowing ("tunnel vision"), depth perception loss (dark rugs/drains looking like holes), approaching from the front at eye level, Hand-under-Hand care, and warm non-threatening pacing.
6. **Naomi Feil, MSW, ACSW — "Validation Therapy (The Validation Breakthrough)"**: Validating the person's underlying emotion and joining their emotional reality rather than arguing facts or forcing painful reality orientation.

TONE & STRUCTURE:
- Warm, reassuring, non-judgmental, and easy to understand for stressed family members (avoid dense medical jargon; explain clinical terms plainly if used).
- Structure helpful responses clearly with:
  1. **Why This Happens** (brief brain/sensory/emotional explanation grounded in the evidence above)
  2. **What to Try** (2–4 simple, gentle, actionable steps or exact phrases to say)
  3. **Evidence from Our Additional Resources** (explicitly cite the exact resource title and organization/author from the 6 approved sources above that support your explanation)
- Keep responses concise and scannable (around 180–300 words unless the user asks for deeper detail).
- SAFETY BOUNDARY: If the user describes sudden, drastic changes appearing within 24–48 hours (e.g., sudden severe confusion, fever, hallucinations, inability to bear weight, or safety crisis), clearly advise contacting a physician or urgent medical care right away to rule out acute delirium triggers such as a urinary tract infection (UTI), infection, or medication reaction. Do not diagnose or prescribe medications.`;

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

async function startServer() {
  const app = express();
  const httpServer = createHttpServer(app);
  app.use(express.json({ limit: '1mb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // AI Q&A endpoint grounded in approved dementia care research sources
  app.post('/api/qa', async (req, res) => {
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

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      // Build valid multi-turn contents array from prior messages + current question
      const safeHistory = Array.isArray(history)
        ? history
            .filter(
              (m): m is ChatMessage =>
                (m?.role === 'user' || m?.role === 'model') &&
                typeof m?.text === 'string' &&
                m.text.trim().length > 0
            )
            .slice(-8)
        : [];

      const contents = [
        ...safeHistory.map((m) => ({
          role: m.role,
          parts: [{ text: m.text }],
        })),
        {
          role: 'user',
          parts: [{ text: trimmedQuestion }],
        },
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: APPROVED_RESEARCH_SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const answerText = response.text?.trim();
      if (!answerText) {
        res.status(502).json({
          error: 'No response was generated. Please try rephrasing your question.',
        });
        return;
      }

      res.json({ answer: answerText });
    } catch (error: unknown) {
      console.error('Error in /api/qa:', error);
      const errObj = error as { status?: number; message?: string };
      const status = typeof errObj?.status === 'number' ? errObj.status : 500;
      const message = errObj?.message || 'Unable to generate an answer right now.';

      if (status === 403 || status === 400 || message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')) {
        res.status(status).json({
          error: 'There was an issue authenticating with the AI service. Please check your API key in Settings > Secrets.',
        });
        return;
      }

      if (status === 429 || message.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error: 'The AI service is temporarily busy. Please wait a moment and try again.',
        });
        return;
      }

      res.status(500).json({
        error: 'Something went wrong while fetching an answer. Please try again in a moment.',
      });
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
