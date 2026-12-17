import type { AppLanguage as AppLang } from '../i18n/types';
import type { BaliRegion } from '../types/bali';
import { parseJsonResponse } from './safeJson';

export type ConditionZoneId = 'uluwatu' | 'canggu' | 'ubud' | 'nusa-penida' | 'amed';

export interface BaliConditionsResponse {
  zoneId: ConditionZoneId;
  label: string;
  regionName: BaliRegion;
  spotFocus: string;
  isCoastal: boolean;
  updatedAt: string;
  weather: {
    temperatureC: number | null;
    feelsLikeC: number | null;
    humidityPct: number | null;
    precipitationMm: number;
    conditionLabel: string;
    conditionIcon: 'sun' | 'partly' | 'cloud' | 'rain' | 'storm';
    windSpeedKmh: number | null;
    windCompass: string;
    uvIndexMax: number | null;
    sunrise: string;
    sunset: string;
  };
  surf: {
    waveHeightM: number | null;
    waveHeightFt: number | null;
    swellPeriodS: number | null;
    swellCompass: string;
    seaTempC: number | null;
    rating: string;
    tone: 'good' | 'fair' | 'caution' | 'inland';
    advisory: string;
  };
}

interface BaliConditionZoneMeta {
  id: ConditionZoneId;
  label: string;
  regionName: BaliRegion;
  spotFocus: Record<AppLang, string>;
  lat: number;
  lng: number;
  isCoastal: boolean;
  offshoreMinDeg?: number;
  offshoreMaxDeg?: number;
  surfNote: Record<AppLang, string>;
}

const BALI_ZONES: Record<ConditionZoneId, BaliConditionZoneMeta> = {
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
  const idx = Math.round((((deg % 360) + 360) % 360) / 45) % 8;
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
  zone: BaliConditionZoneMeta,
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

function isValidConditionsPayload(value: unknown): value is BaliConditionsResponse {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.zoneId === 'string' &&
    typeof obj.weather === 'object' &&
    obj.weather !== null &&
    typeof obj.surf === 'object' &&
    obj.surf !== null
  );
}

/**
 * Direct browser fallback using Open-Meteo's free, keyless CORS-enabled
 * Forecast & Marine APIs whenever /api/bali-conditions is unavailable or
 * returns a non-JSON response (e.g. on static preview deployments).
 */
async function fetchDirectOpenMeteoConditions(
  zoneId: ConditionZoneId,
  lang: AppLang,
  signal: AbortSignal,
): Promise<BaliConditionsResponse> {
  const zone = BALI_ZONES[zoneId];

  const weatherUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${zone.lat}&longitude=${zone.lng}` +
    `&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m` +
    `&daily=uv_index_max,sunrise,sunset&timezone=Asia%2FMakassar&forecast_days=1`;

  const marineUrl =
    `https://marine-api.open-meteo.com/v1/marine?latitude=${zone.lat}&longitude=${zone.lng}` +
    `&current=wave_height,wave_direction,wave_period,swell_wave_height,swell_wave_direction,swell_wave_period,sea_surface_temperature` +
    `&timezone=Asia%2FMakassar&forecast_days=1`;

  const [weatherRes, marineRes] = await Promise.all([
    fetch(weatherUrl, { signal }),
    zone.isCoastal
      ? fetch(marineUrl, { signal }).catch(() => null)
      : Promise.resolve(null),
  ]);

  type WeatherApiJson = {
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

  const weatherParsed = await parseJsonResponse<WeatherApiJson>(weatherRes);
  if (!weatherParsed.ok || !weatherParsed.data) {
    throw new Error('Weather upstream unavailable');
  }

  let marineCurrent: MarineCurrentPayload | null = null;
  if (marineRes) {
    const marineParsed = await parseJsonResponse<{ current?: MarineCurrentPayload }>(marineRes);
    if (marineParsed.ok && marineParsed.data?.current) {
      marineCurrent = marineParsed.data.current;
    }
  }

  const curr = weatherParsed.data.current ?? {};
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

  const sunriseRaw = weatherParsed.data.daily?.sunrise?.[0] ?? '';
  const sunsetRaw = weatherParsed.data.daily?.sunset?.[0] ?? '';

  return {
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
        typeof weatherParsed.data.daily?.uv_index_max?.[0] === 'number'
          ? Number(weatherParsed.data.daily.uv_index_max[0].toFixed(1))
          : null,
      sunrise: sunriseRaw.includes('T') ? sunriseRaw.split('T')[1].slice(0, 5) : '06:05',
      sunset: sunsetRaw.includes('T') ? sunsetRaw.split('T')[1].slice(0, 5) : '18:20',
    },
    surf: {
      waveHeightM,
      waveHeightFt: waveHeightM !== null ? Number((waveHeightM * 3.28084).toFixed(1)) : null,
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
}

/**
 * Fetches live Bali weather & surf conditions via the backend proxy first,
 * automatically falling back to direct Open-Meteo Forecast + Marine APIs
 * if the backend returns a non-JSON response (e.g. 404/502 HTML/text page)
 * or is temporarily unreachable.
 */
export async function fetchBaliConditionsResilient(
  zoneId: ConditionZoneId,
  lang: AppLang,
  forceRefresh: boolean,
  signal: AbortSignal,
  fallbackErrorMessage: string,
): Promise<BaliConditionsResponse> {
  const proxyUrl = `/api/bali-conditions?zone=${encodeURIComponent(zoneId)}&lang=${encodeURIComponent(lang)}${
    forceRefresh ? '&refresh=1' : ''
  }`;

  try {
    const res = await fetch(proxyUrl, { signal });
    const parsed = await parseJsonResponse<BaliConditionsResponse & { error?: string }>(res);
    if (parsed.ok && parsed.isJson && isValidConditionsPayload(parsed.data)) {
      return parsed.data;
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    // Fall through to direct Open-Meteo fetch below.
  }

  try {
    return await fetchDirectOpenMeteoConditions(zoneId, lang, signal);
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    throw new Error(fallbackErrorMessage);
  }
}
