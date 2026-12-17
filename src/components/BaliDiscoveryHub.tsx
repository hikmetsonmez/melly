import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  Compass,
  LayoutGrid,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  CATEGORY_PREVIEW_IMAGES,
  LOCAL_BALI_IMAGES,
  REGION_PREVIEW_IMAGES,
} from '../data/spotImages';
import { useLanguage } from '../i18n/LanguageContext';
import { getCategoryLabel, getRegionLabel } from '../i18n/translations';
import type { BaliRegion, RegionChapterMeta, SpotCategory } from '../types/bali';

export const DISCOVERY_CATEGORIES: Array<'All' | SpotCategory> = [
  'All',
  'Temples',
  'Fine Dining & Restaurants',
  'Beaches & Surf',
  'Beach Clubs',
  'Waterfalls & Nature',
  'Warungs & Cafes',
  'Markets & Hidden Gems',
];

interface BaliDiscoveryHubProps {
  regionChapters: RegionChapterMeta[];
  selectedRegion: 'All' | BaliRegion;
  selectedCategory: 'All' | SpotCategory;
  searchQuery: string;
  showUnvisitedOnly: boolean;
  totalMatchingCount: number;
  regionCounts: Record<'All' | BaliRegion, number>;
  categoryCounts: Record<'All' | SpotCategory, number>;
  onSelectRegion: (region: 'All' | BaliRegion) => void;
  onSelectCategory: (category: 'All' | SpotCategory) => void;
  onSearchChange: (value: string) => void;
  onToggleUnvisited: () => void;
  onResetFilters: () => void;
}

export function BaliDiscoveryHub({
  regionChapters,
  selectedRegion,
  selectedCategory,
  searchQuery,
  showUnvisitedOnly,
  totalMatchingCount,
  regionCounts,
  categoryCounts,
  onSelectRegion,
  onSelectCategory,
  onSearchChange,
  onToggleUnvisited,
  onResetFilters,
}: BaliDiscoveryHubProps) {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'regions' | 'categories'>('regions');
  const [isHubOutOfView, setIsHubOutOfView] = useState(false);
  const [openPopover, setOpenPopover] = useState<'regions' | 'categories' | null>(null);

  const hubRef = useRef<HTMLElement | null>(null);
  const stickyBarRef = useRef<HTMLDivElement | null>(null);

  // Watch when the in-flow Discovery Hub scrolls above the viewport to reveal the slim Quick-Switcher Bar
  useEffect(() => {
    const target = hubRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const scrolledPastTop = !entry.isIntersecting && entry.boundingClientRect.bottom < 88;
        setIsHubOutOfView(scrolledPastTop);
        if (!scrolledPastTop) {
          setOpenPopover(null);
        }
      },
      { rootMargin: '-72px 0px 0px 0px', threshold: 0 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Close sticky popover on Escape or outside click
  useEffect(() => {
    if (!openPopover) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPopover(null);
      }
    };
    const handlePointerDown = (event: MouseEvent) => {
      if (
        stickyBarRef.current &&
        !stickyBarRef.current.contains(event.target as Node)
      ) {
        setOpenPopover(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [openPopover]);

  const hasAnyFilter =
    selectedRegion !== 'All' ||
    selectedCategory !== 'All' ||
    searchQuery.trim().length > 0 ||
    showUnvisitedOnly;

  const activeRegionLabel =
    selectedRegion === 'All'
      ? t.explore.allBaliLabel
      : getRegionLabel(selectedRegion, lang);

  const activeCategoryLabel =
    selectedCategory === 'All'
      ? t.common.all
      : getCategoryLabel(selectedCategory, lang);

  const activeRegionThumb =
    selectedRegion === 'All'
      ? LOCAL_BALI_IMAGES.duskJungle
      : REGION_PREVIEW_IMAGES[selectedRegion];

  const activeCategoryThumb = CATEGORY_PREVIEW_IMAGES[selectedCategory];

  const scrollBackToHub = () => {
    setOpenPopover(null);
    const el = hubRef.current;
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  };

  const handleRegionCardClick = (region: 'All' | BaliRegion, closeSticky = false) => {
    if (region === 'All') {
      onSelectRegion('All');
    } else {
      onSelectRegion(selectedRegion === region ? 'All' : region);
    }
    if (closeSticky) {
      setOpenPopover(null);
    }
  };

  const handleCategoryCardClick = (category: 'All' | SpotCategory, closeSticky = false) => {
    if (category === 'All') {
      onSelectCategory('All');
    } else {
      onSelectCategory(selectedCategory === category ? 'All' : category);
    }
    if (closeSticky) {
      setOpenPopover(null);
    }
  };

  const renderRegionGrid = (compact: boolean) => (
    <div
      className={
        compact
          ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5'
          : 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3'
      }
    >
      {/* 00: All Bali Reset Card */}
      <button
        type="button"
        onClick={() => handleRegionCardClick('All', compact)}
        aria-pressed={selectedRegion === 'All'}
        className={`group relative overflow-hidden rounded-2xl text-left border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B] ${
          compact ? 'h-20 sm:h-22' : 'h-28 sm:h-32'
        } ${
          selectedRegion === 'All'
            ? 'border-[#E5A93B] ring-1 ring-[#E5A93B]/60 shadow-lg shadow-black/35'
            : 'border-[#1E372D] hover:border-[#396553]'
        }`}
      >
        <img
          src={LOCAL_BALI_IMAGES.duskJungle}
          alt={t.explore.allBaliLabel}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-settle group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07110E]/95 via-[#07110E]/50 to-[#07110E]/20"
        />
        <div className="relative z-10 h-full p-2.5 sm:p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold tracking-wider text-[#E5A93B]">
              00
            </span>
            {selectedRegion === 'All' && (
              <span className="h-5 w-5 rounded-full bg-[#E5A93B] text-[#07110E] flex items-center justify-center shrink-0">
                <Check className="h-3 w-3 stroke-[2.75]" aria-hidden="true" />
              </span>
            )}
          </div>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-[#F3F5F2] leading-tight truncate">
              {t.explore.allBaliLabel}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-[#B5C8BF] tabular-nums">
              {t.explore.regionSpotsCount(regionCounts.All)}
            </p>
          </div>
        </div>
      </button>

      {/* 01–09: Numbered Bali Regions */}
      {regionChapters.map((chapter) => {
        const isSelected = selectedRegion === chapter.id;
        const count = regionCounts[chapter.id] ?? 0;
        const isDimmed = count === 0 && !isSelected;

        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => handleRegionCardClick(chapter.id, compact)}
            aria-pressed={isSelected}
            className={`group relative overflow-hidden rounded-2xl text-left border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B] ${
              compact ? 'h-20 sm:h-22' : 'h-28 sm:h-32'
            } ${
              isSelected
                ? 'border-[#E5A93B] ring-1 ring-[#E5A93B]/60 shadow-lg shadow-black/35'
                : 'border-[#1E372D] hover:border-[#396553]'
            } ${isDimmed ? 'opacity-45 hover:opacity-85' : ''}`}
          >
            <img
              src={REGION_PREVIEW_IMAGES[chapter.id]}
              alt={getRegionLabel(chapter.id, lang)}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-settle group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07110E]/95 via-[#07110E]/48 to-[#07110E]/15"
            />
            <div className="relative z-10 h-full p-2.5 sm:p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold tracking-wider text-[#E5A93B]">
                  {chapter.chapterNumber}
                </span>
                {isSelected && (
                  <span className="h-5 w-5 rounded-full bg-[#E5A93B] text-[#07110E] flex items-center justify-center shrink-0">
                    <Check className="h-3 w-3 stroke-[2.75]" aria-hidden="true" />
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p
                  className={`font-display text-sm font-bold leading-tight truncate transition-colors ${
                    isSelected
                      ? 'text-[#F8D482]'
                      : 'text-[#F3F5F2] group-hover:text-[#F8D482]'
                  }`}
                >
                  {getRegionLabel(chapter.id, lang)}
                </p>
                <p
                  className={`mt-0.5 font-mono text-[11px] tabular-nums ${
                    count === 0 ? 'text-[#7F968B]' : 'text-[#B5C8BF]'
                  }`}
                >
                  {t.explore.regionSpotsCount(count)}
                </p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );

  const renderCategoryGrid = (compact: boolean) => (
    <div
      className={
        compact
          ? 'grid grid-cols-2 sm:grid-cols-4 gap-2.5'
          : 'grid grid-cols-2 sm:grid-cols-4 gap-3'
      }
    >
      {DISCOVERY_CATEGORIES.map((cat) => {
        const isSelected = selectedCategory === cat;
        const label = cat === 'All' ? t.common.all : getCategoryLabel(cat, lang);
        const count = categoryCounts[cat] ?? 0;
        const isDimmed = count === 0 && !isSelected;

        return (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategoryCardClick(cat, compact)}
            aria-pressed={isSelected}
            className={`group relative overflow-hidden rounded-2xl text-left border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B] ${
              compact ? 'h-20 sm:h-22' : 'h-28 sm:h-32'
            } ${
              isSelected
                ? 'border-[#E5A93B] ring-1 ring-[#E5A93B]/60 shadow-lg shadow-black/35'
                : 'border-[#1E372D] hover:border-[#396553]'
            } ${isDimmed ? 'opacity-45 hover:opacity-85' : ''}`}
          >
            <img
              src={CATEGORY_PREVIEW_IMAGES[cat]}
              alt={label}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-settle group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07110E]/95 via-[#07110E]/50 to-[#07110E]/20"
            />
            <div className="relative z-10 h-full p-2.5 sm:p-3.5 flex flex-col justify-between">
              <div className="flex items-center justify-end">
                {isSelected && (
                  <span className="h-5 w-5 rounded-full bg-[#E5A93B] text-[#07110E] flex items-center justify-center shrink-0">
                    <Check className="h-3 w-3 stroke-[2.75]" aria-hidden="true" />
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p
                  className={`font-display text-sm font-bold leading-snug line-clamp-2 transition-colors ${
                    isSelected
                      ? 'text-[#F8D482]'
                      : 'text-[#F3F5F2] group-hover:text-[#F8D482]'
                  }`}
                >
                  {label}
                </p>
                <p
                  className={`mt-0.5 font-mono text-[11px] tabular-nums ${
                    count === 0 ? 'text-[#7F968B]' : 'text-[#B5C8BF]'
                  }`}
                >
                  {t.explore.regionSpotsCount(count)}
                </p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      {/* In-Flow Visual Photo-Card Discovery Hub (Zero Horizontal Scroll) */}
      <section
        ref={hubRef}
        aria-label={t.explore.filtersAria}
        className="rounded-3xl border border-[#1E372D] bg-[#0B1914] p-4 sm:p-6 space-y-5"
      >
        {/* Top Row: Title + 2-Tab Mode Switcher + Search & Unvisited */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#F3F5F2]">
                {t.explore.hubTitle}
              </h2>
              <p className="mt-0.5 text-xs text-[#8BA398]">{t.explore.hubSubtitle}</p>
            </div>

            {/* Search + Unvisited Controls */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
              <div className="relative flex-1 sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#7F968B]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={t.explore.searchPlaceholder}
                  aria-label={t.explore.searchAria}
                  className="w-full h-10 pl-9 pr-3 text-xs bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={onToggleUnvisited}
                aria-pressed={showUnvisitedOnly}
                className={`h-10 px-3.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showUnvisitedOnly
                    ? 'bg-[#10B981]/15 text-[#6EE7B7] border-[#10B981]/50'
                    : 'bg-[#07110E] text-[#9BB2A7] border-[#1E372D] hover:text-[#F3F5F2] hover:border-[#2F5546]'
                }`}
              >
                {t.explore.unvisitedOnly}
              </button>
            </div>
          </div>

          {/* 2-Tab Segmented Switcher: Regions vs Categories */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div
              role="tablist"
              aria-label={t.explore.hubTitle}
              className="inline-grid grid-cols-2 p-1 rounded-xl bg-[#07110E] border border-[#1E372D] w-full sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'regions'}
                onClick={() => setActiveTab('regions')}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'regions'
                    ? 'bg-[#173027] text-[#F3F5F2] shadow-sm'
                    : 'text-[#8BA398] hover:text-[#F3F5F2]'
                }`}
              >
                <Compass
                  className={`h-3.5 w-3.5 shrink-0 ${
                    activeTab === 'regions' ? 'text-[#E5A93B]' : 'text-[#7F968B]'
                  }`}
                  aria-hidden="true"
                />
                <span>{t.explore.tabRegions}</span>
                {selectedRegion !== 'All' && (
                  <span className="text-[#E5A93B] truncate max-w-[110px]">
                    · {activeRegionLabel}
                  </span>
                )}
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'categories'}
                onClick={() => setActiveTab('categories')}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'categories'
                    ? 'bg-[#173027] text-[#F3F5F2] shadow-sm'
                    : 'text-[#8BA398] hover:text-[#F3F5F2]'
                }`}
              >
                <LayoutGrid
                  className={`h-3.5 w-3.5 shrink-0 ${
                    activeTab === 'categories' ? 'text-[#E5A93B]' : 'text-[#7F968B]'
                  }`}
                  aria-hidden="true"
                />
                <span>{t.explore.tabCategories}</span>
                {selectedCategory !== 'All' && (
                  <span className="text-[#E5A93B] truncate max-w-[130px]">
                    · {activeCategoryLabel}
                  </span>
                )}
              </button>
            </div>

            {/* Companion Tab Quick Switch Link */}
            <button
              type="button"
              onClick={() =>
                setActiveTab((prev) => (prev === 'regions' ? 'categories' : 'regions'))
              }
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A8BEB4] hover:text-[#E5A93B] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>
                {activeTab === 'regions'
                  ? t.explore.narrowByCategory
                  : t.explore.narrowByRegion}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Visual Photo-Card Grid (No Horizontal Scroll) */}
        <div role="tabpanel">
          {activeTab === 'regions'
            ? renderRegionGrid(false)
            : renderCategoryGrid(false)}
        </div>

        {/* Clean Unboxed Active Selection Summary Footer */}
        <div className="pt-3.5 border-t border-[#1A3128] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[#9BB2A7]">
            <span className="font-mono font-semibold text-[#6EE7B7] tabular-nums">
              {t.explore.showingCount(totalMatchingCount)}
            </span>
            <span aria-hidden="true" className="text-[#2E4F42]">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span>{t.explore.activeRegionPrefix}:</span>
              <strong className="font-semibold text-[#F3F5F2]">{activeRegionLabel}</strong>
              {selectedRegion !== 'All' && (
                <button
                  type="button"
                  onClick={() => onSelectRegion('All')}
                  aria-label={t.explore.clearOneAria(activeRegionLabel)}
                  className="text-[#8BA398] hover:text-[#E5A93B] transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </span>
            <span aria-hidden="true" className="text-[#2E4F42]">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span>{t.explore.activeCategoryPrefix}:</span>
              <strong className="font-semibold text-[#F3F5F2]">{activeCategoryLabel}</strong>
              {selectedCategory !== 'All' && (
                <button
                  type="button"
                  onClick={() => onSelectCategory('All')}
                  aria-label={t.explore.clearOneAria(activeCategoryLabel)}
                  className="text-[#8BA398] hover:text-[#E5A93B] transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </span>
          </div>

          {hasAnyFilter && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93B] hover:text-[#F8D482] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.explore.resetFilters}</span>
            </button>
          )}
        </div>
      </section>

      {/* Scroll-Activated Slim Quick-Switcher Bar + Visual Popover */}
      {isHubOutOfView && (
        <div
          ref={stickyBarRef}
          role="region"
          aria-label={t.explore.quickBarAria}
          className="fixed top-16 inset-x-0 z-30 border-b border-[#1E372D] bg-[#07110E]/95 backdrop-blur-md shadow-xl shadow-black/40"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-2 flex items-center justify-between gap-2">
            {/* Two Interactive Photo-Thumbnail Dropdown Triggers */}
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() =>
                  setOpenPopover((prev) => (prev === 'regions' ? null : 'regions'))
                }
                aria-expanded={openPopover === 'regions'}
                className={`inline-flex items-center gap-2 h-9 pl-1.5 pr-2.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  openPopover === 'regions' || selectedRegion !== 'All'
                    ? 'bg-[#173027] text-[#F8D482] border-[#E5A93B]/60'
                    : 'bg-[#0D1C17] text-[#D6E1DB] border-[#1E372D] hover:border-[#325748]'
                }`}
              >
                <img
                  src={activeRegionThumb}
                  alt={activeRegionLabel}
                  referrerPolicy="no-referrer"
                  className="h-6 w-8 rounded object-cover shrink-0 border border-[#254438]"
                />
                <span className="hidden sm:inline text-[#8BA398] font-normal">
                  {t.explore.activeRegionPrefix}:
                </span>
                <span className="truncate max-w-[100px] sm:max-w-[140px]">
                  {activeRegionLabel}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                    openPopover === 'regions' ? 'rotate-180 text-[#E5A93B]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() =>
                  setOpenPopover((prev) => (prev === 'categories' ? null : 'categories'))
                }
                aria-expanded={openPopover === 'categories'}
                className={`inline-flex items-center gap-2 h-9 pl-1.5 pr-2.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  openPopover === 'categories' || selectedCategory !== 'All'
                    ? 'bg-[#173027] text-[#F8D482] border-[#E5A93B]/60'
                    : 'bg-[#0D1C17] text-[#D6E1DB] border-[#1E372D] hover:border-[#325748]'
                }`}
              >
                <img
                  src={activeCategoryThumb}
                  alt={activeCategoryLabel}
                  referrerPolicy="no-referrer"
                  className="h-6 w-8 rounded object-cover shrink-0 border border-[#254438]"
                />
                <span className="hidden sm:inline text-[#8BA398] font-normal">
                  {t.explore.activeCategoryPrefix}:
                </span>
                <span className="truncate max-w-[96px] sm:max-w-[150px]">
                  {activeCategoryLabel}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                    openPopover === 'categories' ? 'rotate-180 text-[#E5A93B]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Right Utility Strip: Live Count + Reset + Jump Up */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden md:inline font-mono text-xs font-semibold text-[#6EE7B7] tabular-nums">
                {t.explore.showingCount(totalMatchingCount)}
              </span>

              {hasAnyFilter && (
                <button
                  type="button"
                  onClick={() => {
                    onResetFilters();
                    setOpenPopover(null);
                  }}
                  aria-label={t.explore.resetFilters}
                  className="inline-flex items-center gap-1 h-9 px-2.5 text-xs font-semibold text-[#E5A93B] bg-[#0D1C17] border border-[#27463A] hover:border-[#E5A93B]/60 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{t.explore.resetFilters}</span>
                </button>
              )}

              <button
                type="button"
                onClick={scrollBackToHub}
                aria-label={t.explore.backToHub}
                className="inline-flex items-center gap-1.5 h-9 px-2.5 text-xs font-medium text-[#A8BEB4] hover:text-[#F3F5F2] bg-[#0D1C17] border border-[#1E372D] hover:border-[#325748] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                <span className="hidden lg:inline">{t.explore.backToHub}</span>
              </button>
            </div>
          </div>

          {/* Visual Popover Grid Panel */}
          {openPopover && (
            <div className="border-t border-[#1A3128] bg-[#091511]/98 backdrop-blur-md">
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-4 max-h-[70vh] overflow-y-auto space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-[#D6E1DB]">
                    {openPopover === 'regions'
                      ? t.explore.tabRegions
                      : t.explore.tabCategories}
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpenPopover(null)}
                    aria-label={t.common.close}
                    className="h-7 w-7 rounded-lg bg-[#0D1C17] border border-[#1E372D] text-[#8BA398] hover:text-[#F3F5F2] flex items-center justify-center cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                {openPopover === 'regions'
                  ? renderRegionGrid(true)
                  : renderCategoryGrid(true)}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
