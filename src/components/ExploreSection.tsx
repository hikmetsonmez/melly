import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CalendarPlus,
  Check,
  Clock,
  Compass,
  ExternalLink,
  MapPin,
  Plus,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import {
  getGoogleMapsSpotUrl,
  HERO_IMAGE_URL,
  REGION_CHAPTERS,
} from '../data/baliSpots';
import type {
  BaliRegion,
  BaliSpot,
  ItineraryDay,
  NavSection,
  SpotCategory,
  VisitedRecord,
} from '../types/bali';
import { speakWithGeminiOrFallback } from '../utils/speech';
import { HomepageCommandDeck } from './HomepageCommandDeck';
import { SpotMedia } from './SpotMedia';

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
}

const CATEGORIES: Array<'All' | SpotCategory> = [
  'All',
  'Beaches & Surf',
  'Beach Clubs',
  'Temples',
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
}: ExploreSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | SpotCategory>('All');
  const [showUnvisitedOnly, setShowUnvisitedOnly] = useState(false);
  const [activeRegionId, setActiveRegionId] = useState<BaliRegion>('Uluwatu');
  const [activeSpot, setActiveSpot] = useState<BaliSpot | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [speakingSpotId, setSpeakingSpotId] = useState<string | null>(null);
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);

  // Add custom spot form state
  const [customName, setCustomName] = useState('');
  const [customRegion, setCustomRegion] = useState<BaliRegion>('Uluwatu');
  const [customCategory, setCustomCategory] = useState<SpotCategory>('Warungs & Cafes');
  const [customDescription, setCustomDescription] = useState('');
  const [customAddress, setCustomAddress] = useState('');
  const [customHours, setCustomHours] = useState('2');

  const filteredSpots = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return spots.filter((spot) => {
      if (selectedCategory !== 'All' && spot.category !== selectedCategory) return false;
      if (showUnvisitedOnly && visited[spot.id]) return false;
      if (!q) return true;
      return (
        spot.name.toLowerCase().includes(q) ||
        spot.indonesianName.toLowerCase().includes(q) ||
        spot.region.toLowerCase().includes(q) ||
        spot.category.toLowerCase().includes(q) ||
        spot.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [spots, searchQuery, selectedCategory, showUnvisitedOnly, visited]);

  const spotsByRegion = useMemo(() => {
    const map = new Map<BaliRegion, BaliSpot[]>();
    for (const ch of REGION_CHAPTERS) {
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
  }, [filteredSpots]);

  const totalByRegion = useMemo(() => {
    const counts: Record<BaliRegion, { total: number; visitedCount: number }> = {
      Uluwatu: { total: 0, visitedCount: 0 },
      Ubud: { total: 0, visitedCount: 0 },
      Canggu: { total: 0, visitedCount: 0 },
      Seminyak: { total: 0, visitedCount: 0 },
      'Nusa Penida': { total: 0, visitedCount: 0 },
      'East Bali': { total: 0, visitedCount: 0 },
      'North & Kintamani': { total: 0, visitedCount: 0 },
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

    REGION_CHAPTERS.forEach((chapter) => {
      const el = document.getElementById(chapter.slug);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [filteredSpots.length]);

  const scrollToRegion = (slug: string, regionId: BaliRegion) => {
    setActiveRegionId(regionId);
    const el = document.getElementById(slug);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 136;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  const handlePlayPhrase = async (spot: BaliSpot) => {
    setSpeakingSpotId(spot.id);
    try {
      await speakWithGeminiOrFallback(spot.localPhrase.indonesian, 'id');
    } finally {
      setSpeakingSpotId(null);
    }
  };

  const handleQuickAddToDay = (dayId: string, spotId: string) => {
    onAddSpotToDay(dayId, spotId);
    const day = itineraryDays.find((d) => d.id === dayId);
    setAddedFeedback(`Added to ${day ? day.title : 'itinerary'}`);
    window.setTimeout(() => setAddedFeedback(null), 2200);
  };

  const handleCreateCustomSpot = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = customName.trim();
    if (!trimmedName) return;

    const id = `custom-${Date.now()}`;
    const newSpot: BaliSpot = {
      id,
      name: trimmedName,
      indonesianName: customAddress.trim() || `${trimmedName}, ${customRegion}`,
      region: customRegion,
      category: customCategory,
      shortDescription:
        customDescription.trim() ||
        `Personal saved destination in ${customRegion}, Bali.`,
      description:
        customDescription.trim() ||
        `Added to your ${customRegion} collection. Click Open in Google Maps for live turn-by-turn directions.`,
      lat: -8.65,
      lng: 115.22,
      mapsQuery: customAddress.trim()
        ? `${trimmedName}, ${customAddress.trim()}, Bali, Indonesia`
        : `${trimmedName}, ${customRegion}, Bali, Indonesia`,
      bestTime: 'Flexible',
      durationHours: Math.max(0.5, Number(customHours) || 2),
      priceTier: 'Mid-Range',
      etiquetteTip: 'Check local opening hours and dress respectfully near temple entrances.',
      localPhrase: {
        indonesian: `Tolong antar saya ke ${trimmedName}.`,
        meaning: `Please take me to ${trimmedName}.`,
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

  const visibleChapters = REGION_CHAPTERS.filter(
    (ch) => (spotsByRegion.get(ch.id)?.length ?? 0) > 0,
  );

  return (
    <div className="space-y-10">
      {/* Atmospheric Midnight Jungle Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-[#1E372D] bg-[#0B1914]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between relative z-10">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#E5A93B]">
                Pulau Dewata · Bali Field Guide &amp; Companion
              </p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F3F5F2] leading-[1.06] text-balance">
                Explore Bali region by region, from Uluwatu cliffs to Sidemen valleys
              </h1>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A8BEB4] max-w-xl">
                Curated beaches, reef breaks, hidden waterfalls, sacred springs, and family warungs across 7 distinct Bali regions—paired with live Indonesian translation, Rupiah conversion, Google Maps pins, and your daily itinerary.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToRegion('region-uluwatu', 'Uluwatu')}
                className="px-5 py-3 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors ease-settle whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Uluwatu First
              </button>
              <button
                type="button"
                onClick={() => onNavigate('itinerary')}
                className="px-5 py-3 text-sm font-semibold text-[#F3F5F2] bg-[#132820] border border-[#254438] hover:bg-[#1A352B] rounded-lg transition-colors ease-settle whitespace-nowrap shrink-0 cursor-pointer"
              >
                Build Daily Schedule
              </button>
              <button
                type="button"
                onClick={() => onNavigate('emergency')}
                className="px-3 py-3 text-sm font-medium text-[#A8BEB4] hover:text-[#F3F5F2] underline underline-offset-4 decoration-[#2D4D40] hover:decoration-[#E5A93B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Offline Emergency Guide
              </button>
            </div>

            <div className="mt-8 pt-5 border-t border-[#1A3128] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#8BA398] tabular-nums">
              <span>
                <strong className="text-[#F3F5F2] font-semibold">{spots.length}</strong> Bali Destinations
              </span>
              <span>
                <strong className="text-[#F3F5F2] font-semibold">7</strong> Regional Chapters
              </span>
              <span>
                <strong className="text-[#6EE7B7] font-semibold">100%</strong> Direct Google Maps Links
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[440px]">
            <img
              src={HERO_IMAGE_URL}
              alt="Balinese carved stone temple pavilion glowing with warm amber oil lanterns in misty midnight jungle"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07110E]/85 via-transparent to-[#07110E]/20 lg:bg-gradient-to-r lg:from-[#0B1914] lg:via-[#0B1914]/20 lg:to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono text-[#E5A93B]">8.4095°S, 115.1889°E</p>
                <p className="font-display text-base font-semibold text-[#F3F5F2]">
                  Twilight across the Island of the Gods
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F3F5F2] bg-[#07110E]/75 hover:bg-[#07110E] border border-[#2B4B3E] backdrop-blur-sm rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                <span>Add Custom Spot</span>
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
        onJumpToRegion={(regionId) => {
          const target = REGION_CHAPTERS.find((ch) => ch.id === regionId);
          if (target) {
            scrollToRegion(target.slug, target.id);
          }
        }}
      />

      {/* Sticky Regional Jump Bar & Global Filters */}
      <section
        aria-label="Region navigation and spot filters"
        className="sticky top-[64px] md:top-16 z-30 -mx-4 sm:-mx-6 px-4 sm:px-6 py-3.5 bg-[#07110E]/92 backdrop-blur-md border-y border-[#1A3128] space-y-3"
      >
        {/* Regional Chapter Jump Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
          {REGION_CHAPTERS.map((chapter) => {
            const counts = totalByRegion[chapter.id];
            const filteredCount = spotsByRegion.get(chapter.id)?.length ?? 0;
            const isActive = activeRegionId === chapter.id;

            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => scrollToRegion(chapter.slug, chapter.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#E5A93B] text-[#07110E] border-[#E5A93B]'
                    : 'bg-[#0D1C17] text-[#C8D6CF] border-[#1E372D] hover:border-[#325748] hover:text-[#F3F5F2]'
                }`}
              >
                <span className="font-mono text-[10px] opacity-75">{chapter.chapterNumber}</span>
                <span>{chapter.id}</span>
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

        {/* Search & Category Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-2.5">
          <div className="relative lg:w-72 shrink-0">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#7F968B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search beaches, temples, warungs..."
              aria-label="Search Bali destinations"
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#0D1C17] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto flex-1">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#19352B] text-[#E5A93B] border border-[#2F5949]'
                      : 'bg-[#0B1713] text-[#9BB2A7] border border-transparent hover:text-[#F3F5F2] hover:bg-[#12241D]'
                  }`}
                >
                  {cat}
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
            Unvisited Only
          </button>
        </div>
      </section>

      {/* Stacked Dedicated Regional Chapters */}
      {visibleChapters.length === 0 ? (
        <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-12 text-center">
          <p className="font-display text-xl font-bold text-[#F3F5F2]">
            No Bali destinations match those filters
          </p>
          <p className="mt-1.5 text-sm text-[#9BB2A7]">
            Clear your search or category filter to view all 7 regional chapters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setShowUnvisitedOnly(false);
            }}
            className="mt-5 px-5 py-2.5 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-16">
          {visibleChapters.map((chapter) => {
            const chapterSpots = spotsByRegion.get(chapter.id) ?? [];
            const regionCounts = totalByRegion[chapter.id];
            const leadSpot =
              chapterSpots.find((s) => s.id === chapter.leadSpotId) ?? chapterSpots[0];
            const restSpots = chapterSpots.filter((s) => s.id !== leadSpot?.id);

            return (
              <section
                key={chapter.id}
                id={chapter.slug}
                data-region-id={chapter.id}
                aria-labelledby={`heading-${chapter.slug}`}
                className="scroll-mt-36 space-y-6"
              >
                {/* Editorial Region Chapter Header */}
                <div className="rounded-2xl border border-[#1E372D] bg-gradient-to-br from-[#0F211B] via-[#0C1B16] to-[#0A1511] p-6 sm:p-7">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#8BA398]">
                        <span className="font-mono font-semibold text-[#E5A93B]">
                          {chapter.chapterNumber}. {chapter.id}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{chapter.subtitle}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{chapter.coordinatesLabel}</span>
                      </div>

                      <h2
                        id={`heading-${chapter.slug}`}
                        className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F5F2]"
                      >
                        {chapter.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#B5C4BC]">
                        {chapter.overview}
                      </p>
                    </div>

                    <div className="lg:text-right shrink-0 space-y-1">
                      <p className="font-mono text-sm font-semibold text-[#6EE7B7] tabular-nums">
                        {regionCounts.visitedCount} / {regionCounts.total} visited
                      </p>
                      <p className="text-xs text-[#8BA398]">{chapter.bestWindow}</p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#1A3128] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#9BB2A7]">
                    <p className="flex items-start sm:items-center gap-2">
                      <Compass className="h-3.5 w-3.5 text-[#E5A93B] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                      <span>
                        <strong className="text-[#F3F5F2] font-medium">Getting around:</strong>{' '}
                        {chapter.transportTip}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Asymmetric Regional Spots Grid (Lead Spotlight + Standard Cards) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {leadSpot && (
                    <article className="group md:col-span-2 overflow-hidden rounded-2xl border border-[#244236] bg-[#0D1C17] hover:border-[#E5A93B]/60 transition-colors grid grid-cols-1 sm:grid-cols-12">
                      <a
                        href={getGoogleMapsSpotUrl(leadSpot)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${leadSpot.name} on Google Maps`}
                        className="sm:col-span-6 block h-full"
                      >
                        <SpotMedia spot={leadSpot} aspectClass="aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-[280px]" />
                      </a>

                      <div className="sm:col-span-6 p-5 sm:p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#8BA398]">
                            <span className="font-semibold text-[#E5A93B]">Regional Highlight</span>
                            <span aria-hidden="true">·</span>
                            <span>{leadSpot.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{leadSpot.durationHours}h</span>
                            {visited[leadSpot.id] && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-[#6EE7B7]">Visited</span>
                              </>
                            )}
                          </div>

                          <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#F3F5F2] leading-snug">
                            <a
                              href={getGoogleMapsSpotUrl(leadSpot)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-baseline gap-1.5 hover:text-[#E5A93B] transition-colors"
                            >
                              <span>{leadSpot.name}</span>
                              <ExternalLink
                                className="h-3.5 w-3.5 shrink-0 text-[#7F968B] group-hover:text-[#E5A93B]"
                                aria-hidden="true"
                              />
                            </a>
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
                            {leadSpot.priceTier && <span>· {leadSpot.priceTier}</span>}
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
                              <span>{visited[leadSpot.id] ? 'Visited' : 'Mark Visited'}</span>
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
                              <span>{savedSpotIds.includes(leadSpot.id) ? 'Saved' : 'Save'}</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => setActiveSpot(leadSpot)}
                            className="px-2.5 py-2 text-xs font-semibold text-[#E5A93B] hover:text-[#F5C45E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Field Guide
                          </button>
                        </div>
                      </div>
                    </article>
                  )}

                  {restSpots.map((spot) => {
                    const isVisited = Boolean(visited[spot.id]);
                    const isSaved = savedSpotIds.includes(spot.id);
                    const mapsUrl = getGoogleMapsSpotUrl(spot);

                    return (
                      <article
                        key={spot.id}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-[#1E372D] bg-[#0D1C17] hover:border-[#325949] transition-colors"
                      >
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${spot.name} on Google Maps`}
                          className="block focus-visible:outline-2 focus-visible:outline-offset-2"
                        >
                          <SpotMedia spot={spot} aspectClass="aspect-[16/10]" />
                        </a>

                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#8BA398]">
                            <span>{spot.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{spot.durationHours}h</span>
                            {spot.priceTier && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{spot.priceTier}</span>
                              </>
                            )}
                            {isVisited && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-[#6EE7B7]">Visited</span>
                              </>
                            )}
                          </div>

                          <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#F3F5F2] leading-snug">
                            <a
                              href={mapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-baseline gap-1.5 hover:text-[#E5A93B] transition-colors"
                            >
                              <span>{spot.name}</span>
                              <ExternalLink
                                className="h-3.5 w-3.5 shrink-0 text-[#7F968B] group-hover:text-[#E5A93B]"
                                aria-hidden="true"
                              />
                            </a>
                          </h3>

                          <p className="mt-2 text-sm leading-relaxed text-[#A8BEB4] line-clamp-2">
                            {spot.shortDescription}
                          </p>

                          <div className="mt-3 flex items-center gap-1.5 text-xs text-[#7F968B] tabular-nums">
                            <Clock className="h-3.5 w-3.5 shrink-0 text-[#E5A93B]/80" aria-hidden="true" />
                            <span className="truncate">{spot.bestTime}</span>
                          </div>

                          <div className="mt-auto pt-4 mt-5 border-t border-[#182E25] flex items-center justify-between gap-2">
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
                                <span>{isVisited ? 'Visited' : 'Visited'}</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => onToggleSaved(spot.id)}
                                aria-pressed={isSaved}
                                aria-label={isSaved ? `Remove ${spot.name} from saved` : `Save ${spot.name}`}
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
                                <span>{isSaved ? 'Saved' : 'Save'}</span>
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => setActiveSpot(spot)}
                              className="px-2 py-2 text-xs font-semibold text-[#E5A93B] hover:text-[#F5C45E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Details
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Spot Field Guide Detail Modal */}
      {activeSpot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="spot-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveSpot(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D1C17] border border-[#244236] text-[#F3F5F2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <SpotMedia spot={activeSpot} aspectClass="aspect-[16/9]" />
              <button
                type="button"
                onClick={() => setActiveSpot(null)}
                aria-label="Close location details"
                className="absolute top-3.5 right-3.5 h-10 w-10 rounded-full bg-[#07110E]/80 hover:bg-[#07110E] border border-[#2B4B3E] text-[#F3F5F2] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#8BA398]">
                  <span className="font-semibold text-[#E5A93B]">{activeSpot.region}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeSpot.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeSpot.durationHours} hours</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Best {activeSpot.bestTime}</span>
                  {activeSpot.priceTier && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{activeSpot.priceTier}</span>
                    </>
                  )}
                </div>
                <h3
                  id="spot-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[#F3F5F2]"
                >
                  {activeSpot.name}
                </h3>
                <p className="text-sm text-[#8BA398]">{activeSpot.indonesianName}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#C8D6CF]">
                  {activeSpot.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#1A3128]">
                <div>
                  <p className="text-xs font-semibold text-[#E5A93B]">Local Etiquette &amp; Tip</p>
                  <p className="mt-1.5 text-sm text-[#B5C4BC] leading-relaxed">
                    {activeSpot.etiquetteTip}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#6EE7B7]">Useful Phrase Here</p>
                  <p className="mt-1.5 text-sm font-medium text-[#F3F5F2]">
                    “{activeSpot.localPhrase.indonesian}”
                  </p>
                  <p className="mt-0.5 text-xs text-[#8BA398]">
                    {activeSpot.localPhrase.meaning}
                  </p>
                  <button
                    type="button"
                    onClick={() => handlePlayPhrase(activeSpot)}
                    disabled={speakingSpotId === activeSpot.id}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93B] hover:text-[#F5C45E] cursor-pointer disabled:opacity-50"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {speakingSpotId === activeSpot.id ? 'Playing...' : 'Listen in Indonesian'}
                    </span>
                  </button>
                </div>
              </div>

              {itineraryDays.length > 0 && (
                <div className="pt-4 border-t border-[#1A3128]">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#F3F5F2]">Schedule in Itinerary</p>
                    {addedFeedback && (
                      <span className="text-xs font-medium text-[#6EE7B7]">{addedFeedback}</span>
                    )}
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {itineraryDays.map((day, idx) => (
                      <button
                        key={day.id}
                        type="button"
                        onClick={() => handleQuickAddToDay(day.id, activeSpot.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#152B23] hover:bg-[#1E3B30] text-[#E8EDE9] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <CalendarPlus className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                        <span>
                          Day {idx + 1}: {day.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-[#1A3128] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleVisited(activeSpot.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      visited[activeSpot.id]
                        ? 'bg-[#10B981] text-[#05120D]'
                        : 'bg-[#152B23] text-[#F3F5F2] hover:bg-[#1E3B30]'
                    }`}
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>{visited[activeSpot.id] ? 'Marked Visited' : 'Mark as Visited'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleSaved(activeSpot.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-lg border border-[#244236] text-[#F3F5F2] hover:bg-[#152B23] transition-colors cursor-pointer"
                  >
                    <Bookmark
                      className={`h-4 w-4 ${
                        savedSpotIds.includes(activeSpot.id) ? 'fill-[#E5A93B] text-[#E5A93B]' : ''
                      }`}
                      aria-hidden="true"
                    />
                    <span>{savedSpotIds.includes(activeSpot.id) ? 'Saved' : 'Save Spot'}</span>
                  </button>
                </div>

                <a
                  href={getGoogleMapsSpotUrl(activeSpot)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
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
                Add Custom Bali Spot
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                aria-label="Close modal"
                className="h-9 w-9 rounded-lg hover:bg-[#152B23] flex items-center justify-center text-[#9BB2A7] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCustomSpot} className="mt-5 space-y-4">
              <div>
                <label htmlFor="custom-spot-name" className="block text-xs font-medium text-[#9BB2A7]">
                  Place Name
                </label>
                <input
                  id="custom-spot-name"
                  type="text"
                  required
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g., Mana Uluwatu or Seniman Coffee Studio"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="custom-spot-region" className="block text-xs font-medium text-[#9BB2A7]">
                    Region Chapter
                  </label>
                  <select
                    id="custom-spot-region"
                    value={customRegion}
                    onChange={(e) => setCustomRegion(e.target.value as BaliRegion)}
                    className="mt-1.5 w-full px-3 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none"
                  >
                    {REGION_CHAPTERS.map((ch) => (
                      <option key={ch.id} value={ch.id} className="bg-[#0D1C17]">
                        {ch.id}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="custom-spot-category" className="block text-xs font-medium text-[#9BB2A7]">
                    Category
                  </label>
                  <select
                    id="custom-spot-category"
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value as SpotCategory)}
                    className="mt-1.5 w-full px-3 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none"
                  >
                    {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c} className="bg-[#0D1C17]">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label htmlFor="custom-spot-address" className="block text-xs font-medium text-[#9BB2A7]">
                    Area / Street for Google Maps (optional)
                  </label>
                  <input
                    id="custom-spot-address"
                    type="text"
                    value={customAddress}
                    onChange={(e) => setCustomAddress(e.target.value)}
                    placeholder="e.g., Jl. Pantai Suluban, Pecatu"
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="custom-spot-hours" className="block text-xs font-medium text-[#9BB2A7]">
                    Est. Hours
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
                  Short Note
                </label>
                <textarea
                  id="custom-spot-desc"
                  rows={2}
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                  placeholder="Why you want to visit or what to order here..."
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 text-sm font-medium text-[#9BB2A7] hover:text-[#F3F5F2] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors cursor-pointer"
                >
                  Save Spot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
