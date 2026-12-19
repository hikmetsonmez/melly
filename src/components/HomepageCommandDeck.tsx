import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Languages,
  MapPin,
  Sun,
  Volume2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type {
  BaliRegion,
  BaliSpot,
  ItineraryDay,
  NavSection,
  TranslationResult,
  VisitedRecord,
} from '../types/bali';
import { translateBaliResilient } from '../utils/baliTranslate';
import { speakWithGeminiOrFallback, type SpeechSpeed } from '../utils/speech';
import { BaliWeatherSurfWidget } from './BaliWeatherSurfWidget';
import { SpotThumb } from './SpotMedia';

interface HomepageCommandDeckProps {
  spots: BaliSpot[];
  visited: Record<string, VisitedRecord>;
  itineraryDays: ItineraryDay[];
  onNavigate: (section: NavSection) => void;
  onOpenSpotDetail: (spotId: string) => void;
  onJumpToRegion?: (region: BaliRegion) => void;
}

type ForeignCurrencyCode = 'EUR' | 'USD' | 'TRY' | 'GBP' | 'AUD';

const CURRENCY_ORDER: ForeignCurrencyCode[] = ['EUR', 'USD', 'TRY', 'GBP', 'AUD'];

const CURRENCY_RATES_TO_IDR: Record<
  ForeignCurrencyCode,
  { symbol: string; rate: number; presets: number[] }
> = {
  EUR: { symbol: '€', rate: 17500, presets: [10, 50, 100, 250, 500] },
  USD: { symbol: '$', rate: 16200, presets: [10, 50, 100, 250, 500] },
  TRY: { symbol: '₺', rate: 455, presets: [500, 1000, 2500, 5000, 10000] },
  GBP: { symbol: '£', rate: 20600, presets: [10, 50, 100, 250, 500] },
  AUD: { symbol: 'A$', rate: 10500, presets: [20, 50, 100, 250, 500] },
};

export function HomepageCommandDeck({
  spots,
  visited,
  itineraryDays,
  onNavigate,
  onOpenSpotDetail,
  onJumpToRegion,
}: HomepageCommandDeckProps) {
  const { lang, t } = useLanguage();

  // 1. Quick Text Translator (syncs source language to active UI language)
  const [quickSource, setQuickSource] = useState('');
  const [quickTargetLang, setQuickTargetLang] = useState<'id' | 'ban'>('id');
  const [quickResult, setQuickResult] = useState<TranslationResult | null>(null);
  const [quickLoading, setQuickLoading] = useState(false);
  const [quickError, setQuickError] = useState<string | null>(null);
  const [speakingMode, setSpeakingMode] = useState<SpeechSpeed | null>(null);
  const translateAbortRef = useRef<AbortController | null>(null);

  // 2. Bali Currency Converter (Default: EUR, bidirectional IDR ⇄ Foreign) + Live WITA Clock
  const [currency, setCurrency] = useState<ForeignCurrencyCode>('EUR');
  const [direction, setDirection] = useState<'idr-to-foreign' | 'foreign-to-idr'>('idr-to-foreign');
  const [idrAmount, setIdrAmount] = useState<string>('150000');
  const [foreignAmount, setForeignAmount] = useState<string>(
    (150000 / CURRENCY_RATES_TO_IDR.EUR.rate).toFixed(2),
  );
  const [baliTimeLabel, setBaliTimeLabel] = useState<string>('');
  const [baliPeriodKey, setBaliPeriodKey] = useState<'morning' | 'midday' | 'golden' | 'evening' | 'fallback'>('golden');

  useEffect(() => {
    return () => {
      translateAbortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    const updateBaliClock = () => {
      try {
        const now = new Date();
        const timeStr = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Makassar',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        const hourNum = Number(timeStr.split(':')[0] || 12);
        setBaliTimeLabel(`${timeStr} WITA`);
        if (hourNum >= 5 && hourNum < 10) {
          setBaliPeriodKey('morning');
        } else if (hourNum >= 10 && hourNum < 15) {
          setBaliPeriodKey('midday');
        } else if (hourNum >= 15 && hourNum < 19) {
          setBaliPeriodKey('golden');
        } else {
          setBaliPeriodKey('evening');
        }
      } catch {
        setBaliTimeLabel('UTC+8 WITA');
        setBaliPeriodKey('fallback');
      }
    };
    updateBaliClock();
    const timer = window.setInterval(updateBaliClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const baliDayPeriod =
    baliPeriodKey === 'morning'
      ? t.commandDeck.periodMorning
      : baliPeriodKey === 'midday'
        ? t.commandDeck.periodMidday
        : baliPeriodKey === 'golden'
          ? t.commandDeck.periodGolden
          : baliPeriodKey === 'evening'
            ? t.commandDeck.periodEvening
            : t.commandDeck.periodFallback;

  // Rotating Bali island tips & atmosphere ticker (changes every 10 seconds)
  const islandNotes = useMemo(
    () => [baliDayPeriod, ...t.commandDeck.rotatingIslandNotes],
    [baliDayPeriod, t.commandDeck.rotatingIslandNotes],
  );
  const [islandNoteIdx, setIslandNoteIdx] = useState(0);
  const [notePaused, setNotePaused] = useState(false);

  useEffect(() => {
    setIslandNoteIdx((prev) => (prev >= islandNotes.length ? 0 : prev));
  }, [islandNotes.length]);

  useEffect(() => {
    if (notePaused || islandNotes.length <= 1) return;
    const timer = window.setInterval(() => {
      setIslandNoteIdx((prev) => (prev + 1) % islandNotes.length);
    }, 10000);
    return () => window.clearInterval(timer);
  }, [notePaused, islandNotes.length]);

  const activeIslandNote = islandNotes[islandNoteIdx] ?? baliDayPeriod;

  const rateInfo = CURRENCY_RATES_TO_IDR[currency] ?? CURRENCY_RATES_TO_IDR.EUR;
  const numberLocale = lang === 'tr' ? 'tr-TR' : lang === 'de' ? 'de-DE' : 'en-US';
  const formattedUnitRate = useMemo(
    () => new Intl.NumberFormat(numberLocale).format(rateInfo.rate),
    [numberLocale, rateInfo.rate],
  );

  const parsedIdrValue = Number(idrAmount.replace(/[^0-9.]/g, ''));
  const parsedForeignValue = Number(foreignAmount.replace(/[^0-9.]/g, ''));
  const formattedIdrReadout =
    idrAmount.trim() && Number.isFinite(parsedIdrValue)
      ? `Rp ${new Intl.NumberFormat(numberLocale).format(Math.round(Math.max(0, parsedIdrValue)))}`
      : '';
  const formattedForeignReadout =
    foreignAmount.trim() && Number.isFinite(parsedForeignValue)
      ? `${rateInfo.symbol}${new Intl.NumberFormat(numberLocale, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(Math.max(0, parsedForeignValue))}`
      : '';

  const handleIdrChange = (rawIdr: string) => {
    setIdrAmount(rawIdr);
    const cleaned = rawIdr.trim();
    if (!cleaned) {
      setForeignAmount('');
      return;
    }
    const val = Math.max(0, Number(cleaned.replace(/[^0-9.]/g, '')) || 0);
    setForeignAmount((val / rateInfo.rate).toFixed(2));
  };

  const handleForeignChange = (rawForeign: string) => {
    setForeignAmount(rawForeign);
    const cleaned = rawForeign.trim();
    if (!cleaned) {
      setIdrAmount('');
      return;
    }
    const val = Math.max(0, Number(cleaned.replace(/[^0-9.]/g, '')) || 0);
    setIdrAmount(String(Math.round(val * rateInfo.rate)));
  };

  const handleCurrencyChange = (nextCurrency: ForeignCurrencyCode) => {
    setCurrency(nextCurrency);
    const nextRate = CURRENCY_RATES_TO_IDR[nextCurrency]?.rate ?? CURRENCY_RATES_TO_IDR.EUR.rate;
    if (direction === 'foreign-to-idr') {
      const cleanedForeign = foreignAmount.trim();
      if (!cleanedForeign) {
        setIdrAmount('');
        return;
      }
      const val = Math.max(0, Number(cleanedForeign.replace(/[^0-9.]/g, '')) || 0);
      setIdrAmount(String(Math.round(val * nextRate)));
      return;
    }

    const cleanedIdr = idrAmount.trim();
    if (!cleanedIdr) {
      setForeignAmount('');
      return;
    }
    const val = Math.max(0, Number(cleanedIdr.replace(/[^0-9.]/g, '')) || 0);
    setForeignAmount((val / nextRate).toFixed(2));
  };

  const handleSwapDirection = () => {
    const nextDir = direction === 'idr-to-foreign' ? 'foreign-to-idr' : 'idr-to-foreign';
    setDirection(nextDir);

    if (nextDir === 'foreign-to-idr' && !foreignAmount.trim()) {
      const defaultForeign = currency === 'TRY' ? 1000 : 100;
      setForeignAmount(String(defaultForeign));
      setIdrAmount(String(Math.round(defaultForeign * rateInfo.rate)));
    } else if (nextDir === 'idr-to-foreign' && !idrAmount.trim()) {
      setIdrAmount('150000');
      setForeignAmount((150000 / rateInfo.rate).toFixed(2));
    }
  };

  // 3. Trip Progress & Next Stops
  const spotById = useMemo(() => {
    const m = new Map<string, BaliSpot>();
    spots.forEach((s) => m.set(s.id, s));
    return m;
  }, [spots]);

  const visitedCount = useMemo(
    () => spots.filter((s) => Boolean(visited[s.id])).length,
    [spots, visited],
  );

  const visitedRegionsCount = useMemo(() => {
    const set = new Set(spots.filter((s) => Boolean(visited[s.id])).map((s) => s.region));
    return set.size;
  }, [spots, visited]);

  const completionPct = spots.length > 0 ? Math.round((visitedCount / spots.length) * 100) : 0;

  // Swipeable multi-day itinerary preview state (Day 1, Day 2, ...)
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const dayCarouselRef = useRef<HTMLDivElement | null>(null);
  const dayDragRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    didDrag: false,
  });

  const safeDayIndex =
    itineraryDays.length > 0 ? Math.min(activeDayIndex, itineraryDays.length - 1) : 0;

  useEffect(() => {
    if (activeDayIndex >= itineraryDays.length && itineraryDays.length > 0) {
      setActiveDayIndex(itineraryDays.length - 1);
    }
  }, [activeDayIndex, itineraryDays.length]);

  const scrollToDayIndex = (index: number) => {
    if (itineraryDays.length === 0) return;
    const clamped = Math.max(0, Math.min(index, itineraryDays.length - 1));
    setActiveDayIndex(clamped);
    const el = dayCarouselRef.current;
    if (el) {
      el.scrollTo({ left: clamped * el.clientWidth, behavior: 'smooth' });
    }
  };

  const handleDayCarouselScroll = () => {
    const el = dayCarouselRef.current;
    if (!el || el.clientWidth <= 0) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    const clamped = Math.max(0, Math.min(nextIdx, Math.max(0, itineraryDays.length - 1)));
    if (clamped !== activeDayIndex) {
      setActiveDayIndex(clamped);
    }
  };

  const handleDayMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = dayCarouselRef.current;
    if (!el || e.button !== 0 || itineraryDays.length <= 1) return;
    dayDragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      didDrag: false,
    };
  };

  const handleDayMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = dayCarouselRef.current;
    if (!el || !dayDragRef.current.active) return;
    const dx = e.clientX - dayDragRef.current.startX;
    if (Math.abs(dx) > 6) {
      dayDragRef.current.didDrag = true;
    }
    if (dayDragRef.current.didDrag) {
      e.preventDefault();
      el.scrollLeft = dayDragRef.current.startScrollLeft - dx;
    }
  };

  const handleDayMouseUpOrLeave = () => {
    if (!dayDragRef.current.active) return;
    const wasDrag = dayDragRef.current.didDrag;
    dayDragRef.current.active = false;
    if (wasDrag && dayCarouselRef.current && dayCarouselRef.current.clientWidth > 0) {
      const snapped = Math.round(
        dayCarouselRef.current.scrollLeft / dayCarouselRef.current.clientWidth,
      );
      scrollToDayIndex(snapped);
      window.setTimeout(() => {
        dayDragRef.current.didDrag = false;
      }, 60);
    } else {
      dayDragRef.current.didDrag = false;
    }
  };

  const translateQuickPhrase = async (rawText: string, targetLang: 'id' | 'ban') => {
    const text = rawText.trim();
    if (!text) return;

    translateAbortRef.current?.abort();
    const controller = new AbortController();
    translateAbortRef.current = controller;

    setQuickLoading(true);
    setQuickError(null);
    try {
      const data = await translateBaliResilient({
        text,
        sourceLang: lang,
        targetLang,
        uiLang: lang,
        tone: 'polite',
        signal: controller.signal,
        fallbackErrorMessage: t.commandDeck.translateError,
      });
      if (translateAbortRef.current === controller) {
        setQuickResult(data);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      if (translateAbortRef.current === controller) {
        setQuickError(t.commandDeck.translateError);
      }
    } finally {
      if (translateAbortRef.current === controller) {
        setQuickLoading(false);
        translateAbortRef.current = null;
      }
    }
  };

  const handleQuickTranslate = async (e: React.FormEvent) => {
    e.preventDefault();
    await translateQuickPhrase(quickSource, quickTargetLang);
  };

  const handleSelectQuickTargetLang = (nextLang: 'id' | 'ban') => {
    setQuickTargetLang(nextLang);
    if (quickSource.trim() && quickResult) {
      void translateQuickPhrase(quickSource, nextLang);
    }
  };

  const handleQuickSpeak = async (speed: SpeechSpeed = 'normal') => {
    if (!quickResult?.translatedText || speakingMode) return;
    setSpeakingMode(speed);
    try {
      await speakWithGeminiOrFallback(quickResult.translatedText, quickTargetLang, false, speed);
    } finally {
      setSpeakingMode(null);
    }
  };

  return (
    <section
      aria-label={t.commandDeck.ariaLabel}
      className="grid grid-cols-1 lg:grid-cols-12 gap-5"
    >
      {/* Widget 1: Live Bali Weather & Surf (7 columns) */}
      <BaliWeatherSurfWidget onJumpToRegion={onJumpToRegion} />

      {/* Widget 2: Quick Bali Translator (5 columns) */}
      <div className="lg:col-span-5 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E5A93B]">
              <Languages className="h-4 w-4" aria-hidden="true" />
              <span>{t.commandDeck.quickTranslatorTitle}</span>
            </div>
            <div className="inline-flex p-0.5 bg-[#07110E] border border-[#1E372D] rounded-md">
              <button
                type="button"
                onClick={() => handleSelectQuickTargetLang('id')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  quickTargetLang === 'id'
                    ? 'bg-[#173027] text-[#F3F5F2]'
                    : 'text-[#89A297] hover:text-[#F3F5F2]'
                }`}
              >
                {t.commandDeck.indonesian}
              </button>
              <button
                type="button"
                onClick={() => handleSelectQuickTargetLang('ban')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  quickTargetLang === 'ban'
                    ? 'bg-[#173027] text-[#F3F5F2]'
                    : 'text-[#89A297] hover:text-[#F3F5F2]'
                }`}
              >
                {t.commandDeck.balinese}
              </button>
            </div>
          </div>

          <form onSubmit={handleQuickTranslate} className="mt-3.5 flex gap-2">
            <input
              type="text"
              value={quickSource}
              onChange={(e) => setQuickSource(e.target.value)}
              placeholder={t.commandDeck.quickPlaceholder}
              aria-label={t.commandDeck.quickInputAria}
              className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!quickSource.trim() || quickLoading}
              className="px-4 py-2.5 text-xs font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-45 cursor-pointer"
            >
              {quickLoading ? '...' : t.commandDeck.translateBtn}
            </button>
          </form>

          {quickError && <p className="mt-3 text-xs text-[#FCA5A5]">{quickError}</p>}

          {quickResult ? (
            <div className="mt-4 pt-3.5 border-t border-[#1A3128] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                <p className="font-display text-lg font-bold text-[#F3F5F2] leading-snug">
                  {quickResult.translatedText}
                </p>
                <div className="inline-flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleQuickSpeak('normal')}
                    disabled={speakingMode !== null}
                    aria-label={`${t.common.listen} (${t.commandDeck.speakNormal})`}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60 ${
                      speakingMode === 'normal'
                        ? 'bg-[#E5A93B] text-[#07110E] border-[#E5A93B]'
                        : 'bg-[#152B23] hover:bg-[#1E3B30] text-[#E5A93B] border-[#25473A]'
                    }`}
                  >
                    <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {speakingMode === 'normal'
                        ? t.commandDeck.speakingNow
                        : t.commandDeck.speakNormal}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleQuickSpeak('slow')}
                    disabled={speakingMode !== null}
                    aria-label={`${t.common.listen} (${t.commandDeck.speakSlow})`}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60 ${
                      speakingMode === 'slow'
                        ? 'bg-[#10B981] text-[#05120D] border-[#10B981]'
                        : 'bg-[#091511] hover:bg-[#152B23] text-[#6EE7B7] border-[#214235]'
                    }`}
                  >
                    <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {speakingMode === 'slow'
                        ? t.commandDeck.speakingNow
                        : t.commandDeck.speakSlow}
                    </span>
                  </button>
                </div>
              </div>

              {/* Explanation & Target-Language Pronunciation Tip Box */}
              <div className="rounded-xl border border-[#1B342A] bg-[#08130F] p-3 space-y-2">
                <p className="text-[11px] font-semibold text-[#E5A93B]">
                  {t.commandDeck.tipSectionTitle}
                </p>
                {quickResult.phoneticGuide && (
                  <div className="text-xs leading-relaxed">
                    <span className="text-[#8BA398] font-medium">
                      {t.commandDeck.pronunciationGuideTitle(
                        quickTargetLang === 'ban'
                          ? t.commandDeck.balinese
                          : t.commandDeck.indonesian,
                      )}
                      :{' '}
                    </span>
                    <span className="font-mono font-semibold text-[#6EE7B7]">
                      {quickResult.phoneticGuide}
                    </span>
                  </div>
                )}
                {quickResult.culturalTip && (
                  <p className="text-xs text-[#A8BEB4] leading-relaxed">
                    {quickResult.culturalTip}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {t.commandDeck.quickSamples.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => {
                    setQuickSource(sample);
                    void translateQuickPhrase(sample, quickTargetLang);
                  }}
                  className="px-2.5 py-1 text-[11px] text-[#A8BEB4] bg-[#13261F] hover:bg-[#1B352B] hover:text-[#F3F5F2] rounded-md transition-colors cursor-pointer"
                >
                  “{sample}”
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-[#182E25] flex items-center justify-between text-xs">
          <span className="text-[#7F968B]">{t.commandDeck.translatorFooterHint}</span>
          <button
            type="button"
            onClick={() => onNavigate('translator')}
            className="inline-flex items-center gap-1 font-semibold text-[#E5A93B] hover:text-[#F5C45E] cursor-pointer whitespace-nowrap"
          >
            <span>{t.commandDeck.openFullTranslator}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Widget 3: Bali Currency Converter & Live WITA Clock (6 columns) */}
      <div className="lg:col-span-6 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E5A93B]">
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
              <span>{t.commandDeck.currencyTitle}</span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#6EE7B7] tabular-nums">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{baliTimeLabel || 'WITA'}</span>
            </span>
          </div>

          {/* Quick Currency Selector + Live Exchange Rate */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div
              role="group"
              aria-label={t.commandDeck.targetCurrencyAria}
              className="inline-flex p-0.5 bg-[#07110E] border border-[#1E372D] rounded-md"
            >
              {CURRENCY_ORDER.map((code) => {
                const active = currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleCurrencyChange(code)}
                    aria-pressed={active}
                    className={`px-2 py-1 text-[11px] font-mono font-semibold rounded transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#173027] text-[#E5A93B]'
                        : 'text-[#89A297] hover:text-[#F3F5F2]'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] text-[#8BA398] tabular-nums">
              1 {currency} ≈ {formattedUnitRate} IDR
            </span>
          </div>

          {/* Bidirectional Converter Inputs with Center Swap Toggle */}
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-end gap-2">
            {direction === 'idr-to-foreign' ? (
              <>
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <label htmlFor="idr-input" className="text-[11px] text-[#7F968B] truncate">
                      {t.commandDeck.idrLabel}
                    </label>
                    {formattedIdrReadout && (
                      <span className="font-mono text-[10px] text-[#668075] tabular-nums shrink-0">
                        {formattedIdrReadout}
                      </span>
                    )}
                  </div>
                  <div className="relative mt-1">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs text-[#668075]"
                    >
                      Rp
                    </span>
                    <input
                      id="idr-input"
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="10000"
                      value={idrAmount}
                      onChange={(e) => handleIdrChange(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 font-mono text-sm tabular-nums bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSwapDirection}
                  aria-label={t.commandDeck.swapDirectionAria}
                  title={t.commandDeck.swapDirectionAria}
                  className="h-[38px] sm:w-[38px] px-3 sm:px-0 rounded-lg bg-[#13261F] hover:bg-[#1B352B] border border-[#244437] hover:border-[#E5A93B]/60 text-[#E5A93B] flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                >
                  <ArrowLeftRight
                    className="h-4 w-4 transition-transform duration-200"
                    aria-hidden="true"
                  />
                  <span className="sm:hidden font-mono text-[11px] font-semibold">
                    IDR ⇄ {currency}
                  </span>
                </button>

                <div>
                  <div className="flex items-center justify-between gap-1">
                    <label htmlFor="foreign-input" className="text-[11px] text-[#7F968B] truncate">
                      {t.commandDeck.equivalentLabel} ({currency})
                    </label>
                    {formattedForeignReadout && (
                      <span className="font-mono text-[10px] text-[#E5A93B]/80 tabular-nums shrink-0">
                        {formattedForeignReadout}
                      </span>
                    )}
                  </div>
                  <div className="relative mt-1">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs text-[#E5A93B]/80"
                    >
                      {rateInfo.symbol}
                    </span>
                    <input
                      id="foreign-input"
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="1"
                      value={foreignAmount}
                      onChange={(e) => handleForeignChange(e.target.value)}
                      className={`w-full ${
                        rateInfo.symbol.length > 1 ? 'pl-9' : 'pl-7'
                      } pr-3 py-2 font-mono text-sm tabular-nums bg-[#07110E] border border-[#1E372D] rounded-lg text-[#E5A93B] focus:border-[#E5A93B] focus:outline-none`}
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <label htmlFor="foreign-input" className="text-[11px] text-[#7F968B] truncate">
                      {t.commandDeck.currencyNames[currency]} ({currency})
                    </label>
                    {formattedForeignReadout && (
                      <span className="font-mono text-[10px] text-[#668075] tabular-nums shrink-0">
                        {formattedForeignReadout}
                      </span>
                    )}
                  </div>
                  <div className="relative mt-1">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs text-[#668075]"
                    >
                      {rateInfo.symbol}
                    </span>
                    <input
                      id="foreign-input"
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="1"
                      value={foreignAmount}
                      onChange={(e) => handleForeignChange(e.target.value)}
                      className={`w-full ${
                        rateInfo.symbol.length > 1 ? 'pl-9' : 'pl-7'
                      } pr-3 py-2 font-mono text-sm tabular-nums bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none`}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSwapDirection}
                  aria-label={t.commandDeck.swapDirectionAria}
                  title={t.commandDeck.swapDirectionAria}
                  className="h-[38px] sm:w-[38px] px-3 sm:px-0 rounded-lg bg-[#13261F] hover:bg-[#1B352B] border border-[#244437] hover:border-[#E5A93B]/60 text-[#E5A93B] flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                >
                  <ArrowLeftRight
                    className="h-4 w-4 rotate-180 transition-transform duration-200"
                    aria-hidden="true"
                  />
                  <span className="sm:hidden font-mono text-[11px] font-semibold">
                    {currency} ⇄ IDR
                  </span>
                </button>

                <div>
                  <div className="flex items-center justify-between gap-1">
                    <label htmlFor="idr-input" className="text-[11px] text-[#7F968B] truncate">
                      {t.commandDeck.equivalentLabel} (IDR)
                    </label>
                    {formattedIdrReadout && (
                      <span className="font-mono text-[10px] text-[#E5A93B]/80 tabular-nums shrink-0">
                        {formattedIdrReadout}
                      </span>
                    )}
                  </div>
                  <div className="relative mt-1">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs text-[#E5A93B]/80"
                    >
                      Rp
                    </span>
                    <input
                      id="idr-input"
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="10000"
                      value={idrAmount}
                      onChange={(e) => handleIdrChange(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 font-mono text-sm tabular-nums bg-[#07110E] border border-[#1E372D] rounded-lg text-[#E5A93B] focus:border-[#E5A93B] focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {direction === 'idr-to-foreign'
              ? t.commandDeck.benchmarks.map((b) => (
                  <button
                    key={b.idr}
                    type="button"
                    onClick={() => handleIdrChange(String(b.idr))}
                    className="px-2.5 py-1 text-[11px] font-mono tabular-nums text-[#B5C4BC] bg-[#13261F] hover:bg-[#1B352B] hover:text-[#F3F5F2] rounded-md transition-colors cursor-pointer"
                  >
                    {b.label}
                  </button>
                ))
              : rateInfo.presets.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => handleForeignChange(String(amount))}
                    className="px-2.5 py-1 text-[11px] font-mono tabular-nums text-[#B5C4BC] bg-[#13261F] hover:bg-[#1B352B] hover:text-[#F3F5F2] rounded-md transition-colors cursor-pointer"
                  >
                    {rateInfo.symbol}
                    {new Intl.NumberFormat(numberLocale).format(amount)}
                  </button>
                ))}
          </div>
        </div>

        <div
          onMouseEnter={() => setNotePaused(true)}
          onMouseLeave={() => setNotePaused(false)}
          className="mt-4 pt-3 border-t border-[#182E25] flex items-center justify-between gap-2.5 text-xs text-[#9BB2A7]"
        >
          <div className="flex items-start gap-2 min-w-0 flex-1">
            <Sun className="h-3.5 w-3.5 text-[#E5A93B] shrink-0 mt-0.5" aria-hidden="true" />
            <span
              key={islandNoteIdx}
              className="leading-snug text-[#B5C8BF] transition-opacity duration-300"
            >
              {activeIslandNote}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="font-mono text-[10px] text-[#668075] tabular-nums">
              {islandNoteIdx + 1}/{islandNotes.length}
            </span>
            <button
              type="button"
              onClick={() => setIslandNoteIdx((prev) => (prev + 1) % islandNotes.length)}
              aria-label={t.commandDeck.nextIslandNoteAria}
              className="h-6 w-6 rounded-md bg-[#07110E] border border-[#1E372D] hover:border-[#E5A93B]/60 text-[#8BA398] hover:text-[#E5A93B] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Widget 4: Trip Progress & Swipeable Multi-Day Itinerary Preview (6 columns) */}
      <div className="lg:col-span-6 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 flex flex-col justify-between min-w-0">
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#6EE7B7]">
              <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.commandDeck.tripTitle}</span>
            </div>
            <span className="font-mono text-xs text-[#E5A93B] tabular-nums">
              {visitedCount}/{spots.length} {t.commandDeck.visitedRatioSuffix}
            </span>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#152B23]">
            <div
              className="h-full bg-gradient-to-r from-[#10B981] to-[#E5A93B] transition-all duration-300"
              style={{ width: `${Math.max(completionPct, visitedCount > 0 ? 4 : 0)}%` }}
            />
          </div>

          <p className="mt-2 text-[11px] text-[#7F968B] tabular-nums">
            {t.commandDeck.regionsProgress(visitedRegionsCount, itineraryDays.length)}
          </p>

          {/* Swipeable Day Preview Section */}
          <div className="mt-3.5 pt-3 border-t border-[#182E25] space-y-2.5">
            {itineraryDays.length === 0 ? (
              <div className="space-y-1">
                <p className="text-[11px] font-medium text-[#B5C4BC]">
                  {t.commandDeck.noPlannedDay}
                </p>
                <p className="text-xs text-[#7F968B]">{t.commandDeck.emptyStopsHint}</p>
              </div>
            ) : (
              <>
                {/* Clickable Day Tabs (1. Gün, 2. Gün, ...) + Left/Right Arrows */}
                <div className="flex items-center justify-between gap-2 min-w-0">
                  <div className="flex items-center gap-1 overflow-x-auto flex-1 min-w-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {itineraryDays.map((day, idx) => {
                      const active = idx === safeDayIndex;
                      return (
                        <button
                          key={day.id}
                          type="button"
                          onClick={() => scrollToDayIndex(idx)}
                          aria-pressed={active}
                          className={`px-2.5 py-1 text-[11px] font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#173027] text-[#E5A93B] border-[#E5A93B]/60'
                              : 'bg-[#07110E] text-[#8BA398] border-[#1E372D] hover:text-[#F3F5F2] hover:border-[#2F5546]'
                          }`}
                        >
                          {t.commandDeck.dayNumberLabel(idx + 1)}
                        </button>
                      );
                    })}
                  </div>

                  {itineraryDays.length > 1 && (
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => scrollToDayIndex(safeDayIndex - 1)}
                        disabled={safeDayIndex === 0}
                        aria-label={t.commandDeck.prevDayAria}
                        className="h-6 w-6 rounded-md bg-[#07110E] border border-[#1E372D] hover:border-[#325748] text-[#B5C8BF] hover:text-[#F3F5F2] flex items-center justify-center transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-default"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToDayIndex(safeDayIndex + 1)}
                        disabled={safeDayIndex >= itineraryDays.length - 1}
                        aria-label={t.commandDeck.nextDayAria}
                        className="h-6 w-6 rounded-md bg-[#07110E] border border-[#1E372D] hover:border-[#325748] text-[#B5C8BF] hover:text-[#F3F5F2] flex items-center justify-center transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-default"
                      >
                        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Horizontal Scroll-Snap Slides for Every Planned Day */}
                <div
                  ref={dayCarouselRef}
                  onScroll={handleDayCarouselScroll}
                  onMouseDown={handleDayMouseDown}
                  onMouseMove={handleDayMouseMove}
                  onMouseUp={handleDayMouseUpOrLeave}
                  onMouseLeave={handleDayMouseUpOrLeave}
                  className={`flex overflow-x-auto snap-x snap-mandatory scroll-smooth select-none touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                    itineraryDays.length > 1 ? 'cursor-grab active:cursor-grabbing' : ''
                  }`}
                >
                  {itineraryDays.map((day, idx) => {
                    const dayStops = day.stops
                      .map((st) => ({ stop: st, spot: spotById.get(st.spotId) }))
                      .filter(
                        (entry): entry is { stop: ItineraryDay['stops'][number]; spot: BaliSpot } =>
                          Boolean(entry.spot),
                      );

                    return (
                      <div
                        key={day.id}
                        className="w-full shrink-0 snap-start space-y-2 pr-0.5"
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <p className="font-medium text-[#D5E0DA] truncate">
                            <span className="font-mono text-[#E5A93B]">
                              {t.commandDeck.dayNumberLabel(idx + 1)}
                            </span>
                            <span aria-hidden="true" className="mx-1.5 text-[#416456]">
                              ·
                            </span>
                            <span>{day.title}</span>
                          </p>
                          <span className="font-mono text-[10px] text-[#7F968B] tabular-nums shrink-0">
                            {day.date
                              ? `${day.date} · ${t.commandDeck.dayStopsCount(dayStops.length)}`
                              : t.commandDeck.dayStopsCount(dayStops.length)}
                          </span>
                        </div>

                        {dayStops.length === 0 ? (
                          <p className="text-xs text-[#7F968B] py-2">
                            {t.commandDeck.emptyDayStopsHint}
                          </p>
                        ) : (
                          <div className="space-y-1.5 max-h-[136px] overflow-y-auto pr-1">
                            {dayStops.map(({ stop, spot }) => (
                              <button
                                key={stop.instanceId}
                                type="button"
                                onClick={() => {
                                  if (dayDragRef.current.didDrag) return;
                                  onOpenSpotDetail(spot.id);
                                }}
                                className="w-full flex items-center justify-between gap-2 text-xs text-[#D5E0DA] hover:text-[#E5A93B] transition-colors group cursor-pointer text-left"
                              >
                                <span className="truncate flex items-center gap-2 min-w-0">
                                  <SpotThumb spot={spot} className="h-6 w-9 rounded" />
                                  <span className="font-mono text-[10px] text-[#7F968B] tabular-nums shrink-0">
                                    {stop.timeSlot || '--:--'}
                                  </span>
                                  <span className="truncate">{spot.name}</span>
                                </span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 shrink-0 text-[#668075] group-hover:text-[#E5A93B]"
                                  aria-hidden="true"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#182E25] flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => onNavigate('visited')}
            className="font-medium text-[#9BB2A7] hover:text-[#F3F5F2] cursor-pointer"
          >
            {t.commandDeck.visitedJournalBtn}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('itinerary')}
            className="inline-flex items-center gap-1 font-semibold text-[#E5A93B] hover:text-[#F5C45E] cursor-pointer whitespace-nowrap"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.commandDeck.openPlannerBtn}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
