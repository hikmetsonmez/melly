import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  CalendarDays,
  Clock,
  ExternalLink,
  Languages,
  MapPin,
  Sun,
  Volume2,
} from 'lucide-react';
import { getGoogleMapsSpotUrl } from '../data/baliSpots';
import type {
  BaliRegion,
  BaliSpot,
  ItineraryDay,
  NavSection,
  TranslationResult,
  VisitedRecord,
} from '../types/bali';
import { speakWithGeminiOrFallback } from '../utils/speech';
import { BaliWeatherSurfWidget } from './BaliWeatherSurfWidget';

interface HomepageCommandDeckProps {
  spots: BaliSpot[];
  visited: Record<string, VisitedRecord>;
  itineraryDays: ItineraryDay[];
  onNavigate: (section: NavSection) => void;
  onJumpToRegion?: (region: BaliRegion) => void;
}

// Reference approximate mid-market exchange rates per 1 unit of foreign currency -> IDR
const CURRENCY_RATES_TO_IDR: Record<string, { label: string; symbol: string; rate: number }> = {
  USD: { label: 'US Dollar', symbol: '$', rate: 16200 },
  EUR: { label: 'Euro', symbol: '€', rate: 17500 },
  GBP: { label: 'British Pound', symbol: '£', rate: 20600 },
  AUD: { label: 'Australian Dollar', symbol: 'A$', rate: 10500 },
  TRY: { label: 'Turkish Lira', symbol: '₺', rate: 455 },
};

const IDR_BENCHMARKS = [
  { idr: 50000, label: '50k · Warung meal' },
  { idr: 150000, label: '150k · Scooter / day' },
  { idr: 650000, label: '650k · Private driver' },
];

export function HomepageCommandDeck({
  spots,
  visited,
  itineraryDays,
  onNavigate,
  onJumpToRegion,
}: HomepageCommandDeckProps) {
  // 1. Quick Phrase Translator state
  const [quickSource, setQuickSource] = useState('');
  const [quickTargetLang, setQuickTargetLang] = useState<'id' | 'ban'>('id');
  const [quickResult, setQuickResult] = useState<TranslationResult | null>(null);
  const [quickLoading, setQuickLoading] = useState(false);
  const [quickError, setQuickError] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(false);

  // 2. Bali Currency Converter + WITA Live Clock state
  const [currency, setCurrency] = useState<string>('USD');
  const [idrAmount, setIdrAmount] = useState<string>('150000');
  const [baliTimeLabel, setBaliTimeLabel] = useState<string>('');
  const [baliDayPeriod, setBaliDayPeriod] = useState<string>('');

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
          setBaliDayPeriod('Golden morning · ideal for rice terraces & waterfalls');
        } else if (hourNum >= 10 && hourNum < 15) {
          setBaliDayPeriod('Midday sun · great for beach clubs & shaded cafes');
        } else if (hourNum >= 15 && hourNum < 19) {
          setBaliDayPeriod('Golden hour window · sunset cliffs ~18:15 WITA');
        } else {
          setBaliDayPeriod('Island twilight · evening warungs & night markets');
        }
      } catch {
        setBaliTimeLabel('UTC+8 WITA');
        setBaliDayPeriod('Sunset window ~18:15 WITA');
      }
    };
    updateBaliClock();
    const timer = window.setInterval(updateBaliClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const rateInfo = CURRENCY_RATES_TO_IDR[currency] ?? CURRENCY_RATES_TO_IDR.USD;
  const numericIdr = Math.max(0, Number(idrAmount.replace(/[^0-9.]/g, '')) || 0);
  const convertedForeign = numericIdr / rateInfo.rate;

  const handleForeignChange = (rawForeign: string) => {
    const val = Math.max(0, Number(rawForeign.replace(/[^0-9.]/g, '')) || 0);
    setIdrAmount(String(Math.round(val * rateInfo.rate)));
  };

  // 3. Trip Progress & Next Itinerary Stops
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

  const previewDay = itineraryDays[0] ?? null;
  const previewStops = useMemo(() => {
    if (!previewDay) return [];
    return previewDay.stops
      .slice(0, 3)
      .map((st) => ({ stop: st, spot: spotById.get(st.spotId) }))
      .filter((entry): entry is { stop: ItineraryDay['stops'][number]; spot: BaliSpot } =>
        Boolean(entry.spot),
      );
  }, [previewDay, spotById]);

  const handleQuickTranslate = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = quickSource.trim();
    if (!text) return;

    setQuickLoading(true);
    setQuickError(null);
    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          sourceLang: 'en',
          targetLang: quickTargetLang,
          tone: 'polite',
        }),
      });
      const data = (await res.json()) as TranslationResult & { error?: string };
      if (!res.ok) throw new Error(data.error || 'Could not translate phrase.');
      setQuickResult(data);
    } catch (err) {
      setQuickError(err instanceof Error ? err.message : 'Translation failed.');
    } finally {
      setQuickLoading(false);
    }
  };

  const handleQuickSpeak = async () => {
    if (!quickResult?.translatedText) return;
    setSpeaking(true);
    try {
      await speakWithGeminiOrFallback(quickResult.translatedText, quickTargetLang);
    } finally {
      setSpeaking(false);
    }
  };

  return (
    <section aria-label="Bali traveler command deck" className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Widget 1: Live Bali Weather & Surf Conditions (7 cols) */}
      <BaliWeatherSurfWidget onJumpToRegion={onJumpToRegion} />

      {/* Widget 2: Quick Phrase Translator (5 cols) */}
      <div className="lg:col-span-5 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E5A93B]">
              <Languages className="h-4 w-4" aria-hidden="true" />
              <span>Quick Bali Translator</span>
            </div>
            <div className="inline-flex p-0.5 bg-[#07110E] border border-[#1E372D] rounded-md">
              <button
                type="button"
                onClick={() => setQuickTargetLang('id')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                  quickTargetLang === 'id'
                    ? 'bg-[#173027] text-[#F3F5F2]'
                    : 'text-[#89A297] hover:text-[#F3F5F2]'
                }`}
              >
                Indonesian
              </button>
              <button
                type="button"
                onClick={() => setQuickTargetLang('ban')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                  quickTargetLang === 'ban'
                    ? 'bg-[#173027] text-[#F3F5F2]'
                    : 'text-[#89A297] hover:text-[#F3F5F2]'
                }`}
              >
                Balinese
              </button>
            </div>
          </div>

          <form onSubmit={handleQuickTranslate} className="mt-3.5 flex gap-2">
            <input
              type="text"
              value={quickSource}
              onChange={(e) => setQuickSource(e.target.value)}
              placeholder="e.g., How much to Uluwatu Temple?"
              aria-label="Quick English phrase to translate"
              className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!quickSource.trim() || quickLoading}
              className="px-4 py-2.5 text-xs font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-45 cursor-pointer"
            >
              {quickLoading ? '...' : 'Translate'}
            </button>
          </form>

          {quickError && (
            <p className="mt-3 text-xs text-[#FCA5A5]">{quickError}</p>
          )}

          {quickResult ? (
            <div className="mt-4 pt-3.5 border-t border-[#1A3128] space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <p className="font-display text-lg font-bold text-[#F3F5F2] leading-snug">
                  {quickResult.translatedText}
                </p>
                <button
                  type="button"
                  onClick={() => void handleQuickSpeak()}
                  disabled={speaking}
                  aria-label="Listen to translation"
                  className="p-2 rounded-lg bg-[#152B23] hover:bg-[#1E3B30] text-[#E5A93B] shrink-0 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              {quickResult.phoneticGuide && (
                <p className="font-mono text-xs text-[#6EE7B7]">
                  {quickResult.phoneticGuide}
                </p>
              )}
              {quickResult.culturalTip && (
                <p className="text-xs text-[#9BB2A7] line-clamp-2">
                  {quickResult.culturalTip}
                </p>
              )}
            </div>
          ) : (
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {['No spicy, please', 'Where is the surf beach?', 'Thank you very much'].map(
                (sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => setQuickSource(sample)}
                    className="px-2.5 py-1 text-[11px] text-[#A8BEB4] bg-[#13261F] hover:bg-[#1B352B] hover:text-[#F3F5F2] rounded-md transition-colors cursor-pointer"
                  >
                    “{sample}”
                  </button>
                ),
              )}
            </div>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-[#182E25] flex items-center justify-between text-xs">
          <span className="text-[#7F968B]">Voice input &amp; phrasebook in Studio</span>
          <button
            type="button"
            onClick={() => onNavigate('translator')}
            className="inline-flex items-center gap-1 font-semibold text-[#E5A93B] hover:text-[#F5C45E] cursor-pointer whitespace-nowrap"
          >
            <span>Full Studio</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Widget 3: Bali Currency Converter & Live WITA Timing (6 cols) */}
      <div className="lg:col-span-6 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E5A93B]">
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
              <span>IDR Currency &amp; Bali Time</span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#6EE7B7] tabular-nums">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{baliTimeLabel || 'WITA'}</span>
            </span>
          </div>

          <div className="mt-3.5 grid grid-cols-2 gap-2.5">
            <div>
              <label htmlFor="idr-input" className="block text-[11px] text-[#7F968B]">
                Indonesian Rupiah (IDR)
              </label>
              <input
                id="idr-input"
                type="number"
                min="0"
                step="10000"
                value={idrAmount}
                onChange={(e) => setIdrAmount(e.target.value)}
                className="mt-1 w-full px-3 py-2 font-mono text-sm tabular-nums bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="foreign-input" className="text-[11px] text-[#7F968B]">
                  Convert ({currency})
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  aria-label="Target currency"
                  className="text-[11px] font-mono bg-transparent text-[#E5A93B] focus:outline-none cursor-pointer"
                >
                  {Object.keys(CURRENCY_RATES_TO_IDR).map((code) => (
                    <option key={code} value={code} className="bg-[#0D1C17] text-[#F3F5F2]">
                      {code}
                    </option>
                  ))}
                </select>
              </div>
              <input
                id="foreign-input"
                type="number"
                min="0"
                step="1"
                value={Number.isFinite(convertedForeign) ? convertedForeign.toFixed(2) : '0.00'}
                onChange={(e) => handleForeignChange(e.target.value)}
                className="mt-1 w-full px-3 py-2 font-mono text-sm tabular-nums bg-[#07110E] border border-[#1E372D] rounded-lg text-[#E5A93B] focus:border-[#E5A93B] focus:outline-none"
              />
            </div>
          </div>

          {/* Quick Bali Cash Benchmarks */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {IDR_BENCHMARKS.map((b) => (
              <button
                key={b.idr}
                type="button"
                onClick={() => setIdrAmount(String(b.idr))}
                className="px-2.5 py-1 text-[11px] font-mono tabular-nums text-[#B5C4BC] bg-[#13261F] hover:bg-[#1B352B] hover:text-[#F3F5F2] rounded-md transition-colors cursor-pointer"
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#182E25] flex items-start gap-2 text-xs text-[#9BB2A7]">
          <Sun className="h-3.5 w-3.5 text-[#E5A93B] shrink-0 mt-0.5" aria-hidden="true" />
          <span className="leading-snug">{baliDayPeriod}</span>
        </div>
      </div>

      {/* Widget 4: Trip Progress & Itinerary Preview (6 cols) */}
      <div className="lg:col-span-6 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#6EE7B7]">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              <span>Your Bali Trip</span>
            </div>
            <span className="font-mono text-xs text-[#E5A93B] tabular-nums">
              {visitedCount}/{spots.length} visited
            </span>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#152B23]">
            <div
              className="h-full bg-gradient-to-r from-[#10B981] to-[#E5A93B] transition-all duration-300"
              style={{ width: `${Math.max(completionPct, visitedCount > 0 ? 4 : 0)}%` }}
            />
          </div>

          <p className="mt-2 text-[11px] text-[#7F968B] tabular-nums">
            {visitedRegionsCount} of 7 regions explored · {itineraryDays.length}{' '}
            {itineraryDays.length === 1 ? 'day' : 'days'} scheduled
          </p>

          {/* Upcoming itinerary preview */}
          <div className="mt-3.5 pt-3 border-t border-[#182E25] space-y-2">
            <p className="text-[11px] font-medium text-[#B5C4BC] truncate">
              {previewDay ? `Day 1 · ${previewDay.title}` : 'No days planned yet'}
            </p>
            {previewStops.length === 0 ? (
              <p className="text-xs text-[#7F968B]">
                Drag saved spots into custom days inside the Itinerary Planner.
              </p>
            ) : (
              previewStops.map(({ stop, spot }) => (
                <a
                  key={stop.instanceId}
                  href={getGoogleMapsSpotUrl(spot)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 text-xs text-[#D5E0DA] hover:text-[#E5A93B] transition-colors group"
                >
                  <span className="truncate flex items-center gap-1.5 min-w-0">
                    <span className="font-mono text-[10px] text-[#7F968B] tabular-nums shrink-0">
                      {stop.timeSlot || '--:--'}
                    </span>
                    <span className="truncate">{spot.name}</span>
                  </span>
                  <ExternalLink
                    className="h-3 w-3 shrink-0 text-[#668075] group-hover:text-[#E5A93B]"
                    aria-hidden="true"
                  />
                </a>
              ))
            )}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#182E25] flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => onNavigate('visited')}
            className="font-medium text-[#9BB2A7] hover:text-[#F3F5F2] cursor-pointer"
          >
            Visited Log
          </button>
          <button
            type="button"
            onClick={() => onNavigate('itinerary')}
            className="inline-flex items-center gap-1 font-semibold text-[#E5A93B] hover:text-[#F5C45E] cursor-pointer whitespace-nowrap"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Planner</span>
          </button>
        </div>
      </div>
    </section>
  );
}
