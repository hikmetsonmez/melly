import { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { ChevronDown } from 'lucide-react';
import { CURATED_BALI_SPOTS } from './data/baliSpots';
import { localizeSpot } from './data/localizedData';
import { BaliAiChatDrawer } from './components/BaliAiChatDrawer';
import { BrandIcon } from './components/BrandIcon';
import { EmergencySection } from './components/EmergencySection';
import { ExploreSection } from './components/ExploreSection';
import { ItineraryPlanner } from './components/ItineraryPlanner';
import { LanguageFlagStrip } from './components/LanguageFlagStrip';
import { DesktopMyTripMenu, SlideableTripTrack } from './components/MyTripNavMenu';
import { SpotDetailPage } from './components/SpotDetailPage';
import { TranslatorSection } from './components/TranslatorSection';
import { VisitedSection } from './components/VisitedSection';
import { auth, googleProvider } from './firebase';
import { useLanguage } from './i18n/LanguageContext';
import {
  createCustomSpotDoc,
  createSavedTranslationDoc,
  createVisitedSpotDoc,
  deleteItineraryDayDoc,
  deleteSavedTranslationDoc,
  deleteVisitedSpotDoc,
  ensureUserProfileAndLoad,
  syncSavedSpotIds,
  updateVisitedSpotDoc,
  upsertItineraryDayDoc,
} from './services/firestoreSync';
import type {
  BaliSpot,
  ItineraryDay,
  NavSection,
  SavedTranslation,
  VisitedRecord,
} from './types/bali';
import {
  loadCustomSpots,
  loadItineraryDays,
  loadSavedSpotIds,
  loadSavedTranslations,
  loadVisitedRecords,
  saveCustomSpots,
  saveItineraryDays,
  saveSavedSpotIds,
  saveSavedTranslations,
  saveVisitedRecords,
} from './utils/storage';

export default function App() {
  const { lang, setLang, t } = useLanguage();
  const [activeSection, setActiveSection] = useState<NavSection>('explore');
  const [mobileTripOpen, setMobileTripOpen] = useState(false);
  const [selectedSpotId, setSelectedSpotId] = useState<string | null>(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#mekan/')) {
      return decodeURIComponent(hash.slice('#mekan/'.length)) || null;
    }
    return null;
  });
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  // Firebase Auth readiness gate
  const [authReady, setAuthReady] = useState(false);
  const [authPending, setAuthPending] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [cloudLoading, setCloudLoading] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const [customSpots, setCustomSpots] = useState<BaliSpot[]>(() => loadCustomSpots());
  const [visited, setVisited] = useState<Record<string, VisitedRecord>>(() =>
    loadVisitedRecords(),
  );
  const [savedSpotIds, setSavedSpotIds] = useState<string[]>(() => loadSavedSpotIds());
  const [itineraryDays, setItineraryDays] = useState<ItineraryDay[]>(() =>
    loadItineraryDays(),
  );
  const [savedTranslations, setSavedTranslations] = useState<SavedTranslation[]>(() =>
    loadSavedTranslations(),
  );

  // Track auth lock, cloud readiness, known cloud day IDs, and debounce timers
  const authInFlightRef = useRef(false);
  const cloudReadyRef = useRef(false);
  const cloudDayIdsRef = useRef<Set<string>>(new Set());
  const visitedDebounceRef = useRef<Record<string, number>>({});
  const dayDebounceRef = useRef<Record<string, number>>({});

  const primaryNavItems: Array<{ id: 'explore' | 'translator' | 'itinerary'; label: string }> = [
    { id: 'explore', label: t.nav.explore },
    { id: 'translator', label: t.nav.translator },
    { id: 'itinerary', label: t.nav.itinerary },
  ];

  const footerNavItems: Array<{ id: NavSection; label: string }> = [
    { id: 'explore', label: t.nav.explore },
    { id: 'translator', label: t.nav.translator },
    { id: 'itinerary', label: t.nav.itinerary },
    { id: 'visited', label: t.nav.visited },
    { id: 'emergency', label: t.nav.emergency },
  ];

  const clearPendingSyncTimers = () => {
    Object.values(visitedDebounceRef.current).forEach((timerId) => window.clearTimeout(timerId));
    visitedDebounceRef.current = {};
    Object.values(dayDebounceRef.current).forEach((timerId) => window.clearTimeout(timerId));
    dayDebounceRef.current = {};
  };

  const formatSyncError = (err: unknown): string => {
    const raw = err instanceof Error ? err.message : t.common.syncGenericError;
    let extracted = raw;
    try {
      const parsed = JSON.parse(raw) as { error?: string };
      if (typeof parsed.error === 'string' && parsed.error.trim().length > 0) {
        extracted = parsed.error;
      }
    } catch {
      // Plain error message
    }
    if (extracted.includes('Quota exceeded')) {
      return t.common.syncQuotaError;
    }
    if (extracted.includes('Missing or insufficient permissions')) {
      return t.common.syncPermissionError;
    }
    return extracted;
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

  // Subscribe to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Clear any pending debounced Firestore writes on unmount
  useEffect(() => {
    return () => {
      clearPendingSyncTimers();
    };
  }, []);

  // Load user's Firestore data once auth is ready & user is signed in
  useEffect(() => {
    clearPendingSyncTimers();

    if (!authReady || !user) {
      cloudReadyRef.current = false;
      cloudDayIdsRef.current = new Set();
      setCloudLoading(false);
      return;
    }

    let cancelled = false;
    cloudReadyRef.current = false;
    setCloudLoading(true);
    setSyncError(null);

    void ensureUserProfileAndLoad(user, loadSavedSpotIds(), loadItineraryDays())
      .then((snapshot) => {
        if (cancelled) return;
        setSavedSpotIds(snapshot.savedSpotIds);
        setVisited(snapshot.visited);
        setCustomSpots(snapshot.customSpots);
        setItineraryDays(snapshot.itineraryDays);
        setSavedTranslations(snapshot.savedTranslations);
        cloudDayIdsRef.current = new Set(snapshot.itineraryDays.map((d) => d.id));
        cloudReadyRef.current = true;
      })
      .catch((err) => {
        if (cancelled) return;
        setSyncError(formatSyncError(err));
      })
      .finally(() => {
        if (!cancelled) setCloudLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  // Keep local cache synced for offline resilience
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
    saveItineraryDays(itineraryDays);
  }, [itineraryDays]);

  useEffect(() => {
    saveSavedTranslations(savedTranslations);
  }, [savedTranslations]);

  const handleAuthAction = async () => {
    if (authInFlightRef.current) return;
    authInFlightRef.current = true;
    setAuthPending(true);
    setAuthError(null);

    try {
      if (user) {
        clearPendingSyncTimers();
        cloudReadyRef.current = false;
        await signOut(auth);
        return;
      }

      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code =
        err && typeof err === 'object' && 'code' in err
          ? String((err as { code?: unknown }).code ?? '')
          : '';
      const msg = err instanceof Error ? err.message : t.common.authGenericError;

      if (
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request' ||
        msg.includes('popup-closed-by-user') ||
        msg.includes('cancelled-popup-request')
      ) {
        return;
      }

      if (code === 'auth/popup-blocked' || msg.includes('popup-blocked')) {
        setAuthError(t.common.authPopupBlocked);
        return;
      }

      if (code === 'auth/network-request-failed' || msg.includes('network-request-failed')) {
        setAuthError(t.common.authNetworkError);
        return;
      }

      setAuthError(msg);
    } finally {
      authInFlightRef.current = false;
      setAuthPending(false);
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
      if (visitedDebounceRef.current[spotId]) {
        window.clearTimeout(visitedDebounceRef.current[spotId]);
        delete visitedDebounceRef.current[spotId];
      }
      setVisited((prev) => {
        const next = { ...prev };
        delete next[spotId];
        return next;
      });
      if (user && cloudReadyRef.current) {
        void deleteVisitedSpotDoc(user.uid, spotId).catch((err) =>
          setSyncError(formatSyncError(err)),
        );
      }
      return;
    }

    const newRecord: VisitedRecord = {
      spotId,
      visitedAt: new Date().toISOString().slice(0, 10),
      rating: 0,
      notes: '',
    };
    setVisited((prev) => ({ ...prev, [spotId]: newRecord }));
    if (user && cloudReadyRef.current) {
      void createVisitedSpotDoc(user.uid, newRecord).catch((err) =>
        setSyncError(formatSyncError(err)),
      );
    }
  };

  const handleUpdateVisitedRecord = (spotId: string, patch: Partial<VisitedRecord>) => {
    const existing = visited[spotId];
    if (!existing) return;
    const updated: VisitedRecord = { ...existing, ...patch };

    setVisited((prev) => ({
      ...prev,
      [spotId]: updated,
    }));

    if (user && cloudReadyRef.current) {
      const uid = user.uid;
      if (visitedDebounceRef.current[spotId]) {
        window.clearTimeout(visitedDebounceRef.current[spotId]);
      }
      visitedDebounceRef.current[spotId] = window.setTimeout(() => {
        delete visitedDebounceRef.current[spotId];
        void updateVisitedSpotDoc(uid, updated).catch((err) =>
          setSyncError(formatSyncError(err)),
        );
      }, 1000);
    }
  };

  const handleToggleSaved = (spotId: string) => {
    const next = savedSpotIds.includes(spotId)
      ? savedSpotIds.filter((id) => id !== spotId)
      : [spotId, ...savedSpotIds];
    setSavedSpotIds(next);
    if (user && cloudReadyRef.current) {
      void syncSavedSpotIds(user.uid, next).catch((err) =>
        setSyncError(formatSyncError(err)),
      );
    }
  };

  const handleChangeItineraryDays = (nextDays: ItineraryDay[]) => {
    const prevDays = itineraryDays;
    setItineraryDays(nextDays);

    if (!user || !cloudReadyRef.current) return;
    const uid = user.uid;

    const nextIds = new Set(nextDays.map((d) => d.id));
    for (const prevDay of prevDays) {
      if (!nextIds.has(prevDay.id)) {
        cloudDayIdsRef.current.delete(prevDay.id);
        if (dayDebounceRef.current[prevDay.id]) {
          window.clearTimeout(dayDebounceRef.current[prevDay.id]);
          delete dayDebounceRef.current[prevDay.id];
        }
        void deleteItineraryDayDoc(uid, prevDay.id).catch((err) =>
          setSyncError(formatSyncError(err)),
        );
      }
    }

    const prevMap = new Map(prevDays.map((d, idx) => [d.id, { day: d, idx }]));
    nextDays.forEach((day, idx) => {
      const isCreate = !cloudDayIdsRef.current.has(day.id);
      const prevEntry = prevMap.get(day.id);
      const changed =
        isCreate ||
        !prevEntry ||
        prevEntry.idx !== idx ||
        prevEntry.day.title !== day.title ||
        prevEntry.day.date !== day.date ||
        JSON.stringify(prevEntry.day.stops) !== JSON.stringify(day.stops);

      if (!changed) return;

      if (isCreate) {
        cloudDayIdsRef.current.add(day.id);
        void upsertItineraryDayDoc(uid, day, idx, true).catch((err) => {
          cloudDayIdsRef.current.delete(day.id);
          setSyncError(formatSyncError(err));
        });
      } else {
        if (dayDebounceRef.current[day.id]) {
          window.clearTimeout(dayDebounceRef.current[day.id]);
        }
        dayDebounceRef.current[day.id] = window.setTimeout(() => {
          delete dayDebounceRef.current[day.id];
          void upsertItineraryDayDoc(uid, day, idx, false).catch((err) =>
            setSyncError(formatSyncError(err)),
          );
        }, 1000);
      }
    });
  };

  const handleAddSpotToDay = (dayId: string, spotId: string) => {
    if (!savedSpotIds.includes(spotId)) {
      const nextSaved = [spotId, ...savedSpotIds];
      setSavedSpotIds(nextSaved);
      if (user && cloudReadyRef.current) {
        void syncSavedSpotIds(user.uid, nextSaved).catch((err) =>
          setSyncError(formatSyncError(err)),
        );
      }
    }

    const nextDays = itineraryDays.map((day) => {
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
    });

    handleChangeItineraryDays(nextDays);
  };

  const handleAddCustomSpot = (spot: BaliSpot) => {
    setCustomSpots((prev) => [spot, ...prev]);
    const nextSaved = [spot.id, ...savedSpotIds];
    setSavedSpotIds(nextSaved);

    if (user && cloudReadyRef.current) {
      void createCustomSpotDoc(user.uid, spot).catch((err) =>
        setSyncError(formatSyncError(err)),
      );
      void syncSavedSpotIds(user.uid, nextSaved).catch((err) =>
        setSyncError(formatSyncError(err)),
      );
    }
  };

  const handleSaveTranslation = (item: SavedTranslation) => {
    setSavedTranslations((prev) => [item, ...prev.slice(0, 49)]);
    if (user && cloudReadyRef.current) {
      void createSavedTranslationDoc(user.uid, item).catch((err) =>
        setSyncError(formatSyncError(err)),
      );
    }
  };

  const handleDeleteSavedTranslation = (id: string) => {
    setSavedTranslations((prev) => prev.filter((item) => item.id !== id));
    if (user && cloudReadyRef.current) {
      void deleteSavedTranslationDoc(user.uid, id).catch((err) =>
        setSyncError(formatSyncError(err)),
      );
    }
  };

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
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-6">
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
            className="hidden md:flex items-center gap-7"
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

            <DesktopMyTripMenu
              activeSection={activeSection}
              visitedCount={visitedCount}
              onNavigate={handleNavigate}
            />
          </nav>

          {/* Zone 3: Always-visible 3-Flag Language Strip + Sign In / Sign Out */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <LanguageFlagStrip lang={lang} onChange={setLang} />

            <button
              type="button"
              onClick={() => void handleAuthAction()}
              disabled={!authReady || authPending}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                user
                  ? 'text-[#F3F5F2] bg-[#13261F] border border-[#244236] hover:bg-[#193329]'
                  : 'text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57]'
              }`}
            >
              {authPending
                ? user
                  ? t.nav.signingOut
                  : t.nav.signingIn
                : user
                  ? `${t.nav.signOutPrefix} (${(user.displayName || t.nav.accountFallback).split(' ')[0]})`
                  : t.nav.signIn}
            </button>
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
        {(authError || syncError) && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-[#7F1D1D] bg-[#2A1215] px-4 py-3 text-xs text-[#FCA5A5] flex items-center justify-between gap-4"
          >
            <span>{authError || syncError}</span>
            <button
              type="button"
              onClick={() => {
                setAuthError(null);
                setSyncError(null);
              }}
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
            itineraryDays={itineraryDays}
            onBack={handleCloseSpotDetail}
            onOpenSpotDetail={handleOpenSpotDetail}
            onToggleVisited={handleToggleVisited}
            onToggleSaved={handleToggleSaved}
            onAddSpotToDay={handleAddSpotToDay}
          />
        ) : (
          <>
            {activeSection === 'explore' && (
              <ExploreSection
                spots={allSpots}
                visited={visited}
                savedSpotIds={savedSpotIds}
                itineraryDays={itineraryDays}
                onToggleVisited={handleToggleVisited}
                onToggleSaved={handleToggleSaved}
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

            {activeSection === 'visited' && (
              <VisitedSection
                spots={allSpots}
                visited={visited}
                onToggleVisited={handleToggleVisited}
                onUpdateVisitedRecord={handleUpdateVisitedRecord}
                onOpenSpotDetail={handleOpenSpotDetail}
              />
            )}

            {activeSection === 'emergency' && <EmergencySection />}
          </>
        )}
      </main>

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
            <span>{user ? t.brand.syncedWithGoogle : t.brand.signInToSync}</span>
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
