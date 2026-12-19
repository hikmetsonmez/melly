import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  CalendarPlus,
  Check,
  Clock,
  Compass,
  ExternalLink,
  Heart,
  Landmark,
  MapPin,
  Mountain,
  ShieldCheck,
  Ticket,
  Utensils,
  Volume2,
} from 'lucide-react';
import { getGoogleMapsSpotUrl } from '../data/baliSpots';
import { getNearbySpots } from '../data/baliSpotDetails';
import { getLocalizedSpotArchivalDetails } from '../data/localizedData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  formatCoords,
  getCategoryLabel,
  getDifficultyLabel,
  getPriceTierLabel,
  getRegionLabel,
} from '../i18n/translations';
import type { BaliSpot, ItineraryDay, VisitedRecord } from '../types/bali';
import { speakWithGeminiOrFallback } from '../utils/speech';
import { SpotAiCreativeStudio } from './SpotAiCreativeStudio';
import { SpotGoogleMap } from './SpotGoogleMap';
import { SpotMedia } from './SpotMedia';

interface SpotDetailPageProps {
  spot: BaliSpot;
  allSpots: BaliSpot[];
  visited: Record<string, VisitedRecord>;
  savedSpotIds: string[];
  favoriteSpotIds: string[];
  itineraryDays: ItineraryDay[];
  onBack: () => void;
  onOpenSpotDetail: (spotId: string) => void;
  onToggleVisited: (spotId: string) => void;
  onToggleSaved: (spotId: string) => void;
  onToggleFavorite: (spotId: string) => void;
  onAddSpotToDay: (dayId: string, spotId: string) => void;
}

export function SpotDetailPage({
  spot,
  allSpots,
  visited,
  savedSpotIds,
  favoriteSpotIds,
  itineraryDays,
  onBack,
  onOpenSpotDetail,
  onToggleVisited,
  onToggleSaved,
  onToggleFavorite,
  onAddSpotToDay,
}: SpotDetailPageProps) {
  const { lang, t } = useLanguage();
  const [speaking, setSpeaking] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);

  const archival = useMemo(() => getLocalizedSpotArchivalDetails(spot, lang), [spot, lang]);
  const nearbySpots = useMemo(() => getNearbySpots(spot, allSpots, 6), [spot, allSpots]);
  const nearbyDining = useMemo(
    () =>
      allSpots
        .filter(
          (s) =>
            s.id !== spot.id &&
            (s.category === 'Fine Dining & Restaurants' || s.category === 'Warungs & Cafes'),
        )
        .map((s) => ({
          spot: s,
          distanceKm: getNearbySpots(spot, [s], 1)[0]?.distanceKm ?? 99,
        }))
        .sort((a, b) => a.distanceKm - b.distanceKm)
        .slice(0, 3),
    [spot, allSpots],
  );

  const isVisited = Boolean(visited[spot.id]);
  const isSaved = savedSpotIds.includes(spot.id);
  const isFavorite = favoriteSpotIds.includes(spot.id);
  const googleMapsUrl = getGoogleMapsSpotUrl(spot);

  const handleSpeakPhrase = async () => {
    setSpeaking(true);
    try {
      await speakWithGeminiOrFallback(spot.localPhrase.indonesian, 'id');
    } finally {
      setSpeaking(false);
    }
  };

  const handleQuickAddDay = (dayId: string) => {
    onAddSpotToDay(dayId, spot.id);
    const day = itineraryDays.find((d) => d.id === dayId);
    setAddedFeedback(t.spotDetail.addedToDay(day ? day.title : t.nav.itinerary));
    window.setTimeout(() => setAddedFeedback(null), 2400);
  };

  return (
    <article className="space-y-8 sm:space-y-10">
      {/* Top Breadcrumb & Back Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#F3F5F2] bg-[#0D1C17] border border-[#1E372D] hover:border-[#E5A93B] rounded-lg transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
          <span>{t.spotDetail.backToAll}</span>
        </button>

        <div className="flex items-center gap-2 text-xs text-[#8BA398]">
          <span>{getRegionLabel(spot.region, lang)}</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#E5A93B] font-medium">
            {getCategoryLabel(spot.category, lang)}
          </span>
        </div>
      </div>

      {/* Editorial Hero Card */}
      <header className="overflow-hidden rounded-3xl border border-[#223F33] bg-[#0B1914]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative">
            <SpotMedia
              spot={spot}
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]"
            />
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#9BB2A7]">
                <span className="font-mono font-semibold text-[#E5A93B]">
                  {getRegionLabel(spot.region, lang)}
                </span>
                <span aria-hidden="true">·</span>
                <span>{getCategoryLabel(spot.category, lang)}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {spot.durationHours} {t.common.hoursExplore}
                </span>
                {spot.priceTier && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{getPriceTierLabel(spot.priceTier, lang)}</span>
                  </>
                )}
              </div>

              <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F3F5F2] leading-[1.1]">
                {spot.name}
              </h1>
              <p className="mt-1.5 text-sm font-mono text-[#7F968B]">{spot.indonesianName}</p>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#C8D6CF]">
                {spot.description}
              </p>
            </div>

            {/* Primary Action Row */}
            <div className="space-y-4 pt-5 border-t border-[#1A3128]">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{t.spotDetail.viewOnGoogleMaps}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onToggleVisited(spot.id)}
                  aria-pressed={isVisited}
                  className={`inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isVisited
                      ? 'bg-[#10B981] text-[#05120D] hover:bg-[#34D399]'
                      : 'bg-[#152B23] text-[#F3F5F2] border border-[#244236] hover:bg-[#1E3B30]'
                  }`}
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>{isVisited ? t.spotDetail.markedVisited : t.spotDetail.markVisited}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleFavorite(spot.id)}
                  aria-pressed={isFavorite}
                  className={`inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isFavorite
                      ? 'border-[#FB7185]/60 bg-[#2A1219] text-[#FDA4AF]'
                      : 'border-[#244236] bg-[#0D1C17] text-[#C8D6CF] hover:text-[#FDA4AF] hover:border-[#FB7185]/50'
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${isFavorite ? 'fill-current text-[#FB7185]' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isFavorite ? t.common.favorited : t.common.favorite}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleSaved(spot.id)}
                  aria-pressed={isSaved}
                  className={`inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSaved
                      ? 'border-[#E5A93B]/60 bg-[#E5A93B]/15 text-[#F5C45E]'
                      : 'border-[#244236] bg-[#0D1C17] text-[#C8D6CF] hover:text-[#F3F5F2]'
                  }`}
                >
                  <Bookmark
                    className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? t.common.saved : t.common.save}</span>
                </button>
              </div>

              {itineraryDays.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-[#8BA398]">{t.spotDetail.addToDayLabel}</span>
                  {itineraryDays.map((day, idx) => (
                    <button
                      key={day.id}
                      type="button"
                      onClick={() => handleQuickAddDay(day.id)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-[#13261F] hover:bg-[#1C382E] border border-[#234135] text-[#D6E1DB] rounded-lg transition-colors cursor-pointer"
                    >
                      <CalendarPlus className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                      <span>
                        {t.spotDetail.dayPrefix(idx + 1)}: {day.title}
                      </span>
                    </button>
                  ))}
                  {addedFeedback && (
                    <span className="text-xs font-semibold text-[#6EE7B7]">{addedFeedback}</span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Operational Utility Ribbon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#1A3128] border-t border-[#1A3128] bg-[#091511]">
          <div className="p-4 sm:p-5 flex items-start gap-3">
            <Clock className="h-4 w-4 text-[#E5A93B] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-semibold text-[#8BA398]">
                {t.spotDetail.openingHours}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#F3F5F2]">
                {archival.openingHours}
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex items-start gap-3">
            <Ticket className="h-4 w-4 text-[#6EE7B7] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-semibold text-[#8BA398]">
                {t.spotDetail.admissionBudget}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#F3F5F2]">
                {archival.admissionFee}
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex items-start gap-3">
            <Compass className="h-4 w-4 text-[#E5A93B] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-semibold text-[#8BA398]">{t.spotDetail.bestTime}</p>
              <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#F3F5F2]">
                {spot.bestTime}
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex items-start gap-3">
            <ShieldCheck className="h-4 w-4 text-[#6EE7B7] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-semibold text-[#8BA398]">{t.spotDetail.dressCode}</p>
              <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#F3F5F2]">
                {archival.dressCode}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* 2-Column Editorial History & Physical Architecture Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-6 sm:p-8 space-y-6">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E5A93B]">
              <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.spotDetail.historyKicker}</span>
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#F3F5F2]">
              {t.spotDetail.historyHeading}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#C8D6CF] max-w-prose">
              {archival.history}
            </p>
          </div>

          <div className="pt-5 border-t border-[#1A3128]">
            <h3 className="text-xs font-semibold tracking-wide uppercase text-[#6EE7B7]">
              {t.spotDetail.highlightsHeading}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {archival.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[#D6E1DB] leading-relaxed"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-[#E5A93B] shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-[#1A3128] grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="rounded-xl border border-[#1B3329] bg-[#091511] p-4">
              <p className="text-xs font-semibold text-[#E5A93B]">{t.spotDetail.etiquetteTitle}</p>
              <p className="mt-1.5 text-sm text-[#B5C4BC] leading-relaxed">{spot.etiquetteTip}</p>
            </div>

            <div className="rounded-xl border border-[#1B3329] bg-[#091511] p-4 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#6EE7B7]">
                  {t.spotDetail.usefulPhraseTitle}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#F3F5F2]">
                  “{spot.localPhrase.indonesian}”
                </p>
                <p className="mt-1 text-xs text-[#8BA398]">{spot.localPhrase.meaning}</p>
              </div>
              <button
                type="button"
                onClick={() => void handleSpeakPhrase()}
                disabled={speaking}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93B] hover:text-[#F5C45E] self-start cursor-pointer disabled:opacity-50"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{speaking ? t.common.speaking : t.spotDetail.listenIndonesian}</span>
              </button>
            </div>
          </div>
        </section>

        <aside className="lg:col-span-5 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-6 sm:p-7 space-y-5">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-mono text-[#6EE7B7]">
              <Mountain className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.spotDetail.physicalKicker}</span>
            </p>
            <h2 className="mt-1.5 font-display text-xl font-bold text-[#F3F5F2]">
              {t.spotDetail.physicalHeading}
            </h2>
          </div>

          <dl className="divide-y divide-[#1A3128] text-sm">
            <div className="py-3">
              <dt className="text-xs text-[#8BA398]">{t.spotDetail.eraLabel}</dt>
              <dd className="mt-1 font-medium text-[#F3F5F2]">{archival.eraOrBuilt}</dd>
            </div>
            <div className="py-3">
              <dt className="text-xs text-[#8BA398]">{t.spotDetail.physicalStructureLabel}</dt>
              <dd className="mt-1 text-[#C8D6CF] leading-relaxed">{archival.physicalSummary}</dd>
            </div>
            <div className="py-3">
              <dt className="text-xs text-[#8BA398]">{t.spotDetail.scaleElevationLabel}</dt>
              <dd className="mt-1 font-mono text-xs text-[#E5A93B] tabular-nums">
                {archival.dimensionsOrScale}
              </dd>
            </div>
            <div className="py-3">
              <dt className="text-xs text-[#8BA398]">{t.spotDetail.architectureGeologyLabel}</dt>
              <dd className="mt-1 text-[#C8D6CF] leading-relaxed">
                {archival.architectureOrGeology}
              </dd>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <dt className="text-xs text-[#8BA398]">{t.spotDetail.accessDifficultyLabel}</dt>
              <dd
                className={`font-semibold text-xs px-2.5 py-1 rounded-md ${
                  archival.accessDifficulty === 'Zorlu'
                    ? 'bg-[#7F1D1D]/30 text-[#FCA5A5]'
                    : archival.accessDifficulty === 'Orta'
                      ? 'bg-[#E5A93B]/15 text-[#F2BC57]'
                      : 'bg-[#10B981]/15 text-[#6EE7B7]'
                }`}
              >
                {getDifficultyLabel(archival.accessDifficulty, lang)}
              </dd>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <dt className="text-xs text-[#8BA398]">{t.spotDetail.coordinatesLabel}</dt>
              <dd className="font-mono text-xs text-[#D6E1DB] tabular-nums">
                {formatCoords(spot.lat, spot.lng, lang)}
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      {/* Interactive Live Google Map + Prominent View on Google Maps CTA */}
      <SpotGoogleMap
        spot={spot}
        nearbySpots={nearbySpots}
        onOpenSpotDetail={onOpenSpotDetail}
      />

      {/* Destination AI Creative Studio */}
      <SpotAiCreativeStudio spot={spot} />

      {/* Nearby Dining & Nearby Bali Stops */}
      <section className="space-y-6">
        {nearbyDining.length > 0 && (
          <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-6">
            <div className="flex items-center gap-2 text-xs font-mono text-[#E5A93B]">
              <Utensils className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.spotDetail.nearbyDiningKicker}</span>
            </div>
            <h2 className="mt-1 font-display text-xl font-bold text-[#F3F5F2]">
              {t.spotDetail.nearbyDiningHeading}
            </h2>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              {nearbyDining.map(({ spot: dining, distanceKm }) => (
                <button
                  key={dining.id}
                  type="button"
                  onClick={() => onOpenSpotDetail(dining.id)}
                  className="text-left rounded-xl border border-[#1E372D] bg-[#091511] hover:border-[#E5A93B]/60 overflow-hidden transition-colors cursor-pointer group flex flex-col"
                >
                  <SpotMedia spot={dining} aspectClass="aspect-[16/9]" compact />
                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#8BA398]">
                      <span className="text-[#E5A93B] font-semibold">
                        {getCategoryLabel(dining.category, lang)}
                      </span>
                      <span className="font-mono text-[#6EE7B7] tabular-nums">
                        {distanceKm.toFixed(1)} km
                      </span>
                    </div>
                    <p className="mt-1.5 font-display text-base font-bold text-[#F3F5F2] group-hover:text-[#E5A93B] transition-colors flex items-center justify-between gap-2">
                      <span className="truncate">{dining.name}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7F968B] group-hover:text-[#E5A93B]" />
                    </p>
                    <p className="mt-1.5 text-xs text-[#9BB2A7] line-clamp-2">
                      {dining.shortDescription}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-6">
          <p className="text-xs font-mono text-[#6EE7B7]">{t.spotDetail.nearbySpotsKicker}</p>
          <h2 className="mt-1 font-display text-xl font-bold text-[#F3F5F2]">
            {t.spotDetail.nearbySpotsHeading}
          </h2>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {nearbySpots.map(({ spot: near, distanceKm }) => (
              <button
                key={near.id}
                type="button"
                onClick={() => onOpenSpotDetail(near.id)}
                className="text-left rounded-xl border border-[#1E372D] bg-[#091511] hover:border-[#325949] overflow-hidden transition-colors cursor-pointer group flex flex-col"
              >
                <SpotMedia spot={near} aspectClass="aspect-[16/9]" />
                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#8BA398]">
                    <span>{getCategoryLabel(near.category, lang)}</span>
                    <span className="font-mono font-semibold text-[#E5A93B] tabular-nums">
                      {distanceKm.toFixed(1)} km
                    </span>
                  </div>
                  <p className="mt-1 font-display text-base font-bold text-[#F3F5F2] group-hover:text-[#E5A93B] transition-colors">
                    {near.name}
                  </p>
                  <p className="mt-1 text-xs text-[#9BB2A7] line-clamp-2">
                    {near.shortDescription}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
