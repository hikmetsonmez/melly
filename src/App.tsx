import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Heart } from 'lucide-react';
import { CURATED_BALI_SPOTS } from './data/baliSpots';
import { localizeSpot } from './data/localizedData';
import { BaliAiChatDrawer } from './components/BaliAiChatDrawer';
import { BrandIcon } from './components/BrandIcon';
import { EmergencySection } from './components/EmergencySection';
import { ExpenseCalculatorSection } from './components/ExpenseCalculatorSection';
import { ExploreSection } from './components/ExploreSection';
import { FlightsTrackerSection } from './components/FlightsTrackerSection';
import { ItineraryPlanner } from './components/ItineraryPlanner';
import { LanguageFlagStrip } from './components/LanguageFlagStrip';
import { MemberAuthModal, type AuthModalMode } from './components/MemberAuthModal';
import { MemberPanelSection, type MemberPanelTab } from './components/MemberPanelSection';
import { DesktopMyTripMenu, SlideableTripTrack } from './components/MyTripNavMenu';
import { SpotDetailPage } from './components/SpotDetailPage';
import { TranslatorSection } from './components/TranslatorSection';
import { VisitedSection } from './components/VisitedSection';
import { useLanguage } from './i18n/LanguageContext';
import {
  fetchCurrentMemberSession,
  logoutMemberAccount,
  MemberAuthApiError,
  syncMemberTripDataApi,
  updateMemberProfileApi,
  type AuthMember,
  type MemberTripData,
} from './services/memberAuthApi';
import type {
  BaliSpot,
  CountryBudgetConfig,
  ItineraryDay,
  MemberProfile,
  NavSection,
  SavedTranslation,
  TripExpense,
  VisitedRecord,
} from './types/bali';
import {
  DEFAULT_FAVORITE_SPOT_IDS,
  DEFAULT_ITINERARY_DAYS,
  DEFAULT_MEMBER_PROFILE,
  DEFAULT_SAVED_SPOT_IDS,
  loadCountryBudgets,
  loadCustomSpots,
  loadFavoriteSpotIds,
  loadItineraryDays,
  loadMemberProfile,
  loadSavedSpotIds,
  loadSavedTranslations,
  loadTripExpenses,
  loadVisitedRecords,
  saveCountryBudgets,
  saveCustomSpots,
  saveFavoriteSpotIds,
  saveItineraryDays,
  saveMemberProfile,
  saveSavedSpotIds,
  saveSavedTranslations,
  saveTripExpenses,
  saveVisitedRecords,
} from './utils/storage';

function extractMemberProfile(member: AuthMember): MemberProfile {
  return {
    displayName: member.displayName,
    travelBio: member.travelBio,
    preferredRegion: member.preferredRegion,
    tripStartDate: member.tripStartDate,
    tripEndDate: member.tripEndDate,
    createdAt: member.createdAt,
  };
}

export default function App() {
  const { lang, setLang, t } = useLanguage();
  const [activeSection, setActiveSection] = useState<NavSection>('explore');
  const [memberPanelTab, setMemberPanelTab] = useState<MemberPanelTab>('favorites');
  const [calculatorCountry, setCalculatorCountry] = useState<string | undefined>(undefined);
  const [mobileTripOpen, setMobileTripOpen] = useState(false);
  const [selectedSpotId, setSelectedSpotId] = useState<string | null>(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#mekan/')) {
      return decodeURIComponent(hash.slice('#mekan/'.length)) || null;
    }
    return null;
  });
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  // Direct Email & Password Member Auth state (persistent server DB + HttpOnly session cookie)
  const [authReady, setAuthReady] = useState(false);
  const [member, setMember] = useState<AuthMember | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('login');
  const [cloudLoading, setCloudLoading] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const [memberProfile, setMemberProfile] = useState<MemberProfile>(() => loadMemberProfile());
  const [customSpots, setCustomSpots] = useState<BaliSpot[]>(() => loadCustomSpots());
  const [visited, setVisited] = useState<Record<string, VisitedRecord>>(() =>
    loadVisitedRecords(),
  );
  const [savedSpotIds, setSavedSpotIds] = useState<string[]>(() => loadSavedSpotIds());
  const [favoriteSpotIds, setFavoriteSpotIds] = useState<string[]>(() => loadFavoriteSpotIds());
  const [itineraryDays, setItineraryDays] = useState<ItineraryDay[]>(() =>
    loadItineraryDays(),
  );
  const [savedTranslations, setSavedTranslations] = useState<SavedTranslation[]>(() =>
    loadSavedTranslations(),
  );
  const [expenses, setExpenses] = useState<TripExpense[]>(() => loadTripExpenses());
  const [countryBudgets, setCountryBudgets] = useState<Record<string, CountryBudgetConfig>>(() =>
    loadCountryBudgets(),
  );

  // Skip immediate round-trip sync right after hydrating from server
  const skipNextSyncRef = useRef(false);
  const syncTimerRef = useRef<number | null>(null);

  const flightsNavLabel = lang === 'tr' ? 'Uçuşlar' : lang === 'de' ? 'Flüge' : 'Flights';

  const primaryNavItems: Array<{
    id: 'explore' | 'translator' | 'itinerary' | 'flights';
    label: string;
  }> = [
    { id: 'explore', label: t.nav.explore },
    { id: 'translator', label: t.nav.translator },
    { id: 'itinerary', label: t.nav.itinerary },
    { id: 'flights', label: flightsNavLabel },
  ];

  const footerNavItems: Array<{ id: NavSection; label: string }> = [
    { id: 'explore', label: t.nav.explore },
    { id: 'translator', label: t.nav.translator },
    { id: 'itinerary', label: t.nav.itinerary },
    { id: 'flights', label: flightsNavLabel },
    { id: 'calculator', label: t.memberPanel.tabExpenses },
    { id: 'visited', label: t.nav.visited },
    { id: 'member', label: t.nav.memberPanel },
    { id: 'emergency', label: t.nav.emergency },
  ];

  const clearPendingSyncTimer = () => {
    if (syncTimerRef.current !== null) {
      window.clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
    }
  };

  const applyServerSnapshot = (authMember: AuthMember, tripData: MemberTripData) => {
    clearPendingSyncTimer();
    skipNextSyncRef.current = true;
    setMember(authMember);
    setMemberProfile(extractMemberProfile(authMember));
    setFavoriteSpotIds(tripData.favoriteSpotIds);
    setSavedSpotIds(tripData.savedSpotIds);
    setVisited(tripData.visited);
    setCustomSpots(tripData.customSpots);
    setItineraryDays(
      tripData.itineraryDays.length > 0 ? tripData.itineraryDays : DEFAULT_ITINERARY_DAYS,
    );
    setSavedTranslations(tripData.savedTranslations);
    setExpenses(Array.isArray(tripData.expenses) ? tripData.expenses : []);
    setCountryBudgets(
      tripData.countryBudgets && typeof tripData.countryBudgets === 'object'
        ? tripData.countryBudgets
        : {},
    );
    setSyncError(null);
  };

  const allSpots = useMemo(
    () => [...CURATED_BALI_SPOTS, ...customSpots].map((s) => localizeSpot(s, lang)),
    [customSpots, lang],
  );

  const visitedCount = useMemo(
    () => allSpots.filter((s) => Boolean(visited[s.id])).length,
    [allSpots, visited],
  );

  const selectedSpot = useMemo(
    () => (selectedSpotId ? allSpots.find((s) => s.id === selectedSpotId) ?? null : null),
    [allSpots, selectedSpotId],
  );

  const activeMemberLabel = useMemo(() => {
    if (!member) return t.nav.signIn;
    const rawName =
      memberProfile.displayName ||
      member.displayName ||
      member.email.split('@')[0] ||
      t.nav.accountFallback;
    return rawName.trim().split(/\s+/)[0] || t.nav.accountFallback;
  }, [member, memberProfile.displayName, t.nav.signIn, t.nav.accountFallback]);

  const activeMemberInitial = (activeMemberLabel[0] || 'M').toUpperCase();

  // Listen for browser Back/Forward hash navigation (#mekan/<id>)
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#mekan/')) {
        const id = decodeURIComponent(hash.slice('#mekan/'.length));
        setSelectedSpotId(id || null);
      } else {
        setSelectedSpotId(null);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Listen for Google Maps Platform Demo Key quota / auth events
  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Restore persistent member session on page load so users resume right where they left off
  useEffect(() => {
    let cancelled = false;
    setCloudLoading(true);

    void fetchCurrentMemberSession()
      .then((res) => {
        if (cancelled) return;
        if (res.member && res.tripData) {
          applyServerSnapshot(res.member, res.tripData);
        }
      })
      .catch(() => {
        // Stay gracefully in guest mode if server is momentarily unreachable
      })
      .finally(() => {
        if (!cancelled) {
          setCloudLoading(false);
          setAuthReady(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Clear pending sync timer on unmount
  useEffect(() => {
    return () => {
      clearPendingSyncTimer();
    };
  }, []);

  // Debounced database persistence whenever a signed-in member updates any trip data
  useEffect(() => {
    if (!member) return;
    if (skipNextSyncRef.current) {
      skipNextSyncRef.current = false;
      return;
    }

    clearPendingSyncTimer();
    const payload: MemberTripData = {
      favoriteSpotIds,
      savedSpotIds,
      visited,
      customSpots,
      itineraryDays,
      savedTranslations,
      expenses,
      countryBudgets,
    };

    syncTimerRef.current = window.setTimeout(() => {
      syncTimerRef.current = null;
      void syncMemberTripDataApi(payload)
        .then(() => {
          setSyncError(null);
        })
        .catch((err) => {
          if (err instanceof MemberAuthApiError && err.status === 401) {
            setMember(null);
          }
          setSyncError(t.common.syncGenericError);
        });
    }, 450);
  }, [
    member,
    favoriteSpotIds,
    savedSpotIds,
    visited,
    customSpots,
    itineraryDays,
    savedTranslations,
    expenses,
    countryBudgets,
    t.common.syncGenericError,
  ]);

  // Keep local browser memory synced for instant load & offline resilience
  useEffect(() => {
    saveMemberProfile(memberProfile);
  }, [memberProfile]);

  useEffect(() => {
    saveCustomSpots(customSpots);
  }, [customSpots]);

  useEffect(() => {
    saveVisitedRecords(visited);
  }, [visited]);

  useEffect(() => {
    saveSavedSpotIds(savedSpotIds);
  }, [savedSpotIds]);

  useEffect(() => {
    saveFavoriteSpotIds(favoriteSpotIds);
  }, [favoriteSpotIds]);

  useEffect(() => {
    saveItineraryDays(itineraryDays);
  }, [itineraryDays]);

  useEffect(() => {
    saveSavedTranslations(savedTranslations);
  }, [savedTranslations]);

  useEffect(() => {
    saveTripExpenses(expenses);
  }, [expenses]);

  useEffect(() => {
    saveCountryBudgets(countryBudgets);
  }, [countryBudgets]);

  const openAuthModal = (mode: AuthModalMode = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const openMemberPanel = (tab: MemberPanelTab = 'favorites') => {
    setMemberPanelTab(tab);
    handleNavigate('member');
  };

  const openCalculatorPanel = (country?: string) => {
    setCalculatorCountry(country);
    handleNavigate('calculator');
  };

  const handleAuthenticated = (authMember: AuthMember, tripData: MemberTripData) => {
    applyServerSnapshot(authMember, tripData);
    openMemberPanel('favorites');
  };

  const handleSignOut = async () => {
    clearPendingSyncTimer();
    setSyncError(null);
    await logoutMemberAccount();
    setMember(null);

    // Reset local workspace to clean defaults so another account signing in starts fresh
    setMemberProfile(DEFAULT_MEMBER_PROFILE);
    setVisited({});
    setCustomSpots([]);
    setSavedSpotIds(DEFAULT_SAVED_SPOT_IDS);
    setFavoriteSpotIds(DEFAULT_FAVORITE_SPOT_IDS);
    setItineraryDays(DEFAULT_ITINERARY_DAYS);
    setSavedTranslations([]);
    setExpenses([]);
    setCountryBudgets({});
  };

  const handleUpdateProfile = async (nextProfile: MemberProfile) => {
    setMemberProfile(nextProfile);
    if (member) {
      try {
        const updatedMember = await updateMemberProfileApi(nextProfile);
        setMember(updatedMember);
        setMemberProfile(extractMemberProfile(updatedMember));
        setSyncError(null);
      } catch {
        setSyncError(t.common.syncGenericError);
      }
    }
  };

  const handleNavigate = (section: NavSection) => {
    setSelectedSpotId(null);
    setMobileTripOpen(false);
    if (window.location.hash.startsWith('#mekan/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSpotDetail = (spotId: string) => {
    setSelectedSpotId(spotId);
    setMobileTripOpen(false);
    const nextHash = `#mekan/${encodeURIComponent(spotId)}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseSpotDetail = () => {
    setSelectedSpotId(null);
    if (window.location.hash.startsWith('#mekan/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleVisited = (spotId: string) => {
    const currentlyVisited = Boolean(visited[spotId]);
    if (currentlyVisited) {
      setVisited((prev) => {
        const next = { ...prev };
        delete next[spotId];
        return next;
      });
      return;
    }

    const newRecord: VisitedRecord = {
      spotId,
      visitedAt: new Date().toISOString().slice(0, 10),
      rating: 0,
      notes: '',
    };
    setVisited((prev) => ({ ...prev, [spotId]: newRecord }));
  };

  const handleUpdateVisitedRecord = (spotId: string, patch: Partial<VisitedRecord>) => {
    setVisited((prev) => {
      const existing = prev[spotId];
      if (!existing) return prev;
      return {
        ...prev,
        [spotId]: { ...existing, ...patch },
      };
    });
  };

  const handleToggleSaved = (spotId: string) => {
    setSavedSpotIds((prev) =>
      prev.includes(spotId) ? prev.filter((id) => id !== spotId) : [spotId, ...prev],
    );
  };

  const handleToggleFavorite = (spotId: string) => {
    setFavoriteSpotIds((prev) =>
      prev.includes(spotId) ? prev.filter((id) => id !== spotId) : [spotId, ...prev],
    );
  };

  const handleChangeItineraryDays = (nextDays: ItineraryDay[]) => {
    setItineraryDays(nextDays);
  };

  const handleAddSpotToDay = (dayId: string, spotId: string) => {
    setSavedSpotIds((prev) => (prev.includes(spotId) ? prev : [spotId, ...prev]));
    setItineraryDays((prev) =>
      prev.map((day) => {
        if (day.id !== dayId) return day;
        const defaultHours = [8, 11, 14, 17, 19];
        const hour = defaultHours[day.stops.length % defaultHours.length];
        return {
          ...day,
          stops: [
            ...day.stops,
            {
              instanceId: `stop-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              spotId,
              timeSlot: `${String(hour).padStart(2, '0')}:30`,
              note: '',
            },
          ],
        };
      }),
    );
  };

  const handleAddCustomSpot = (spot: BaliSpot) => {
    setCustomSpots((prev) => [spot, ...prev]);
    setSavedSpotIds((prev) => (prev.includes(spot.id) ? prev : [spot.id, ...prev]));
  };

  const handleSaveTranslation = (item: SavedTranslation) => {
    setSavedTranslations((prev) => [item, ...prev.slice(0, 49)]);
  };

  const handleDeleteSavedTranslation = (id: string) => {
    setSavedTranslations((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddExpense = (expense: TripExpense) => {
    setExpenses((prev) => [expense, ...prev]);
  };

  const handleUpdateExpense = (updated: TripExpense) => {
    setExpenses((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateCountryBudget = (country: string, config: CountryBudgetConfig) => {
    setCountryBudgets((prev) => ({
      ...prev,
      [country]: config,
    }));
  };

  const currentTripDataSnapshot = useMemo<MemberTripData>(
    () => ({
      favoriteSpotIds,
      savedSpotIds,
      visited,
      customSpots,
      itineraryDays,
      savedTranslations,
      expenses,
      countryBudgets,
    }),
    [
      favoriteSpotIds,
      savedSpotIds,
      visited,
      customSpots,
      itineraryDays,
      savedTranslations,
      expenses,
      countryBudgets,
    ],
  );

  const isMyTripActive = activeSection === 'visited' || activeSection === 'emergency';

  return (
    <div className="min-h-screen flex flex-col bali-canopy-bg text-[#F3F5F2]">
      {mapsQuotaExceeded && (
        <div
          role="alert"
          className="sticky top-0 z-50 bg-[#2C2109] border-b border-[#8A6518] px-4 py-2.5 text-xs text-[#FDE68A] flex items-center justify-between gap-4"
        >
          <span>
            {t.common.quotaBannerPre}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-[#FEF3C7]"
            >
              {t.common.quotaBannerLink}
            </a>
            .
          </span>
          <button
            type="button"
            onClick={() => setMapsQuotaExceeded(false)}
            className="font-semibold underline text-[#FEF3C7] shrink-0 cursor-pointer"
          >
            {t.common.close}
          </button>
        </div>
      )}

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#07110E]/92 backdrop-blur-md border-b border-[#1A3128]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-6">
          {/* Zone 1: Brand emblem + wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('explore')}
            className="group inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-[#F3F5F2] hover:text-[#E5A93B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BrandIcon className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-105" />
            <span>{t.brand.name}</span>
          </button>

          {/* Zone 2: Clean single-line navigation links + merged My Trip slideable menu */}
          <nav
            aria-label={t.nav.mainAria}
            className="hidden md:flex items-center gap-5 lg:gap-6"
          >
            {primaryNavItems.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    active
                      ? 'text-[#F3F5F2] border-[#E5A93B]'
                      : 'text-[#8BA398] border-transparent hover:text-[#F3F5F2] hover:border-[#2A493D]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => openCalculatorPanel()}
              aria-current={activeSection === 'calculator' ? 'page' : undefined}
              className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeSection === 'calculator'
                  ? 'text-[#F3F5F2] border-[#E5A93B]'
                  : 'text-[#8BA398] border-transparent hover:text-[#F3F5F2] hover:border-[#2A493D]'
              }`}
            >
              {t.memberPanel.tabExpenses}
            </button>

            <DesktopMyTripMenu
              activeSection={activeSection}
              visitedCount={visitedCount}
              onNavigate={handleNavigate}
            />
          </nav>

          {/* Zone 3: Language Strip + Favorites Quick Access + Direct Member Auth / Panel */}
          <div className="flex items-center gap-2 shrink-0">
            <LanguageFlagStrip lang={lang} onChange={setLang} />

            <button
              type="button"
              onClick={() => openMemberPanel('favorites')}
              aria-label={`${t.nav.favorites} (${favoriteSpotIds.length})`}
              title={t.nav.favorites}
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border text-xs font-mono font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                activeSection === 'member' && memberPanelTab === 'favorites'
                  ? 'bg-[#2A1219] border-[#FB7185]/60 text-[#FDA4AF]'
                  : 'bg-[#0D1C17] border-[#213B31] text-[#C8D6CF] hover:border-[#FB7185]/50 hover:text-[#FDA4AF]'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  favoriteSpotIds.length > 0 ? 'text-[#FB7185] fill-current' : 'text-[#8BA398]'
                }`}
                aria-hidden="true"
              />
              <span>{favoriteSpotIds.length}</span>
            </button>

            {member ? (
              <button
                type="button"
                onClick={() => openMemberPanel('overview')}
                disabled={!authReady}
                aria-current={activeSection === 'member' ? 'page' : undefined}
                className={`inline-flex items-center gap-2 pl-2 pr-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 ${
                  activeSection === 'member'
                    ? 'bg-[#173228] border-[#E5A93B]/65 text-[#F3F5F2]'
                    : 'bg-[#13261F] border-[#244236] text-[#F3F5F2] hover:bg-[#193329] hover:border-[#E5A93B]/50'
                }`}
              >
                <span className="h-6 w-6 rounded-md bg-[#E5A93B]/20 border border-[#E5A93B]/50 text-[#E5A93B] font-display text-xs font-bold flex items-center justify-center shrink-0">
                  {activeMemberInitial}
                </span>
                <span className="max-w-[90px] truncate">{activeMemberLabel}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                disabled={!authReady}
                className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t.nav.signIn}
              </button>
            )}
          </div>
        </div>

        {/* Compact Mobile Navigation Row */}
        <nav
          aria-label={t.nav.mobileAria}
          className="md:hidden border-t border-[#1A3128] px-4 overflow-x-auto flex items-center gap-5 h-11"
        >
          {primaryNavItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`text-xs font-semibold whitespace-nowrap shrink-0 h-full border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#E5A93B] border-[#E5A93B]'
                    : 'text-[#8BA398] border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => openCalculatorPanel()}
            aria-current={activeSection === 'calculator' ? 'page' : undefined}
            className={`text-xs font-semibold whitespace-nowrap shrink-0 h-full border-b-2 transition-colors cursor-pointer ${
              activeSection === 'calculator'
                ? 'text-[#E5A93B] border-[#E5A93B]'
                : 'text-[#8BA398] border-transparent'
            }`}
          >
            {t.memberPanel.tabExpenses}
          </button>

          <button
            type="button"
            onClick={() => openMemberPanel('favorites')}
            aria-current={activeSection === 'member' ? 'page' : undefined}
            className={`text-xs font-semibold whitespace-nowrap shrink-0 h-full border-b-2 transition-colors cursor-pointer ${
              activeSection === 'member'
                ? 'text-[#E5A93B] border-[#E5A93B]'
                : 'text-[#8BA398] border-transparent'
            }`}
          >
            {t.nav.memberPanel}
          </button>

          <button
            type="button"
            onClick={() => setMobileTripOpen((prev) => !prev)}
            aria-expanded={mobileTripOpen}
            aria-current={isMyTripActive ? 'page' : undefined}
            className={`inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap shrink-0 h-full border-b-2 transition-colors cursor-pointer ${
              isMyTripActive || mobileTripOpen
                ? 'text-[#E5A93B] border-[#E5A93B]'
                : 'text-[#8BA398] border-transparent'
            }`}
          >
            <span>{t.nav.myTrip}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                mobileTripOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </nav>

        {/* Mobile Slideable My Trip Drawer (Visited <-> Emergency) */}
        {mobileTripOpen && (
          <div className="md:hidden border-t border-[#1A3128] bg-[#091511] px-4 py-3">
            <SlideableTripTrack
              activeSection={activeSection}
              visitedCount={visitedCount}
              onSelect={(section) => handleNavigate(section)}
              compact
            />
          </div>
        )}
      </header>

      {/* Main Content Container */}
      <main className="flex-1 mx-auto w-full max-w-[1200px] px-4 sm:px-6 py-7 sm:py-10">
        {syncError && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-[#7F1D1D] bg-[#2A1215] px-4 py-3 text-xs text-[#FCA5A5] flex items-center justify-between gap-4"
          >
            <span>{syncError}</span>
            <button
              type="button"
              onClick={() => setSyncError(null)}
              className="font-semibold underline text-[#FECACA] cursor-pointer shrink-0"
            >
              {t.common.close}
            </button>
          </div>
        )}

        {cloudLoading && (
          <div className="mb-6 text-xs text-[#8BA398]">{t.common.syncing}</div>
        )}

        {selectedSpot ? (
          <SpotDetailPage
            spot={selectedSpot}
            allSpots={allSpots}
            visited={visited}
            savedSpotIds={savedSpotIds}
            favoriteSpotIds={favoriteSpotIds}
            itineraryDays={itineraryDays}
            onBack={handleCloseSpotDetail}
            onOpenSpotDetail={handleOpenSpotDetail}
            onToggleVisited={handleToggleVisited}
            onToggleSaved={handleToggleSaved}
            onToggleFavorite={handleToggleFavorite}
            onAddSpotToDay={handleAddSpotToDay}
          />
        ) : (
          <>
            {activeSection === 'explore' && (
              <ExploreSection
                spots={allSpots}
                visited={visited}
                savedSpotIds={savedSpotIds}
                favoriteSpotIds={favoriteSpotIds}
                itineraryDays={itineraryDays}
                onToggleVisited={handleToggleVisited}
                onToggleSaved={handleToggleSaved}
                onToggleFavorite={handleToggleFavorite}
                onAddSpotToDay={handleAddSpotToDay}
                onAddCustomSpot={handleAddCustomSpot}
                onNavigate={handleNavigate}
                onOpenSpotDetail={handleOpenSpotDetail}
              />
            )}

            {activeSection === 'translator' && (
              <TranslatorSection
                savedTranslations={savedTranslations}
                onSaveTranslation={handleSaveTranslation}
                onDeleteSavedTranslation={handleDeleteSavedTranslation}
              />
            )}

            {activeSection === 'itinerary' && (
              <ItineraryPlanner
                spots={allSpots}
                savedSpotIds={savedSpotIds}
                visited={visited}
                days={itineraryDays}
                onChangeDays={handleChangeItineraryDays}
                onToggleSaved={handleToggleSaved}
                onToggleVisited={handleToggleVisited}
                onOpenSpotDetail={handleOpenSpotDetail}
              />
            )}

            {activeSection === 'flights' && <FlightsTrackerSection />}

            {activeSection === 'visited' && (
              <VisitedSection
                spots={allSpots}
                visited={visited}
                onToggleVisited={handleToggleVisited}
                onUpdateVisitedRecord={handleUpdateVisitedRecord}
                onOpenSpotDetail={handleOpenSpotDetail}
              />
            )}

            {activeSection === 'calculator' && (
              <ExpenseCalculatorSection
                user={member}
                expenses={expenses}
                countryBudgets={countryBudgets}
                initialCountry={calculatorCountry}
                onAddExpense={handleAddExpense}
                onUpdateExpense={handleUpdateExpense}
                onDeleteExpense={handleDeleteExpense}
                onUpdateCountryBudget={handleUpdateCountryBudget}
                onOpenAuthModal={openAuthModal}
                onNavigate={handleNavigate}
              />
            )}

            {activeSection === 'member' && (
              <MemberPanelSection
                user={member}
                profile={memberProfile}
                initialTab={memberPanelTab}
                spots={allSpots}
                favoriteSpotIds={favoriteSpotIds}
                savedSpotIds={savedSpotIds}
                visited={visited}
                customSpots={customSpots}
                itineraryDays={itineraryDays}
                savedTranslations={savedTranslations}
                expenses={expenses}
                countryBudgets={countryBudgets}
                onOpenAuthModal={openAuthModal}
                onSignOut={handleSignOut}
                onUpdateProfile={handleUpdateProfile}
                onToggleFavorite={handleToggleFavorite}
                onToggleVisited={handleToggleVisited}
                onAddSpotToDay={handleAddSpotToDay}
                onAddExpense={handleAddExpense}
                onDeleteExpense={handleDeleteExpense}
                onUpdateCountryBudget={handleUpdateCountryBudget}
                onOpenCalculator={openCalculatorPanel}
                onOpenSpotDetail={handleOpenSpotDetail}
                onNavigate={handleNavigate}
              />
            )}

            {activeSection === 'emergency' && <EmergencySection />}
          </>
        )}
      </main>

      {/* Direct Email & Password Member Auth Modal */}
      <MemberAuthModal
        open={authModalOpen}
        initialMode={authModalMode}
        initialProfile={memberProfile}
        initialTripData={currentTripDataSnapshot}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={handleAuthenticated}
      />

      {/* Persistent Floating Local Bali Expert AI Chat Drawer */}
      <BaliAiChatDrawer
        spots={allSpots}
        activeSpot={selectedSpot}
        onOpenSpotDetail={handleOpenSpotDetail}
      />

      {/* Quiet Dark Editorial Footer */}
      <footer className="border-t border-[#1A3128] bg-[#091511]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#7F968B]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-display font-bold text-[#F3F5F2]">
              <BrandIcon className="h-4 w-4 shrink-0" />
              <span>{t.brand.name}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.brand.footerTagline}</span>
            <span aria-hidden="true">·</span>
            <span>{member ? t.brand.syncedWithGoogle : t.brand.signInToSync}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {footerNavItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className="hover:text-[#F3F5F2] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <a
              href="tel:112"
              className="font-mono font-medium text-[#FCA5A5] hover:text-[#FECACA] hover:underline tabular-nums"
            >
              {t.brand.emergency112}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
