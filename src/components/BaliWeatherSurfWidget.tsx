import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Cloud,
  CloudLightning,
  CloudRain,
  CloudSun,
  RefreshCw,
  Sun,
  Waves,
  Wind,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getRegionLabel } from '../i18n/translations';
import type { BaliRegion } from '../types/bali';

type ConditionZoneId = 'uluwatu' | 'canggu' | 'ubud' | 'nusa-penida' | 'amed';

interface BaliConditionsResponse {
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

const ZONES: Array<{ id: ConditionZoneId; label: string; regionName: BaliRegion }> = [
  { id: 'uluwatu', label: 'Uluwatu', regionName: 'Uluwatu' },
  { id: 'canggu', label: 'Canggu', regionName: 'Canggu' },
  { id: 'ubud', label: 'Ubud', regionName: 'Ubud' },
  { id: 'nusa-penida', label: 'Penida', regionName: 'Nusa Penida' },
  { id: 'amed', label: 'Amed', regionName: 'East Bali' },
];

interface BaliWeatherSurfWidgetProps {
  onJumpToRegion?: (region: BaliRegion) => void;
}

function WeatherGlyph({ icon }: { icon: BaliConditionsResponse['weather']['conditionIcon'] }) {
  const cls = 'h-6 w-6 text-[#E5A93B] shrink-0';
  switch (icon) {
    case 'sun':
      return <Sun className={cls} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={cls} aria-hidden="true" />;
    case 'rain':
      return <CloudRain className={cls} aria-hidden="true" />;
    case 'storm':
      return <CloudLightning className={cls} aria-hidden="true" />;
    default:
      return <CloudSun className={cls} aria-hidden="true" />;
  }
}

export function BaliWeatherSurfWidget({ onJumpToRegion }: BaliWeatherSurfWidgetProps) {
  const { lang, t } = useLanguage();
  const [zoneId, setZoneId] = useState<ConditionZoneId>('uluwatu');
  const [data, setData] = useState<BaliConditionsResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const cacheRef = useRef<Record<string, BaliConditionsResponse>>({});
  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchConditions = useCallback(
    async (targetZone: ConditionZoneId, forceRefresh = false) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }

      const cacheKey = `${targetZone}:${lang}`;
      const cached = cacheRef.current[cacheKey];
      if (!forceRefresh && cached) {
        setData(cached);
        setError(null);
        setLoading(false);
        setRefreshing(false);
        return;
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      if (forceRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      try {
        const url = `/api/bali-conditions?zone=${encodeURIComponent(targetZone)}&lang=${encodeURIComponent(lang)}${
          forceRefresh ? '&refresh=1' : ''
        }`;
        const res = await fetch(url, { signal: controller.signal });
        const json = (await res.json()) as BaliConditionsResponse & { error?: string };
        if (!res.ok) {
          throw new Error(json.error || t.weather.fetchError);
        }
        cacheRef.current[cacheKey] = json;
        if (abortControllerRef.current === controller) {
          setData(json);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        if (abortControllerRef.current === controller) {
          setError(err instanceof Error ? err.message : t.weather.fetchError);
        }
      } finally {
        if (abortControllerRef.current === controller) {
          setLoading(false);
          setRefreshing(false);
          abortControllerRef.current = null;
        }
      }
    },
    [lang, t.weather.fetchError],
  );

  useEffect(() => {
    void fetchConditions(zoneId, false);
  }, [zoneId, fetchConditions]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const activeZoneMeta = ZONES.find((z) => z.id === zoneId) ?? ZONES[0];

  const ratingColorClass =
    data?.surf.tone === 'good'
      ? 'text-[#6EE7B7]'
      : data?.surf.tone === 'caution'
        ? 'text-[#FCA5A5]'
        : 'text-[#E5A93B]';

  const formatHumidity = (pct: number) => (lang === 'tr' ? `%${pct}` : `${pct}%`);

  return (
    <div className="lg:col-span-7 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#E5A93B] whitespace-nowrap">
            <Waves className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.weather.title}</span>
          </div>

          <div className="flex items-center gap-1.5 max-w-full overflow-x-auto">
            <div
              className="inline-flex p-0.5 bg-[#07110E] border border-[#1E372D] rounded-md"
              role="tablist"
              aria-label={t.weather.zonesAria}
            >
              {ZONES.map((z) => {
                const active = zoneId === z.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setZoneId(z.id)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#173027] text-[#E5A93B] font-semibold'
                        : 'text-[#89A297] hover:text-[#F3F5F2]'
                    }`}
                  >
                    {z.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => void fetchConditions(zoneId, true)}
              disabled={loading || refreshing}
              aria-label={t.weather.refreshAria}
              className="h-7 w-7 rounded-md bg-[#07110E] border border-[#1E372D] hover:border-[#2E5445] text-[#8BA398] hover:text-[#F3F5F2] flex items-center justify-center shrink-0 transition-colors cursor-pointer disabled:opacity-45"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin text-[#E5A93B]' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {loading && !data ? (
          <div className="mt-4 space-y-4 animate-pulse" aria-busy="true">
            <div className="flex items-center justify-between gap-4">
              <div className="h-10 w-44 rounded bg-[#152B23]" />
              <div className="h-5 w-32 rounded bg-[#152B23]" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3.5 border-t border-[#1A3128]">
              <div className="h-9 rounded bg-[#13261F]" />
              <div className="h-9 rounded bg-[#13261F]" />
              <div className="h-9 rounded bg-[#13261F]" />
              <div className="h-9 rounded bg-[#13261F]" />
            </div>
          </div>
        ) : error && !data ? (
          <div className="mt-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#1A3128]">
            <div>
              <p className="text-sm font-semibold text-[#FCA5A5]">
                {t.weather.unavailableTitle}
              </p>
              <p className="mt-0.5 text-xs text-[#8BA398]">{error}</p>
            </div>
            <button
              type="button"
              onClick={() => void fetchConditions(zoneId, true)}
              className="px-3.5 py-2 text-xs font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              {t.common.retry}
            </button>
          </div>
        ) : data ? (
          <div className="mt-4 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <WeatherGlyph icon={data.weather.conditionIcon} />
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <span className="font-display text-3xl font-bold text-[#F3F5F2] tabular-nums leading-none">
                      {data.weather.temperatureC !== null ? `${data.weather.temperatureC}°C` : '--'}
                    </span>
                    <span className="text-sm font-medium text-[#C8D6CF]">
                      {data.weather.conditionLabel}
                    </span>
                    {data.weather.feelsLikeC !== null && (
                      <span className="text-xs text-[#7F968B] tabular-nums">
                        · {t.weather.feelsLike} {data.weather.feelsLikeC}°
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#8BA398] truncate">{data.spotFocus}</p>
                </div>
              </div>

              <div className="sm:text-right shrink-0">
                <p className={`text-xs font-semibold ${ratingColorClass}`}>
                  {data.surf.rating}
                </p>
                <p className="mt-0.5 text-[11px] font-mono text-[#7F968B] tabular-nums">
                  {t.weather.sunset} {data.weather.sunset} WITA
                  {data.weather.uvIndexMax !== null ? ` · UV ${data.weather.uvIndexMax}` : ''}
                </p>
              </div>
            </div>

            {data.isCoastal ? (
              <div className="pt-3.5 border-t border-[#1A3128] grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <p className="text-[11px] text-[#7F968B]">{t.weather.waveHeight}</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-[#F3F5F2] tabular-nums">
                    {data.surf.waveHeightM !== null ? `${data.surf.waveHeightM}m` : '--'}
                    {data.surf.waveHeightFt !== null && (
                      <span className="text-xs font-normal text-[#8BA398]">
                        {' '}
                        ({data.surf.waveHeightFt}ft)
                      </span>
                    )}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-[#7F968B]">{t.weather.swellPeriod}</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-[#F3F5F2] tabular-nums">
                    {data.surf.swellPeriodS !== null
                      ? `${data.surf.swellPeriodS}${t.weather.secShort}`
                      : '--'}
                    <span className="text-xs font-normal text-[#6EE7B7]">
                      {' '}
                      {data.surf.swellCompass}
                    </span>
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-[#7F968B]">{t.weather.wind}</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-[#F3F5F2] tabular-nums inline-flex items-center gap-1">
                    <Wind className="h-3.5 w-3.5 text-[#E5A93B] shrink-0" aria-hidden="true" />
                    <span>
                      {data.weather.windSpeedKmh !== null
                        ? `${data.weather.windSpeedKmh} ${t.weather.kmhShort}`
                        : '--'}{' '}
                      <span className="text-xs font-normal text-[#8BA398]">
                        {data.weather.windCompass}
                      </span>
                    </span>
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-[#7F968B]">{t.weather.seaTempHumidity}</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-[#F3F5F2] tabular-nums">
                    {data.surf.seaTempC !== null ? `${data.surf.seaTempC}°C` : '--'}
                    {data.weather.humidityPct !== null && (
                      <span className="text-xs font-normal text-[#8BA398]">
                        {' '}
                        · {formatHumidity(data.weather.humidityPct)}
                      </span>
                    )}
                  </p>
                </div>
              </div>
            ) : (
              <div className="pt-3.5 border-t border-[#1A3128] grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <p className="text-[11px] text-[#7F968B]">{t.weather.humidity}</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-[#F3F5F2] tabular-nums">
                    {data.weather.humidityPct !== null
                      ? formatHumidity(data.weather.humidityPct)
                      : '--'}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#7F968B]">{t.weather.wind}</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-[#F3F5F2] tabular-nums">
                    {data.weather.windSpeedKmh !== null
                      ? `${data.weather.windSpeedKmh} ${t.weather.kmhShort}`
                      : '--'}{' '}
                    <span className="text-xs font-normal text-[#8BA398]">
                      {data.weather.windCompass}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#7F968B]">{t.weather.rainNow}</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-[#F3F5F2] tabular-nums">
                    {data.weather.precipitationMm} mm
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#7F968B]">{t.weather.sunrise}</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-[#F3F5F2] tabular-nums">
                    {data.weather.sunrise} WITA
                  </p>
                </div>
              </div>
            )}

            {error && (
              <p className="text-[11px] text-[#FCA5A5]">
                {t.weather.cachedNoticePrefix} · {error}
              </p>
            )}
          </div>
        ) : null}
      </div>

      <div className="mt-4 pt-3 border-t border-[#182E25] flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#9BB2A7] leading-snug">
          {data?.surf.advisory || t.weather.defaultAdvisory}
        </span>

        {onJumpToRegion && (
          <button
            type="button"
            onClick={() => onJumpToRegion(activeZoneMeta.regionName)}
            className="inline-flex items-center gap-1 font-semibold text-[#E5A93B] hover:text-[#F5C45E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>
              {lang === 'en'
                ? `${t.weather.exploreRegionSuffix} ${getRegionLabel(activeZoneMeta.regionName, lang)}`
                : `${getRegionLabel(activeZoneMeta.regionName, lang)} ${t.weather.exploreRegionSuffix}`}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
