import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Dedicated v1beta client for Nano Banana 3 SVG layering
const imageBetaAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    timeout: 300_000,
    headers: { 'User-Agent': 'aistudio-build' },
  },
});

const ALLOWED_ASPECT_RATIOS = new Set(['1:1', '4:3', '16:9', '3:4']);

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  let cachedCampusGeocode: {
    expiresAt: number;
    data: {
      lat: number;
      lng: number;
      formattedAddress: string;
      placeId: string | null;
    };
  } | null = null;

  app.get('/api/campus-location', async (_req, res) => {
    const mapsKey = process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY;
    if (!mapsKey) {
      res.json({
        status: 'unavailable',
        reason: 'missing_api_key',
      });
      return;
    }

    const now = Date.now();
    if (cachedCampusGeocode && cachedCampusGeocode.expiresAt > now) {
      res.json({
        status: 'ok',
        ...cachedCampusGeocode.data,
      });
      return;
    }

    const candidateAddresses = [
      'Shreenath Complex, Kesnand-Kolawadi Road, Kakashree Park, Kolawadi, Pune 412110, Maharashtra, India',
      'Kolawadi, Pune, 412110, Maharashtra, India',
    ];

    try {
      for (const candidate of candidateAddresses) {
        const endpoint = `https://geocode.googleapis.com/v4/geocode/address/${encodeURIComponent(
          candidate
        )}`;
        const response = await fetch(endpoint, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': mapsKey,
            'X-Goog-FieldMask': 'results.placeId,results.location,results.formattedAddress',
            'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
          },
        });

        if (response.status === 429) {
          res.status(429).json({
            status: 'quota_exceeded',
            error: { status: 'RESOURCE_EXHAUSTED' },
          });
          return;
        }

        if (!response.ok) {
          const errPayload = (await response.json().catch(() => null)) as {
            error?: { status?: string };
          } | null;
          if (errPayload?.error?.status === 'RESOURCE_EXHAUSTED') {
            res.status(429).json({
              status: 'quota_exceeded',
              error: errPayload.error,
            });
            return;
          }
          continue;
        }

        const payload = (await response.json()) as {
          results?: Array<{
            placeId?: string;
            formattedAddress?: string;
            location?: { latitude?: number; longitude?: number };
          }>;
        };

        const first = payload.results?.[0];
        const lat = first?.location?.latitude;
        const lng = first?.location?.longitude;
        if (typeof lat === 'number' && typeof lng === 'number') {
          const resolved = {
            lat,
            lng,
            formattedAddress: first?.formattedAddress || candidate,
            placeId: first?.placeId ?? null,
          };
          // Cache for 24 hours max (strictly compliant with Maps caching limits)
          cachedCampusGeocode = {
            expiresAt: now + 24 * 60 * 60 * 1000,
            data: resolved,
          };
          res.json({
            status: 'ok',
            ...resolved,
          });
          return;
        }
      }

      res.json({
        status: 'unavailable',
        reason: 'not_found',
      });
    } catch {
      res.json({
        status: 'unavailable',
        reason: 'network_error',
      });
    }
  });


  app.post('/api/svg-layers', async (req, res) => {
    try {
      const { prompt, aspectRatio } = req.body ?? {};
      if (typeof prompt !== 'string' || prompt.trim().length < 4 || prompt.trim().length > 400) {
        res.status(400).json({
          error: 'Please provide a graphic prompt between 4 and 400 characters.',
        });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(403).json({
          error:
            'A paid Gemini API key is not configured in Settings > Secrets. Add a billing-enabled key to generate new layered SVG graphics with Nano Banana 3, or customize the pre-built institute templates.',
        });
        return;
      }

      const safeAspect =
        typeof aspectRatio === 'string' && ALLOWED_ASPECT_RATIOS.has(aspectRatio)
          ? aspectRatio
          : '4:3';

      const interaction = await imageBetaAi.interactions.create({
        model: 'gemini-nano-banana-3',
        input: `Create a clean, calm, well-organized layered vector graphic with distinct named <g> groups and editable <text> labels for an educational and vocational training institute: ${prompt.trim()}`,
        generation_config: {
          image_config: { task: 'svg_layering' },
          thinking_level: 'medium',
        },
        response_format: {
          type: 'image',
          aspect_ratio: safeAspect as '1:1' | '4:3' | '16:9' | '3:4',
        },
        store: false,
      });

      let svgMarkup = '';
      let previewDataUrl = '';

      for (const step of interaction.steps ?? []) {
        if (step.type === 'model_output') {
          for (const block of step.content ?? []) {
            if (block.type === 'image' && block.data) {
              const mime = block.mime_type || 'image/png';
              if (mime === 'image/svg+xml') {
                svgMarkup = Buffer.from(block.data, 'base64').toString('utf-8');
              } else if (!previewDataUrl) {
                previewDataUrl = `data:${mime};base64,${block.data}`;
              }
            }
          }
        }
      }

      if (!svgMarkup) {
        res.status(502).json({
          error: 'No layered SVG output was returned by the model. Please try refining your prompt.',
        });
        return;
      }

      res.json({
        svgMarkup,
        previewDataUrl,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unexpected server error';
      const status =
        typeof error === 'object' && error !== null && 'status' in error
          ? Number((error as { status: unknown }).status) || 500
          : 500;

      if (status === 403 || status === 400 || message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')) {
        res.status(status === 400 ? 400 : 403).json({
          error:
            'Paid Gemini API access is required for Nano Banana 3 layered SVG generation. Please select or update a billing-enabled API key in Settings > Secrets.',
        });
        return;
      }
      if (status === 429 || message.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error:
            'Gemini API quota limit reached or a paid-tier key is required. Please check your key in Settings > Secrets.',
        });
        return;
      }

      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
