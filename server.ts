import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type AppLang = 'en' | 'de' | 'tr';

function normalizeAppLang(raw: unknown): AppLang {
  if (raw === 'de' || raw === 'tr' || raw === 'en') return raw;
  return 'en';
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const mediaBetaAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    timeout: 300_000,
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const CHAT_MODEL_MAP: Record<string, { model: string; thinkingLevel?: 'low' | 'medium' }> = {
  fast: { model: 'gemini-3.5-flash-lite' },
  balanced: { model: 'gemini-4-hydrogen', thinkingLevel: 'low' },
  deep: { model: 'gemini-4-neon', thinkingLevel: 'medium' },
  reasoning: { model: 'gemini-4-carbon', thinkingLevel: 'medium' },
};

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

function isTrustedGoogleApiUri(rawUri: string): boolean {
  try {
    const parsed = new URL(rawUri);
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'generativelanguage.googleapis.com'
    );
  } catch {
    return false;
  }
}

const SUPPORTED_LANGUAGES: Record<string, { label: string; bcp47: string }> = {
  en: { label: 'English', bcp47: 'en-US' },
  de: { label: 'German', bcp47: 'de-DE' },
  tr: { label: 'Turkish', bcp47: 'tr-TR' },
  id: { label: 'Indonesian (Bahasa Indonesia)', bcp47: 'id-ID' },
  ban: { label: 'Balinese (Basa Bali)', bcp47: 'id-ID' },
  es: { label: 'Spanish', bcp47: 'es-ES' },
  fr: { label: 'French', bcp47: 'fr-FR' },
  ja: { label: 'Japanese', bcp47: 'ja-JP' },
  ko: { label: 'Korean', bcp47: 'ko-KR' },
  zh: { label: 'Mandarin Chinese', bcp47: 'zh-CN' },
};

const VALID_TONES: Record<string, string> = {
  polite: 'polite and respectful everyday speech',
  casual: 'friendly and relaxed casual speech',
  formal: 'formal and refined speech',
};

function parseJsonObjectSafely(raw: string): Record<string, string> | null {
  const cleaned = raw
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    const parsed: unknown = JSON.parse(cleaned);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, string>;
    }
    return null;
  } catch {
    return null;
  }
}

interface BaliConditionZone {
  id: 'uluwatu' | 'canggu' | 'ubud' | 'nusa-penida' | 'amed';
  label: string;
  regionName: 'Uluwatu' | 'Canggu' | 'Ubud' | 'Nusa Penida' | 'East Bali';
  spotFocus: Record<AppLang, string>;
  lat: number;
  lng: number;
  isCoastal: boolean;
  offshoreMinDeg?: number;
  offshoreMaxDeg?: number;
  surfNote: Record<AppLang, string>;
}

const BALI_CONDITION_ZONES: Record<BaliConditionZone['id'], BaliConditionZone> = {
  uluwatu: {
    id: 'uluwatu',
    label: 'Uluwatu',
    regionName: 'Uluwatu',
    spotFocus: {
      en: 'Uluwatu Reef & Suluban Cliffs',
      de: 'Uluwatu-Riff & Suluban-Klippen',
      tr: 'Uluwatu Resifi ve Suluban Kayalıkları',
    },
    lat: -8.8149,
    lng: 115.0884,
    isCoastal: true,
    offshoreMinDeg: 60,
    offshoreMaxDeg: 165,
    surfNote: {
      en: 'Reef breaks are cleanest on mid-to-low tide with southeast trade winds.',
      de: 'Die Riffwellen laufen bei mittlerer bis niedriger Tide und Südostwind am saubersten.',
      tr: 'Resif dalgaları orta-alçak gelgitte ve güneydoğu rüzgârlarıyla en temiz halini alır.',
    },
  },
  canggu: {
    id: 'canggu',
    label: 'Canggu',
    regionName: 'Canggu',
    spotFocus: {
      en: 'Batu Bolong & Echo Beach',
      de: 'Batu Bolong & Echo Beach',
      tr: 'Batu Bolong ve Echo Beach',
    },
    lat: -8.6596,
    lng: 115.1292,
    isCoastal: true,
    offshoreMinDeg: 45,
    offshoreMaxDeg: 145,
    surfNote: {
      en: 'Early morning sessions stay glassy before the midday sea breeze builds.',
      de: 'Frühmorgens ist das Wasser am glattesten, bevor die Mittagsbrise aufkommt.',
      tr: 'Öğlen deniz meltemi başlamadan erken saatlerde su yüzeyi çok daha pürüzsüzdür.',
    },
  },
  ubud: {
    id: 'ubud',
    label: 'Ubud',
    regionName: 'Ubud',
    spotFocus: {
      en: 'Central Highlands & Rice Terraces',
      de: 'Zentrales Hochland & Reisterrassen',
      tr: 'İç Yaylalar ve Pirinç Terasları',
    },
    lat: -8.5069,
    lng: 115.2625,
    isCoastal: false,
    surfNote: {
      en: 'Inland rainforest microclimate — cool evenings and frequent afternoon clouds.',
      de: 'Tropisches Hochland-Mikroklima – abends angenehm kühl, nachmittags oft wolkig.',
      tr: 'İç orman mikro iklimi — akşamları serin, öğleden sonra bulutlanma sık görülür.',
    },
  },
  'nusa-penida': {
    id: 'nusa-penida',
    label: 'Nusa Penida',
    regionName: 'Nusa Penida',
    spotFocus: {
      en: 'Badung Strait & West Cliffs',
      de: 'Badung-Straße & Westklippen',
      tr: 'Badung Boğazı ve Batı Kayalıkları',
    },
    lat: -8.7278,
    lng: 115.5444,
    isCoastal: true,
    offshoreMinDeg: 90,
    offshoreMaxDeg: 180,
    surfNote: {
      en: 'Check swell height before morning fast-boat crossings from Sanur.',
      de: 'Prüfe die Wellenhöhe vor den morgendlichen Schnellbooten ab Sanur.',
      tr: 'Sanur sabah hızlı tekne geçişlerinden önce dalga yüksekliğini kontrol edin.',
    },
  },
  amed: {
    id: 'amed',
    label: 'Amed',
    regionName: 'East Bali',
    spotFocus: {
      en: 'Jemeluk Bay & East Coral Reefs',
      de: 'Jemeluk-Bucht & Ost-Korallenriffe',
      tr: 'Jemeluk Koyu ve Doğu Resifleri',
    },
    lat: -8.3347,
    lng: 115.6546,
    isCoastal: true,
    offshoreMinDeg: 180,
    offshoreMaxDeg: 280,
    surfNote: {
      en: 'Sheltered east coastline — ideal for shore snorkeling and reef diving.',
      de: 'Geschützte Ostküste – ideal zum Schnorcheln und Korallenriff-Tauchen.',
      tr: 'Korunaklı doğu kıyısı — şnorkel ve mercan resifi dalışı için idealdir.',
    },
  },
};

function degreesToCompass(deg: number | null | undefined, lang: AppLang): string {
  if (typeof deg !== 'number' || !Number.isFinite(deg)) return '--';
  const dirsByLang: Record<AppLang, string[]> = {
    en: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'],
    de: ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'],
    tr: ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'],
  };
  const idx = Math.round(((deg % 360) + 360) % 360 / 45) % 8;
  return dirsByLang[lang][idx];
}

function describeWmoCode(
  code: number | null | undefined,
  lang: AppLang,
): { label: string; icon: 'sun' | 'partly' | 'cloud' | 'rain' | 'storm' } {
  const labels: Record<AppLang, Record<'sun' | 'partly' | 'cloud' | 'rain' | 'storm', string>> = {
    en: {
      sun: 'Clear sky',
      partly: 'Partly cloudy',
      cloud: 'Mostly cloudy',
      rain: 'Tropical showers',
      storm: 'Thunderstorms',
    },
    de: {
      sun: 'Klarer Himmel',
      partly: 'Teilweise bewölkt',
      cloud: 'Stark bewölkt',
      rain: 'Tropische Schauer',
      storm: 'Gewitterschauer',
    },
    tr: {
      sun: 'Açık gökyüzü',
      partly: 'Parçalı bulutlu',
      cloud: 'Çok bulutlu',
      rain: 'Tropikal sağanak',
      storm: 'Gök gürültülü sağanak',
    },
  };

  let icon: 'sun' | 'partly' | 'cloud' | 'rain' | 'storm' = 'partly';
  if (code === 0) icon = 'sun';
  else if (code === 1 || code === 2) icon = 'partly';
  else if (code === 3 || code === 45 || code === 48) icon = 'cloud';
  else if (code !== undefined && code !== null && code >= 95) icon = 'storm';
  else if (
    code !== undefined &&
    code !== null &&
    ((code >= 51 && code <= 67) || (code >= 80 && code <= 82))
  ) {
    icon = 'rain';
  }
  return { label: labels[lang][icon], icon };
}

function evaluateSurfCondition(
  zone: BaliConditionZone,
  waveHeightM: number | null,
  wavePeriodS: number | null,
  windSpeedKmh: number | null,
  windDirDeg: number | null,
  lang: AppLang,
): { rating: string; tone: 'good' | 'fair' | 'caution' | 'inland'; detail: string } {
  if (!zone.isCoastal || waveHeightM === null) {
    return {
      rating:
        lang === 'tr' ? 'Yayla Havası' : lang === 'de' ? 'Hochland-Klima' : 'Highland Air',
      tone: 'inland',
      detail: zone.surfNote[lang],
    };
  }

  if (zone.id === 'amed') {
    if (waveHeightM <= 0.8 && (windSpeedKmh ?? 0) < 20) {
      return {
        rating:
          lang === 'tr'
            ? 'Sakin Şnorkel Koyu'
            : lang === 'de'
              ? 'Ruhige Schnorchelbucht'
              : 'Calm Snorkel Bay',
        tone: 'good',
        detail:
          lang === 'tr'
            ? 'Düşük koy dalgası ve hafif rüzgâr — Jemeluk Resifi boyunca su altı görüşü çok net.'
            : lang === 'de'
              ? 'Kaum Dünung und leichter Wind – beste Sichtverhältnisse entlang des Jemeluk-Riffs.'
              : 'Low bay swell and light breeze — crystal-clear visibility along Jemeluk Reef.',
      };
    }
    return {
      rating:
        lang === 'tr' ? 'Orta Çırpıntı' : lang === 'de' ? 'Leichter Wellengang' : 'Moderate Chop',
      tone: 'fair',
      detail:
        lang === 'tr'
          ? 'Doğu kıyısında rüzgâr etkili; korunaklı Jemeluk Koyu içinde yüzmek daha rahattır.'
          : lang === 'de'
            ? 'Etwas Wind an der Ostküste; in der geschützten Jemeluk-Bucht bleibt das Wasser ruhiger.'
            : 'Breezy along the east coast; swimming inside sheltered Jemeluk Bay stays calmer.',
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
      rating:
        lang === 'tr'
          ? 'Yüksek Dalga · İleri Seviye'
          : lang === 'de'
            ? 'Hoher Swell · Fortgeschrittene'
            : 'Heavy Swell · Experts Only',
      tone: 'caution',
      detail:
        lang === 'tr'
          ? 'Güçlü Hint Okyanusu soluğanı; resif akıntılarına ve dalgalı tekne geçişlerine dikkat edin.'
          : lang === 'de'
            ? 'Kräftiger Indischer-Ozean-Swell – Vorsicht bei Riffströmungen und Bootsüberfahrten.'
            : 'Powerful Indian Ocean groundswell — watch for reef currents and choppy boat crossings.',
    };
  }
  if (waveHeightM >= 0.8 && (isOffshore || isLightWind) && isCleanPeriod) {
    return {
      rating:
        lang === 'tr'
          ? 'Temiz Açık Deniz Rüzgârı'
          : lang === 'de'
            ? 'Saubere Offshore-Wellen'
            : 'Clean Offshore Surf',
      tone: 'good',
      detail: zone.surfNote[lang],
    };
  }
  if (waveHeightM < 0.6) {
    return {
      rating:
        lang === 'tr'
          ? 'Sakin Longboard'
          : lang === 'de'
            ? 'Sanftes Longboarding'
            : 'Mellow Longboard',
      tone: 'fair',
      detail:
        lang === 'tr'
          ? 'Başlangıç seviyesi sörfçüler, sakin yüzme ve keyifli plaj günleri için ideal hafif dalgalar.'
          : lang === 'de'
            ? 'Sanfte Wellen – ideal für Surf-Einsteiger, entspanntes Schwimmen und ruhige Strandtage.'
            : 'Gentle waves ideal for beginner surf lessons, relaxed swimming, and calm beach days.',
    };
  }
  const windy = (windSpeedKmh ?? 0) > 22;
  return {
    rating: windy
      ? lang === 'tr'
        ? 'Rüzgârlı ve Çırpıntılı'
        : lang === 'de'
          ? 'Windig & Kabbelig'
          : 'Windy & Choppy'
      : lang === 'tr'
        ? 'Orta Seviye Sörf'
        : lang === 'de'
          ? 'Solide Surfbedingungen'
          : 'Fair Surf Conditions',
    tone: windy ? 'caution' : 'fair',
    detail: zone.surfNote[lang],
  };
}

interface CachedConditionEntry {
  expiresAt: number;
  payload: Record<string, unknown>;
}

const conditionsCache = new Map<string, CachedConditionEntry>();
const CONDITIONS_CACHE_TTL_MS = 10 * 60 * 1000;

function extractApiError(err: unknown, lang: AppLang = 'en'): { status: number; message: string } {
  const fallback =
    lang === 'tr'
      ? 'İsteğiniz işlenirken beklenmeyen bir sunucu hatası oluştu.'
      : lang === 'de'
        ? 'Bei der Verarbeitung deiner Anfrage ist ein unerwarteter Serverfehler aufgetreten.'
        : 'An unexpected server error occurred while processing your request.';

  if (err && typeof err === 'object') {
    const record = err as Record<string, unknown>;
    const status =
      typeof record.status === 'number' && record.status >= 400 && record.status < 600
        ? record.status
        : 500;
    const rawMessage =
      typeof record.message === 'string' && record.message.trim().length > 0
        ? record.message
        : fallback;
    if (rawMessage.includes('API_KEY_INVALID') || status === 403) {
      return {
        status,
        message:
          lang === 'tr'
            ? 'Gemini API anahtarı eksik veya geçersiz.'
            : lang === 'de'
              ? 'Der Gemini API-Schlüssel fehlt oder ist ungültig.'
              : 'Gemini API key is missing or invalid.',
      };
    }
    if (rawMessage.includes('RESOURCE_EXHAUSTED') || status === 429) {
      return {
        status: 429,
        message:
          lang === 'tr'
            ? 'İstek sınırına ulaşıldı. Lütfen kısa bir süre bekleyip tekrar deneyin.'
            : lang === 'de'
              ? 'Anfragelimit erreicht. Bitte warte kurz und versuche es erneut.'
              : 'Request limit reached. Please wait a moment and try again.',
      };
    }
    return { status, message: rawMessage };
  }
  return { status: 500, message: fallback };
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/bali-conditions', async (req: Request, res: Response) => {
    const requestedZone =
      typeof req.query.zone === 'string' ? req.query.zone.toLowerCase() : 'uluwatu';
    const lang = normalizeAppLang(
      typeof req.query.lang === 'string' ? req.query.lang.toLowerCase() : 'en',
    );
    const zone = BALI_CONDITION_ZONES[requestedZone as BaliConditionZone['id']];
    if (!zone) {
      res.status(400).json({ error: 'Invalid Bali zone selected.' });
      return;
    }

    const forceRefresh = req.query.refresh === '1';
    const cacheKey = `${zone.id}:${lang}`;
    const cached = conditionsCache.get(cacheKey);
    if (!forceRefresh && cached && cached.expiresAt > Date.now()) {
      res.setHeader('Cache-Control', 'public, max-age=300');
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
        throw new Error(`Weather upstream returned ${weatherRes.status}`);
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
      const wmo = describeWmoCode(curr.weather_code, lang);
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
      const swellDirDeg =
        marineCurrent?.swell_wave_direction ?? marineCurrent?.wave_direction ?? null;
      const windSpeedKmh =
        typeof curr.wind_speed_10m === 'number' ? Math.round(curr.wind_speed_10m) : null;
      const windDirDeg =
        typeof curr.wind_direction_10m === 'number' ? curr.wind_direction_10m : null;

      const surfEval = evaluateSurfCondition(
        zone,
        waveHeightM,
        wavePeriodS,
        windSpeedKmh,
        windDirDeg,
        lang,
      );

      const sunriseRaw = weatherJson.daily?.sunrise?.[0] ?? '';
      const sunsetRaw = weatherJson.daily?.sunset?.[0] ?? '';

      const payload = {
        zoneId: zone.id,
        label: zone.label,
        regionName: zone.regionName,
        spotFocus: zone.spotFocus[lang],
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
          windCompass: degreesToCompass(windDirDeg, lang),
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
          swellCompass: degreesToCompass(swellDirDeg, lang),
          seaTempC:
            typeof marineCurrent?.sea_surface_temperature === 'number'
              ? Math.round(marineCurrent.sea_surface_temperature)
              : null,
          rating: surfEval.rating,
          tone: surfEval.tone,
          advisory: surfEval.detail,
        },
      };

      conditionsCache.set(cacheKey, {
        expiresAt: Date.now() + CONDITIONS_CACHE_TTL_MS,
        payload,
      });

      res.setHeader('Cache-Control', 'public, max-age=300');
      res.json(payload);
    } catch {
      if (cached) {
        res.setHeader('Cache-Control', 'public, max-age=120');
        res.json(cached.payload);
        return;
      }
      res.status(503).json({
        error:
          lang === 'tr'
            ? 'Canlı Bali hava ve sörf verisine şu an ulaşılamıyor.'
            : lang === 'de'
              ? 'Live-Wetter- und Surfdaten für Bali sind derzeit nicht erreichbar.'
              : 'Live Bali weather and surf data is currently unavailable.',
      });
    } finally {
      clearTimeout(timeout);
    }
  });

  app.post('/api/translate', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const uiLang = normalizeAppLang(body.uiLang ?? body.sourceLang);
    try {
      const text = typeof body.text === 'string' ? body.text.trim() : '';
      const sourceLang = typeof body.sourceLang === 'string' ? body.sourceLang : 'en';
      const targetLang = typeof body.targetLang === 'string' ? body.targetLang : 'id';
      const toneKey =
        typeof body.tone === 'string' && VALID_TONES[body.tone] ? body.tone : 'polite';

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
        res.status(400).json({ error: 'Unsupported source or target language selected.' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({ error: 'Gemini API key is not configured.' });
        return;
      }

      const uiLangName =
        uiLang === 'tr' ? 'Turkish' : uiLang === 'de' ? 'German' : 'English';

      const prompt = [
        `Translate the following travel phrase from ${sourceInfo.label} to ${targetInfo.label}.`,
        `Requested tone: ${VALID_TONES[toneKey]} (natural for everyday use in Bali, Indonesia).`,
        `Input text: """${text}"""`,
        `Provide: a natural translation (translatedText), an easy-to-read syllable pronunciation guide suited to a ${uiLangName}-speaking traveler (phoneticGuide), a brief literal word-by-word explanation in ${uiLangName} (literalMeaning), a politeness level label in ${uiLangName} (politenessLevel), a practical one-sentence cultural tip for using it in Bali written in ${uiLangName} (culturalTip), and the local Balinese (Basa Bali) equivalent if translating to Indonesian (or Indonesian equivalent if translating to Balinese) in localAlternate.`,
      ].join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        system_instruction: `You are an expert Indonesian and Balinese linguist specializing in Bali, Indonesia travel communication. Produce natural, polite, immediately usable translations. Write all explanatory fields (literalMeaning, politenessLevel, culturalTip) in fluent ${uiLangName}, and format phoneticGuide for a ${uiLangName} reader.`,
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
                description: `Syllable-by-syllable pronunciation guide tailored for ${uiLangName} readers.`,
              },
              literalMeaning: {
                type: 'string',
                description: `Brief literal meaning explanation in ${uiLangName}.`,
              },
              politenessLevel: {
                type: 'string',
                description: `Short politeness register label in ${uiLangName}.`,
              },
              culturalTip: {
                type: 'string',
                description: `One-sentence practical Bali usage tip in ${uiLangName}.`,
              },
              localAlternate: {
                type: 'string',
                description:
                  'Local Balinese (Basa Bali) equivalent when translating to Indonesian, or Indonesian equivalent when translating to Balinese; empty string if not applicable.',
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
        res.status(502).json({ error: 'Empty response received from translation service.' });
        return;
      }

      const parsed = parseJsonObjectSafely(rawJson);
      if (!parsed || typeof parsed.translatedText !== 'string') {
        res.status(502).json({ error: 'Unexpected translation format. Please try again.' });
        return;
      }

      res.setHeader('Cache-Control', 'no-store');
      res.json(parsed);
    } catch (err) {
      const { status, message } = extractApiError(err, uiLang);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/tts', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const text = typeof body.text === 'string' ? body.text.trim() : '';
      const lang = typeof body.lang === 'string' ? body.lang : 'id';
      const speed = body.speed === 'slow' ? 'slow' : 'normal';

      if (!text) {
        res.status(400).json({ error: 'Text is required for pronunciation playback.' });
        return;
      }
      if (text.length > 600) {
        res.status(400).json({ error: 'Text must be 600 characters or fewer.' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({ error: 'Gemini API key is not configured.' });
        return;
      }

      const langInfo = SUPPORTED_LANGUAGES[lang] ?? SUPPORTED_LANGUAGES.id;
      const speechStyle =
        speed === 'slow'
          ? 'Slow, super-clear, syllable-by-syllable articulated pronunciation for language learners'
          : 'Clear, warm, natural pronunciation at a steady pace for travelers';

      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text,
            annotations: [
              {
                type: 'speech_metadata',
                style: speechStyle,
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
        res.status(502).json({ error: 'Audio synthesis returned empty output.' });
        return;
      }

      res.setHeader('Cache-Control', 'no-store');
      res.json({
        audioBase64: audio.data,
        mimeType: audio.mime_type || 'audio/wav',
      });
    } catch (err) {
      const { status, message } = extractApiError(err);
      res.status(status).json({ error: message });
    }
  });

  // -------------------------------------------------------------------------
  // POST /api/chat — Multi-turn Local Bali Expert Guide (EN / DE / TR)
  // -------------------------------------------------------------------------
  app.post('/api/chat', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const lang = normalizeAppLang(body.lang);
    try {
      const message = typeof body.message === 'string' ? body.message.trim() : '';
      const modeKey =
        typeof body.mode === 'string' && CHAT_MODEL_MAP[body.mode] ? body.mode : 'balanced';
      const rawHistory = Array.isArray(body.history) ? body.history : [];
      const spotContext =
        body.spotContext && typeof body.spotContext === 'object'
          ? (body.spotContext as Record<string, unknown>)
          : null;

      if (!message) {
        res.status(400).json({ error: 'Please write a message.' });
        return;
      }
      if (message.length > 2000) {
        res.status(400).json({ error: 'Message must be 2,000 characters or fewer.' });
        return;
      }
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({ error: 'Gemini API key is not configured.' });
        return;
      }

      const modelSpec = CHAT_MODEL_MAP[modeKey];
      const safeHistory = rawHistory
        .filter(
          (item): item is { role: 'user' | 'assistant'; text: string } =>
            Boolean(item) &&
            typeof item === 'object' &&
            ((item as Record<string, unknown>).role === 'user' ||
              (item as Record<string, unknown>).role === 'assistant') &&
            typeof (item as Record<string, unknown>).text === 'string' &&
            ((item as Record<string, unknown>).text as string).trim().length > 0,
        )
        .slice(-14);

      const responseLanguageDirective =
        lang === 'tr'
          ? 'Always respond in fluent, natural, warm Turkish.'
          : lang === 'de'
            ? 'Always respond in fluent, natural, warm German.'
            : 'Always respond in fluent, natural, warm English.';

      const spotContextLine =
        spotContext && typeof spotContext.name === 'string'
          ? `\n\nThe traveler is currently viewing this destination page: "${spotContext.name}" (${String(spotContext.region ?? '')}, ${String(spotContext.category ?? '')}). If their question relates to this spot, prioritize specific local advice on timing, nearby restaurants/warungs, admission fees, transport, and etiquette.`
          : '';

      const systemInstruction =
        'You are a warm, trustworthy Local Bali Expert travel guide who knows every corner of Bali intimately. ' +
        `${responseLanguageDirective} ` +
        'Offer practical recommendations on itineraries, restaurants, local warungs, temple etiquette, traffic windows, IDR budgets, and hidden gems across all 9 Bali regions (Uluwatu, Ubud, Canggu, Seminyak, Nusa Penida/Lembongan/Ceningan, East Bali, North Bali & Kintamani, Sanur & Nusa Dua, and West Bali & Tabanan). ' +
        'Keep answers clear, scannable, and well-structured with short paragraphs or bullet points.' +
        spotContextLine;

      const conversationSteps = [
        ...safeHistory.map((turn) =>
          turn.role === 'assistant'
            ? {
                type: 'model_output' as const,
                content: [{ type: 'text' as const, text: turn.text.trim().slice(0, 1800) }],
              }
            : {
                type: 'user_input' as const,
                content: [{ type: 'text' as const, text: turn.text.trim().slice(0, 1800) }],
              },
        ),
        {
          type: 'user_input' as const,
          content: [{ type: 'text' as const, text: message }],
        },
      ];

      const interaction = await ai.interactions.create({
        model: modelSpec.model,
        input: conversationSteps,
        system_instruction: systemInstruction,
        ...(modelSpec.thinkingLevel
          ? { generation_config: { thinking_level: modelSpec.thinkingLevel } }
          : {}),
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'Empty response from Bali guide. Please try again.' });
        return;
      }

      res.setHeader('Cache-Control', 'no-store');
      res.json({
        reply,
        modelUsed: modelSpec.model,
      });
    } catch (err) {
      const { status, message } = extractApiError(err, lang);
      res.status(status).json({ error: message });
    }
  });

  // -------------------------------------------------------------------------
  // POST /api/video — Text-to-Video & Image-to-Video (gemini-omni-1.2-flash)
  // -------------------------------------------------------------------------
  app.post('/api/video', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
      const aspectRatio = body.aspectRatio === '9:16' ? '9:16' : '16:9';
      const imageBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64.trim() : '';
      const imageMimeType =
        typeof body.imageMimeType === 'string' ? body.imageMimeType.trim() : 'image/jpeg';

      if (!prompt) {
        res.status(400).json({ error: 'Please provide a scene description for video generation.' });
        return;
      }
      if (prompt.length > 1200) {
        res.status(400).json({ error: 'Video prompt must be 1,200 characters or fewer.' });
        return;
      }
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({ error: 'Gemini API key is not configured.' });
        return;
      }

      if (imageBase64 && !ALLOWED_IMAGE_MIME_TYPES.has(imageMimeType)) {
        res.status(400).json({ error: 'Only JPEG, PNG, or WebP images are supported.' });
        return;
      }

      const inputPayload = imageBase64
        ? [
            {
              type: 'image' as const,
              data: imageBase64,
              mime_type: imageMimeType,
            },
            {
              type: 'text' as const,
              text: prompt,
            },
          ]
        : prompt;

      const interaction = await mediaBetaAi.interactions.create(
        {
          model: 'gemini-omni-1.2-flash',
          input: inputPayload,
          background: false,
          store: false,
          stream: false,
          response_format: {
            type: 'video',
            aspect_ratio: aspectRatio,
            duration: '8s',
            resolution: '720p',
          },
        },
        { timeout: 300_000 },
      );

      const videoBlock = interaction.output_video;
      const mimeType = videoBlock?.mime_type || 'video/mp4';

      if (videoBlock?.data) {
        res.setHeader('Cache-Control', 'no-store');
        res.json({
          videoDataUrl: `data:${mimeType};base64,${videoBlock.data}`,
          mimeType,
          aspectRatio,
        });
        return;
      }

      if (videoBlock?.uri && isTrustedGoogleApiUri(videoBlock.uri)) {
        const videoRes = await fetch(videoBlock.uri, {
          headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY },
        });
        if (!videoRes.ok) {
          throw new Error(`Could not download generated video (${videoRes.status}).`);
        }
        const buf = Buffer.from(await videoRes.arrayBuffer());
        res.setHeader('Cache-Control', 'no-store');
        res.json({
          videoDataUrl: `data:${mimeType};base64,${buf.toString('base64')}`,
          mimeType,
          aspectRatio,
        });
        return;
      }

      res.status(502).json({
        error: 'Video output was not returned. Please try a simpler scene prompt.',
      });
    } catch (err) {
      const { status, message } = extractApiError(err);
      res.status(status).json({ error: message });
    }
  });

  // -------------------------------------------------------------------------
  // POST /api/music — Spot Soundtrack (lyria-3-clip-preview / lyria-3-pro-preview)
  // -------------------------------------------------------------------------
  app.post('/api/music', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
      const lengthMode = body.length === 'full' ? 'full' : 'clip';

      if (!prompt) {
        res.status(400).json({ error: 'Please provide a musical mood prompt.' });
        return;
      }
      if (prompt.length > 1000) {
        res.status(400).json({ error: 'Music prompt must be 1,000 characters or fewer.' });
        return;
      }
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({ error: 'Gemini API key is not configured.' });
        return;
      }

      const model =
        lengthMode === 'full' ? 'lyria-3-pro-preview' : 'lyria-3-clip-preview';

      const stream = await mediaBetaAi.models.generateContentStream({
        model,
        contents: prompt,
      });

      const audioChunks: Buffer[] = [];
      let audioMimeType = 'audio/mpeg';
      const lyricsParts: string[] = [];

      for await (const chunk of stream) {
        const parts = chunk.candidates?.[0]?.content?.parts ?? [];
        for (const part of parts) {
          if (part.inlineData?.data) {
            audioChunks.push(Buffer.from(part.inlineData.data, 'base64'));
            if (part.inlineData.mimeType) {
              audioMimeType = part.inlineData.mimeType;
            }
          } else if (typeof part.text === 'string' && part.text.trim()) {
            lyricsParts.push(part.text);
          }
        }
      }

      if (audioChunks.length === 0) {
        res.status(502).json({
          error: 'No audio stream received. Please try another musical description.',
        });
        return;
      }

      const combinedBase64 = Buffer.concat(audioChunks).toString('base64');
      res.setHeader('Cache-Control', 'no-store');
      res.json({
        audioDataUrl: `data:${audioMimeType};base64,${combinedBase64}`,
        mimeType: audioMimeType,
        lyrics: lyricsParts.join('\n').trim(),
        model,
      });
    } catch (err) {
      const { status, message } = extractApiError(err);
      res.status(status).json({ error: message });
    }
  });

  // -------------------------------------------------------------------------
  // POST /api/layered-svg — Editable Layered Postcard (gemini-nano-banana-3)
  // -------------------------------------------------------------------------
  app.post('/api/layered-svg', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';

      if (!prompt) {
        res.status(400).json({ error: 'Please provide a postcard design description.' });
        return;
      }
      if (prompt.length > 1000) {
        res.status(400).json({ error: 'Design prompt must be 1,000 characters or fewer.' });
        return;
      }
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({ error: 'Gemini API key is not configured.' });
        return;
      }

      const interaction = await mediaBetaAi.interactions.create(
        {
          model: 'gemini-nano-banana-3',
          input: prompt,
          store: false,
          generation_config: {
            image_config: { task: 'svg_layering' },
            thinking_level: 'medium',
          },
          response_format: {
            type: 'image',
            aspect_ratio: '4:3',
          },
        },
        { timeout: 300_000 },
      );

      let svgString = '';
      let previewDataUrl = '';

      const candidateBlocks: Array<{
        type?: string;
        mime_type?: string;
        data?: string;
        text?: string;
      }> = [];

      const rawInteraction = interaction as unknown as {
        steps?: Array<{
          type?: string;
          content?: Array<{ type?: string; mime_type?: string; data?: string; text?: string }>;
        }>;
        outputs?: Array<{ type?: string; mime_type?: string; data?: string; text?: string }>;
        output_image?: { mime_type?: string; data?: string };
      };

      if (Array.isArray(rawInteraction.steps)) {
        for (const step of rawInteraction.steps) {
          if (Array.isArray(step.content)) {
            candidateBlocks.push(...step.content);
          }
        }
      }
      if (Array.isArray(rawInteraction.outputs)) {
        candidateBlocks.push(...rawInteraction.outputs);
      }
      if (rawInteraction.output_image) {
        candidateBlocks.push({
          type: 'image',
          mime_type: rawInteraction.output_image.mime_type,
          data: rawInteraction.output_image.data,
        });
      }

      for (const block of candidateBlocks) {
        if (block.mime_type === 'image/svg+xml' && block.data && !svgString) {
          svgString = Buffer.from(block.data, 'base64').toString('utf8');
        } else if (
          block.data &&
          block.mime_type &&
          block.mime_type.startsWith('image/') &&
          block.mime_type !== 'image/svg+xml' &&
          !previewDataUrl
        ) {
          previewDataUrl = `data:${block.mime_type};base64,${block.data}`;
        } else if (typeof block.text === 'string' && block.text.includes('<svg') && !svgString) {
          const match = block.text.match(/<svg[\s\S]*<\/svg>/i);
          if (match) svgString = match[0];
        }
      }

      if (!svgString && interaction.output_text?.includes('<svg')) {
        const match = interaction.output_text.match(/<svg[\s\S]*<\/svg>/i);
        if (match) svgString = match[0];
      }

      if (!svgString) {
        res.status(502).json({
          error: 'Could not generate layered SVG output. Please try a simpler poster prompt.',
        });
        return;
      }

      res.setHeader('Cache-Control', 'no-store');
      res.json({
        svg: svgString,
        previewDataUrl,
      });
    } catch (err) {
      const { status, message } = extractApiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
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
    console.log(`For Melly — Bali Travel Companion running at http://localhost:${PORT}`);
  });
}

startServer();
