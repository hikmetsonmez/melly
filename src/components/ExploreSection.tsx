import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/baliSpots';
import { getLocalizedRegionChapters } from '../data/localizedData';
import { CATEGORY_PREVIEW_IMAGES, REGION_PREVIEW_IMAGES } from '../data/spotImages';
import { useLanguage } from '../i18n/LanguageContext';
import {
  formatCoords,
  getCategoryLabel,
  getPriceTierLabel,
  getRegionLabel,
} from '../i18n/translations';
import type {
  BaliRegion,
  BaliSpot,
  ItineraryDay,
  NavSection,
  SpotCategory,
  VisitedRecord,
} from '../types/bali';
import { HomepageCommandDeck } from './HomepageCommandDeck';
import { SpotMedia } from './SpotMedia';
import { SurpriseMeExplorer } from './SurpriseMeExplorer';

interface ExploreSectionProps {
  spots: BaliSpot[];
  visited: Record<string, VisitedRecord>;
  savedSpotIds: string[];
  itineraryDays: ItineraryDay[];
  onToggleVisited: (spotId: string) => void;
  onToggleSaved: (spotId: string) => void;
  onAddSpotToDay: (dayId: string, spotId: string) => void;
  onAddCustomSpot: (spot: BaliSpot) => void;
  onNavigate: (section: NavSection) => void;
  onOpenSpotDetail: (spotId: string) => void;
}

const CATEGORIES: Array<'All' | SpotCategory> = [
  'All',
  'Temples',
  'Fine Dining & Restaurants',
  'Beaches & Surf',
  'Beach Clubs',
  'Waterfalls & Nature',
  'Warungs & Cafes',
  'Markets & Hidden Gems',
];

export function ExploreSection({
  spots,
  visited,
  savedSpotIds,
  itineraryDays,
  onToggleVisited,
  onToggleSaved,
  onAddSpotToDay,
  onAddCustomSpot,
  onNavigate,
  onOpenSpotDetail,
}: ExploreSectionProps) {
  const { lang, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | SpotCategory>('All');
  const [showUnvisitedOnly, setShowUnvisitedOnly] = useState(false);
  const [activeRegionId, setActiveRegionId] = useState<BaliRegion>('Uluwatu');
  const [expandedRegions, setExpandedRegions] = useState<BaliRegion[]>(['Uluwatu']);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Manual horizontal scroll & drag state for the numbered region strip
  const regionRailRef = useRef<HTMLDivElement | null>(null);
  const railDragRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    didDrag: false,
  });
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Add custom spot form state
  const [customName, setCustomName] = useState('');
  const [customRegion, setCustomRegion] = useState<BaliRegion>('Uluwatu');
  const [customCategory, setCustomCategory] = useState<SpotCategory>('Warungs & Cafes');
  const [customDescription, setCustomDescription] = useState('');
  const [customAddress, setCustomAddress] = useState('');
  const [customHours, setCustomHours] = useState('2');

  const regionChapters = useMemo(() => getLocalizedRegionChapters(lang), [lang]);
  const localeCode = lang === 'tr' ? 'tr' : lang === 'de' ? 'de' : 'en';

  const filteredSpots = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase(localeCode);
    return spots.filter((spot) => {
      if (selectedCategory !== 'All' && spot.category !== selectedCategory) return false;
      if (showUnvisitedOnly && visited[spot.id]) return false;
      if (!q) return true;
      return (
        spot.name.toLocaleLowerCase(localeCode).includes(q) ||
        spot.indonesianName.toLocaleLowerCase(localeCode).includes(q) ||
        spot.region.toLocaleLowerCase(localeCode).includes(q) ||
        getRegionLabel(spot.region, lang).toLocaleLowerCase(localeCode).includes(q) ||
        spot.category.toLocaleLowerCase(localeCode).includes(q) ||
        getCategoryLabel(spot.category, lang).toLocaleLowerCase(localeCode).includes(q) ||
        spot.shortDescription.toLocaleLowerCase(localeCode).includes(q)
      );
    });
  }, [spots, searchQuery, selectedCategory, showUnvisitedOnly, visited, lang, localeCode]);

  const spotsByRegion = useMemo(() => {
    const map = new Map<BaliRegion, BaliSpot[]>();
    for (const ch of regionChapters) {
      map.set(ch.id, []);
    }
    for (const spot of filteredSpots) {
      const bucket = map.get(spot.region);
      if (bucket) {
        bucket.push(spot);
      } else {
        map.get('Uluwatu')?.push(spot);
      }
    }
    return map;
  }, [filteredSpots, regionChapters]);

  const totalByRegion = useMemo(() => {
    const counts: Record<BaliRegion, { total: number; visitedCount: number }> = {
      Uluwatu: { total: 0, visitedCount: 0 },
      Ubud: { total: 0, visitedCount: 0 },
      Canggu: { total: 0, visitedCount: 0 },
      Seminyak: { total: 0, visitedCount: 0 },
      'Nusa Penida': { total: 0, visitedCount: 0 },
      'East Bali': { total: 0, visitedCount: 0 },
      'North & Kintamani': { total: 0, visitedCount: 0 },
      'Sanur & Nusa Dua': { total: 0, visitedCount: 0 },
      'West Bali & Tabanan': { total: 0, visitedCount: 0 },
    };
    for (const spot of spots) {
      const entry = counts[spot.region] ?? counts.Uluwatu;
      entry.total += 1;
      if (visited[spot.id]) entry.visitedCount += 1;
    }
    return counts;
  }, [spots, visited]);

  // Track active regional chapter while scrolling
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const idAttr = visible[0].target.getAttribute('data-region-id') as BaliRegion | null;
          if (idAttr) setActiveRegionId(idAttr);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.35] },
    );

    regionChapters.forEach((chapter) => {
      const el = document.getElementById(chapter.slug);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [filteredSpots.length, regionChapters]);

  // Close open add modal on Escape key
  useEffect(() => {
    if (!isAddModalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsAddModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAddModalOpen]);

  const updateRailScrollState = useCallback(() => {
    const el = regionRailRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateRailScrollState();
    window.addEventListener('resize', updateRailScrollState);
    return () => window.removeEventListener('resize', updateRailScrollState);
  }, [updateRailScrollState, lang]);

  const scrollRegionRail = (direction: -1 | 1) => {
    const el = regionRailRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 260, behavior: 'smooth' });
  };

  const handleRailMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = regionRailRef.current;
    if (!el || e.button !== 0) return;
    railDragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      didDrag: false,
    };
  };

  const handleRailMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = regionRailRef.current;
    if (!el || !railDragRef.current.active) return;
    const dx = e.clientX - railDragRef.current.startX;
    if (Math.abs(dx) > 6) {
      railDragRef.current.didDrag = true;
    }
    if (railDragRef.current.didDrag) {
      e.preventDefault();
      el.scrollLeft = railDragRef.current.startScrollLeft - dx;
    }
  };

  const handleRailMouseUpOrLeave = () => {
    railDragRef.current.active = false;
  };

  const toggleRegion = (regionId: BaliRegion) => {
    setActiveRegionId(regionId);
    setExpandedRegions((prev) =>
      prev.includes(regionId)
        ? prev.filter((id) => id !== regionId)
        : [...prev, regionId],
    );
  };

  const scrollToRegion = (slug: string, regionId: BaliRegion) => {
    setActiveRegionId(regionId);
    setExpandedRegions((prev) => (prev.includes(regionId) ? prev : [...prev, regionId]));
    window.requestAnimationFrame(() => {
      const el = document.getElementById(slug);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 148;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    });
  };

  const handleCreateCustomSpot = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = customName.trim();
    if (!trimmedName) return;

    const regionLabel = getRegionLabel(customRegion, lang);
    const id = `custom-${Date.now()}`;
    const newSpot: BaliSpot = {
      id,
      name: trimmedName,
      indonesianName: customAddress.trim() || `${trimmedName}, ${customRegion}`,
      region: customRegion,
      category: customCategory,
      shortDescription:
        customDescription.trim() || t.explore.customShortFallback(regionLabel),
      description:
        customDescription.trim() || t.explore.customDescFallback(regionLabel),
      lat: -8.65,
      lng: 115.22,
      mapsQuery: customAddress.trim()
        ? `${trimmedName}, ${customAddress.trim()}, Bali, Indonesia`
        : `${trimmedName}, ${customRegion}, Bali, Indonesia`,
      bestTime: t.explore.customBestTime,
      durationHours: Math.max(0.5, Number(customHours) || 2),
      priceTier: 'Mid-Range',
      etiquetteTip: t.explore.customEtiquette,
      localPhrase: {
        indonesian: `Tolong antar saya ke ${trimmedName}.`,
        meaning: t.explore.customPhraseMeaning(trimmedName),
      },
      topographicTone: 'amber',
      isCustom: true,
    };

    onAddCustomSpot(newSpot);
    setCustomName('');
    setCustomDescription('');
    setCustomAddress('');
    setCustomHours('2');
    setIsAddModalOpen(false);
  };

  const visibleChapters = regionChapters.filter(
    (ch) => (spotsByRegion.get(ch.id)?.length ?? 0) > 0,
  );
  const isFilterActive =
    searchQuery.trim().length > 0 || selectedCategory !== 'All' || showUnvisitedOnly;

  return (
    <div className="space-y-10 min-w-0 max-w-full overflow-x-clip">
      {/* Atmospheric Midnight Jungle Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-[#1E372D] bg-[#0B1914]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between relative z-10">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#E5A93B]">
                {t.hero.kicker}
              </p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F3F5F2] leading-[1.06] text-balance">
                {t.hero.headline}
              </h1>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A8BEB4] max-w-xl">
                {t.hero.subtitle}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToRegion('region-uluwatu', 'Uluwatu')}
                className="px-5 py-3 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors ease-settle whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.hero.ctaExplore}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('itinerary')}
                className="px-5 py-3 text-sm font-semibold text-[#F3F5F2] bg-[#132820] border border-[#254438] hover:bg-[#1A352B] rounded-lg transition-colors ease-settle whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.hero.ctaItinerary}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('emergency')}
                className="px-3 py-3 text-sm font-medium text-[#A8BEB4] hover:text-[#F3F5F2] underline underline-offset-4 decoration-[#2D4D40] hover:decoration-[#E5A93B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.hero.ctaEmergency}
              </button>
            </div>

            <div className="mt-8 pt-5 border-t border-[#1A3128] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#8BA398] tabular-nums">
              <span>
                <strong className="text-[#F3F5F2] font-semibold">{spots.length}</strong>{' '}
                {t.hero.statSpots}
              </span>
              <span>
                <strong className="text-[#F3F5F2] font-semibold">9</strong> {t.hero.statRegions}
              </span>
              <span>
                <strong className="text-[#6EE7B7] font-semibold">7</strong>{' '}
                {t.hero.statCategories}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[440px]">
            <img
              src={HERO_IMAGE_URL}
              alt={t.hero.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07110E]/85 via-transparent to-[#07110E]/20 lg:bg-gradient-to-r lg:from-[#0B1914] lg:via-[#0B1914]/20 lg:to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono text-[#E5A93B]">
                  {formatCoords(-8.4095, 115.1889, lang)}
                </p>
                <p className="font-display text-base font-semibold text-[#F3F5F2]">
                  {t.hero.imageCaption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F3F5F2] bg-[#07110E]/75 hover:bg-[#07110E] border border-[#2B4B3E] backdrop-blur-sm rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                <span>{t.hero.addCustomSpot}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Functional Bali Command Deck */}
      <HomepageCommandDeck
        spots={spots}
        visited={visited}
        itineraryDays={itineraryDays}
        onNavigate={onNavigate}
        onOpenSpotDetail={onOpenSpotDetail}
        onJumpToRegion={(regionId) => {
          const target = regionChapters.find((ch) => ch.id === regionId);
          if (target) {
            scrollToRegion(target.slug, target.id);
          }
        }}
      />

      {/* Surprise Me Manual Horizontal Swipeable Carousel */}
      <SurpriseMeExplorer
        spots={spots}
        visited={visited}
        itineraryDays={itineraryDays}
        onOpenSpotDetail={onOpenSpotDetail}
        onAddSpotToDay={onAddSpotToDay}
      />

      {/* Sticky Contained Regional Jump Bar & Global Filters */}
      <section
        aria-label={t.explore.filtersAria}
        className="sticky top-[64px] md:top-16 z-30 w-full max-w-full overflow-hidden rounded-2xl px-3.5 sm:px-4 py-3.5 bg-[#07110E]/95 backdrop-blur-md border border-[#1A3128] space-y-3 shadow-lg shadow-black/25"
      >
        {/* Manual Left-Right Swipeable Numbered Region Strip (Zero Overflow) */}
        <div className="flex items-center gap-1.5 w-full min-w-0">
          <button
            type="button"
            onClick={() => scrollRegionRail(-1)}
            disabled={!canScrollLeft}
            aria-label={t.explore.scrollRegionsLeftAria}
            className="h-9 w-8 rounded-lg bg-[#0D1C17] border border-[#1E372D] hover:border-[#325748] text-[#C8D6CF] hover:text-[#F3F5F2] flex items-center justify-center shrink-0 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-default"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            ref={regionRailRef}
            onScroll={updateRailScrollState}
            onMouseDown={handleRailMouseDown}
            onMouseMove={handleRailMouseMove}
            onMouseUp={handleRailMouseUpOrLeave}
            onMouseLeave={handleRailMouseUpOrLeave}
            className="flex-1 min-w-0 flex items-center gap-2 overflow-x-auto scroll-smooth select-none touch-pan-x cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-0.5"
          >
            {regionChapters.map((chapter) => {
              const counts = totalByRegion[chapter.id];
              const filteredCount = spotsByRegion.get(chapter.id)?.length ?? 0;
              const isOpen = isFilterActive || expandedRegions.includes(chapter.id);
              const isActive = activeRegionId === chapter.id;

              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => {
                    if (railDragRef.current.didDrag) {
                      railDragRef.current.didDrag = false;
                      return;
                    }
                    scrollToRegion(chapter.slug, chapter.id);
                  }}
                  className={`inline-flex items-center gap-2 pl-1.5 pr-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#E5A93B] text-[#07110E] border-[#E5A93B]'
                      : isOpen
                        ? 'bg-[#152B23] text-[#F3F5F2] border-[#2E5445]'
                        : 'bg-[#0D1C17] text-[#C8D6CF] border-[#1E372D] hover:border-[#325748] hover:text-[#F3F5F2]'
                  }`}
                >
                  <img
                    src={REGION_PREVIEW_IMAGES[chapter.id]}
                    alt={getRegionLabel(chapter.id, lang)}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`h-6 w-8 rounded-md object-cover shrink-0 border ${
                      isActive ? 'border-[#07110E]/30' : 'border-[#254438]'
                    }`}
                  />
                  <span className="font-mono text-[10px] opacity-75">{chapter.chapterNumber}</span>
                  <span>{getRegionLabel(chapter.id, lang)}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#07110E]/80' : 'text-[#7F968B]'
                    }`}
                  >
                    {filteredCount !== counts.total
                      ? `${filteredCount}/${counts.total}`
                      : counts.total}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollRegionRail(1)}
            disabled={!canScrollRight}
            aria-label={t.explore.scrollRegionsRightAria}
            className="h-9 w-8 rounded-lg bg-[#0D1C17] border border-[#1E372D] hover:border-[#325748] text-[#C8D6CF] hover:text-[#F3F5F2] flex items-center justify-center shrink-0 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-default"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Search & Category Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-2.5 min-w-0">
          <div className="relative lg:w-72 shrink-0">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#7F968B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.explore.searchPlaceholder}
              aria-label={t.explore.searchAria}
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#0D1C17] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto flex-1 min-w-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const label = cat === 'All' ? t.common.all : getCategoryLabel(cat, lang);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`inline-flex items-center gap-2 pl-1.5 pr-3 py-1 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#19352B] text-[#E5A93B] border border-[#2F5949]'
                      : 'bg-[#0B1713] text-[#9BB2A7] border border-[#193027] hover:text-[#F3F5F2] hover:bg-[#12241D]'
                  }`}
                >
                  <img
                    src={CATEGORY_PREVIEW_IMAGES[cat]}
                    alt={label}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`h-5 w-7 rounded object-cover shrink-0 border ${
                      active ? 'border-[#E5A93B]/60' : 'border-[#213D32]'
                    }`}
                  />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowUnvisitedOnly((prev) => !prev)}
            aria-pressed={showUnvisitedOnly}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto ${
              showUnvisitedOnly
                ? 'bg-[#10B981]/15 text-[#6EE7B7] border-[#10B981]/50'
                : 'bg-[#0D1C17] text-[#9BB2A7] border-[#1E372D] hover:text-[#F3F5F2]'
            }`}
          >
            {t.explore.unvisitedOnly}
          </button>
        </div>
      </section>

      {/* Stacked Dedicated Regional Chapters */}
      {visibleChapters.length === 0 ? (
        <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-12 text-center">
          <p className="font-display text-xl font-bold text-[#F3F5F2]">
            {t.explore.emptyTitle}
          </p>
          <p className="mt-1.5 text-sm text-[#9BB2A7]">{t.explore.emptySubtitle}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setShowUnvisitedOnly(false);
            }}
            className="mt-5 px-5 py-2.5 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors cursor-pointer"
          >
            {t.explore.resetFilters}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F3F5F2]">
                {t.explore.regionDirectoryTitle}
              </h2>
              <p className="mt-0.5 text-xs text-[#8BA398]">{t.explore.regionDirectoryHint}</p>
            </div>
          </div>

          {visibleChapters.map((chapter) => {
            const chapterSpots = spotsByRegion.get(chapter.id) ?? [];
            const regionCounts = totalByRegion[chapter.id];
            const isExpanded = isFilterActive || expandedRegions.includes(chapter.id);
            const leadSpot =
              chapterSpots.find((s) => s.id === chapter.leadSpotId) ?? chapterSpots[0];
            const restSpots = chapterSpots.filter((s) => s.id !== leadSpot?.id);

            return (
              <section
                key={chapter.id}
                id={chapter.slug}
                data-region-id={chapter.id}
                aria-labelledby={`heading-${chapter.slug}`}
                className="scroll-mt-36 space-y-5"
              >
                {/* Collapsible Editorial Region Category Header */}
                <div
                  className={`rounded-2xl border transition-colors bg-gradient-to-br from-[#0F211B] via-[#0C1B16] to-[#0A1511] ${
                    isExpanded
                      ? 'border-[#2B4E40]'
                      : 'border-[#1E372D] hover:border-[#305748]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleRegion(chapter.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`panel-${chapter.slug}`}
                    className="w-full text-left p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 cursor-pointer group"
                  >
                    <div className="flex items-start sm:items-center gap-4 max-w-3xl min-w-0">
                      <div className="relative h-20 w-28 sm:h-24 sm:w-36 rounded-xl overflow-hidden border border-[#254438] bg-[#07110E] shrink-0">
                        <img
                          src={REGION_PREVIEW_IMAGES[chapter.id]}
                          alt={`${chapter.title} — Bali`}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-settle group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07110E]/75 via-transparent to-transparent"
                        />
                        <span className="absolute bottom-1.5 left-2 font-mono text-[10px] font-bold text-[#E5A93B]">
                          {chapter.chapterNumber}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#8BA398]">
                          <span className="font-mono font-semibold text-[#E5A93B]">
                            {chapter.chapterNumber}. {getRegionLabel(chapter.id, lang)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{chapter.subtitle}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {t.explore.regionSpotsCount(chapterSpots.length)}
                          </span>
                        </div>

                        <h3
                          id={`heading-${chapter.slug}`}
                          className="mt-1 font-display text-lg sm:text-2xl font-bold tracking-tight text-[#F3F5F2] group-hover:text-[#E5A93B] transition-colors"
                        >
                          {chapter.title}
                        </h3>
                        <p
                          className={`mt-1 text-xs sm:text-sm leading-relaxed text-[#B5C4BC] ${
                            isExpanded ? '' : 'line-clamp-2 sm:line-clamp-1'
                          }`}
                        >
                          {chapter.overview}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0">
                      <div className="lg:text-right space-y-0.5">
                        <p className="font-mono text-xs sm:text-sm font-semibold text-[#6EE7B7] tabular-nums">
                          {regionCounts.visitedCount} / {regionCounts.total}{' '}
                          {t.explore.visitedCountSuffix}
                        </p>
                        <p className="text-[11px] text-[#8BA398]">{chapter.bestWindow}</p>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                          isExpanded
                            ? 'bg-[#173027] text-[#E5A93B] border-[#2C5344]'
                            : 'bg-[#07110E] text-[#D6E1DB] border-[#234135]'
                        }`}
                      >
                        <span>
                          {isExpanded ? t.explore.closeRegionBtn : t.explore.openRegionBtn}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-[#E5A93B]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#1A3128] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#9BB2A7]">
                      <p className="flex items-start sm:items-center gap-2">
                        <Compass
                          className="h-3.5 w-3.5 text-[#E5A93B] shrink-0 mt-0.5 sm:mt-0"
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="text-[#F3F5F2] font-medium">
                            {t.explore.transportLabel}
                          </strong>{' '}
                          {chapter.transportTip}
                        </span>
                      </p>
                      <span className="font-mono text-[11px] text-[#7F968B] tabular-nums shrink-0">
                        {chapter.coordinatesLabel}
                      </span>
                    </div>
                  )}
                </div>

                {/* Asymmetric Regional Spots Grid — Rendered Only When Region Is Expanded */}
                {isExpanded && (
                <div
                  id={`panel-${chapter.slug}`}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pb-4"
                >
                  {leadSpot && (
                    <article className="group md:col-span-2 overflow-hidden rounded-2xl border border-[#244236] bg-[#0D1C17] hover:border-[#E5A93B]/60 transition-colors grid grid-cols-1 sm:grid-cols-12">
                      <button
                        type="button"
                        onClick={() => onOpenSpotDetail(leadSpot.id)}
                        aria-label={`${leadSpot.name} — ${t.explore.inspectSpot}`}
                        className="sm:col-span-6 block h-full text-left cursor-pointer"
                      >
                        <SpotMedia
                          spot={leadSpot}
                          aspectClass="aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-[280px]"
                        />
                      </button>

                      <div className="sm:col-span-6 p-5 sm:p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#8BA398]">
                            <span className="font-semibold text-[#E5A93B]">
                              {t.explore.regionSpotlight}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{getCategoryLabel(leadSpot.category, lang)}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {leadSpot.durationHours} {t.common.hoursShort}
                            </span>
                            {visited[leadSpot.id] && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-[#6EE7B7]">
                                  {t.explore.visitedBadge}
                                </span>
                              </>
                            )}
                          </div>

                          <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#F3F5F2] leading-snug">
                            <button
                              type="button"
                              onClick={() => onOpenSpotDetail(leadSpot.id)}
                              className="text-left inline-flex items-baseline gap-1.5 hover:text-[#E5A93B] transition-colors cursor-pointer"
                            >
                              <span>{leadSpot.name}</span>
                              <ArrowUpRight
                                className="h-4 w-4 shrink-0 text-[#7F968B] group-hover:text-[#E5A93B]"
                                aria-hidden="true"
                              />
                            </button>
                          </h3>

                          <p className="mt-1 text-xs text-[#7F968B]">{leadSpot.indonesianName}</p>
                          <p className="mt-3 text-sm leading-relaxed text-[#B5C4BC]">
                            {leadSpot.shortDescription}
                          </p>

                          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#8BA398] tabular-nums">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                              {leadSpot.bestTime}
                            </span>
                            {leadSpot.priceTier && (
                              <span>· {getPriceTierLabel(leadSpot.priceTier, lang)}</span>
                            )}
                          </div>
                        </div>

                        <div className="mt-5 pt-4 border-t border-[#193027] flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onToggleVisited(leadSpot.id)}
                              aria-pressed={Boolean(visited[leadSpot.id])}
                              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                visited[leadSpot.id]
                                  ? 'bg-[#10B981] text-[#05120D] hover:bg-[#34D399]'
                                  : 'bg-[#152B23] text-[#E8EDE9] hover:bg-[#1E3B30]'
                              }`}
                            >
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>
                                {visited[leadSpot.id]
                                  ? t.explore.visitedBadge
                                  : t.explore.markVisited}
                              </span>
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleSaved(leadSpot.id)}
                              aria-pressed={savedSpotIds.includes(leadSpot.id)}
                              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                savedSpotIds.includes(leadSpot.id)
                                  ? 'border-[#E5A93B]/50 bg-[#E5A93B]/15 text-[#F5C45E]'
                                  : 'border-[#234034] bg-[#0B1713] text-[#A8BEB4] hover:text-[#F3F5F2]'
                              }`}
                            >
                              <Bookmark
                                className={`h-3.5 w-3.5 ${
                                  savedSpotIds.includes(leadSpot.id) ? 'fill-current' : ''
                                }`}
                                aria-hidden="true"
                              />
                              <span>
                                {savedSpotIds.includes(leadSpot.id)
                                  ? t.common.saved
                                  : t.common.save}
                              </span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onOpenSpotDetail(leadSpot.id)}
                            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>{t.explore.inspectSpot}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  )}

                  {restSpots.map((spot) => {
                    const isVisited = Boolean(visited[spot.id]);
                    const isSaved = savedSpotIds.includes(spot.id);

                    return (
                      <article
                        key={spot.id}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-[#1E372D] bg-[#0D1C17] hover:border-[#325949] transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => onOpenSpotDetail(spot.id)}
                          aria-label={`${spot.name} — ${t.explore.inspectSpot}`}
                          className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
                        >
                          <SpotMedia spot={spot} aspectClass="aspect-[16/10]" />
                        </button>

                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#8BA398]">
                            <span>{getCategoryLabel(spot.category, lang)}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {spot.durationHours} {t.common.hoursShort}
                            </span>
                            {spot.priceTier && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{getPriceTierLabel(spot.priceTier, lang)}</span>
                              </>
                            )}
                            {isVisited && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-[#6EE7B7]">
                                  {t.explore.visitedBadge}
                                </span>
                              </>
                            )}
                          </div>

                          <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#F3F5F2] leading-snug">
                            <button
                              type="button"
                              onClick={() => onOpenSpotDetail(spot.id)}
                              className="text-left inline-flex items-baseline gap-1.5 hover:text-[#E5A93B] transition-colors cursor-pointer"
                            >
                              <span>{spot.name}</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 shrink-0 text-[#7F968B] group-hover:text-[#E5A93B]"
                                aria-hidden="true"
                              />
                            </button>
                          </h3>

                          <p className="mt-2 text-sm leading-relaxed text-[#A8BEB4] line-clamp-2">
                            {spot.shortDescription}
                          </p>

                          <div className="mt-3 mb-5 flex items-center gap-1.5 text-xs text-[#7F968B] tabular-nums">
                            <Clock
                              className="h-3.5 w-3.5 shrink-0 text-[#E5A93B]/80"
                              aria-hidden="true"
                            />
                            <span className="truncate">{spot.bestTime}</span>
                          </div>

                          <div className="mt-auto pt-4 border-t border-[#182E25] flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onToggleVisited(spot.id)}
                                aria-pressed={isVisited}
                                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                  isVisited
                                    ? 'bg-[#10B981] text-[#05120D] hover:bg-[#34D399]'
                                    : 'bg-[#152B23] text-[#E8EDE9] hover:bg-[#1E3B30]'
                                }`}
                              >
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>
                                  {isVisited ? t.explore.visitedBadge : t.explore.markShort}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() => onToggleSaved(spot.id)}
                                aria-pressed={isSaved}
                                aria-label={`${spot.name} — ${isSaved ? t.common.saved : t.common.save}`}
                                className={`inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                  isSaved
                                    ? 'border-[#E5A93B]/50 bg-[#E5A93B]/15 text-[#F5C45E]'
                                    : 'border-[#234034] bg-[#0B1713] text-[#A8BEB4] hover:text-[#F3F5F2]'
                                }`}
                              >
                                <Bookmark
                                  className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`}
                                  aria-hidden="true"
                                />
                                <span>{isSaved ? t.common.saved : t.common.save}</span>
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onOpenSpotDetail(spot.id)}
                              className="inline-flex items-center gap-1 px-2 py-2 text-xs font-semibold text-[#E5A93B] hover:text-[#F5C45E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <span>{t.explore.inspectShort}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* Add Custom Spot Modal */}
      {isAddModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-spot-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setIsAddModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#0D1C17] border border-[#244236] p-6 text-[#F3F5F2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 id="add-spot-title" className="font-display text-xl font-bold text-[#F3F5F2]">
                {t.explore.modalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                aria-label={t.explore.modalCloseAria}
                className="h-9 w-9 rounded-lg hover:bg-[#152B23] flex items-center justify-center text-[#9BB2A7] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCustomSpot} className="mt-5 space-y-4">
              <div>
                <label htmlFor="custom-spot-name" className="block text-xs font-medium text-[#9BB2A7]">
                  {t.explore.fieldName}
                </label>
                <input
                  id="custom-spot-name"
                  type="text"
                  required
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder={t.explore.fieldNamePlaceholder}
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="custom-spot-region" className="block text-xs font-medium text-[#9BB2A7]">
                    {t.explore.fieldRegion}
                  </label>
                  <select
                    id="custom-spot-region"
                    value={customRegion}
                    onChange={(e) => setCustomRegion(e.target.value as BaliRegion)}
                    className="mt-1.5 w-full px-3 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none"
                  >
                    {regionChapters.map((ch) => (
                      <option key={ch.id} value={ch.id} className="bg-[#0D1C17]">
                        {getRegionLabel(ch.id, lang)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="custom-spot-category" className="block text-xs font-medium text-[#9BB2A7]">
                    {t.explore.fieldCategory}
                  </label>
                  <select
                    id="custom-spot-category"
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value as SpotCategory)}
                    className="mt-1.5 w-full px-3 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none"
                  >
                    {CATEGORIES.filter((c): c is SpotCategory => c !== 'All').map((c) => (
                      <option key={c} value={c} className="bg-[#0D1C17]">
                        {getCategoryLabel(c, lang)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label htmlFor="custom-spot-address" className="block text-xs font-medium text-[#9BB2A7]">
                    {t.explore.fieldAddress}
                  </label>
                  <input
                    id="custom-spot-address"
                    type="text"
                    value={customAddress}
                    onChange={(e) => setCustomAddress(e.target.value)}
                    placeholder={t.explore.fieldAddressPlaceholder}
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="custom-spot-hours" className="block text-xs font-medium text-[#9BB2A7]">
                    {t.explore.fieldHours}
                  </label>
                  <input
                    id="custom-spot-hours"
                    type="number"
                    min="0.5"
                    max="12"
                    step="0.5"
                    value={customHours}
                    onChange={(e) => setCustomHours(e.target.value)}
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] tabular-nums focus:border-[#E5A93B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="custom-spot-desc" className="block text-xs font-medium text-[#9BB2A7]">
                  {t.explore.fieldNote}
                </label>
                <textarea
                  id="custom-spot-desc"
                  rows={2}
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                  placeholder={t.explore.fieldNotePlaceholder}
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 text-sm font-medium text-[#9BB2A7] hover:text-[#F3F5F2] cursor-pointer"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors cursor-pointer"
                >
                  {t.explore.submitSpot}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
