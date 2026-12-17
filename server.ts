import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Audio transcription and TTS require v1beta
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const SUPPORTED_LANGUAGES: Record<string, { label: string; bcp47: string }> = {
  en: { label: 'English', bcp47: 'en-US' },
  id: { label: 'Indonesian (Bahasa Indonesia)', bcp47: 'id-ID' },
  ban: { label: 'Balinese (Basa Bali)', bcp47: 'id-ID' },
  es: { label: 'Spanish', bcp47: 'es-ES' },
  fr: { label: 'French', bcp47: 'fr-FR' },
  de: { label: 'German', bcp47: 'de-DE' },
  ja: { label: 'Japanese', bcp47: 'ja-JP' },
  ko: { label: 'Korean', bcp47: 'ko-KR' },
  tr: { label: 'Turkish', bcp47: 'tr-TR' },
  zh: { label: 'Mandarin Chinese', bcp47: 'zh-CN' },
};

const VALID_TONES = new Set(['polite', 'casual', 'formal']);

interface BaliConditionZone {
  id: 'uluwatu' | 'canggu' | 'ubud' | 'nusa-penida' | 'amed';
  label: string;
  regionName: 'Uluwatu' | 'Canggu' | 'Ubud' | 'Nusa Penida' | 'East Bali';
  spotFocus: string;
  lat: number;
  lng: number;
  isCoastal: boolean;
  /** Offshore wind bearing window (degrees) for clean surf faces */
  offshoreMinDeg?: number;
  offshoreMaxDeg?: number;
  surfNote: string;
}

const BALI_CONDITION_ZONES: Record<BaliConditionZone['id'], BaliConditionZone> = {
  uluwatu: {
    id: 'uluwatu',
    label: 'Uluwatu',
    regionName: 'Uluwatu',
    spotFocus: 'Uluwatu Reef & Suluban Cliffs',
    lat: -8.8149,
    lng: 115.0884,
    isCoastal: true,
    offshoreMinDeg: 60,
    offshoreMaxDeg: 165,
    surfNote: 'Reef break works best on mid-to-low tide with SE trade winds.',
  },
  canggu: {
    id: 'canggu',
    label: 'Canggu',
    regionName: 'Canggu',
    spotFocus: 'Batu Bolong & Echo Beach',
    lat: -8.6596,
    lng: 115.1292,
    isCoastal: true,
    offshoreMinDeg: 45,
    offshoreMaxDeg: 145,
    surfNote: 'Cleanest glass early morning before midday sea breeze builds.',
  },
  ubud: {
    id: 'ubud',
    label: 'Ubud',
    regionName: 'Ubud',
    spotFocus: 'Central Highlands & Rice Terraces',
    lat: -8.5069,
    lng: 115.2625,
    isCoastal: false,
    surfNote: 'Inland jungle microclimate—cooler evenings and afternoon cloud buildup.',
  },
  'nusa-penida': {
    id: 'nusa-penida',
    label: 'Nusa Penida',
    regionName: 'Nusa Penida',
    spotFocus: 'Badung Strait & West Cliffs',
    lat: -8.7278,
    lng: 115.5444,
    isCoastal: true,
    offshoreMinDeg: 90,
    offshoreMaxDeg: 180,
    surfNote: 'Check swell height before booking morning fast boats from Sanur.',
  },
  amed: {
    id: 'amed',
    label: 'Amed',
    regionName: 'East Bali',
    spotFocus: 'Jemeluk Bay & East Coast Reef',
    lat: -8.3347,
    lng: 115.6546,
    isCoastal: true,
    offshoreMinDeg: 180,
    offshoreMaxDeg: 280,
    surfNote: 'Sheltered east coast waters—ideal for reef snorkeling and diving.',
  },
};

function degreesToCompass(deg: number | null | undefined): string {
  if (typeof deg !== 'number' || !Number.isFinite(deg)) return '--';
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round(((deg % 360) + 360) % 360 / 45) % 8;
  return dirs[idx];
}

function describeWmoCode(code: number | null | undefined): { label: string; icon: 'sun' | 'partly' | 'cloud' | 'rain' | 'storm' } {
  if (code === 0) return { label: 'Clear sky', icon: 'sun' };
  if (code === 1 || code === 2) return { label: 'Partly cloudy', icon: 'partly' };
  if (code === 3 || code === 45 || code === 48) return { label: 'Overcast', icon: 'cloud' };
  if (code !== undefined && code !== null && code >= 95) return { label: 'Thunderstorm', icon: 'storm' };
  if (code !== undefined && code !== null && ((code >= 51 && code <= 67) || (code >= 80 && code <= 82))) {
    return { label: 'Tropical showers', icon: 'rain' };
  }
  return { label: 'Partly cloudy', icon: 'partly' };
}

function evaluateSurfCondition(
  zone: BaliConditionZone,
  waveHeightM: number | null,
  wavePeriodS: number | null,
  windSpeedKmh: number | null,
  windDirDeg: number | null,
): { rating: string; tone: 'good' | 'fair' | 'caution' | 'inland'; detail: string } {
  if (!zone.isCoastal || waveHeightM === null) {
    return {
      rating: 'Highland Weather',
      tone: 'inland',
      detail: zone.surfNote,
    };
  }

  if (zone.id === 'amed') {
    if (waveHeightM <= 0.8 && (windSpeedKmh ?? 0) < 20) {
      return {
        rating: 'Calm Snorkel Bay',
        tone: 'good',
        detail: 'Low bay swell and light wind—strong underwater visibility along Jemeluk Reef.',
      };
    }
    return {
      rating: 'Moderate Chop',
      tone: 'fair',
      detail: 'Breezier surface conditions along the east coast; swim inside sheltered Jemeluk Bay.',
    };
  }

  const isOffshore =
    typeof windDirDeg === 'number' &&
    typeof zone.offshoreMinDeg === 'number' &&
    typeof zone.offshoreMaxDeg === 'number' &&
    windDirDeg >= zone.offshoreMinDeg &&
    windDirDeg <= zone.offshoreMaxDeg;

  const isCleanPeriod = (wavePeriodS ?? 0) >= 11;
  const isLightWind = (windSpeedKmh ?? 0) <= 14;

  if (waveHeightM >= 2.8) {
    return {
      rating: 'Heavy Swell · Experts Only',
      tone: 'caution',
      detail: 'Large Indian Ocean groundswell; expect strong reef currents and choppy boat crossings.',
    };
  }
  if (waveHeightM >= 0.8 && (isOffshore || isLightWind) && isCleanPeriod) {
    return {
      rating: 'Clean Offshore',
      tone: 'good',
      detail: zone.surfNote,
    };
  }
  if (waveHeightM < 0.6) {
    return {
      rating: 'Mellow Longboard',
      tone: 'fair',
      detail: 'Small, forgiving surf ideal for beginners, mellow swims, and calm beach days.',
    };
  }
  return {
    rating: (windSpeedKmh ?? 0) > 22 ? 'Breezy & Choppy' : 'Fair Surf',
    tone: (windSpeedKmh ?? 0) > 22 ? 'caution' : 'fair',
    detail: zone.surfNote,
  };
}

interface CachedConditionEntry {
  expiresAt: number;
  payload: Record<string, unknown>;
}

const conditionsCache = new Map<string, CachedConditionEntry>();
const CONDITIONS_CACHE_TTL_MS = 10 * 60 * 1000;

function extractApiError(err: unknown): { status: number; message: string } {
  if (err && typeof err === 'object') {
    const record = err as Record<string, unknown>;
    const status =
      typeof record.status === 'number' && record.status >= 400 && record.status < 600
        ? record.status
        : 500;
    const rawMessage =
      typeof record.message === 'string' && record.message.trim().length > 0
        ? record.message
        : 'Upstream translation request failed.';
    if (rawMessage.includes('API_KEY_INVALID') || status === 403) {
      return {
        status,
        message: 'Gemini API key is missing or invalid. Please check your key in Settings > Secrets.',
      };
    }
    if (rawMessage.includes('RESOURCE_EXHAUSTED') || status === 429) {
      return {
        status: 429,
        message: 'Translation rate limit reached. Please wait a moment and try again.',
      };
    }
    return { status, message: rawMessage };
  }
  return { status: 500, message: 'Unexpected server error while processing your request.' };
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '10mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/bali-conditions', async (req: Request, res: Response) => {
    const requestedZone = typeof req.query.zone === 'string' ? req.query.zone.toLowerCase() : 'uluwatu';
    const zone = BALI_CONDITION_ZONES[requestedZone as BaliConditionZone['id']];
    if (!zone) {
      res.status(400).json({ error: 'Invalid Bali zone requested.' });
      return;
    }

    const forceRefresh = req.query.refresh === '1';
    const cached = conditionsCache.get(zone.id);
    if (!forceRefresh && cached && cached.expiresAt > Date.now()) {
      res.json(cached.payload);
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);

    try {
      const weatherUrl =
        `https://api.open-meteo.com/v1/forecast?latitude=${zone.lat}&longitude=${zone.lng}` +
        `&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m` +
        `&daily=uv_index_max,sunrise,sunset&timezone=Asia%2FMakassar&forecast_days=1`;

      const marineUrl =
        `https://marine-api.open-meteo.com/v1/marine?latitude=${zone.lat}&longitude=${zone.lng}` +
        `&current=wave_height,wave_direction,wave_period,swell_wave_height,swell_wave_direction,swell_wave_period,sea_surface_temperature` +
        `&timezone=Asia%2FMakassar&forecast_days=1`;

      const [weatherRes, marineRes] = await Promise.all([
        fetch(weatherUrl, { signal: controller.signal }),
        zone.isCoastal ? fetch(marineUrl, { signal: controller.signal }) : Promise.resolve(null),
      ]);

      if (!weatherRes.ok) {
        throw new Error(`Weather provider returned ${weatherRes.status}`);
      }

      const weatherJson = (await weatherRes.json()) as {
        current?: {
          time?: string;
          temperature_2m?: number;
          apparent_temperature?: number;
          relative_humidity_2m?: number;
          precipitation?: number;
          weather_code?: number;
          wind_speed_10m?: number;
          wind_direction_10m?: number;
        };
        daily?: {
          uv_index_max?: number[];
          sunrise?: string[];
          sunset?: string[];
        };
      };

      type MarineCurrentPayload = {
        wave_height?: number;
        wave_direction?: number;
        wave_period?: number;
        swell_wave_height?: number;
        swell_wave_direction?: number;
        swell_wave_period?: number;
        sea_surface_temperature?: number;
      };

      let marineCurrent: MarineCurrentPayload | null = null;

      if (marineRes && marineRes.ok) {
        const marineJson = (await marineRes.json()) as { current?: MarineCurrentPayload };
        marineCurrent = marineJson.current ?? null;
      }

      const curr = weatherJson.current ?? {};
      const wmo = describeWmoCode(curr.weather_code);
      const waveHeightM =
        typeof marineCurrent?.wave_height === 'number'
          ? Number(marineCurrent.wave_height.toFixed(1))
          : null;
      const wavePeriodS =
        typeof marineCurrent?.wave_period === 'number'
          ? Math.round(marineCurrent.wave_period)
          : typeof marineCurrent?.swell_wave_period === 'number'
            ? Math.round(marineCurrent.swell_wave_period)
            : null;
      const swellDirDeg = marineCurrent?.swell_wave_direction ?? marineCurrent?.wave_direction ?? null;
      const windSpeedKmh =
        typeof curr.wind_speed_10m === 'number' ? Math.round(curr.wind_speed_10m) : null;
      const windDirDeg = typeof curr.wind_direction_10m === 'number' ? curr.wind_direction_10m : null;

      const surfEval = evaluateSurfCondition(zone, waveHeightM, wavePeriodS, windSpeedKmh, windDirDeg);

      const sunriseRaw = weatherJson.daily?.sunrise?.[0] ?? '';
      const sunsetRaw = weatherJson.daily?.sunset?.[0] ?? '';

      const payload = {
        zoneId: zone.id,
        label: zone.label,
        regionName: zone.regionName,
        spotFocus: zone.spotFocus,
        isCoastal: zone.isCoastal,
        updatedAt: curr.time || new Date().toISOString(),
        weather: {
          temperatureC:
            typeof curr.temperature_2m === 'number' ? Math.round(curr.temperature_2m) : null,
          feelsLikeC:
            typeof curr.apparent_temperature === 'number'
              ? Math.round(curr.apparent_temperature)
              : null,
          humidityPct:
            typeof curr.relative_humidity_2m === 'number'
              ? Math.round(curr.relative_humidity_2m)
              : null,
          precipitationMm:
            typeof curr.precipitation === 'number' ? Number(curr.precipitation.toFixed(1)) : 0,
          conditionLabel: wmo.label,
          conditionIcon: wmo.icon,
          windSpeedKmh,
          windCompass: degreesToCompass(windDirDeg),
          uvIndexMax:
            typeof weatherJson.daily?.uv_index_max?.[0] === 'number'
              ? Number(weatherJson.daily.uv_index_max[0].toFixed(1))
              : null,
          sunrise: sunriseRaw.includes('T') ? sunriseRaw.split('T')[1].slice(0, 5) : '06:05',
          sunset: sunsetRaw.includes('T') ? sunsetRaw.split('T')[1].slice(0, 5) : '18:20',
        },
        surf: {
          waveHeightM,
          waveHeightFt:
            waveHeightM !== null ? Number((waveHeightM * 3.28084).toFixed(1)) : null,
          swellPeriodS: wavePeriodS,
          swellCompass: degreesToCompass(swellDirDeg),
          seaTempC:
            typeof marineCurrent?.sea_surface_temperature === 'number'
              ? Math.round(marineCurrent.sea_surface_temperature)
              : null,
          rating: surfEval.rating,
          tone: surfEval.tone,
          advisory: surfEval.detail,
        },
      };

      conditionsCache.set(zone.id, {
        expiresAt: Date.now() + CONDITIONS_CACHE_TTL_MS,
        payload,
      });

      res.json(payload);
    } catch {
      res.status(503).json({
        error: 'Live Bali weather and surf data is temporarily unreachable. Please retry in a moment.',
      });
    } finally {
      clearTimeout(timeout);
    }
  });

  app.post('/api/translate', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const text = typeof body.text === 'string' ? body.text.trim() : '';
      const sourceLang = typeof body.sourceLang === 'string' ? body.sourceLang : 'en';
      const targetLang = typeof body.targetLang === 'string' ? body.targetLang : 'id';
      const tone = typeof body.tone === 'string' && VALID_TONES.has(body.tone) ? body.tone : 'polite';

      if (!text) {
        res.status(400).json({ error: 'Please enter text to translate.' });
        return;
      }
      if (text.length > 1500) {
        res.status(400).json({ error: 'Text must be 1,500 characters or fewer.' });
        return;
      }

      const sourceInfo = SUPPORTED_LANGUAGES[sourceLang];
      const targetInfo = SUPPORTED_LANGUAGES[targetLang];
      if (!sourceInfo || !targetInfo) {
        res.status(400).json({ error: 'Unsupported source or target language.' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error: 'Gemini API key is not configured. Please verify Settings > Secrets.',
        });
        return;
      }

      const prompt = [
        `Translate the following traveler phrase from ${sourceInfo.label} into ${targetInfo.label}.`,
        `Requested register/tone: ${tone} (suited for natural daily use in Bali, Indonesia).`,
        `Input text: """${text}"""`,
        `Provide an accurate, idiomatic translation, an easy-to-read syllable phonetic pronunciation guide for the translated text, a concise literal breakdown, the politeness register label, one practical Bali cultural/usage tip, and the local Balinese (Basa Bali) equivalent phrase if helpful (or Indonesian equivalent if translating into Balinese).`,
      ].join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        system_instruction:
          'You are an expert Indonesian and Balinese cultural linguist assisting travelers in Bali. Keep translations natural, concise, respectful, and immediately usable in real-life conversations.',
        generation_config: {
          thinking_level: 'low',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              translatedText: {
                type: 'string',
                description: 'Natural translation in the target language.',
              },
              phoneticGuide: {
                type: 'string',
                description: 'Simple syllable-by-syllable pronunciation guide.',
              },
              literalMeaning: {
                type: 'string',
                description: 'Brief word-by-word or literal meaning.',
              },
              politenessLevel: {
                type: 'string',
                description: 'Register label such as Polite everyday, Respectful formal, or Friendly casual.',
              },
              culturalTip: {
                type: 'string',
                description: 'One concise tip about using this phrase naturally in Bali.',
              },
              localAlternate: {
                type: 'string',
                description:
                  'Equivalent phrase in Balinese (Basa Bali) when translating to Indonesian, or Indonesian when translating to Balinese; empty string if not applicable.',
              },
            },
            required: [
              'translatedText',
              'phoneticGuide',
              'literalMeaning',
              'politenessLevel',
              'culturalTip',
              'localAlternate',
            ],
          },
        },
        store: false,
      });

      const rawJson = interaction.output_text?.trim();
      if (!rawJson) {
        res.status(502).json({ error: 'Empty response from translation service.' });
        return;
      }

      const parsed = JSON.parse(rawJson) as Record<string, string>;
      res.json(parsed);
    } catch (err) {
      const { status, message } = extractApiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/tts', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const text = typeof body.text === 'string' ? body.text.trim() : '';
      const lang = typeof body.lang === 'string' ? body.lang : 'id';

      if (!text) {
        res.status(400).json({ error: 'Text is required for speech synthesis.' });
        return;
      }
      if (text.length > 600) {
        res.status(400).json({ error: 'Speech text must be 600 characters or fewer.' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({ error: 'Gemini API key is not configured.' });
        return;
      }

      const langInfo = SUPPORTED_LANGUAGES[lang] ?? SUPPORTED_LANGUAGES.id;

      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text,
            annotations: [
              {
                type: 'speech_metadata',
                style: 'Clear, warm, natural pronunciation at a steady pace for travelers',
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              language: langInfo.bcp47,
              voice: 'Kore',
            },
          ],
        },
        store: false,
      });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        res.status(502).json({ error: 'Audio synthesis returned no audio payload.' });
        return;
      }

      res.json({
        audioBase64: audio.data,
        mimeType: audio.mime_type || 'audio/wav',
      });
    } catch (err) {
      const { status, message } = extractApiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/transcribe', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const audioBase64 = typeof body.audioBase64 === 'string' ? body.audioBase64.trim() : '';
      const mimeType = typeof body.mimeType === 'string' ? body.mimeType.trim() : 'audio/webm';
      const sourceLang = typeof body.sourceLang === 'string' ? body.sourceLang : 'en';

      if (!audioBase64) {
        res.status(400).json({ error: 'Audio data is required.' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({ error: 'Gemini API key is not configured.' });
        return;
      }

      const langInfo = SUPPORTED_LANGUAGES[sourceLang] ?? SUPPORTED_LANGUAGES.en;
      const cleanMime = mimeType.split(';')[0] || 'audio/webm';

      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.5-transcribe',
        input: [
          {
            type: 'audio',
            data: audioBase64,
            mime_type: cleanMime,
          },
          {
            type: 'text',
            text: `Transcribe this spoken phrase accurately in ${langInfo.label}. Return only the verbatim transcript without quotes or commentary.`,
          },
        ],
        store: false,
      });

      res.json({
        text: (interaction.output_text ?? '').trim(),
      });
    } catch (err) {
      const { status, message } = extractApiError(err);
      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dewata Bali Companion running on http://localhost:${PORT}`);
  });
}

startServer();
