import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { registerMemberAuthRoutes } from './server/memberAuthDb.ts';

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

interface ChatModelSpec {
  model: string;
  thinkingLevel?: 'low' | 'medium';
}

const CHAT_MODEL_MAP: Record<string, { primary: ChatModelSpec; fallback: ChatModelSpec }> = {
  fast: {
    primary: { model: 'gemini-3.5-flash-lite' },
    fallback: { model: 'gemini-4-hydrogen', thinkingLevel: 'low' },
  },
  balanced: {
    primary: { model: 'gemini-4-hydrogen', thinkingLevel: 'low' },
    fallback: { model: 'gemini-3.5-flash-lite' },
  },
  deep: {
    primary: { model: 'gemini-4-hydrogen', thinkingLevel: 'medium' },
    fallback: { model: 'gemini-3.5-flash-lite' },
  },
  reasoning: {
    primary: { model: 'gemini-4-hydrogen', thinkingLevel: 'medium' },
    fallback: { model: 'gemini-3.5-flash-lite' },
  },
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

interface LanguageSpeechProfile {
  label: string;
  bcp47: string;
  nativePersona: string;
  phonologyCues: string;
}

const SUPPORTED_LANGUAGES: Record<string, LanguageSpeechProfile> = {
  en: {
    label: 'English',
    bcp47: 'en-US',
    nativePersona: 'Warm, articulate native English female speaker',
    phonologyCues: 'Crisp natural consonants, clear vowel articulation, smooth native stress rhythm.',
  },
  de: {
    label: 'German',
    bcp47: 'de-DE',
    nativePersona: 'Warm, articulate native Standard German (Hochdeutsch) female speaker',
    phonologyCues:
      'Authentic German ä, ö, ü, ch, and uvular r pronunciation, crisp final consonants, zero English accent.',
  },
  tr: {
    label: 'Turkish',
    bcp47: 'tr-TR',
    nativePersona: 'Warm, clear native Istanbul Turkish female speaker',
    phonologyCues:
      'Authentic Turkish vowel harmony, exact ı, ö, ü, ç, ş articulation, soft vowel-lengthening ğ, crisp tapped r, zero English accent.',
  },
  id: {
    label: 'Indonesian (Bahasa Indonesia)',
    bcp47: 'id-ID',
    nativePersona: 'Warm, welcoming native Indonesian female speaker from Bali and Jakarta',
    phonologyCues:
      'Pure five-vowel Indonesian phonology (a, e, i, o, u), lightly rolled alveolar r, c pronounced as ch (/tʃ/), j as /dʒ/, soft velar ng (/ŋ/) and palatal ny (/ɲ/), natural penultimate stress, zero English accent.',
  },
  ban: {
    label: 'Balinese (Basa Bali)',
    bcp47: 'id-ID',
    nativePersona: 'Warm, gracious native Balinese female speaker from Ubud, Bali speaking authentic Basa Bali',
    phonologyCues:
      'Authentic spoken Basa Bali melody and phonology: crisp alveolar r, soft nasal ng/nggih, natural Balinese final -a schwa timbre where idiomatic, clear c (/tʃ/) and j (/dʒ/), zero English accent.',
  },
  es: {
    label: 'Spanish',
    bcp47: 'es-ES',
    nativePersona: 'Warm, clear native Spanish female speaker',
    phonologyCues: 'Pure five Spanish vowels, authentic tapped/trilled r, crisp ñ and ll, zero English accent.',
  },
  fr: {
    label: 'French',
    bcp47: 'fr-FR',
    nativePersona: 'Warm, articulate native Parisian French female speaker',
    phonologyCues:
      'Authentic French nasal vowels, uvular r, natural liaison, smooth syllable-timed flow, zero English accent.',
  },
  ja: {
    label: 'Japanese',
    bcp47: 'ja-JP',
    nativePersona: 'Warm, polite native Tokyo Japanese female speaker',
    phonologyCues:
      'Authentic Tokyo pitch accent, even mora timing, crisp flap r, clean vowel devoicing where natural, zero English accent.',
  },
  ko: {
    label: 'Korean',
    bcp47: 'ko-KR',
    nativePersona: 'Warm, clear native Seoul Korean female speaker',
    phonologyCues:
      'Authentic Seoul Korean intonation, crisp plain/aspirated/tense consonant contrasts, natural batchim liaison, zero English accent.',
  },
  zh: {
    label: 'Mandarin Chinese',
    bcp47: 'zh-CN',
    nativePersona: 'Warm, clear native Standard Mandarin (Putonghua) female speaker',
    phonologyCues:
      'Exact four Mandarin tones plus neutral tone, crisp retroflex and palatal initials (zh, ch, sh, q, x), zero English accent.',
  },
};

const VALID_TONES: Record<string, string> = {
  polite: 'polite and respectful everyday speech',
  casual: 'friendly and relaxed casual speech',
  formal: 'formal and refined speech',
};

interface CachedTtsEntry {
  audioBase64: string;
  mimeType: string;
  expiresAt: number;
}

const ttsAudioCache = new Map<string, CachedTtsEntry>();
const TTS_CACHE_MAX_ENTRIES = 160;
const TTS_CACHE_TTL_MS = 2 * 60 * 60 * 1000;

function getCachedTts(key: string): CachedTtsEntry | null {
  const entry = ttsAudioCache.get(key);
  if (!entry) return null;
  if (entry.expiresAt <= Date.now()) {
    ttsAudioCache.delete(key);
    return null;
  }
  // Refresh LRU recency
  ttsAudioCache.delete(key);
  ttsAudioCache.set(key, entry);
  return entry;
}

function setCachedTts(key: string, audioBase64: string, mimeType: string): void {
  if (ttsAudioCache.size >= TTS_CACHE_MAX_ENTRIES) {
    const oldestKey = ttsAudioCache.keys().next().value;
    if (oldestKey) ttsAudioCache.delete(oldestKey);
  }
  ttsAudioCache.set(key, {
    audioBase64,
    mimeType,
    expiresAt: Date.now() + TTS_CACHE_TTL_MS,
  });
}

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
  id: 'uluwatu' | 'canggu' | 'ubud' | 'nusa-penida' | 'jakarta';
  label: string;
  regionName: 'Uluwatu' | 'Canggu' | 'Ubud' | 'Nusa Penida' | null;
  timeZone: 'Asia/Makassar' | 'Asia/Jakarta';
  timeZoneAbbr: 'WITA' | 'WIB';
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
    timeZone: 'Asia/Makassar',
    timeZoneAbbr: 'WITA',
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
    timeZone: 'Asia/Makassar',
    timeZoneAbbr: 'WITA',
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
    timeZone: 'Asia/Makassar',
    timeZoneAbbr: 'WITA',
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
    timeZone: 'Asia/Makassar',
    timeZoneAbbr: 'WITA',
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
  jakarta: {
    id: 'jakarta',
    label: 'Jakarta',
    regionName: null,
    timeZone: 'Asia/Jakarta',
    timeZoneAbbr: 'WIB',
    spotFocus: {
      en: 'Central Jakarta & Soekarno-Hatta Transit',
      de: 'Zentral-Jakarta & Soekarno-Hatta-Transit',
      tr: 'Merkez Jakarta ve Soekarno-Hatta Geçişi',
    },
    lat: -6.2088,
    lng: 106.8456,
    isCoastal: false,
    surfNote: {
      en: 'Tropical capital weather (WIB, 1 hr behind Bali) — humid days with frequent late-afternoon rain showers.',
      de: 'Tropisches Hauptstadtwetter (WIB, 1 Std. hinter Bali) – warm-feucht mit häufigen Nachmittagsschauern.',
      tr: 'Tropikal başkent iklimi (WIB, Bali’den 1 saat geri) — nemli hava ve öğleden sonra kısa sağanaklar sık görülür.',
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
    if (zone.id === 'jakarta') {
      return {
        rating:
          lang === 'tr' ? 'Başkent İklimi' : lang === 'de' ? 'Hauptstadtklima' : 'Capital Climate',
        tone: 'inland',
        detail: zone.surfNote[lang],
      };
    }
    return {
      rating:
        lang === 'tr' ? 'Yayla Havası' : lang === 'de' ? 'Hochland-Klima' : 'Highland Air',
      tone: 'inland',
      detail: zone.surfNote[lang],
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

type ApiErrorCode =
  | 'CREDITS_DEPLETED'
  | 'API_KEY_INVALID'
  | 'RATE_LIMIT'
  | 'UPSTREAM_ERROR';

function extractApiError(
  err: unknown,
  lang: AppLang = 'en',
): { status: number; message: string; code: ApiErrorCode } {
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

    if (
      status === 402 ||
      rawMessage.toLowerCase().includes('prepayment credits') ||
      rawMessage.toLowerCase().includes('credits are depleted')
    ) {
      return {
        status: 402,
        code: 'CREDITS_DEPLETED',
        message:
          lang === 'tr'
            ? 'Bağlı Gemini API projesinin kredisi tükendi. Canlı AI için Settings > Secrets üzerinden aktif bir anahtar veya kredi tanımlayabilirsiniz.'
            : lang === 'de'
              ? 'Das Guthaben des verbundenen Gemini-API-Projekts ist aufgebraucht. Hinterlege unter Settings > Secrets einen aktiven Schlüssel oder lade Guthaben auf.'
              : 'The attached Gemini API project credits are depleted. Add funds or select an active key in Settings > Secrets to resume Live AI.',
      };
    }

    if (rawMessage.includes('API_KEY_INVALID') || status === 403) {
      return {
        status,
        code: 'API_KEY_INVALID',
        message:
          lang === 'tr'
            ? 'Gemini API anahtarı eksik veya geçersiz. Settings > Secrets bölümünü kontrol edin.'
            : lang === 'de'
              ? 'Der Gemini API-Schlüssel fehlt oder ist ungültig. Bitte prüfe Settings > Secrets.'
              : 'Gemini API key is missing or invalid. Please check Settings > Secrets.',
      };
    }

    if (rawMessage.includes('RESOURCE_EXHAUSTED') || status === 429) {
      return {
        status: 429,
        code: 'RATE_LIMIT',
        message:
          lang === 'tr'
            ? 'Canlı AI istek sınırına ulaşıldı. Kısa bir süre sonra tekrar deneyebilirsiniz.'
            : lang === 'de'
              ? 'Anfragelimit für Live-KI erreicht. Bitte versuche es gleich noch einmal.'
              : 'Live AI rate limit reached. Please try again in a moment.',
      };
    }

    return { status, message: rawMessage, code: 'UPSTREAM_ERROR' };
  }
  return { status: 500, message: fallback, code: 'UPSTREAM_ERROR' };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '15mb' }));
  registerMemberAuthRoutes(app, __dirname);

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Live Exchange Rates (base: EUR) with 6-hour cache & reliable fallback
  const FALLBACK_FX_RATES_FROM_EUR: Record<string, number> = {
    EUR: 1,
    USD: 1.08,
    IDR: 17500,
    TRY: 38.5,
    GBP: 0.85,
    AUD: 1.66,
    THB: 37.2,
    JPY: 164.0,
    SGD: 1.45,
    MYR: 4.82,
    VND: 27400,
    CHF: 0.95,
  };
  let cachedFxPayload: {
    base: 'EUR';
    rates: Record<string, number>;
    updatedAt: string;
    source: 'live' | 'fallback';
    expiresAt: number;
  } | null = null;

  app.get('/api/exchange-rates', async (req: Request, res: Response) => {
    const forceRefresh = req.query.refresh === '1';
    if (!forceRefresh && cachedFxPayload && cachedFxPayload.expiresAt > Date.now()) {
      res.setHeader('Cache-Control', 'public, max-age=1800');
      res.json({
        base: cachedFxPayload.base,
        rates: cachedFxPayload.rates,
        updatedAt: cachedFxPayload.updatedAt,
        source: cachedFxPayload.source,
      });
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const upstream = await fetch('https://open.er-api.com/v6/latest/EUR', {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });
      if (!upstream.ok) {
        throw new Error(`FX upstream HTTP ${upstream.status}`);
      }
      const data = (await upstream.json()) as {
        result?: string;
        rates?: Record<string, unknown>;
        time_last_update_utc?: string;
      };
      if (data.result !== 'success' || !data.rates || typeof data.rates !== 'object') {
        throw new Error('Unexpected FX response');
      }

      const merged: Record<string, number> = { ...FALLBACK_FX_RATES_FROM_EUR };
      for (const code of Object.keys(FALLBACK_FX_RATES_FROM_EUR)) {
        const val = Number(data.rates[code]);
        if (Number.isFinite(val) && val > 0) {
          merged[code] = val;
        }
      }
      merged.EUR = 1;

      cachedFxPayload = {
        base: 'EUR',
        rates: merged,
        updatedAt: new Date().toISOString(),
        source: 'live',
        expiresAt: Date.now() + 6 * 60 * 60 * 1000,
      };
      res.setHeader('Cache-Control', 'public, max-age=1800');
      res.json({
        base: cachedFxPayload.base,
        rates: cachedFxPayload.rates,
        updatedAt: cachedFxPayload.updatedAt,
        source: cachedFxPayload.source,
      });
    } catch {
      const fallbackNow = {
        base: 'EUR' as const,
        rates: FALLBACK_FX_RATES_FROM_EUR,
        updatedAt: new Date().toISOString(),
        source: 'fallback' as const,
      };
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.json(fallbackNow);
    } finally {
      clearTimeout(timeout);
    }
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
      const encodedTz = encodeURIComponent(zone.timeZone);
      const weatherUrl =
        `https://api.open-meteo.com/v1/forecast?latitude=${zone.lat}&longitude=${zone.lng}` +
        `&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m` +
        `&daily=uv_index_max,sunrise,sunset&timezone=${encodedTz}&forecast_days=1`;

      const marineUrl =
        `https://marine-api.open-meteo.com/v1/marine?latitude=${zone.lat}&longitude=${zone.lng}` +
        `&current=wave_height,wave_direction,wave_period,swell_wave_height,swell_wave_direction,swell_wave_period,sea_surface_temperature` +
        `&timezone=${encodedTz}&forecast_days=1`;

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
        timeZone: zone.timeZone,
        timeZoneAbbr: zone.timeZoneAbbr,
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

      const phoneticSpellingRule =
        uiLang === 'tr'
          ? 'Format phoneticGuide using Turkish phonetic spelling (e.g., use "ç" for /tʃ/, "ş" for /ʃ/, "c" for /dʒ/, pure Turkish vowels a/e/i/o/u) with hyphens between syllables and CAPITALIZED stressed syllables.'
          : uiLang === 'de'
            ? 'Format phoneticGuide using German phonetic spelling (e.g., use "tsch" for /tʃ/, "sch" for /ʃ/, "dsch" for /dʒ/, "j" for /j/) with hyphens between syllables and CAPITALIZED stressed syllables.'
            : 'Format phoneticGuide using clear English phonetic spelling (e.g., "ch" for /tʃ/, "sh" for /ʃ/, "ee" for /i/, "oo" for /u/) with hyphens between syllables and CAPITALIZED stressed syllables.';

      const prompt = [
        `Translate the following travel phrase from ${sourceInfo.label} to ${targetInfo.label}.`,
        `Requested tone: ${VALID_TONES[toneKey]} (natural, authentic everyday speech as actually spoken by locals in Bali, Indonesia — never stiff word-for-word machine translation).`,
        targetLang === 'ban'
          ? 'Use genuine spoken Basa Bali (polite Alus Madya register suitable for travelers speaking respectfully to Balinese locals, e.g. tiang, nggih, ampura, suksma, dados).'
          : targetLang === 'id'
            ? 'Use warm, idiomatic spoken Bahasa Indonesia as used daily in Bali (e.g., natural softeners like permisi, tolong, boleh, ya).'
            : `Ensure native-level natural phrasing in ${targetInfo.label}.`,
        `Input text: """${text}"""`,
        `${phoneticSpellingRule}`,
        `Provide: a natural translation (translatedText), the accurate syllable-by-syllable pronunciation guide tailored for a ${uiLangName} speaker (phoneticGuide), a brief literal meaning explanation in ${uiLangName} (literalMeaning), a short politeness register label in ${uiLangName} (politenessLevel), a practical one-sentence Bali usage & pronunciation tip written in ${uiLangName} (culturalTip), and the authentic local Balinese (Basa Bali) equivalent if translating to Indonesian (or Indonesian equivalent if translating to Balinese) in localAlternate.`,
      ].join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        system_instruction: `You are a master bilingual linguist and phonetics coach specializing in Indonesian (Bahasa Indonesia), Balinese (Basa Bali), English, German, and Turkish travel communication. Produce idiomatic, warm, immediately usable translations that sound 100% native when read aloud. Write all explanatory fields (literalMeaning, politenessLevel, culturalTip) in fluent ${uiLangName}, and craft phoneticGuide specifically so a ${uiLangName} reader pronounces every syllable accurately like a native speaker.`,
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
                description: 'Natural, idiomatic translation in the target language.',
              },
              phoneticGuide: {
                type: 'string',
                description: `Accurate syllable-by-syllable pronunciation guide tailored specifically for ${uiLangName} readers with stressed syllables capitalized.`,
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
                description: `One-sentence practical Bali usage or pronunciation tip in ${uiLangName}.`,
              },
              localAlternate: {
                type: 'string',
                description:
                  'Authentic local Balinese (Basa Bali) equivalent when translating to Indonesian, or Indonesian equivalent when translating to Balinese; empty string if not applicable.',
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
      const rawMode =
        typeof body.mode === 'string'
          ? body.mode
          : body.speed === 'slow'
            ? 'slow'
            : 'normal';
      const mode: 'normal' | 'slow' | 'word' =
        rawMode === 'slow' || rawMode === 'word' ? rawMode : 'normal';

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
      const cacheKey = `${lang}:${mode}:${text.toLowerCase()}`;
      const cachedAudio = getCachedTts(cacheKey);
      if (cachedAudio) {
        res.setHeader('Cache-Control', 'public, max-age=3600');
        res.json({
          audioBase64: cachedAudio.audioBase64,
          mimeType: cachedAudio.mimeType,
          cached: true,
        });
        return;
      }

      const pacingDirection =
        mode === 'word'
          ? 'Pronounce this single word clearly and distinctly on its own with exact native diction, unhurried and crisp so a learner can repeat it accurately.'
          : mode === 'slow'
            ? 'Speak slowly, unhurriedly, and with crystal-clear syllable-by-syllable articulation and gentle natural pauses between words so a traveler can hear every vowel and consonant clearly, without sounding robotic.'
            : 'Speak at a natural, warm, authentic native conversational pace with clear enunciation and inviting tone.';

      const speechStyle = `${langInfo.nativePersona} speaking ${langInfo.label}. ${langInfo.phonologyCues} ${pacingDirection}`;

      const synthesizeWithModel = async (model: 'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts') => {
        const interaction = await audioAi.interactions.create({
          model,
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
        return interaction.output_audio;
      };

      let audio = null;
      let modelUsed = 'gemini-3.8-flash-tts';
      try {
        audio = await synthesizeWithModel('gemini-3.8-flash-tts');
      } catch {
        modelUsed = 'gemini-3.8-flash-lite-tts';
        audio = await synthesizeWithModel('gemini-3.8-flash-lite-tts');
      }

      if (!audio?.data) {
        if (modelUsed !== 'gemini-3.8-flash-lite-tts') {
          modelUsed = 'gemini-3.8-flash-lite-tts';
          audio = await synthesizeWithModel('gemini-3.8-flash-lite-tts');
        }
      }

      if (!audio?.data) {
        res.status(502).json({ error: 'Audio synthesis returned empty output.' });
        return;
      }

      const mimeType = audio.mime_type || 'audio/wav';
      setCachedTts(cacheKey, audio.data, mimeType);

      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.json({
        audioBase64: audio.data,
        mimeType,
        modelUsed,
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
      const rawCuratedContext = Array.isArray(body.curatedContext) ? body.curatedContext : [];

      if (!message) {
        res.status(400).json({ error: 'Please write a message.' });
        return;
      }
      if (message.length > 2000) {
        res.status(400).json({ error: 'Message must be 2,000 characters or fewer.' });
        return;
      }
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error:
            lang === 'tr'
              ? 'Gemini API anahtarı yapılandırılmamış.'
              : lang === 'de'
                ? 'Der Gemini API-Schlüssel ist nicht konfiguriert.'
                : 'Gemini API key is not configured.',
          errorCode: 'API_KEY_INVALID',
        });
        return;
      }

      const modelPair = CHAT_MODEL_MAP[modeKey];

      // Sanitize history: strip leading assistant turns (e.g. welcome greeting) and coalesce adjacent same-role turns
      const filteredHistory = rawHistory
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

      const firstUserIndex = filteredHistory.findIndex((item) => item.role === 'user');
      const normalizedHistory: Array<{ role: 'user' | 'assistant'; text: string }> = [];
      if (firstUserIndex >= 0) {
        for (const turn of filteredHistory.slice(firstUserIndex)) {
          const cleanText = turn.text.trim().slice(0, 1800);
          const prev = normalizedHistory[normalizedHistory.length - 1];
          if (prev && prev.role === turn.role) {
            prev.text = `${prev.text}\n${cleanText}`.slice(0, 1800);
          } else {
            normalizedHistory.push({ role: turn.role, text: cleanText });
          }
        }
      }
      // Ensure we do not end history with a dangling user turn before appending the new user message
      while (
        normalizedHistory.length > 0 &&
        normalizedHistory[normalizedHistory.length - 1].role === 'user'
      ) {
        normalizedHistory.pop();
      }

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

      const safeCuratedLines = rawCuratedContext
        .filter(
          (item): item is Record<string, unknown> =>
            Boolean(item) && typeof item === 'object' && typeof (item as Record<string, unknown>).name === 'string',
        )
        .slice(0, 6)
        .map(
          (item) =>
            `- ${String(item.name).slice(0, 80)} (${String(item.region ?? '').slice(0, 40)} · ${String(item.category ?? '').slice(0, 40)}): ${String(item.summary ?? '').slice(0, 140)}`,
        );

      const curatedGuideContext =
        safeCuratedLines.length > 0
          ? `\n\nRelevant curated destinations already in this app (reference exact names when recommending them so the traveler can tap their cards directly):\n${safeCuratedLines.join('\n')}`
          : '';

      const systemInstruction =
        'You are a warm, trustworthy Local Bali Expert travel guide who knows every corner of Bali intimately. ' +
        `${responseLanguageDirective} ` +
        'Offer practical recommendations on itineraries, restaurants, local warungs, temple etiquette, traffic windows, IDR budgets, and hidden gems across all 9 Bali regions (Uluwatu, Ubud, Canggu, Seminyak, Nusa Penida/Lembongan/Ceningan, East Bali, North Bali & Kintamani, Sanur & Nusa Dua, and West Bali & Tabanan). ' +
        'Keep answers clear, scannable, and well-structured with short paragraphs or bullet points.' +
        spotContextLine +
        curatedGuideContext;

      const conversationSteps = [
        ...normalizedHistory.map((turn) =>
          turn.role === 'assistant'
            ? {
                type: 'model_output' as const,
                content: [{ type: 'text' as const, text: turn.text }],
              }
            : {
                type: 'user_input' as const,
                content: [{ type: 'text' as const, text: turn.text }],
              },
        ),
        {
          type: 'user_input' as const,
          content: [{ type: 'text' as const, text: message }],
        },
      ];

      const callModel = async (spec: ChatModelSpec) =>
        ai.interactions.create({
          model: spec.model,
          input: conversationSteps,
          system_instruction: systemInstruction,
          ...(spec.thinkingLevel
            ? { generation_config: { thinking_level: spec.thinkingLevel } }
            : {}),
          store: false,
        });

      let interaction;
      let modelUsed = modelPair.primary.model;
      try {
        interaction = await callModel(modelPair.primary);
      } catch (primaryErr) {
        const primaryApiErr = extractApiError(primaryErr, lang);
        // Do not waste a second call on hard billing/key errors; fail fast and honestly
        if (
          primaryApiErr.code === 'CREDITS_DEPLETED' ||
          primaryApiErr.code === 'API_KEY_INVALID'
        ) {
          throw primaryErr;
        }
        modelUsed = modelPair.fallback.model;
        interaction = await callModel(modelPair.fallback);
      }

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error:
            lang === 'tr'
              ? 'Bali rehberinden boş yanıt döndü. Lütfen tekrar deneyin.'
              : lang === 'de'
                ? 'Leere Antwort vom Bali-Reiseführer. Bitte versuche es erneut.'
                : 'Empty response from Bali guide. Please try again.',
          errorCode: 'UPSTREAM_ERROR',
        });
        return;
      }

      res.setHeader('Cache-Control', 'no-store');
      res.json({
        reply,
        modelUsed,
      });
    } catch (err) {
      const { status, message, code } = extractApiError(err, lang);
      res.status(status).json({ error: message, errorCode: code });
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

  // -------------------------------------------------------------------------
  // GET /api/flights/live — Live ADS-B aircraft lookup by ICAO callsign(s)
  // -------------------------------------------------------------------------
  interface LiveFlightTelemetry {
    callsign: string;
    live: boolean;
    source: 'adsb.lol' | 'unavailable';
    registration?: string;
    aircraftType?: string;
    icao24?: string;
    lat?: number;
    lng?: number;
    altitudeFt?: number;
    speedKmh?: number;
    headingDeg?: number;
    squawk?: string;
    checkedAt: string;
  }

  const liveFlightCache = new Map<string, { data: LiveFlightTelemetry; expiresAt: number }>();
  const LIVE_FLIGHT_CACHE_MS = 45_000;

  async function lookupSingleCallsign(rawCallsign: string): Promise<LiveFlightTelemetry> {
    const callsign = rawCallsign.trim().toUpperCase();
    const cached = liveFlightCache.get(callsign);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data;
    }

    const checkedAt = new Date().toISOString();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);

    try {
      const upstream = await fetch(
        `https://api.adsb.lol/v2/callsign/${encodeURIComponent(callsign)}`,
        {
          signal: controller.signal,
          headers: { Accept: 'application/json', 'User-Agent': 'ForMellyFlightRadar/1.0' },
        },
      );
      if (!upstream.ok) {
        const miss: LiveFlightTelemetry = {
          callsign,
          live: false,
          source: 'unavailable',
          checkedAt,
        };
        liveFlightCache.set(callsign, { data: miss, expiresAt: Date.now() + 20_000 });
        return miss;
      }

      const payload = (await upstream.json()) as {
        ac?: Array<{
          hex?: string;
          flight?: string;
          r?: string;
          t?: string;
          lat?: number;
          lon?: number;
          alt_baro?: number | 'ground';
          alt_geom?: number;
          gs?: number;
          track?: number;
          squawk?: string;
        }>;
      };

      const ac = Array.isArray(payload.ac)
        ? payload.ac.find(
            (item) => typeof item.lat === 'number' && typeof item.lon === 'number',
          ) || payload.ac[0]
        : undefined;

      if (ac && typeof ac.lat === 'number' && typeof ac.lon === 'number') {
        const altFt =
          typeof ac.alt_baro === 'number'
            ? Math.round(ac.alt_baro)
            : typeof ac.alt_geom === 'number'
              ? Math.round(ac.alt_geom)
              : 0;
        const speedKmh = typeof ac.gs === 'number' ? Math.round(ac.gs * 1.852) : undefined;
        const hit: LiveFlightTelemetry = {
          callsign,
          live: true,
          source: 'adsb.lol',
          registration: typeof ac.r === 'string' ? ac.r.trim() : undefined,
          aircraftType: typeof ac.t === 'string' ? ac.t.trim() : undefined,
          icao24: typeof ac.hex === 'string' ? ac.hex.trim().toUpperCase() : undefined,
          lat: ac.lat,
          lng: ac.lon,
          altitudeFt: altFt,
          speedKmh,
          headingDeg: typeof ac.track === 'number' ? Math.round(ac.track) : undefined,
          squawk: typeof ac.squawk === 'string' ? ac.squawk : undefined,
          checkedAt,
        };
        liveFlightCache.set(callsign, { data: hit, expiresAt: Date.now() + LIVE_FLIGHT_CACHE_MS });
        return hit;
      }

      const idle: LiveFlightTelemetry = {
        callsign,
        live: false,
        source: 'adsb.lol',
        checkedAt,
      };
      liveFlightCache.set(callsign, { data: idle, expiresAt: Date.now() + LIVE_FLIGHT_CACHE_MS });
      return idle;
    } catch {
      const errFallback: LiveFlightTelemetry = {
        callsign,
        live: false,
        source: 'unavailable',
        checkedAt,
      };
      liveFlightCache.set(callsign, { data: errFallback, expiresAt: Date.now() + 15_000 });
      return errFallback;
    } finally {
      clearTimeout(timer);
    }
  }

  app.get('/api/flights/live', async (req: Request, res: Response) => {
    const rawParam = typeof req.query.callsigns === 'string' ? req.query.callsigns : '';
    const tokens = rawParam
      .split(',')
      .map((s) => s.trim().toUpperCase())
      .filter((s) => /^[A-Z0-9]{3,8}$/.test(s))
      .slice(0, 14);

    if (tokens.length === 0) {
      res.status(400).json({ error: 'Provide at least one valid ICAO callsign.' });
      return;
    }

    const results = await Promise.all(tokens.map((cs) => lookupSingleCallsign(cs)));
    const byCallsign: Record<string, LiveFlightTelemetry> = {};
    for (const item of results) {
      byCallsign[item.callsign] = item;
    }

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      checkedAt: new Date().toISOString(),
      flights: byCallsign,
    });
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        watch: null,
      },
      plugins: [
        {
          name: 'disable-vite-client-ws-when-hmr-off',
          enforce: 'post',
          transform(code, id) {
            if (id.includes('@vite/client') || id.endsWith('vite/dist/client/client.mjs')) {
              return code.replace(
                'transport.connect(createHMRHandler(handleMessage));',
                '/* HMR WebSocket disabled in middleware mode */',
              );
            }
            return null;
          },
        },
      ],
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
