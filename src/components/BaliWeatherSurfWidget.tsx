import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Clock,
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
import {
  fetchBaliConditionsResilient,
  type BaliConditionsResponse,
  type ConditionZoneId,
} from '../utils/baliConditions';

interface ZoneTabMeta {
  id: ConditionZoneId;
  label: string;
  fullName: string;
  regionName: BaliRegion | null;
  timeZone: 'Asia/Makassar' | 'Asia/Jakarta';
  timeZoneAbbr: 'WITA' | 'WIB';
  utcOffsetLabel: string;
  diffFromBaliHours: number;
}

const ZONES: ZoneTabMeta[] = [
  {
    id: 'uluwatu',
    label: 'Uluwatu',
    fullName: 'Uluwatu',
    regionName: 'Uluwatu',
    timeZone: 'Asia/Makassar',
    timeZoneAbbr: 'WITA',
    utcOffsetLabel: 'UTC+8',
    diffFromBaliHours: 0,
  },
  {
    id: 'canggu',
    label: 'Canggu',
    fullName: 'Canggu',
    regionName: 'Canggu',
    timeZone: 'Asia/Makassar',
    timeZoneAbbr: 'WITA',
    utcOffsetLabel: 'UTC+8',
    diffFromBaliHours: 0,
  },
  {
    id: 'ubud',
    label: 'Ubud',
    fullName: 'Ubud',
    regionName: 'Ubud',
    timeZone: 'Asia/Makassar',
    timeZoneAbbr: 'WITA',
    utcOffsetLabel: 'UTC+8',
    diffFromBaliHours: 0,
  },
  {
    id: 'nusa-penida',
    label: 'Penida',
    fullName: 'Nusa Penida',
    regionName: 'Nusa Penida',
    timeZone: 'Asia/Makassar',
    timeZoneAbbr: 'WITA',
    utcOffsetLabel: 'UTC+8',
    diffFromBaliHours: 0,
  },
  {
    id: 'jakarta',
    label: 'Jakarta',
    fullName: 'Jakarta',
    regionName: null,
    timeZone: 'Asia/Jakarta',
    timeZoneAbbr: 'WIB',
    utcOffsetLabel: 'UTC+7',
    diffFromBaliHours: -1,
  },
];

function formatZoneLocalTime(timeZone: string, date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return '--:--';
  }
}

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
  const [clockDate, setClockDate] = useState<Date>(() => new Date());
  const [hoveredClock, setHoveredClock] = useState<{
    zone: ZoneTabMeta;
    leftPx: number;
    topPx: number;
    placement: 'above' | 'below';
  } | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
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
        const json = await fetchBaliConditionsResilient(
          targetZone,
          lang,
          forceRefresh,
          controller.signal,
          t.weather.fetchError,
        );
        cacheRef.current[cacheKey] = json;
        if (abortControllerRef.current === controller) {
          setData(json);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        if (abortControllerRef.current === controller) {
          setError(t.weather.fetchError);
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
    const timer = window.setInterval(() => {
      setClockDate(new Date());
    }, 30_000);
    return () => {
      window.clearInterval(timer);
      abortControllerRef.current?.abort();
    };
  }, []);

  const activeZoneMeta = ZONES.find((z) => z.id === zoneId) ?? ZONES[0];
  const tzAbbr = data?.timeZoneAbbr ?? activeZoneMeta.timeZoneAbbr;

  const showClockTooltipForElement = useCallback((zone: ZoneTabMeta, el: HTMLElement) => {
    const cardEl = cardRef.current;
    if (!cardEl) return;
    const cardRect = cardEl.getBoundingClientRect();
    const targetRect = el.getBoundingClientRect();
    const centerX = targetRect.left - cardRect.left + targetRect.width / 2;
    const clampedX = Math.max(116, Math.min(cardRect.width - 116, centerX));
    const spaceAbove = targetRect.top - cardRect.top;
    const placement: 'above' | 'below' = spaceAbove < 68 ? 'below' : 'above';
    const topPx =
      placement === 'below'
        ? targetRect.bottom - cardRect.top + 8
        : targetRect.top - cardRect.top - 8;
    setClockDate(new Date());
    setHoveredClock({ zone, leftPx: clampedX, topPx, placement });
  }, []);

  const hideClockTooltip = useCallback(() => {
    setHoveredClock(null);
  }, []);

  const getTimeDiffText = useCallback(
    (zone: ZoneTabMeta) => {
      if (zone.diffFromBaliHours === -1) {
        return lang === 'tr'
          ? 'Bali’den 1 saat geri'
          : lang === 'de'
            ? '1 Std. hinter Bali'
            : '1 hr behind Bali';
      }
      return lang === 'tr'
        ? 'Bali yerel saati'
        : lang === 'de'
          ? 'Bali-Ortszeit'
          : 'Bali local time';
    },
    [lang],
  );

  const ratingColorClass =
    data?.surf.tone === 'good'
      ? 'text-[#6EE7B7]'
      : data?.surf.tone === 'caution'
        ? 'text-[#FCA5A5]'
        : 'text-[#E5A93B]';

  const formatHumidity = (pct: number) => (lang === 'tr' ? `%${pct}` : `${pct}%`);

  return (
    <div
      ref={cardRef}
      className="relative lg:col-span-7 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 flex flex-col justify-between"
    >
      {hoveredClock && (
        <div
          role="tooltip"
          style={{
            left: `${hoveredClock.leftPx}px`,
            top: `${hoveredClock.topPx}px`,
          }}
          className={`pointer-events-none absolute z-30 -translate-x-1/2 ${
            hoveredClock.placement === 'above' ? '-translate-y-full' : ''
          } rounded-lg border border-[#2C5243] bg-[#07110E]/96 px-3 py-2 shadow-xl backdrop-blur-md whitespace-nowrap`}
        >
          <div className="flex items-center gap-2 text-xs">
            <Clock className="h-3.5 w-3.5 text-[#E5A93B] shrink-0" aria-hidden="true" />
            <span className="font-semibold text-[#F3F5F2]">{hoveredClock.zone.fullName}</span>
            <span className="font-mono font-bold text-[#E5A93B] tabular-nums">
              {formatZoneLocalTime(hoveredClock.zone.timeZone, clockDate)}{' '}
              {hoveredClock.zone.timeZoneAbbr}
            </span>
          </div>
          <p
            className={`mt-0.5 text-[11px] font-mono ${
              hoveredClock.zone.diffFromBaliHours !== 0 ? 'text-[#6EE7B7]' : 'text-[#8BA398]'
            }`}
          >
            {hoveredClock.zone.utcOffsetLabel} · {getTimeDiffText(hoveredClock.zone)}
          </p>
        </div>
      )}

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
                const localTimeStr = formatZoneLocalTime(z.timeZone, clockDate);
                const nativeTitle = `${z.fullName}: ${localTimeStr} ${z.timeZoneAbbr} (${z.utcOffsetLabel} · ${getTimeDiffText(z)})`;
                return (
                  <button
                    key={z.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    title={nativeTitle}
                    onClick={() => setZoneId(z.id)}
                    onMouseEnter={(e) => showClockTooltipForElement(z, e.currentTarget)}
                    onMouseLeave={hideClockTooltip}
                    onFocus={(e) => showClockTooltipForElement(z, e.currentTarget)}
                    onBlur={hideClockTooltip}
                    className={`px-2 sm:px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                  <p
                    onMouseEnter={(e) => showClockTooltipForElement(activeZoneMeta, e.currentTarget)}
                    onMouseLeave={hideClockTooltip}
                    title={`${activeZoneMeta.fullName}: ${formatZoneLocalTime(activeZoneMeta.timeZone, clockDate)} ${activeZoneMeta.timeZoneAbbr} (${getTimeDiffText(activeZoneMeta)})`}
                    className="mt-1 text-xs text-[#8BA398] truncate cursor-help inline-flex items-center gap-1.5 max-w-full hover:text-[#D5E2DB] transition-colors"
                  >
                    <span className="truncate">{data.spotFocus}</span>
                    {activeZoneMeta.diffFromBaliHours !== 0 && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#6EE7B7] shrink-0">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {activeZoneMeta.timeZoneAbbr}
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <div className="sm:text-right shrink-0">
                <p className={`text-xs font-semibold ${ratingColorClass}`}>
                  {data.surf.rating}
                </p>
                <p className="mt-0.5 text-[11px] font-mono text-[#7F968B] tabular-nums">
                  {t.weather.sunset} {data.weather.sunset} {tzAbbr}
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
                    {data.weather.sunrise} {tzAbbr}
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

        {onJumpToRegion && activeZoneMeta.regionName && (
          <button
            type="button"
            onClick={() => {
              if (activeZoneMeta.regionName) {
                onJumpToRegion(activeZoneMeta.regionName);
              }
            }}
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
