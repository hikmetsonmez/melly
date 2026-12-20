import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  Gauge,
  Globe,
  History,
  Luggage,
  Navigation,
  Plane,
  PlaneLanding,
  PlaneTakeoff,
  Radio,
  RefreshCw,
  Search,
  Ticket,
  Users,
} from 'lucide-react';
import {
  buildGreatCirclePoints,
  calculateFlightDistanceKm,
  getFlightAwareUrl,
  getFlightRadar24Url,
  TRIP_FLIGHTS,
  type FlightSegmentGroup,
  type TripFlightLeg,
} from '../data/tripFlights';
import { useLanguage } from '../i18n/LanguageContext';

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

type FlightPhase = 'completed' | 'in_flight' | 'boarding_soon' | 'upcoming';
type ViewMode = 'upcoming' | 'history';
type UpcomingFilter = 'all' | FlightSegmentGroup;

const RADAR_BOUNDS = {
  minLng: -4,
  maxLng: 126,
  minLat: -16,
  maxLat: 56,
  width: 920,
  height: 410,
};

function projectToRadar(lat: number, lng: number): { x: number; y: number } {
  const x =
    ((lng - RADAR_BOUNDS.minLng) / (RADAR_BOUNDS.maxLng - RADAR_BOUNDS.minLng)) *
    RADAR_BOUNDS.width;
  const y =
    ((RADAR_BOUNDS.maxLat - lat) / (RADAR_BOUNDS.maxLat - RADAR_BOUNDS.minLat)) *
    RADAR_BOUNDS.height;
  return { x, y };
}

function formatDurationMinutes(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h} sa ${String(m).padStart(2, '0')} dk`;
}

function computeFlightPhase(leg: TripFlightLeg, nowMs: number): {
  phase: FlightPhase;
  msToDeparture: number;
  msToArrival: number;
  progressPct: number;
} {
  const depMs = new Date(leg.departureIso).getTime();
  const arrMs = new Date(leg.arrivalIso).getTime();
  const msToDeparture = depMs - nowMs;
  const msToArrival = arrMs - nowMs;

  if (nowMs >= arrMs) {
    return { phase: 'completed', msToDeparture, msToArrival, progressPct: 100 };
  }
  if (nowMs >= depMs && nowMs < arrMs) {
    const pct = Math.max(2, Math.min(98, Math.round(((nowMs - depMs) / (arrMs - depMs)) * 100)));
    return { phase: 'in_flight', msToDeparture, msToArrival, progressPct: pct };
  }
  if (msToDeparture <= 6 * 60 * 60 * 1000) {
    return { phase: 'boarding_soon', msToDeparture, msToArrival, progressPct: 0 };
  }
  return { phase: 'upcoming', msToDeparture, msToArrival, progressPct: 0 };
}

function breakdownCountdown(ms: number) {
  const safe = Math.max(0, ms);
  const totalSeconds = Math.floor(safe / 1000);
  const totalHours = Math.floor(totalSeconds / 3600);
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { totalHours, days, hours, minutes, seconds };
}

function formatLocalClock(timeZone: string, date: Date): string {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return '--:--';
  }
}

const WORLD_CLOCKS = [
  { code: 'IST / SAW', iatas: ['IST', 'SAW'], city: 'İstanbul', timeZone: 'Europe/Istanbul' },
  { code: 'DOH', iatas: ['DOH'], city: 'Doha', timeZone: 'Asia/Qatar' },
  { code: 'CAN', iatas: ['CAN'], city: 'Guangzhou', timeZone: 'Asia/Shanghai' },
  { code: 'CGK / YIA', iatas: ['CGK', 'YIA'], city: 'Cakarta · Yogya', timeZone: 'Asia/Jakarta' },
  { code: 'DPS', iatas: ['DPS'], city: 'Bali', timeZone: 'Asia/Makassar' },
  { code: 'CGN', iatas: ['CGN'], city: 'Köln', timeZone: 'Europe/Berlin' },
];

export function FlightsTrackerSection() {
  const { lang } = useLanguage();
  const isTr = lang === 'tr';
  const isDe = lang === 'de';

  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [viewMode, setViewMode] = useState<ViewMode>('upcoming');
  const [upcomingFilter, setUpcomingFilter] = useState<UpcomingFilter>('all');
  const [liveByCallsign, setLiveByCallsign] = useState<Record<string, LiveFlightTelemetry>>({});
  const [loadingRadar, setLoadingRadar] = useState(false);
  const [lastRadarSync, setLastRadarSync] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Custom live callsign lookup
  const [customQuery, setCustomQuery] = useState('');
  const [customResult, setCustomResult] = useState<LiveFlightTelemetry | null>(null);
  const [customLoading, setCustomLoading] = useState(false);

  // Tick every second for real-time flight countdowns & airport clocks
  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Determine default active upcoming flight (in-flight first, else next upcoming)
  const initialSelectedId = useMemo(() => {
    const now = Date.now();
    const active = TRIP_FLIGHTS.find((leg) => {
      const { phase } = computeFlightPhase(leg, now);
      return phase !== 'completed';
    });
    return active?.id || TRIP_FLIGHTS[TRIP_FLIGHTS.length - 1].id;
  }, []);

  const [selectedFlightId, setSelectedFlightId] = useState<string>(initialSelectedId);

  // ICAO callsigns for active/upcoming flights (avoid polling already-completed legs unnecessarily)
  const upcomingIcaoCallsigns = useMemo(() => {
    const now = Date.now();
    const set = new Set<string>();
    TRIP_FLIGHTS.forEach((f) => {
      if (computeFlightPhase(f, now).phase !== 'completed') {
        f.icaoCallsigns.forEach((c) => set.add(c));
      }
    });
    return Array.from(set);
  }, []);

  const fetchLiveRadar = useCallback(async () => {
    if (upcomingIcaoCallsigns.length === 0) return;
    setLoadingRadar(true);
    try {
      const res = await fetch(
        `/api/flights/live?callsigns=${encodeURIComponent(upcomingIcaoCallsigns.join(','))}`,
        { cache: 'no-store' },
      );
      if (!res.ok) return;
      const data = (await res.json()) as {
        checkedAt?: string;
        flights?: Record<string, LiveFlightTelemetry>;
      };
      if (data.flights) {
        setLiveByCallsign(data.flights);
      }
      setLastRadarSync(data.checkedAt || new Date().toISOString());
    } catch {
      // Keep graceful scheduled radar view when upstream is momentarily unreachable
    } finally {
      setLoadingRadar(false);
    }
  }, [upcomingIcaoCallsigns]);

  useEffect(() => {
    void fetchLiveRadar();
    const timer = window.setInterval(() => {
      void fetchLiveRadar();
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [fetchLiveRadar]);

  const handleCustomLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customQuery.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleaned.length < 3) return;
    setCustomLoading(true);
    try {
      const res = await fetch(`/api/flights/live?callsigns=${encodeURIComponent(cleaned)}`, {
        cache: 'no-store',
      });
      if (res.ok) {
        const data = (await res.json()) as { flights?: Record<string, LiveFlightTelemetry> };
        const found = data.flights?.[cleaned] || null;
        setCustomResult(found);
      }
    } finally {
      setCustomLoading(false);
    }
  };

  const getTelemetryForFlight = (leg: TripFlightLeg): LiveFlightTelemetry | null => {
    for (const cs of leg.icaoCallsigns) {
      const t = liveByCallsign[cs];
      if (t?.live) return t;
    }
    return liveByCallsign[leg.icaoCallsigns[0]] || null;
  };

  const flightStates = useMemo(() => {
    return TRIP_FLIGHTS.map((leg) => {
      const timing = computeFlightPhase(leg, nowMs);
      const distanceKm = calculateFlightDistanceKm(
        leg.departure.lat,
        leg.departure.lng,
        leg.arrival.lat,
        leg.arrival.lng,
      );
      const telemetry = getTelemetryForFlight(leg);
      return { leg, ...timing, distanceKm, telemetry };
    });
  }, [nowMs, liveByCallsign]);

  const upcomingEntries = useMemo(
    () => flightStates.filter((s) => s.phase !== 'completed'),
    [flightStates],
  );

  const completedEntries = useMemo(
    () => flightStates.filter((s) => s.phase === 'completed'),
    [flightStates],
  );

  const nextUpcomingEntry = useMemo(() => {
    return (
      upcomingEntries.find((s) => s.phase === 'in_flight') ||
      upcomingEntries[0] ||
      null
    );
  }, [upcomingEntries]);

  const selectedEntry = useMemo(() => {
    const found = upcomingEntries.find((s) => s.leg.id === selectedFlightId);
    return found || upcomingEntries[0] || flightStates[0];
  }, [upcomingEntries, selectedFlightId, flightStates]);

  const selectedFlight = selectedEntry.leg;

  const liveAirborneCount = useMemo(
    () => upcomingEntries.filter((s) => s.telemetry?.live).length,
    [upcomingEntries],
  );

  const upcomingDistanceKm = useMemo(
    () => upcomingEntries.reduce((sum, s) => sum + s.distanceKm, 0),
    [upcomingEntries],
  );

  const upcomingFlightMinutes = useMemo(
    () => upcomingEntries.reduce((sum, s) => sum + s.leg.durationMinutes, 0),
    [upcomingEntries],
  );

  const completedDistanceKm = useMemo(
    () => completedEntries.reduce((sum, s) => sum + s.distanceKm, 0),
    [completedEntries],
  );

  const completedFlightMinutes = useMemo(
    () => completedEntries.reduce((sum, s) => sum + s.leg.durationMinutes, 0),
    [completedEntries],
  );

  const upcomingPnrs = useMemo(() => {
    const set = new Set<string>();
    upcomingEntries.forEach((e) => {
      e.leg.passengers.forEach((p) => set.add(p.pnr));
    });
    return Array.from(set);
  }, [upcomingEntries]);

  const availableUpcomingGroups = useMemo(() => {
    const order: FlightSegmentGroup[] = ['outbound', 'domestic', 'return'];
    return order.filter((g) => upcomingEntries.some((e) => e.leg.group === g));
  }, [upcomingEntries]);

  const filteredUpcomingEntries = useMemo(() => {
    if (upcomingFilter === 'all') return upcomingEntries;
    return upcomingEntries.filter((entry) => entry.leg.group === upcomingFilter);
  }, [upcomingEntries, upcomingFilter]);

  // Active airport clocks for upcoming flights only
  const upcomingWorldClocks = useMemo(() => {
    const iatas = new Set<string>();
    upcomingEntries.forEach((e) => {
      iatas.add(e.leg.departure.iata);
      iatas.add(e.leg.arrival.iata);
    });
    const matched = WORLD_CLOCKS.filter((wc) => wc.iatas.some((code) => iatas.has(code)));
    return matched.length > 0 ? matched : WORLD_CLOCKS;
  }, [upcomingEntries]);

  // Unique airport markers for the radar map (upcoming legs only)
  const radarAirports = useMemo(() => {
    const map = new Map<string, { iata: string; city: string; lat: number; lng: number }>();
    upcomingEntries.forEach(({ leg: f }) => {
      map.set(f.departure.iata, {
        iata: f.departure.iata,
        city: f.departure.city,
        lat: f.departure.lat,
        lng: f.departure.lng,
      });
      map.set(f.arrival.iata, {
        iata: f.arrival.iata,
        city: f.arrival.city,
        lat: f.arrival.lat,
        lng: f.arrival.lng,
      });
    });
    return Array.from(map.values());
  }, [upcomingEntries]);

  const handleCopy = (value: string, key: string) => {
    void navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
  };

  const nextCountdown = nextUpcomingEntry
    ? breakdownCountdown(
        nextUpcomingEntry.phase === 'in_flight'
          ? nextUpcomingEntry.msToArrival
          : nextUpcomingEntry.msToDeparture,
      )
    : { totalHours: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };

  const selectedCountdown = breakdownCountdown(
    selectedEntry.phase === 'in_flight'
      ? selectedEntry.msToArrival
      : selectedEntry.msToDeparture,
  );

  const nowDate = useMemo(() => new Date(nowMs), [nowMs]);

  const groupLabel = (g: FlightSegmentGroup) => {
    if (g === 'outbound') return isTr ? 'Gidiş' : isDe ? 'Hinflug' : 'Outbound';
    if (g === 'domestic') return isTr ? 'Endonezya İç Hat' : isDe ? 'Inlandsflug' : 'Domestic';
    return isTr ? 'Dönüş' : isDe ? 'Rückflug' : 'Return';
  };

  const phaseBadge = (phase: FlightPhase, liveNow: boolean, msToDep: number) => {
    if (liveNow) {
      return {
        text: isTr ? 'CANLI RADARDA · HAVADA' : isDe ? 'LIVE AM RADAR' : 'LIVE ON RADAR',
        cls: 'bg-[#10B981]/20 border-[#10B981]/60 text-[#6EE7B7]',
      };
    }
    if (phase === 'in_flight') {
      return {
        text: isTr ? 'UÇUŞTA' : isDe ? 'IN DER LUFT' : 'IN FLIGHT',
        cls: 'bg-[#10B981]/20 border-[#10B981]/60 text-[#6EE7B7]',
      };
    }
    if (phase === 'completed') {
      return {
        text: isTr ? 'TAMAMLANDI · İNDİ' : isDe ? 'GELANDET' : 'COMPLETED',
        cls: 'bg-[#152B23] border-[#26473B] text-[#8BA398]',
      };
    }
    const cd = breakdownCountdown(msToDep);
    if (phase === 'boarding_soon') {
      return {
        text: isTr
          ? `KALKIŞA ${cd.totalHours} SA ${cd.minutes} DK`
          : `DEPARTS IN ${cd.totalHours}H ${cd.minutes}M`,
        cls: 'bg-[#E5A93B]/20 border-[#E5A93B]/70 text-[#FDE68A]',
      };
    }
    return {
      text: isTr
        ? `${cd.totalHours} SAAT KALDI (${cd.days} GÜN)`
        : isDe
          ? `IN ${cd.totalHours} STD (${cd.days} T)`
          : `IN ${cd.totalHours} HOURS (${cd.days}D)`,
      cls: 'bg-[#173027] border-[#E5A93B]/45 text-[#E5A93B]',
    };
  };

  // Compute aircraft position on radar for the selected flight (real ADS-B if live, else midpoint preview when in_flight)
  const selectedArcPoints = useMemo(() => {
    return buildGreatCirclePoints(
      selectedFlight.departure.lat,
      selectedFlight.departure.lng,
      selectedFlight.arrival.lat,
      selectedFlight.arrival.lng,
      44,
    );
  }, [selectedFlight]);

  const selectedArcPathD = useMemo(() => {
    return selectedArcPoints
      .map((pt, i) => {
        const { x, y } = projectToRadar(pt.lat, pt.lng);
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  }, [selectedArcPoints]);

  const activePlaneMarker = useMemo(() => {
    if (selectedEntry.telemetry?.live && selectedEntry.telemetry.lat !== undefined && selectedEntry.telemetry.lng !== undefined) {
      const pos = projectToRadar(selectedEntry.telemetry.lat, selectedEntry.telemetry.lng);
      return {
        ...pos,
        heading: selectedEntry.telemetry.headingDeg ?? 90,
        isRealAdsb: true,
      };
    }
    if (selectedEntry.phase === 'in_flight') {
      const idx = Math.min(
        selectedArcPoints.length - 1,
        Math.max(1, Math.round((selectedEntry.progressPct / 100) * (selectedArcPoints.length - 1))),
      );
      const p1 = projectToRadar(selectedArcPoints[idx - 1].lat, selectedArcPoints[idx - 1].lng);
      const p2 = projectToRadar(selectedArcPoints[idx].lat, selectedArcPoints[idx].lng);
      const angle = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI + 90;
      return { x: p2.x, y: p2.y, heading: angle, isRealAdsb: false };
    }
    return null;
  }, [selectedEntry, selectedArcPoints]);

  return (
    <section className="space-y-7 pb-10">
      {/* SECTION MODE SWITCHER: GELECEK UÇUŞLAR vs GEÇMİŞ UÇUŞLAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[#1E372D] bg-[#0B1914] p-2">
        <div className="grid grid-cols-2 sm:inline-flex items-center gap-1.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setViewMode('upcoming')}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              viewMode === 'upcoming'
                ? 'bg-[#E5A93B] text-[#07110E]'
                : 'bg-[#08130F] text-[#9BB2A7] border border-[#1A3128] hover:text-[#F3F5F2]'
            }`}
          >
            <PlaneTakeoff className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isTr ? 'Gelecek Uçuşlar' : isDe ? 'Kommende Flüge' : 'Upcoming Flights'}</span>
            <span
              className={`px-1.5 py-0.5 rounded-md font-mono text-[11px] font-bold tabular-nums ${
                viewMode === 'upcoming'
                  ? 'bg-[#07110E]/15 text-[#07110E]'
                  : 'bg-[#142821] text-[#6EE7B7]'
              }`}
            >
              {upcomingEntries.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('history')}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              viewMode === 'history'
                ? 'bg-[#173027] text-[#F3F5F2] border border-[#E5A93B]/65'
                : 'bg-[#08130F] text-[#9BB2A7] border border-[#1A3128] hover:text-[#F3F5F2]'
            }`}
          >
            <History className="h-4 w-4 shrink-0 text-[#E5A93B]" aria-hidden="true" />
            <span>{isTr ? 'Geçmiş Uçuşlar' : isDe ? 'Vergangene Flüge' : 'Past Flights'}</span>
            <span className="px-1.5 py-0.5 rounded-md bg-[#142821] font-mono text-[11px] font-bold text-[#8BA398] tabular-nums">
              {completedEntries.length}
            </span>
          </button>
        </div>

        <p className="px-2 text-[11px] text-[#7F968B]">
          {viewMode === 'upcoming'
            ? isTr
              ? 'Yalnızca yaklaşan ve aktif uçuşlar gösterilir; tamamlananlar otomatik olarak Geçmiş Uçuşlar bölümüne aktarılır.'
              : 'Showing upcoming and active flights only; completed legs move automatically to Past Flights.'
            : isTr
              ? 'İnişi tamamlanmış tüm geçmiş uçuş kayıtları ve bilet detayları burada toplanır.'
              : 'All completed flights and archived ticket details are collected here.'}
        </p>
      </div>

      {viewMode === 'upcoming' ? (
        upcomingEntries.length === 0 ? (
          <div className="rounded-3xl border border-[#1E372D] bg-[#0B1914] p-8 sm:p-10 text-center space-y-4">
            <div className="mx-auto h-12 w-12 rounded-2xl bg-[#152B23] border border-[#244236] flex items-center justify-center text-[#6EE7B7]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#F3F5F2]">
                {isTr ? 'Tüm Planlı Uçuşlarınız Tamamlandı' : 'All Scheduled Flights Completed'}
              </h2>
              <p className="mt-1.5 text-sm text-[#8BA398]">
                {isTr
                  ? 'Aktif veya yaklaşan uçuş bulunmuyor. Tamamlanan tüm uçuş kayıtlarına Geçmiş Uçuşlar bölümünden ulaşabilirsiniz.'
                  : 'There are no upcoming flights left. You can review all completed legs in Past Flights.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setViewMode('history')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] text-xs font-bold transition-colors cursor-pointer"
            >
              <History className="h-4 w-4" aria-hidden="true" />
              <span>
                {isTr
                  ? `Geçmiş Uçuşları Aç (${completedEntries.length})`
                  : `Open Past Flights (${completedEntries.length})`}
              </span>
            </button>
          </div>
        ) : (
          <>
            {/* HERO FLIGHT COMMAND DECK (UPCOMING ONLY) */}
            <header className="relative overflow-hidden rounded-3xl border border-[#1E372D] bg-[#0B1914] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#38BDF8]/10 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#E5A93B]/10 blur-3xl"
              />

              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5A93B]">
                      <Plane className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {isTr
                          ? 'GELECEK UÇUŞLAR · CANLI RADAR & BİLETLER'
                          : isDe
                            ? 'KOMMENDE FLÜGE · LIVE-RADAR & TICKETS'
                            : 'UPCOMING FLIGHTS · LIVE RADAR & TICKETS'}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#6EE7B7]">
                      <Radio className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
                      <span>ADS-B Radar</span>
                    </span>
                  </div>

                  <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F5F2]">
                    {isTr
                      ? 'Gelecek Uçuşlar Kontrol Merkezi'
                      : isDe
                        ? 'Kommende Flüge Kontrollzentrum'
                        : 'Upcoming Flights Command Center'}
                  </h1>
                  <p className="mt-2 text-xs sm:text-sm text-[#9BB2A7] leading-relaxed">
                    {isTr
                      ? `Hikmet & Melike için sıradaki ${upcomingEntries.length} gelecek uçuşun canlı geri sayım saatleri, ADS-B radar takibi, PNR / e-bilet kodları ve bagaj hakları.`
                      : `Live countdowns, ADS-B radar telemetry, PNR & e-ticket codes, and baggage rules for the next ${upcomingEntries.length} upcoming flights.`}
                  </p>
                </div>

                {/* LIVE NEXT-FLIGHT COUNTDOWN BOX */}
                {nextUpcomingEntry && (
                  <div className="rounded-2xl border border-[#E5A93B]/45 bg-[#08130F] p-4 sm:p-5 min-w-[290px] shrink-0">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#E5A93B]">
                        {nextUpcomingEntry.phase === 'in_flight'
                          ? isTr
                            ? 'ŞU AN HAVADA · İNİŞE KALAN'
                            : 'IN FLIGHT · ARRIVAL IN'
                          : isTr
                            ? 'SIRADAKİ UÇUŞA KALAN SÜRE'
                            : 'NEXT FLIGHT COUNTDOWN'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedFlightId(nextUpcomingEntry.leg.id)}
                        className="font-mono text-xs font-bold text-[#6EE7B7] hover:underline cursor-pointer"
                      >
                        {nextUpcomingEntry.leg.flightCode} · {nextUpcomingEntry.leg.departure.iata}→
                        {nextUpcomingEntry.leg.arrival.iata}
                      </button>
                    </div>

                    <div className="mt-3 grid grid-cols-4 gap-2 text-center font-mono tabular-nums">
                      {[
                        { val: nextCountdown.days, lbl: isTr ? 'GÜN' : 'DAY' },
                        { val: nextCountdown.hours, lbl: isTr ? 'SAAT' : 'HRS' },
                        { val: nextCountdown.minutes, lbl: isTr ? 'DK' : 'MIN' },
                        { val: nextCountdown.seconds, lbl: isTr ? 'SN' : 'SEC' },
                      ].map((box) => (
                        <div
                          key={box.lbl}
                          className="rounded-xl border border-[#1E372D] bg-[#0E201A] py-2 px-1"
                        >
                          <p className="text-xl font-bold text-[#F3F5F2]">
                            {String(box.val).padStart(2, '0')}
                          </p>
                          <p className="text-[9px] font-semibold text-[#7F968B] mt-0.5">{box.lbl}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center justify-between text-[11px] font-mono tabular-nums">
                      <span className="text-[#E5A93B] font-bold">
                        ≈ {nextCountdown.totalHours} sa {nextCountdown.minutes} dk{' '}
                        {isTr ? 'kaldı' : 'left'}
                      </span>
                      <span className="text-[#8BA398]">
                        {nextUpcomingEntry.leg.departureDateDisplay} ·{' '}
                        {nextUpcomingEntry.leg.departureDisplay}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* 4 EXECUTIVE AVIATION KPI CARDS (UPCOMING ONLY) */}
              <div className="relative mt-6 pt-6 border-t border-[#1A3128] grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                <div className="rounded-2xl border border-[#1E372D] bg-[#08130F] p-4">
                  <div className="flex items-center justify-between text-xs text-[#8BA398]">
                    <span>{isTr ? 'Gelecek Uçuşlar' : 'Upcoming Flights'}</span>
                    <PlaneTakeoff className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
                  </div>
                  <p className="mt-2 font-mono text-2xl font-bold text-[#F3F5F2] tabular-nums">
                    {upcomingEntries.length}
                    <span className="ml-1.5 text-xs font-normal text-[#6EE7B7]">
                      {isTr ? 'planlı uçuş' : 'scheduled'}
                    </span>
                  </p>
                  <p className="mt-1 text-[11px] font-mono text-[#7F968B] truncate">
                    {upcomingEntries.map((e) => e.leg.flightCode).join(' · ')}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#1E372D] bg-[#08130F] p-4">
                  <div className="flex items-center justify-between text-xs text-[#8BA398]">
                    <span>{isTr ? 'Kalan Mesafe & Süre' : 'Remaining Distance & Air Time'}</span>
                    <Compass className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                  </div>
                  <p className="mt-2 font-mono text-2xl font-bold text-[#F3F5F2] tabular-nums">
                    {upcomingDistanceKm.toLocaleString('de-DE')} km
                  </p>
                  <p className="mt-1 text-[11px] font-mono text-[#8BA398] tabular-nums">
                    {formatDurationMinutes(upcomingFlightMinutes)} {isTr ? 'havada süre' : 'in-air'}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#1E372D] bg-[#08130F] p-4">
                  <div className="flex items-center justify-between text-xs text-[#8BA398]">
                    <span>{isTr ? 'Canlı ADS-B Radar' : 'Live ADS-B Radar'}</span>
                    <button
                      type="button"
                      onClick={() => void fetchLiveRadar()}
                      disabled={loadingRadar}
                      title={isTr ? 'Canlı radarı yenile' : 'Refresh live radar'}
                      className="text-[#6EE7B7] hover:text-[#E5A93B] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw
                        className={`h-4 w-4 ${loadingRadar ? 'animate-spin' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  <p className="mt-2 font-mono text-2xl font-bold text-[#F3F5F2] tabular-nums">
                    {liveAirborneCount}
                    <span className="ml-1.5 text-xs font-normal text-[#8BA398]">
                      {isTr ? 'uçuş şu an havada' : 'airborne right now'}
                    </span>
                  </p>
                  <p className="mt-1 text-[11px] text-[#6EE7B7] font-mono tabular-nums">
                    {lastRadarSync
                      ? `${isTr ? 'Son tarama' : 'Last scan'}: ${formatLocalClock('Europe/Istanbul', new Date(lastRadarSync))}`
                      : isTr
                        ? 'Taranıyor...'
                        : 'Scanning...'}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#1E372D] bg-[#08130F] p-4">
                  <div className="flex items-center justify-between text-xs text-[#8BA398]">
                    <span>{isTr ? 'Aktif PNR Kodları' : 'Active PNRs'}</span>
                    <Users className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                  </div>
                  <p className="mt-2 font-display text-base font-bold text-[#F3F5F2] truncate">
                    Hikmet & Melike
                  </p>
                  <p className="mt-1.5 text-[11px] font-mono text-[#E5A93B] truncate">
                    {upcomingPnrs.join(' · ')}
                  </p>
                </div>
              </div>
            </header>

            {/* LIVE WORLD AIRPORT CLOCKS STRIP (UPCOMING AIRPORTS) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {upcomingWorldClocks.map((wc) => (
                <div
                  key={wc.code}
                  className="rounded-2xl border border-[#1E372D] bg-[#0B1914] px-3.5 py-2.5 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold text-[#E5A93B]">{wc.code}</p>
                    <p className="text-[11px] text-[#8BA398] truncate">{wc.city}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#F3F5F2] tabular-nums shrink-0">
                    {formatLocalClock(wc.timeZone, nowDate)}
                  </span>
                </div>
              ))}
            </div>

      {/* LIVE RADAR MAP + ACTIVE FLIGHT TELEMETRY INSPECTOR */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* LEFT (8 cols): Interactive Great-Circle Aviation Radar Map */}
        <div className="lg:col-span-8 rounded-3xl border border-[#1E372D] bg-[#091612] overflow-hidden flex flex-col">
          {/* Radar Top Bar */}
          <div className="px-5 py-3.5 border-b border-[#1A3128] bg-[#0C1D17] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#10B981] animate-pulse" />
              <span className="font-mono text-xs font-bold text-[#F3F5F2]">
                {selectedFlight.flightCode}
              </span>
              <span className="text-xs text-[#8BA398]">·</span>
              <span className="text-xs font-semibold text-[#C8D6CF]">
                {selectedFlight.departure.city} ({selectedFlight.departure.iata}) →{' '}
                {selectedFlight.arrival.city} ({selectedFlight.arrival.iata})
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={getFlightRadar24Url(selectedFlight.flightCode)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#152B23] hover:bg-[#1E3B30] border border-[#26473B] text-[11px] font-semibold text-[#E5A93B] transition-colors"
              >
                <span>Flightradar24</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={getFlightAwareUrl(selectedFlight.icaoCallsigns[0])}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#152B23] hover:bg-[#1E3B30] border border-[#26473B] text-[11px] font-semibold text-[#6EE7B7] transition-colors"
              >
                <span>FlightAware</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => void fetchLiveRadar()}
                disabled={loadingRadar}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#08130F] hover:border-[#E5A93B]/60 border border-[#223F33] text-[11px] font-semibold text-[#D5E0DA] transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-3 w-3 ${loadingRadar ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>{isTr ? 'Radarı Tara' : 'Scan Radar'}</span>
              </button>
            </div>
          </div>

          {/* Flight Selector Pill Strip Above Map (Upcoming Only) */}
          <div className="px-4 py-2.5 border-b border-[#152921] bg-[#08130F] flex items-center gap-1.5 overflow-x-auto">
            {upcomingEntries.map((entry) => {
              const active = entry.leg.id === selectedFlight.id;
              const isLive = Boolean(entry.telemetry?.live);
              return (
                <button
                  key={entry.leg.id}
                  type="button"
                  onClick={() => setSelectedFlightId(entry.leg.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#E5A93B] text-[#07110E] border-[#E5A93B]'
                      : 'bg-[#0D1C17] text-[#C8D6CF] border-[#1E372D] hover:border-[#E5A93B]/50'
                  }`}
                >
                  {isLive && (
                    <span
                      className={`h-2 w-2 rounded-full ${active ? 'bg-[#07110E]' : 'bg-[#10B981] animate-pulse'}`}
                    />
                  )}
                  <span>{entry.leg.flightCode}</span>
                  <span className={`text-[10px] font-sans ${active ? 'text-[#07110E]/80' : 'text-[#7F968B]'}`}>
                    {entry.leg.departure.iata}→{entry.leg.arrival.iata}
                  </span>
                </button>
              );
            })}
          </div>

          {/* SVG Great-Circle Aviation Radar Canvas */}
          <div className="relative flex-1 bg-[#06100C] p-3 sm:p-4">
            <svg
              viewBox={`0 0 ${RADAR_BOUNDS.width} ${RADAR_BOUNDS.height}`}
              className="w-full h-auto block rounded-2xl border border-[#162C23] bg-[#050E0B]"
              role="img"
              aria-label={`${selectedFlight.flightCode} canlı uçuş rotası haritası`}
            >
              <defs>
                <radialGradient id="radarGlow" cx="50%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.10" />
                  <stop offset="100%" stopColor="#050E0B" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="activeRouteGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6EE7B7" />
                  <stop offset="50%" stopColor="#E5A93B" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
              </defs>

              <rect
                x="0"
                y="0"
                width={RADAR_BOUNDS.width}
                height={RADAR_BOUNDS.height}
                fill="url(#radarGlow)"
              />

              {/* Latitude / Longitude Graticule */}
              {[0, 15, 30, 45].map((lat) => {
                const { y } = projectToRadar(lat, 0);
                return (
                  <g key={`lat-${lat}`}>
                    <line
                      x1="0"
                      y1={y}
                      x2={RADAR_BOUNDS.width}
                      y2={y}
                      stroke="#11271F"
                      strokeWidth="1"
                      strokeDasharray={lat === 0 ? '4 4' : undefined}
                    />
                    <text x="10" y={y - 4} fill="#36594B" fontSize="9" fontFamily="monospace">
                      {lat === 0 ? 'EQ 0°' : `${lat}°N`}
                    </text>
                  </g>
                );
              })}
              {[10, 30, 50, 70, 90, 110].map((lng) => {
                const { x } = projectToRadar(0, lng);
                return (
                  <g key={`lng-${lng}`}>
                    <line
                      x1={x}
                      y1="0"
                      x2={x}
                      y2={RADAR_BOUNDS.height}
                      stroke="#11271F"
                      strokeWidth="1"
                    />
                    <text
                      x={x + 4}
                      y={RADAR_BOUNDS.height - 8}
                      fill="#36594B"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {lng}°E
                    </text>
                  </g>
                );
              })}

              {/* Subtle Stylized Continental Corridor Polygons (Europe -> Middle East -> Asia -> Indonesia) */}
              <g fill="#0D2019" stroke="#18362B" strokeWidth="1">
                {/* Europe & Anatolia */}
                <path d="M 35 28 L 195 22 L 265 55 L 250 112 L 188 122 L 125 98 L 62 92 Z" />
                {/* Arabian Peninsula & Middle East */}
                <path d="M 275 112 L 375 104 L 448 165 L 405 235 L 330 220 L 290 165 Z" />
                {/* South & East Asia */}
                <path d="M 435 88 L 680 62 L 855 95 L 875 182 L 775 235 L 670 218 L 575 255 L 495 192 Z" />
                {/* Sumatra / Java / Bali Archipelago */}
                <path d="M 712 292 L 772 342 L 828 362 L 882 365 L 880 377 L 818 375 L 758 355 L 700 304 Z" />
                {/* Borneo */}
                <path d="M 800 280 L 860 272 L 872 325 L 820 335 L 795 312 Z" />
              </g>

              {/* Upcoming Trip Route Great-Circle Arcs (dimmed background context) */}
              {upcomingEntries.map(({ leg }) => {
                if (leg.id === selectedFlight.id) return null;
                const pts = buildGreatCirclePoints(
                  leg.departure.lat,
                  leg.departure.lng,
                  leg.arrival.lat,
                  leg.arrival.lng,
                  28,
                );
                const d = pts
                  .map((pt, i) => {
                    const { x, y } = projectToRadar(pt.lat, pt.lng);
                    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                  })
                  .join(' ');
                return (
                  <path
                    key={`bg-${leg.id}`}
                    d={d}
                    fill="none"
                    stroke="#214638"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    className="cursor-pointer hover:stroke-[#6EE7B7]"
                    onClick={() => setSelectedFlightId(leg.id)}
                  />
                );
              })}

              {/* Highlighted Selected Flight Great-Circle Trajectory */}
              <path
                d={selectedArcPathD}
                fill="none"
                stroke="url(#activeRouteGrad)"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Airport Hub Nodes */}
              {radarAirports.map((ap) => {
                const { x, y } = projectToRadar(ap.lat, ap.lng);
                const isDep = ap.iata === selectedFlight.departure.iata;
                const isArr = ap.iata === selectedFlight.arrival.iata;
                const active = isDep || isArr;
                return (
                  <g key={ap.iata}>
                    {active && (
                      <circle
                        cx={x}
                        cy={y}
                        r="11"
                        fill={isDep ? '#6EE7B7' : '#E5A93B'}
                        fillOpacity="0.18"
                      />
                    )}
                    <circle
                      cx={x}
                      cy={y}
                      r={active ? 5 : 3.2}
                      fill={isDep ? '#6EE7B7' : isArr ? '#E5A93B' : '#4E7A68'}
                      stroke="#050E0B"
                      strokeWidth="1.5"
                    />
                    <text
                      x={x}
                      y={y - (active ? 13 : 8)}
                      textAnchor="middle"
                      fill={active ? '#F3F5F2' : '#7F968B'}
                      fontSize={active ? '11' : '9.5'}
                      fontWeight={active ? '700' : '600'}
                      fontFamily="monospace"
                    >
                      {ap.iata}
                    </text>
                  </g>
                );
              })}

              {/* Live ADS-B or In-Flight Aircraft Marker */}
              {activePlaneMarker && (
                <g transform={`translate(${activePlaneMarker.x}, ${activePlaneMarker.y})`}>
                  <circle
                    r="16"
                    fill={activePlaneMarker.isRealAdsb ? '#10B981' : '#E5A93B'}
                    fillOpacity="0.20"
                  />
                  <circle
                    r="9"
                    fill={activePlaneMarker.isRealAdsb ? '#10B981' : '#E5A93B'}
                    fillOpacity="0.35"
                  />
                  <g transform={`rotate(${activePlaneMarker.heading})`}>
                    <path
                      d="M 0 -8 L 2.2 -2 L 8 1 L 8 3 L 2.2 1.8 L 2 6 L 4.5 7.5 L 4.5 9 L 0 7.8 L -4.5 9 L -4.5 7.5 L -2 6 L -2.2 1.8 L -8 3 L -8 1 L -2.2 -2 Z"
                      fill="#F3F5F2"
                      stroke="#050E0B"
                      strokeWidth="0.6"
                    />
                  </g>
                </g>
              )}
            </svg>

            {/* Bottom Radar Legend & Custom Callsign Lookup */}
            <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-[#8BA398]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#6EE7B7]" />
                  <span>
                    {selectedFlight.departure.iata} ({selectedFlight.departure.tzLabel})
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E5A93B]" />
                  <span>
                    {selectedFlight.arrival.iata} ({selectedFlight.arrival.tzLabel})
                  </span>
                </span>
                <span className="text-[#C8D6CF]">
                  {selectedEntry.distanceKm.toLocaleString('de-DE')} km ·{' '}
                  {formatDurationMinutes(selectedFlight.durationMinutes)}
                </span>
              </div>

              {/* Quick Custom ICAO/Callsign Live Radar Lookup */}
              <form onSubmit={handleCustomLookup} className="flex items-center gap-1.5">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#668075]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={customQuery}
                    onChange={(e) => setCustomQuery(e.target.value)}
                    placeholder={isTr ? 'Canlı ICAO ara (örn: QTR957)' : 'Search ICAO (e.g. QTR957)'}
                    maxLength={8}
                    className="w-48 pl-8 pr-2.5 py-1.5 rounded-xl border border-[#203C31] bg-[#08130F] text-xs font-mono text-[#F3F5F2] placeholder:text-[#5C786C] focus:border-[#E5A93B] focus:outline-none uppercase"
                  />
                </div>
                <button
                  type="submit"
                  disabled={customLoading}
                  className="px-3 py-1.5 rounded-xl bg-[#152B23] hover:bg-[#1E3B30] border border-[#26473B] text-[11px] font-semibold text-[#6EE7B7] cursor-pointer disabled:opacity-50"
                >
                  {customLoading ? '...' : isTr ? 'Sorgula' : 'Ping'}
                </button>
              </form>
            </div>

            {customResult && (
              <div className="mt-2.5 rounded-xl border border-[#1E372D] bg-[#0A1813] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      customResult.live ? 'bg-[#10B981] animate-pulse' : 'bg-[#7F968B]'
                    }`}
                  />
                  <span className="font-bold text-[#F3F5F2]">{customResult.callsign}</span>
                  {customResult.live ? (
                    <span className="text-[#6EE7B7]">
                      {customResult.aircraftType || 'AIRCRAFT'} ({customResult.registration || '—'}) ·{' '}
                      {customResult.altitudeFt?.toLocaleString('de-DE')} ft ·{' '}
                      {customResult.speedKmh} km/h · {customResult.lat?.toFixed(2)}°,{' '}
                      {customResult.lng?.toFixed(2)}°
                    </span>
                  ) : (
                    <span className="text-[#8BA398]">
                      {isTr
                        ? 'Bu çağrı kodu şu anda canlı ADS-B radarında havada görünmüyor.'
                        : 'Callsign is not currently airborne on live ADS-B radar.'}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setCustomResult(null)}
                  className="text-[11px] text-[#7F968B] hover:text-[#F3F5F2] cursor-pointer"
                >
                  ×
                </button>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT (4 cols): Selected Flight Live Telemetry & Boarding Pass Inspector */}
        <aside className="lg:col-span-4 rounded-3xl border border-[#1E372D] bg-[#0D1C17] p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            {/* Header & Status */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8BA398]">
                  {selectedFlight.airline}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <h2 className="font-mono text-2xl font-bold text-[#F3F5F2]">
                    {selectedFlight.flightCode}
                  </h2>
                  <span className="px-2 py-0.5 rounded-md bg-[#08130F] border border-[#1E372D] font-mono text-[10px] text-[#8BA398]">
                    ICAO: {selectedFlight.icaoCallsigns[0]}
                  </span>
                </div>
              </div>

              {(() => {
                const badge = phaseBadge(
                  selectedEntry.phase,
                  Boolean(selectedEntry.telemetry?.live),
                  selectedEntry.msToDeparture,
                );
                return (
                  <span
                    className={`px-2.5 py-1 rounded-lg border text-[10px] font-mono font-bold whitespace-nowrap ${badge.cls}`}
                  >
                    {badge.text}
                  </span>
                );
              })()}
            </div>

            {/* Route Big Display */}
            <div className="rounded-2xl border border-[#1A3128] bg-[#08130F] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-2xl font-bold text-[#6EE7B7]">
                    {selectedFlight.departure.iata}
                  </p>
                  <p className="text-xs font-semibold text-[#F3F5F2]">
                    {selectedFlight.departureDisplay}
                  </p>
                  <p className="text-[11px] text-[#7F968B]">
                    {selectedFlight.departure.city}
                    {selectedFlight.departure.terminal
                      ? ` · ${selectedFlight.departure.terminal}`
                      : ''}
                  </p>
                </div>

                <div className="flex flex-col items-center px-2 text-center">
                  <span className="font-mono text-[10px] text-[#E5A93B] tabular-nums">
                    {formatDurationMinutes(selectedFlight.durationMinutes)}
                  </span>
                  <div className="my-1 flex items-center gap-1 text-[#3D6354]">
                    <span className="h-[1px] w-6 bg-[#2A4C3E]" />
                    <Plane className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                    <span className="h-[1px] w-6 bg-[#2A4C3E]" />
                  </div>
                  <span className="font-mono text-[10px] text-[#7F968B] tabular-nums">
                    {selectedEntry.distanceKm.toLocaleString('de-DE')} km
                  </span>
                </div>

                <div className="text-right">
                  <p className="font-mono text-2xl font-bold text-[#E5A93B]">
                    {selectedFlight.arrival.iata}
                  </p>
                  <p className="text-xs font-semibold text-[#F3F5F2]">
                    {selectedFlight.arrivalDisplay}
                  </p>
                  <p className="text-[11px] text-[#7F968B]">
                    {selectedFlight.arrival.city}
                    {selectedFlight.arrival.terminal
                      ? ` · ${selectedFlight.arrival.terminal}`
                      : ''}
                  </p>
                </div>
              </div>

              {/* Exact Selected Flight Countdown */}
              <div className="pt-3 border-t border-[#152921] flex items-center justify-between text-xs font-mono tabular-nums">
                <span className="text-[#8BA398]">{selectedFlight.departureDateDisplay}</span>
                {selectedEntry.phase === 'completed' ? (
                  <span className="text-[#8BA398] font-semibold">
                    {isTr ? 'Uçuş tamamlandı' : 'Completed'}
                  </span>
                ) : (
                  <span className="text-[#E5A93B] font-bold">
                    {selectedCountdown.totalHours} sa {selectedCountdown.minutes} dk{' '}
                    {selectedCountdown.seconds} sn
                  </span>
                )}
              </div>
            </div>

            {/* Live ADS-B Telemetry Box */}
            <div className="rounded-2xl border border-[#1A3128] bg-[#08130F] p-4 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.1em]">
                <span className="inline-flex items-center gap-1.5 text-[#9BB2A7]">
                  <Gauge className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>{isTr ? 'Canlı Uçak Telemetrisi' : 'Live Aircraft Telemetry'}</span>
                </span>
                <span
                  className={
                    selectedEntry.telemetry?.live ? 'text-[#6EE7B7]' : 'text-[#7F968B]'
                  }
                >
                  {selectedEntry.telemetry?.live ? 'ADS-B LIVE' : 'STANDBY'}
                </span>
              </div>

              {selectedEntry.telemetry?.live ? (
                <div className="grid grid-cols-2 gap-2 font-mono text-xs tabular-nums">
                  <div className="rounded-xl bg-[#0D1C17] border border-[#1E372D] p-2.5">
                    <span className="block text-[10px] text-[#7F968B]">İrtifa</span>
                    <span className="font-bold text-[#F3F5F2]">
                      {selectedEntry.telemetry.altitudeFt?.toLocaleString('de-DE') ?? '—'} ft
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#0D1C17] border border-[#1E372D] p-2.5">
                    <span className="block text-[10px] text-[#7F968B]">Yer Hızı</span>
                    <span className="font-bold text-[#6EE7B7]">
                      {selectedEntry.telemetry.speedKmh ?? '—'} km/h
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#0D1C17] border border-[#1E372D] p-2.5">
                    <span className="block text-[10px] text-[#7F968B]">Uçak / Tescil</span>
                    <span className="font-bold text-[#E5A93B]">
                      {selectedEntry.telemetry.aircraftType || '—'}{' '}
                      {selectedEntry.telemetry.registration
                        ? `(${selectedEntry.telemetry.registration})`
                        : ''}
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#0D1C17] border border-[#1E372D] p-2.5">
                    <span className="block text-[10px] text-[#7F968B]">Konum / Yön</span>
                    <span className="font-bold text-[#F3F5F2]">
                      {selectedEntry.telemetry.lat?.toFixed(2)}°,{' '}
                      {selectedEntry.telemetry.lng?.toFixed(2)}° ({selectedEntry.telemetry.headingDeg ?? 0}°)
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-[#8BA398] space-y-1.5 leading-relaxed">
                  <p>
                    {isTr
                      ? `${selectedFlight.flightCode} (${selectedFlight.icaoCallsigns[0]}) şu anda canlı ADS-B radarında havada değil. Uçuş saatinde uçak kalktığında irtifa, hız ve konum otomatik güncellenir.`
                      : `${selectedFlight.flightCode} is currently not airborne on ADS-B. Live altitude, speed, and coordinates appear automatically once airborne.`}
                  </p>
                  <p className="font-mono text-[11px] text-[#C8D6CF]">
                    {isTr ? 'Tipik Uçak:' : 'Typical Aircraft:'} {selectedFlight.aircraftTypical}
                  </p>
                </div>
              )}
            </div>

            {/* PNR & Quick Baggage Summary */}
            <div className="rounded-2xl border border-[#1A3128] bg-[#08130F] p-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#8BA398] inline-flex items-center gap-1.5">
                  <Ticket className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                  <span>PNR Kodu</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(selectedFlight.primaryPnr, `side-${selectedFlight.id}`)}
                  className="inline-flex items-center gap-1.5 font-mono font-bold text-[#E5A93B] hover:text-[#F5C45E] cursor-pointer"
                >
                  <span>{selectedFlight.primaryPnr}</span>
                  {copiedKey === `side-${selectedFlight.id}` ? (
                    <Check className="h-3.5 w-3.5 text-[#6EE7B7]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#8BA398] inline-flex items-center gap-1.5">
                  <Luggage className="h-3.5 w-3.5 text-[#6EE7B7]" aria-hidden="true" />
                  <span>Uçak Altı Bagaj</span>
                </span>
                <span className="font-medium text-[#F3F5F2] text-right">
                  {selectedFlight.baggage.checked}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#8BA398] inline-flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>Kabin Bagajı</span>
                </span>
                <span className="font-medium text-[#F3F5F2] text-right">
                  {selectedFlight.baggage.carryOn}
                </span>
              </div>
            </div>
          </div>

          {selectedFlight.documentUrl && (
            <div className="flex flex-wrap gap-2">
              <a
                href={selectedFlight.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] text-xs font-bold transition-colors"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{selectedFlight.documentLabel || 'E-Bilet Belgesi'}</span>
              </a>
              {selectedFlight.receiptUrl && (
                <a
                  href={selectedFlight.receiptUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl border border-[#244236] bg-[#10221C] hover:bg-[#173027] text-xs font-semibold text-[#D5E0DA] transition-colors"
                >
                  <span>Makbuz</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </aside>
      </div>

      {/* UPCOMING FLIGHTS — DETAILED TIMELINE & GENERAL INFORMATION CARDS */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F3F5F2]">
              {isTr
                ? 'Gelecek Uçuş Kodları & Genel Bilet Bilgileri'
                : isDe
                  ? 'Kommende Flugnummern & Ticketdetails'
                  : 'Upcoming Flight Codes & Ticket Details'}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-[#8BA398]">
              {isTr
                ? 'Sadece önünüzdeki uçuşların kalan saatleri, PNR & e-bilet kodları, bagaj hakları ve aktarma uyarıları.'
                : 'Countdown hours, PNR & e-ticket codes, baggage rules, and transfer alerts for your upcoming flights.'}
            </p>
          </div>

          {/* Upcoming Filter Chips Only */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                {
                  id: 'all',
                  label: `${isTr ? 'Tümü' : 'All'} (${upcomingEntries.length})`,
                },
                ...availableUpcomingGroups.map((group) => ({
                  id: group,
                  label: `${groupLabel(group)} (${upcomingEntries.filter((e) => e.leg.group === group).length})`,
                })),
              ] as Array<{ id: UpcomingFilter; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setUpcomingFilter(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  upcomingFilter === tab.id
                    ? 'bg-[#173027] text-[#E5A93B] border-[#E5A93B]/65'
                    : 'bg-[#0B1914] text-[#8BA398] border-[#1E372D] hover:text-[#F3F5F2]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredUpcomingEntries.map((entry) => {
            const { leg, phase, msToDeparture, msToArrival, distanceKm, telemetry } = entry;
            const isSelected = leg.id === selectedFlight.id;
            const isLive = Boolean(telemetry?.live);
            const badge = phaseBadge(phase, isLive, msToDeparture);
            const cd = breakdownCountdown(phase === 'in_flight' ? msToArrival : msToDeparture);

            return (
              <div key={leg.id} className="space-y-2.5">
                <article
                  className={`rounded-3xl border transition-all overflow-hidden ${
                    isSelected
                      ? 'border-[#E5A93B]/75 bg-[#0F221C]'
                      : 'border-[#1E372D] bg-[#0B1914] hover:border-[#2C4E40]'
                  }`}
                >
                  {/* Top Strip: Flight Code + Airline + Phase + Remaining Hours */}
                  <div className="px-5 py-3.5 border-b border-[#182E25] bg-[#0D1E18] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="h-7 w-7 rounded-lg bg-[#152B23] border border-[#244236] font-mono text-xs font-bold text-[#E5A93B] flex items-center justify-center">
                        0{leg.sequence}
                      </span>
                      <span className="font-mono text-base font-bold text-[#F3F5F2]">
                        {leg.flightCode}
                      </span>
                      <span className="text-xs font-semibold text-[#C8D6CF]">{leg.airline}</span>
                      <span className="px-2 py-0.5 rounded-md bg-[#08130F] border border-[#1E372D] text-[10px] font-semibold text-[#8BA398]">
                        {groupLabel(leg.group)}
                      </span>
                      <span className="font-mono text-[11px] text-[#7F968B]">
                        {leg.departureDateDisplay}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold tabular-nums ${badge.cls}`}
                      >
                        {badge.text}
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedFlightId(leg.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#152B23] hover:bg-[#1E3B30] border border-[#26473B] text-[11px] font-semibold text-[#6EE7B7] transition-colors cursor-pointer"
                      >
                        <Navigation className="h-3 w-3" aria-hidden="true" />
                        <span>{isTr ? 'Radarda İzle' : 'Track on Radar'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Body: Route Timeline + General Ticket Details Grid */}
                  <div className="p-5 sm:p-6 space-y-5">
                    {/* Route Bar */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                      <div className="md:col-span-4">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-3xl font-bold text-[#F3F5F2]">
                            {leg.departure.iata}
                          </span>
                          <span className="font-mono text-xl font-bold text-[#6EE7B7] tabular-nums">
                            {leg.departureDisplay}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-[#D5E0DA] mt-0.5">
                          {leg.departure.name}
                        </p>
                        <p className="text-[11px] text-[#7F968B]">
                          {leg.departure.city}
                          {leg.departure.terminal ? ` · ${leg.departure.terminal}` : ''} ·{' '}
                          {leg.departure.tzLabel}
                        </p>
                      </div>

                      <div className="md:col-span-4 flex flex-col items-center justify-center">
                        <span className="font-mono text-xs font-bold text-[#E5A93B] tabular-nums">
                          {formatDurationMinutes(leg.durationMinutes)}
                        </span>
                        <div className="my-2 w-full flex items-center gap-2">
                          <PlaneTakeoff className="h-3.5 w-3.5 text-[#6EE7B7] shrink-0" />
                          <div className="flex-1 h-[2px] bg-gradient-to-r from-[#6EE7B7] via-[#E5A93B] to-[#38BDF8] rounded-full" />
                          <PlaneLanding className="h-3.5 w-3.5 text-[#E5A93B] shrink-0" />
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-mono text-[#8BA398] tabular-nums">
                          <span>{distanceKm.toLocaleString('de-DE')} km</span>
                          <span>·</span>
                          <span>{leg.aircraftTypical}</span>
                        </div>
                        {phase !== 'completed' && (
                          <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#6EE7B7] tabular-nums">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            <span>
                              {cd.days > 0 ? `${cd.days}g ` : ''}
                              {cd.hours}sa {cd.minutes}dk ({cd.totalHours} saat)
                            </span>
                          </span>
                        )}
                      </div>

                      <div className="md:col-span-4 md:text-right">
                        <div className="flex md:justify-end items-baseline gap-2">
                          <span className="font-mono text-xl font-bold text-[#E5A93B] tabular-nums">
                            {leg.arrivalDisplay}
                          </span>
                          <span className="font-mono text-3xl font-bold text-[#F3F5F2]">
                            {leg.arrival.iata}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-[#D5E0DA] mt-0.5">
                          {leg.arrival.name}
                        </p>
                        <p className="text-[11px] text-[#7F968B]">
                          {leg.arrival.city}
                          {leg.arrival.terminal ? ` · ${leg.arrival.terminal}` : ''} ·{' '}
                          {leg.arrival.tzLabel}
                        </p>
                      </div>
                    </div>

                    {/* 3-Column General Info Grid: Passengers & E-Tickets | Baggage | Check-in & Links */}
                    <div className="pt-4 border-t border-[#182E25] grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
                      {/* Col 1: Passengers, PNR & E-Tickets */}
                      <div className="rounded-2xl border border-[#1A3128] bg-[#08130F] p-3.5 space-y-2">
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.12em] text-[#8BA398]">
                          <span>{isTr ? 'Yolcular, PNR & E-Bilet' : 'Passengers & Tickets'}</span>
                          {leg.bookingNo && (
                            <span className="font-mono text-[#668075]">#{leg.bookingNo.slice(-6)}</span>
                          )}
                        </div>
                        <div className="space-y-2">
                          {leg.passengers.map((p) => (
                            <div
                              key={`${leg.id}-${p.name}`}
                              className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#14261E] last:border-0 last:pb-0"
                            >
                              <div className="min-w-0">
                                <p className="font-semibold text-[#F3F5F2] truncate">{p.name}</p>
                                <p className="font-mono text-[10px] text-[#7F968B] tabular-nums">
                                  {p.eTicketNo ? `E-Bilet: ${p.eTicketNo}` : p.cabinClass}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleCopy(p.pnr, `${leg.id}-${p.name}`)}
                                title="PNR Kopyala"
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#0E201A] border border-[#223F33] font-mono text-[11px] font-bold text-[#E5A93B] hover:border-[#E5A93B] transition-colors cursor-pointer shrink-0"
                              >
                                <span>{p.pnr}</span>
                                {copiedKey === `${leg.id}-${p.name}` ? (
                                  <Check className="h-3 w-3 text-[#6EE7B7]" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Col 2: Baggage Rules */}
                      <div className="rounded-2xl border border-[#1A3128] bg-[#08130F] p-3.5 space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8BA398]">
                          {isTr ? 'Bagaj Hakları' : 'Baggage Allowance'}
                        </p>
                        <ul className="space-y-1.5 text-[11px] text-[#C8D6CF]">
                          <li className="flex items-start gap-2">
                            <Luggage className="h-3.5 w-3.5 text-[#E5A93B] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-[#F3F5F2]">Uçak Altı:</strong>{' '}
                              {leg.baggage.checked}
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Briefcase className="h-3.5 w-3.5 text-[#6EE7B7] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-[#F3F5F2]">Kabin:</strong> {leg.baggage.carryOn}
                            </span>
                          </li>
                          <li className="text-[#8BA398] pl-5">{leg.baggage.personalItem}</li>
                          {leg.baggage.combinedCabinLimit && (
                            <li className="text-[#FDE68A] font-medium pl-5">
                              * {leg.baggage.combinedCabinLimit}
                            </li>
                          )}
                          {leg.baggage.checkedThrough && (
                            <li className="text-[#6EE7B7] font-semibold pl-5">
                              ✓ Aktarmada bagajlar otomatik bağlanır
                            </li>
                          )}
                        </ul>
                      </div>

                      {/* Col 3: Check-in, Price & Live External Radar Links */}
                      <div className="rounded-2xl border border-[#1A3128] bg-[#08130F] p-3.5 flex flex-col justify-between gap-2.5">
                        <div className="space-y-1.5">
                          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8BA398]">
                            {isTr ? 'Check-in & Önemli Notlar' : 'Check-in & Notes'}
                          </p>
                          <p className="text-[11px] text-[#C8D6CF] leading-relaxed">
                            {leg.checkInAdvice}
                          </p>
                          {leg.airlineNote && (
                            <p className="text-[11px] text-[#E5A93B]">{leg.airlineNote}</p>
                          )}
                          {leg.onlineCheckInLabel && (
                            <p className="text-[11px] font-mono text-[#6EE7B7]">
                              Online Check-in: {leg.onlineCheckInLabel}
                            </p>
                          )}
                          {leg.priceSummary && (
                            <p className="text-[11px] font-mono text-[#9BB2A7] pt-1">
                              {leg.priceSummary}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          <a
                            href={getFlightRadar24Url(leg.flightCode)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#142821] hover:bg-[#1C382E] border border-[#244438] text-[11px] font-semibold text-[#E5A93B] transition-colors"
                          >
                            <span>FR24</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                          <a
                            href={getFlightAwareUrl(leg.icaoCallsigns[0])}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#142821] hover:bg-[#1C382E] border border-[#244438] text-[11px] font-semibold text-[#6EE7B7] transition-colors"
                          >
                            <span>FlightAware</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                          {leg.documentUrl && (
                            <a
                              href={leg.documentUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#142821] hover:bg-[#1C382E] border border-[#244438] text-[11px] font-semibold text-[#F3F5F2] transition-colors"
                            >
                              <FileText className="h-3 w-3 text-[#E5A93B]" />
                              <span>{isTr ? 'Bilet' : 'Ticket'}</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                {/* Layover / Airport Transfer Connector Banner */}
                {leg.layoverAfter && (
                  <div
                    className={`rounded-2xl border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs ${
                      leg.layoverAfter.transferWarning
                        ? 'border-[#E5A93B]/60 bg-[#251D0D] text-[#FDE68A]'
                        : 'border-[#1A3128] bg-[#08130F] text-[#9BB2A7]'
                    }`}
                  >
                    <div className="flex items-start sm:items-center gap-2.5">
                      {leg.layoverAfter.transferWarning ? (
                        <AlertTriangle className="h-4 w-4 text-[#E5A93B] shrink-0 mt-0.5 sm:mt-0" />
                      ) : (
                        <Globe className="h-4 w-4 text-[#6EE7B7] shrink-0" />
                      )}
                      <div>
                        <p className="font-semibold">
                          Aktarma: {leg.layoverAfter.city} · {leg.layoverAfter.airport} ·{' '}
                          <span className="font-mono text-[#E5A93B]">
                            {leg.layoverAfter.durationLabel}
                          </span>
                        </p>
                        {leg.layoverAfter.transferWarning && (
                          <p className="text-[11px] text-[#FEF3C7]/90 mt-0.5 leading-relaxed">
                            {leg.layoverAfter.transferWarning}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="font-mono text-[11px] shrink-0 inline-flex items-center gap-1">
                      <ArrowRight className="h-3.5 w-3.5" />
                      <span>
                        {leg.layoverAfter.baggageCheckedThrough
                          ? 'Bagajlar otomatik bağlanır'
                          : 'Bagajı alıp transfer olun'}
                      </span>
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
          </>
        )
      ) : (
        /* DEDICATED PAST / COMPLETED FLIGHTS ARCHIVE SECTION */
        <div className="space-y-6">
          <header className="rounded-3xl border border-[#1E372D] bg-[#0B1914] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8BA398]">
                  <History className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                  <span>
                    {isTr
                      ? 'TAMAMLANAN UÇUŞLAR ARŞİVİ'
                      : isDe
                        ? 'ABGESCHLOSSENE FLÜGE ARCHIV'
                        : 'COMPLETED FLIGHTS ARCHIVE'}
                  </span>
                </div>
                <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F5F2]">
                  {isTr ? 'Geçmiş Uçuşlar' : isDe ? 'Vergangene Flüge' : 'Past Flights'}
                </h1>
                <p className="mt-1.5 text-xs sm:text-sm text-[#9BB2A7] max-w-2xl leading-relaxed">
                  {isTr
                    ? 'İnişi tamamlanmış tüm uçuşlarınız, PNR/e-bilet kodları, bagaj ve aktarma kayıtlarıyla birlikte burada saklanır.'
                    : 'All landed flights are archived here with their PNR/e-ticket numbers, baggage rules, and layover notes.'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setViewMode('upcoming')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] text-xs font-bold transition-colors shrink-0 cursor-pointer"
              >
                <PlaneTakeoff className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isTr
                    ? `Gelecek Uçuşlara Dön (${upcomingEntries.length})`
                    : `Back to Upcoming (${upcomingEntries.length})`}
                </span>
              </button>
            </div>

            <div className="pt-5 border-t border-[#1A3128] grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="rounded-2xl border border-[#1E372D] bg-[#08130F] p-4">
                <div className="flex items-center justify-between text-xs text-[#8BA398]">
                  <span>{isTr ? 'Tamamlanan Uçuş' : 'Completed Legs'}</span>
                  <CheckCircle2 className="h-4 w-4 text-[#6EE7B7]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-mono text-2xl font-bold text-[#F3F5F2] tabular-nums">
                  {completedEntries.length}
                </p>
                <p className="mt-1 text-[11px] font-mono text-[#7F968B] truncate">
                  {completedEntries.length > 0
                    ? completedEntries.map((e) => e.leg.flightCode).join(' · ')
                    : '—'}
                </p>
              </div>

              <div className="rounded-2xl border border-[#1E372D] bg-[#08130F] p-4">
                <div className="flex items-center justify-between text-xs text-[#8BA398]">
                  <span>{isTr ? 'Tamamlanan Mesafe' : 'Distance Flown'}</span>
                  <Compass className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-mono text-2xl font-bold text-[#F3F5F2] tabular-nums">
                  {completedDistanceKm.toLocaleString('de-DE')} km
                </p>
                <p className="mt-1 text-[11px] text-[#7F968B]">
                  {isTr ? 'Geride bırakılan rota toplamı' : 'Completed route distance'}
                </p>
              </div>

              <div className="rounded-2xl border border-[#1E372D] bg-[#08130F] p-4">
                <div className="flex items-center justify-between text-xs text-[#8BA398]">
                  <span>{isTr ? 'Geçmiş Uçuş Süresi' : 'Completed Air Time'}</span>
                  <Clock className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-mono text-2xl font-bold text-[#F3F5F2] tabular-nums">
                  {formatDurationMinutes(completedFlightMinutes)}
                </p>
                <p className="mt-1 text-[11px] text-[#7F968B]">
                  {isTr ? 'Tamamlanan toplam uçuş süresi' : 'Total archived flight time'}
                </p>
              </div>
            </div>
          </header>

          {completedEntries.length === 0 ? (
            <div className="rounded-3xl border border-[#1E372D] bg-[#0B1914] p-8 text-center">
              <p className="text-sm text-[#8BA398]">
                {isTr
                  ? 'Henüz tamamlanmış geçmiş uçuş bulunmuyor.'
                  : 'No completed flights yet.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {completedEntries.map(({ leg, distanceKm }) => (
                <div key={`past-${leg.id}`} className="space-y-2.5">
                  <article className="rounded-3xl border border-[#1A3128] bg-[#0A1713] overflow-hidden">
                    <div className="px-5 py-3.5 border-b border-[#162B22] bg-[#0C1B16] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="h-7 w-7 rounded-lg bg-[#142821] border border-[#223F33] font-mono text-xs font-bold text-[#8BA398] flex items-center justify-center">
                          0{leg.sequence}
                        </span>
                        <span className="font-mono text-base font-bold text-[#F3F5F2]">
                          {leg.flightCode}
                        </span>
                        <span className="text-xs font-semibold text-[#C8D6CF]">{leg.airline}</span>
                        <span className="px-2 py-0.5 rounded-md bg-[#08130F] border border-[#1E372D] text-[10px] font-semibold text-[#8BA398]">
                          {groupLabel(leg.group)}
                        </span>
                        <span className="font-mono text-[11px] text-[#7F968B]">
                          {leg.departureDateDisplay}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#26473B] bg-[#13261F] text-[11px] font-mono font-bold text-[#6EE7B7]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isTr ? 'TAMAMLANDI · İNDİ' : 'COMPLETED · LANDED'}</span>
                      </span>
                    </div>

                    <div className="p-5 sm:p-6 space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                        <div className="md:col-span-4">
                          <div className="flex items-baseline gap-2">
                            <span className="font-mono text-3xl font-bold text-[#E5ECE8]">
                              {leg.departure.iata}
                            </span>
                            <span className="font-mono text-xl font-bold text-[#8BA398] tabular-nums">
                              {leg.departureDisplay}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-[#C8D6CF] mt-0.5">
                            {leg.departure.name}
                          </p>
                          <p className="text-[11px] text-[#7F968B]">
                            {leg.departure.city}
                            {leg.departure.terminal ? ` · ${leg.departure.terminal}` : ''} ·{' '}
                            {leg.departure.tzLabel}
                          </p>
                        </div>

                        <div className="md:col-span-4 flex flex-col items-center justify-center">
                          <span className="font-mono text-xs font-bold text-[#8BA398] tabular-nums">
                            {formatDurationMinutes(leg.durationMinutes)}
                          </span>
                          <div className="my-2 w-full flex items-center gap-2">
                            <PlaneTakeoff className="h-3.5 w-3.5 text-[#668075] shrink-0" />
                            <div className="flex-1 h-[2px] bg-[#244236] rounded-full" />
                            <PlaneLanding className="h-3.5 w-3.5 text-[#6EE7B7] shrink-0" />
                          </div>
                          <div className="flex items-center gap-2 text-[11px] font-mono text-[#7F968B] tabular-nums">
                            <span>{distanceKm.toLocaleString('de-DE')} km</span>
                            <span>·</span>
                            <span>{leg.aircraftTypical}</span>
                          </div>
                        </div>

                        <div className="md:col-span-4 md:text-right">
                          <div className="flex md:justify-end items-baseline gap-2">
                            <span className="font-mono text-xl font-bold text-[#8BA398] tabular-nums">
                              {leg.arrivalDisplay}
                            </span>
                            <span className="font-mono text-3xl font-bold text-[#E5ECE8]">
                              {leg.arrival.iata}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-[#C8D6CF] mt-0.5">
                            {leg.arrival.name}
                          </p>
                          <p className="text-[11px] text-[#7F968B]">
                            {leg.arrival.city}
                            {leg.arrival.terminal ? ` · ${leg.arrival.terminal}` : ''} ·{' '}
                            {leg.arrival.tzLabel}
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#162B22] grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
                        <div className="rounded-2xl border border-[#1A3128] bg-[#08130F] p-3.5 space-y-2">
                          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8BA398]">
                            {isTr ? 'Yolcular, PNR & E-Bilet' : 'Passengers & Tickets'}
                          </p>
                          <div className="space-y-2">
                            {leg.passengers.map((p) => (
                              <div
                                key={`past-${leg.id}-${p.name}`}
                                className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#14261E] last:border-0 last:pb-0"
                              >
                                <div className="min-w-0">
                                  <p className="font-semibold text-[#F3F5F2] truncate">{p.name}</p>
                                  <p className="font-mono text-[10px] text-[#7F968B] tabular-nums">
                                    {p.eTicketNo ? `E-Bilet: ${p.eTicketNo}` : p.cabinClass}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleCopy(p.pnr, `past-${leg.id}-${p.name}`)}
                                  title="PNR Kopyala"
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#0E201A] border border-[#223F33] font-mono text-[11px] font-bold text-[#E5A93B] hover:border-[#E5A93B] transition-colors cursor-pointer shrink-0"
                                >
                                  <span>{p.pnr}</span>
                                  {copiedKey === `past-${leg.id}-${p.name}` ? (
                                    <Check className="h-3 w-3 text-[#6EE7B7]" />
                                  ) : (
                                    <Copy className="h-3 w-3" />
                                  )}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="rounded-2xl border border-[#1A3128] bg-[#08130F] p-3.5 space-y-2">
                          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8BA398]">
                            {isTr ? 'Bagaj Kaydı' : 'Baggage Record'}
                          </p>
                          <ul className="space-y-1.5 text-[11px] text-[#C8D6CF]">
                            <li>
                              <strong className="text-[#F3F5F2]">Uçak Altı:</strong>{' '}
                              {leg.baggage.checked}
                            </li>
                            <li>
                              <strong className="text-[#F3F5F2]">Kabin:</strong> {leg.baggage.carryOn}
                            </li>
                            <li className="text-[#8BA398]">{leg.baggage.personalItem}</li>
                          </ul>
                        </div>

                        <div className="rounded-2xl border border-[#1A3128] bg-[#08130F] p-3.5 flex flex-col justify-between gap-2.5">
                          <div className="space-y-1.5">
                            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8BA398]">
                              {isTr ? 'Uçuş Özeti & Kayıt' : 'Flight Summary'}
                            </p>
                            {leg.priceSummary && (
                              <p className="text-[11px] font-mono text-[#C8D6CF]">
                                {leg.priceSummary}
                              </p>
                            )}
                            {leg.layoverAfter && (
                              <p className="text-[11px] text-[#8BA398]">
                                Aktarma: {leg.layoverAfter.city} ({leg.layoverAfter.durationLabel})
                              </p>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            <a
                              href={getFlightRadar24Url(leg.flightCode)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#142821] hover:bg-[#1C382E] border border-[#244438] text-[11px] font-semibold text-[#E5A93B] transition-colors"
                            >
                              <span>FR24</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                            <a
                              href={getFlightAwareUrl(leg.icaoCallsigns[0])}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#142821] hover:bg-[#1C382E] border border-[#244438] text-[11px] font-semibold text-[#6EE7B7] transition-colors"
                            >
                              <span>FlightAware</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
