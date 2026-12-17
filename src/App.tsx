import { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { CURATED_BALI_SPOTS } from './data/baliSpots';
import { EmergencySection } from './components/EmergencySection';
import { ExploreSection } from './components/ExploreSection';
import { ItineraryPlanner } from './components/ItineraryPlanner';
import { TranslatorSection } from './components/TranslatorSection';
import { VisitedSection } from './components/VisitedSection';
import { auth, googleProvider } from './firebase';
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

const NAV_ITEMS: Array<{ id: NavSection; label: string }> = [
  { id: 'explore', label: 'Explore' },
  { id: 'translator', label: 'Translator' },
  { id: 'itinerary', label: 'Itinerary' },
  { id: 'visited', label: 'Visited' },
  { id: 'emergency', label: 'Emergency' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('explore');

  // Firebase Auth readiness gate
  const [authReady, setAuthReady] = useState(false);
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

  // Track known cloud day IDs and debounce timers for quota-efficient Firestore writes
  const cloudDayIdsRef = useRef<Set<string>>(new Set());
  const visitedDebounceRef = useRef<Record<string, number>>({});
  const dayDebounceRef = useRef<Record<string, number>>({});

  const allSpots = useMemo(
    () => [...CURATED_BALI_SPOTS, ...customSpots],
    [customSpots],
  );

  // Subscribe to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Load user's Firestore data once auth is ready & user is signed in
  useEffect(() => {
    if (!authReady || !user) {
      cloudDayIdsRef.current = new Set();
      return;
    }

    let cancelled = false;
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
      })
      .catch((err) => {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : 'Unable to sync with cloud database.';
        setSyncError(msg);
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
    setAuthError(null);
    if (user) {
      try {
        await signOut(auth);
      } catch (err) {
        setAuthError(err instanceof Error ? err.message : 'Could not sign out.');
      }
      return;
    }

    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google Sign-In failed.';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError(msg);
      }
    }
  };

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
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
      if (user) {
        void deleteVisitedSpotDoc(user.uid, spotId).catch((err) =>
          setSyncError(err instanceof Error ? err.message : 'Sync failed.'),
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
    if (user) {
      void createVisitedSpotDoc(user.uid, newRecord).catch((err) =>
        setSyncError(err instanceof Error ? err.message : 'Sync failed.'),
      );
    }
  };

  const handleUpdateVisitedRecord = (spotId: string, patch: Partial<VisitedRecord>) => {
    setVisited((prev) => {
      const existing = prev[spotId];
      if (!existing) return prev;
      const updated = { ...existing, ...patch };

      if (user) {
        if (visitedDebounceRef.current[spotId]) {
          window.clearTimeout(visitedDebounceRef.current[spotId]);
        }
        visitedDebounceRef.current[spotId] = window.setTimeout(() => {
          void updateVisitedSpotDoc(user.uid, updated).catch((err) =>
            setSyncError(err instanceof Error ? err.message : 'Sync failed.'),
          );
        }, 1000);
      }

      return {
        ...prev,
        [spotId]: updated,
      };
    });
  };

  const handleToggleSaved = (spotId: string) => {
    setSavedSpotIds((prev) => {
      const next = prev.includes(spotId)
        ? prev.filter((id) => id !== spotId)
        : [spotId, ...prev];
      if (user) {
        void syncSavedSpotIds(user.uid, next).catch((err) =>
          setSyncError(err instanceof Error ? err.message : 'Sync failed.'),
        );
      }
      return next;
    });
  };

  const handleChangeItineraryDays = (nextDays: ItineraryDay[]) => {
    const prevDays = itineraryDays;
    setItineraryDays(nextDays);

    if (!user) return;
    const uid = user.uid;

    // Detect deleted days
    const nextIds = new Set(nextDays.map((d) => d.id));
    for (const prevDay of prevDays) {
      if (!nextIds.has(prevDay.id)) {
        cloudDayIdsRef.current.delete(prevDay.id);
        if (dayDebounceRef.current[prevDay.id]) {
          window.clearTimeout(dayDebounceRef.current[prevDay.id]);
        }
        void deleteItineraryDayDoc(uid, prevDay.id).catch((err) =>
          setSyncError(err instanceof Error ? err.message : 'Sync failed.'),
        );
      }
    }

    // Upsert changed or newly created days (debounced >= 1s for typing, immediate for creates)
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
        void upsertItineraryDayDoc(uid, day, idx, true).catch((err) =>
          setSyncError(err instanceof Error ? err.message : 'Sync failed.'),
        );
      } else {
        if (dayDebounceRef.current[day.id]) {
          window.clearTimeout(dayDebounceRef.current[day.id]);
        }
        dayDebounceRef.current[day.id] = window.setTimeout(() => {
          void upsertItineraryDayDoc(uid, day, idx, false).catch((err) =>
            setSyncError(err instanceof Error ? err.message : 'Sync failed.'),
          );
        }, 1000);
      }
    });
  };

  const handleAddSpotToDay = (dayId: string, spotId: string) => {
    if (!savedSpotIds.includes(spotId)) {
      const nextSaved = [spotId, ...savedSpotIds];
      setSavedSpotIds(nextSaved);
      if (user) {
        void syncSavedSpotIds(user.uid, nextSaved).catch((err) =>
          setSyncError(err instanceof Error ? err.message : 'Sync failed.'),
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

    if (user) {
      void createCustomSpotDoc(user.uid, spot).catch((err) =>
        setSyncError(err instanceof Error ? err.message : 'Sync failed.'),
      );
      void syncSavedSpotIds(user.uid, nextSaved).catch((err) =>
        setSyncError(err instanceof Error ? err.message : 'Sync failed.'),
      );
    }
  };

  const handleSaveTranslation = (item: SavedTranslation) => {
    setSavedTranslations((prev) => [item, ...prev.slice(0, 49)]);
    if (user) {
      void createSavedTranslationDoc(user.uid, item).catch((err) =>
        setSyncError(err instanceof Error ? err.message : 'Sync failed.'),
      );
    }
  };

  const handleDeleteSavedTranslation = (id: string) => {
    setSavedTranslations((prev) => prev.filter((item) => item.id !== id));
    if (user) {
      void deleteSavedTranslationDoc(user.uid, id).catch((err) =>
        setSyncError(err instanceof Error ? err.message : 'Sync failed.'),
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bali-canopy-bg text-[#F3F5F2]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#07110E]/92 backdrop-blur-md border-b border-[#1A3128]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('explore')}
            className="font-display text-xl font-bold tracking-tight text-[#F3F5F2] hover:text-[#E5A93B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Dewata
          </button>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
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
          </nav>

          {/* Zone 3: 1 primary action (Google Sign-In / Sign Out) */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => void handleAuthAction()}
              disabled={!authReady}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 ${
                user
                  ? 'text-[#F3F5F2] bg-[#13261F] border border-[#244236] hover:bg-[#193329]'
                  : 'text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57]'
              }`}
            >
              {user
                ? `Sign Out (${(user.displayName || 'Account').split(' ')[0]})`
                : 'Sign In'}
            </button>
          </div>
        </div>

        {/* Compact Mobile Navigation Row */}
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#1A3128] px-4 overflow-x-auto flex items-center gap-5 h-11"
        >
          {NAV_ITEMS.map((item) => {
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
        </nav>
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
              Dismiss
            </button>
          </div>
        )}

        {cloudLoading && (
          <div className="mb-6 text-xs text-[#8BA398]">
            Syncing your Bali trip data...
          </div>
        )}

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
          />
        )}

        {activeSection === 'visited' && (
          <VisitedSection
            spots={allSpots}
            visited={visited}
            onToggleVisited={handleToggleVisited}
            onUpdateVisitedRecord={handleUpdateVisitedRecord}
          />
        )}

        {activeSection === 'emergency' && <EmergencySection />}
      </main>

      {/* Quiet Dark Editorial Footer */}
      <footer className="border-t border-[#1A3128] bg-[#091511]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#7F968B]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-bold text-[#F3F5F2]">Dewata</span>
            <span aria-hidden="true">·</span>
            <span>Bali, Indonesia Travel Companion</span>
            <span aria-hidden="true">·</span>
            <span>
              {user
                ? 'Synced to your Google account'
                : 'Sign in with Google to sync across devices'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {NAV_ITEMS.map((item) => (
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
              Emergency 112
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
