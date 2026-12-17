import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Compass,
  Landmark,
  MoveHorizontal,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { getLocalizedSpotArchivalDetails } from '../data/localizedData';
import { SURPRISE_MOOD_PREVIEW_IMAGES } from '../data/spotImages';
import { useLanguage } from '../i18n/LanguageContext';
import {
  getCategoryLabel,
  getPriceTierLabel,
  getRegionLabel,
} from '../i18n/translations';
import type { BaliSpot, ItineraryDay, SpotCategory, VisitedRecord } from '../types/bali';
import { SpotMedia } from './SpotMedia';

interface SurpriseMeExplorerProps {
  spots: BaliSpot[];
  visited: Record<string, VisitedRecord>;
  itineraryDays: ItineraryDay[];
  onOpenSpotDetail: (spotId: string) => void;
  onAddSpotToDay: (dayId: string, spotId: string) => void;
}

type SurpriseMood = 'any' | 'temples' | 'dining' | 'beaches' | 'nature' | 'hidden';

const MOOD_CATEGORIES: Record<SurpriseMood, SpotCategory[] | undefined> = {
  any: undefined,
  temples: ['Temples'],
  dining: ['Fine Dining & Restaurants', 'Warungs & Cafes'],
  beaches: ['Beaches & Surf', 'Beach Clubs'],
  nature: ['Waterfalls & Nature'],
  hidden: ['Markets & Hidden Gems'],
};

export function SurpriseMeExplorer({
  spots,
  visited,
  itineraryDays,
  onOpenSpotDetail,
  onAddSpotToDay,
}: SurpriseMeExplorerProps) {
  const { lang, t } = useLanguage();
  const [mood, setMood] = useState<SurpriseMood>('any');
  const [activeIndex, setActiveIndex] = useState(0);
  const [addedSpotId, setAddedSpotId] = useState<string | null>(null);
  const [addedDayTitle, setAddedDayTitle] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const railRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });
  const suppressClickRef = useRef(false);
  const scrollRafRef = useRef<number | null>(null);

  const moodOptions = useMemo(
    () => [
      { id: 'any' as SurpriseMood, label: t.surprise.moodAll(spots.length) },
      { id: 'temples' as SurpriseMood, label: t.surprise.moodTemples },
      { id: 'dining' as SurpriseMood, label: t.surprise.moodDining },
      { id: 'beaches' as SurpriseMood, label: t.surprise.moodBeaches },
      { id: 'nature' as SurpriseMood, label: t.surprise.moodNature },
      { id: 'hidden' as SurpriseMood, label: t.surprise.moodHidden },
    ],
    [t, spots.length],
  );

  const activePool = useMemo(() => {
    const cats = MOOD_CATEGORIES[mood];
    if (!cats) return spots;
    return spots.filter((s) => cats.includes(s.category));
  }, [spots, mood]);

  const archivalMap = useMemo(() => {
    const map = new Map<string, ReturnType<typeof getLocalizedSpotArchivalDetails>>();
    for (const spot of activePool) {
      map.set(spot.id, getLocalizedSpotArchivalDetails(spot, lang));
    }
    return map;
  }, [activePool, lang]);

  // Reset slide position when mood changes
  useEffect(() => {
    slideRefs.current = slideRefs.current.slice(0, activePool.length);
    setActiveIndex(0);
    if (railRef.current) {
      railRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [mood, activePool.length]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(activePool.length - 1, targetIdx));
      setActiveIndex(clamped);
      const slideEl = slideRefs.current[clamped];
      const rail = railRef.current;
      if (slideEl && rail) {
        const left = slideEl.offsetLeft - Math.max(0, (rail.clientWidth - slideEl.clientWidth) / 2);
        rail.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      }
    },
    [activePool.length],
  );

  const handleRailScroll = () => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const rail = railRef.current;
      if (!rail) return;
      const railCenter = rail.scrollLeft + rail.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;
      for (let i = 0; i < activePool.length; i += 1) {
        const el = slideRefs.current[i];
        if (!el) continue;
        const center = el.offsetLeft + el.clientWidth / 2;
        const dist = Math.abs(center - railCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = i;
        }
      }
      setActiveIndex(closestIdx);
    });
  };

  // Mouse drag-to-slide (touch devices natively scroll-snap smoothly)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !railRef.current) return;
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startScrollLeft: railRef.current.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    const rail = railRef.current;
    if (!drag.active || !rail) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 8) {
      if (!drag.moved) {
        drag.moved = true;
        setIsDragging(true);
      }
      rail.scrollLeft = drag.startScrollLeft - dx;
    }
  };

  const finishMouseDrag = () => {
    const drag = dragStateRef.current;
    if (!drag.active) return;
    const didMove = drag.moved;
    drag.active = false;
    drag.pointerId = null;
    drag.moved = false;
    setIsDragging(false);

    if (didMove) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 120);
      // Snap cleanly to the nearest slide after drag release
      const rail = railRef.current;
      if (rail) {
        const railCenter = rail.scrollLeft + rail.clientWidth / 2;
        let closestIdx = activeIndex;
        let minDist = Number.POSITIVE_INFINITY;
        for (let i = 0; i < activePool.length; i += 1) {
          const el = slideRefs.current[i];
          if (!el) continue;
          const dist = Math.abs(el.offsetLeft + el.clientWidth / 2 - railCenter);
          if (dist < minDist) {
            minDist = dist;
            closestIdx = i;
          }
        }
        scrollToSlide(closestIdx);
      }
    }
  };

  const handleShuffle = () => {
    if (activePool.length <= 1) return;
    const unvisitedIndices = activePool
      .map((s, idx) => ({ s, idx }))
      .filter(({ s, idx }) => idx !== activeIndex && !visited[s.id])
      .map(({ idx }) => idx);

    const candidates =
      unvisitedIndices.length > 0
        ? unvisitedIndices
        : activePool.map((_, idx) => idx).filter((idx) => idx !== activeIndex);

    const chosenIdx = candidates[Math.floor(Math.random() * candidates.length)];
    scrollToSlide(chosenIdx);
  };

  const handleQuickAddFirstDay = (spotId: string) => {
    if (itineraryDays.length === 0) return;
    const targetDay = itineraryDays[0];
    onAddSpotToDay(targetDay.id, spotId);
    setAddedSpotId(spotId);
    setAddedDayTitle(targetDay.title);
    window.setTimeout(() => {
      setAddedSpotId(null);
      setAddedDayTitle(null);
    }, 2200);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToSlide(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToSlide(activeIndex - 1);
    }
  };

  if (activePool.length === 0) return null;

  return (
    <section
      aria-labelledby="surprise-me-heading"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="rounded-3xl border border-[#2A4B3E] bg-gradient-to-br from-[#12261E] via-[#0C1C16] to-[#08130F] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B]/60"
    >
      {/* Header Row with Slide Controls & Shuffle */}
      <div className="p-5 sm:p-7 border-b border-[#1A3128] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#E5A93B]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.surprise.kicker}</span>
          </p>
          <h2
            id="surprise-me-heading"
            className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F5F2]"
          >
            {t.surprise.heading}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#A8BEB4]">
            {t.surprise.subtitle(spots.length)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto shrink-0">
          {/* Slide Position Counter + Prev / Next Arrows */}
          <div className="inline-flex items-center gap-1 rounded-xl border border-[#254438] bg-[#091511] p-1">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex <= 0}
              aria-label={t.surprise.prevAria}
              className="p-2 rounded-lg text-[#C8D6CF] hover:text-[#F3F5F2] hover:bg-[#142921] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="px-2.5 font-mono text-xs font-semibold text-[#E5A93B] tabular-nums whitespace-nowrap">
              {t.surprise.slideOf(Math.min(activeIndex + 1, activePool.length), activePool.length)}
            </span>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex >= activePool.length - 1}
              aria-label={t.surprise.nextAria}
              className="p-2 rounded-lg text-[#C8D6CF] hover:text-[#F3F5F2] hover:bg-[#142921] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            <span>{t.surprise.shuffleBtn}</span>
          </button>
        </div>
      </div>

      {/* Category Filter Strip + Swipe Hint */}
      <div className="px-5 sm:px-7 py-3 bg-[#091511] border-b border-[#1A3128] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {moodOptions.map((opt) => {
            const active = mood === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMood(opt.id)}
                className={`inline-flex items-center gap-2 pl-1.5 pr-3 py-1 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#19352B] text-[#E5A93B] border-[#E5A93B]/60'
                    : 'bg-[#0D1C17] text-[#9BB2A7] border-[#1E372D] hover:text-[#F3F5F2]'
                }`}
              >
                <img
                  src={SURPRISE_MOOD_PREVIEW_IMAGES[opt.id]}
                  alt={opt.label}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className={`h-5 w-7 rounded object-cover shrink-0 border ${
                    active ? 'border-[#E5A93B]/70' : 'border-[#244236]'
                  }`}
                />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#7F968B] whitespace-nowrap shrink-0">
          <MoveHorizontal className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
          <span>{t.surprise.dragHint}</span>
        </span>
      </div>

      {/* Unified Horizontal Manually Swipeable Slide Rail */}
      <div className="relative py-5 sm:py-6">
        <div
          ref={railRef}
          onScroll={handleRailScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishMouseDrag}
          onPointerLeave={finishMouseDrag}
          onPointerCancel={finishMouseDrag}
          className={`flex gap-4 sm:gap-5 overflow-x-auto px-4 sm:px-7 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging
              ? 'cursor-grabbing select-none snap-none'
              : 'cursor-grab snap-x snap-mandatory scroll-smooth'
          }`}
        >
          {activePool.map((spot, idx) => {
            const archival = archivalMap.get(spot.id);
            if (!archival) return null;
            const isAddedHere = addedSpotId === spot.id && addedDayTitle;
            const hasNext = idx < activePool.length - 1;

            return (
              <article
                key={spot.id}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                className="snap-center shrink-0 w-[92%] sm:w-[88%] lg:w-[86%] rounded-2xl border border-[#223F34] bg-[#0B1914] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-lg shadow-black/25"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (suppressClickRef.current) return;
                    onOpenSpotDetail(spot.id);
                  }}
                  className="lg:col-span-5 text-left block group cursor-pointer relative overflow-hidden"
                  aria-label={`${spot.name} — ${t.surprise.openDetail}`}
                >
                  <SpotMedia
                    spot={spot}
                    aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[290px]"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#07110E]/82 backdrop-blur-sm border border-[#254438] font-mono text-[11px] font-semibold text-[#E5A93B] tabular-nums">
                    {String(idx + 1).padStart(2, '0')} / {activePool.length}
                  </span>
                </button>

                <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#8BA398]">
                      <span className="font-mono font-semibold text-[#6EE7B7]">
                        {getRegionLabel(spot.region, lang)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#E5A93B] font-medium">
                        {getCategoryLabel(spot.category, lang)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{archival.eraOrBuilt}</span>
                      {spot.priceTier && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{getPriceTierLabel(spot.priceTier, lang)}</span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (suppressClickRef.current) return;
                        onOpenSpotDetail(spot.id);
                      }}
                      className="mt-2 text-left font-display text-2xl sm:text-3xl font-bold text-[#F3F5F2] hover:text-[#E5A93B] transition-colors cursor-pointer"
                    >
                      {spot.name}
                    </button>

                    <p className="mt-2 text-sm leading-relaxed text-[#C8D6CF] line-clamp-3">
                      {spot.description}
                    </p>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="rounded-xl border border-[#1B3329] bg-[#08130F] p-3">
                        <p className="inline-flex items-center gap-1.5 font-semibold text-[#E5A93B]">
                          <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.surprise.physicalScale}</span>
                        </p>
                        <p className="mt-1 text-[#A8BEB4] line-clamp-2">
                          {archival.dimensionsOrScale}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#1B3329] bg-[#08130F] p-3">
                        <p className="inline-flex items-center gap-1.5 font-semibold text-[#6EE7B7]">
                          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.surprise.admissionTime}</span>
                        </p>
                        <p className="mt-1 text-[#A8BEB4] line-clamp-2">
                          {spot.bestTime} · {archival.admissionFee}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#1A3128] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          if (suppressClickRef.current) return;
                          onOpenSpotDetail(spot.id);
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-xl transition-colors cursor-pointer"
                      >
                        <span>{t.surprise.openDetail}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>

                      {itineraryDays.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            if (suppressClickRef.current) return;
                            handleQuickAddFirstDay(spot.id);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#F3F5F2] bg-[#132820] border border-[#254438] hover:border-[#E5A93B]/60 rounded-xl transition-colors cursor-pointer"
                        >
                          <CalendarPlus className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                          <span>
                            {isAddedHere
                              ? t.surprise.addedToDay(addedDayTitle)
                              : t.surprise.addToItinerary}
                          </span>
                        </button>
                      )}
                    </div>

                    {hasNext && (
                      <button
                        type="button"
                        onClick={() => scrollToSlide(idx + 1)}
                        className="text-xs font-semibold text-[#9BB2A7] hover:text-[#E5A93B] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {t.surprise.nextSpotBtn}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
