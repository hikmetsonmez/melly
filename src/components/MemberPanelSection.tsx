import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calculator,
  CalendarDays,
  Check,
  CheckCircle2,
  Compass,
  Download,
  Heart,
  KeyRound,
  Languages,
  LayoutDashboard,
  LogIn,
  LogOut,
  MapPin,
  Search,
  Settings,
  ShieldCheck,
  Star,
  UserPlus,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getCategoryLabel, getRegionLabel } from '../i18n/translations';
import {
  changeMemberPassword,
  MemberAuthApiError,
  type AuthMember,
} from '../services/memberAuthApi';
import type {
  BaliRegion,
  BaliSpot,
  CountryBudgetConfig,
  ItineraryDay,
  MemberProfile,
  NavSection,
  SavedTranslation,
  TripExpense,
  VisitedRecord,
} from '../types/bali';
import type { AuthModalMode } from './MemberAuthModal';
import { SpotMedia, SpotThumb } from './SpotMedia';
import {
  CountrySpendingSummaryGrid,
  DEFAULT_EXPENSE_COUNTRY,
  formatMoney,
  TripExpenseCalculator,
} from './TripExpenseCalculator';

export type MemberPanelTab = 'favorites' | 'expenses' | 'overview' | 'profile';

const ALL_BALI_REGIONS: BaliRegion[] = [
  'Uluwatu',
  'Ubud',
  'Canggu',
  'Seminyak',
  'Nusa Penida',
  'East Bali',
  'North & Kintamani',
  'Sanur & Nusa Dua',
  'West Bali & Tabanan',
];

const QUICK_PICK_SPOT_IDS = [
  'uluwatu-temple',
  'tegallalang-rice-terraces',
  'diamond-beach-penida',
  'tirta-empul',
  'tanah-lot-temple',
  'sekumpul-waterfall',
];

interface MemberPanelSectionProps {
  user: AuthMember | null;
  profile: MemberProfile;
  initialTab?: MemberPanelTab;
  spots: BaliSpot[];
  favoriteSpotIds: string[];
  savedSpotIds: string[];
  visited: Record<string, VisitedRecord>;
  customSpots: BaliSpot[];
  itineraryDays: ItineraryDay[];
  savedTranslations: SavedTranslation[];
  expenses: TripExpense[];
  countryBudgets: Record<string, CountryBudgetConfig>;
  onOpenAuthModal: (mode: AuthModalMode) => void;
  onSignOut: () => Promise<void>;
  onUpdateProfile: (nextProfile: MemberProfile) => Promise<void>;
  onToggleFavorite: (spotId: string) => void;
  onToggleVisited: (spotId: string) => void;
  onAddSpotToDay: (dayId: string, spotId: string) => void;
  onAddExpense: (expense: TripExpense) => void;
  onDeleteExpense: (id: string) => void;
  onUpdateCountryBudget: (country: string, config: CountryBudgetConfig) => void;
  onOpenSpotDetail: (spotId: string) => void;
  onNavigate: (section: NavSection) => void;
}

export function MemberPanelSection({
  user,
  profile,
  initialTab = 'favorites',
  spots,
  favoriteSpotIds,
  savedSpotIds,
  visited,
  customSpots,
  itineraryDays,
  savedTranslations,
  expenses,
  countryBudgets,
  onOpenAuthModal,
  onSignOut,
  onUpdateProfile,
  onToggleFavorite,
  onToggleVisited,
  onAddSpotToDay,
  onAddExpense,
  onDeleteExpense,
  onUpdateCountryBudget,
  onOpenSpotDetail,
  onNavigate,
}: MemberPanelSectionProps) {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<MemberPanelTab>(initialTab);
  const [focusedExpenseCountry, setFocusedExpenseCountry] = useState<string>(DEFAULT_EXPENSE_COUNTRY);
  const [favRegionFilter, setFavRegionFilter] = useState<BaliRegion | 'ALL'>('ALL');
  const [favQuery, setFavQuery] = useState('');
  const [dayToast, setDayToast] = useState<string | null>(null);

  // Editable Profile form state
  const [draftName, setDraftName] = useState(profile.displayName);
  const [draftBio, setDraftBio] = useState(profile.travelBio);
  const [draftRegion, setDraftRegion] = useState<BaliRegion | ''>(profile.preferredRegion);
  const [draftStartDate, setDraftStartDate] = useState(profile.tripStartDate);
  const [draftEndDate, setDraftEndDate] = useState(profile.tripEndDate);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileFeedback, setProfileFeedback] = useState<string | null>(null);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordFeedback, setPasswordFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setDraftName(profile.displayName || user?.displayName || user?.email?.split('@')[0] || '');
    setDraftBio(profile.travelBio || '');
    setDraftRegion(profile.preferredRegion || '');
    setDraftStartDate(profile.tripStartDate || '');
    setDraftEndDate(profile.tripEndDate || '');
  }, [profile, user]);

  const spotById = useMemo(() => {
    const map = new Map<string, BaliSpot>();
    spots.forEach((s) => map.set(s.id, s));
    return map;
  }, [spots]);

  const favoriteSpots = useMemo(() => {
    return favoriteSpotIds
      .map((id) => spotById.get(id))
      .filter((s): s is BaliSpot => Boolean(s));
  }, [favoriteSpotIds, spotById]);

  const filteredFavorites = useMemo(() => {
    const q = favQuery.trim().toLowerCase();
    return favoriteSpots.filter((spot) => {
      if (favRegionFilter !== 'ALL' && spot.region !== favRegionFilter) return false;
      if (!q) return true;
      return (
        spot.name.toLowerCase().includes(q) ||
        spot.indonesianName.toLowerCase().includes(q) ||
        spot.shortDescription.toLowerCase().includes(q) ||
        getRegionLabel(spot.region, lang).toLowerCase().includes(q) ||
        getCategoryLabel(spot.category, lang).toLowerCase().includes(q)
      );
    });
  }, [favoriteSpots, favRegionFilter, favQuery, lang]);

  const favRegionsAvailable = useMemo(() => {
    const counts = new Map<BaliRegion, number>();
    favoriteSpots.forEach((s) => {
      counts.set(s.region, (counts.get(s.region) || 0) + 1);
    });
    return ALL_BALI_REGIONS.filter((r) => (counts.get(r) || 0) > 0).map((r) => ({
      region: r,
      count: counts.get(r) || 0,
    }));
  }, [favoriteSpots]);

  const visitedCount = useMemo(
    () => spots.filter((s) => Boolean(visited[s.id])).length,
    [spots, visited],
  );

  const totalStopsCount = useMemo(
    () => itineraryDays.reduce((sum, d) => sum + d.stops.length, 0),
    [itineraryDays],
  );

  const totalExpenseSummary = useMemo(() => {
    let eur = 0;
    let usd = 0;
    const countries = new Set<string>();
    for (const exp of expenses) {
      eur += exp.amountEur;
      usd += exp.amountUsd;
      countries.add(exp.country);
    }
    return {
      eur: Math.round(eur * 100) / 100,
      usd: Math.round(usd * 100) / 100,
      countryCount: countries.size,
    };
  }, [expenses]);

  const explorePct = spots.length > 0 ? Math.round((visitedCount / spots.length) * 100) : 0;

  const regionStats = useMemo(() => {
    const favSet = new Set(favoriteSpotIds);
    return ALL_BALI_REGIONS.map((region) => {
      const inRegion = spots.filter((s) => s.region === region);
      const favCount = inRegion.filter((s) => favSet.has(s.id)).length;
      const visCount = inRegion.filter((s) => Boolean(visited[s.id])).length;
      return {
        region,
        total: inRegion.length,
        favCount,
        visCount,
        pct: inRegion.length > 0 ? Math.round((visCount / inRegion.length) * 100) : 0,
      };
    });
  }, [spots, favoriteSpotIds, visited]);

  const quickPickSpots = useMemo(() => {
    const favSet = new Set(favoriteSpotIds);
    return QUICK_PICK_SPOT_IDS.map((id) => spotById.get(id))
      .filter((s): s is BaliSpot => s !== undefined && !favSet.has(s.id))
      .slice(0, 4);
  }, [favoriteSpotIds, spotById]);

  const memberDisplayName =
    profile.displayName || user?.displayName || user?.email?.split('@')[0] || t.nav.accountFallback;

  const memberInitials = memberDisplayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'M';

  const formattedJoinDate = useMemo(() => {
    const raw = profile.createdAt || user?.createdAt;
    if (!raw) return null;
    try {
      const date = new Date(raw);
      if (Number.isNaN(date.getTime())) return null;
      const locale = lang === 'tr' ? 'tr-TR' : lang === 'de' ? 'de-DE' : 'en-US';
      return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' }).format(date);
    } catch {
      return null;
    }
  }, [profile.createdAt, user?.createdAt, lang]);

  const handleQuickAddDay = (dayId: string, spotId: string) => {
    if (!dayId) return;
    onAddSpotToDay(dayId, spotId);
    const day = itineraryDays.find((d) => d.id === dayId);
    setDayToast(t.memberPanel.addedToDayToast(day ? day.title : t.nav.itinerary));
    window.setTimeout(() => setDayToast(null), 2400);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (savingProfile) return;
    setSavingProfile(true);
    setProfileFeedback(null);
    try {
      const nextProfile: MemberProfile = {
        ...profile,
        displayName: draftName.trim().slice(0, 120) || memberDisplayName,
        travelBio: draftBio.trim().slice(0, 240),
        preferredRegion: draftRegion,
        tripStartDate: draftStartDate,
        tripEndDate: draftEndDate,
      };
      await onUpdateProfile(nextProfile);
      setProfileFeedback(t.memberPanel.profileSavedToast);
      window.setTimeout(() => setProfileFeedback(null), 3200);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || changingPassword) return;
    if (newPassword.length < 6) {
      setPasswordFeedback({ type: 'error', text: t.authModal.errWeakPassword });
      return;
    }
    setChangingPassword(true);
    setPasswordFeedback(null);
    try {
      await changeMemberPassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setPasswordFeedback({ type: 'success', text: t.memberPanel.passwordChangedToast });
      window.setTimeout(() => setPasswordFeedback(null), 4000);
    } catch (err) {
      if (err instanceof MemberAuthApiError && err.code === 'INVALID_CREDENTIALS') {
        setPasswordFeedback({ type: 'error', text: t.memberPanel.wrongCurrentPasswordErr });
      } else if (err instanceof MemberAuthApiError && err.code === 'WEAK_PASSWORD') {
        setPasswordFeedback({ type: 'error', text: t.authModal.errWeakPassword });
      } else {
        setPasswordFeedback({ type: 'error', text: t.authModal.errGeneric });
      }
    } finally {
      setChangingPassword(false);
    }
  };

  const handleExportBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      member: {
        displayName: memberDisplayName,
        email: user?.email || null,
        travelBio: profile.travelBio,
        preferredRegion: profile.preferredRegion,
        tripStartDate: profile.tripStartDate,
        tripEndDate: profile.tripEndDate,
      },
      favoriteSpotIds,
      savedSpotIds,
      visited,
      itineraryDays,
      customSpots,
      savedTranslations,
      expenses,
      countryBudgets,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `for-melly-bali-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSignOutClick = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await onSignOut();
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <section className="space-y-7 sm:space-y-8">
      {/* Executive Member Identity Header */}
      <header className="relative overflow-hidden rounded-3xl border border-[#223F33] bg-[#0B1914] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#E5A93B]/8 blur-3xl"
        />

        {user ? (
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4 min-w-0">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-[#1B3E31] to-[#0D211A] border border-[#E5A93B]/45 flex items-center justify-center font-display text-2xl font-bold text-[#E5A93B] shrink-0 shadow-lg shadow-black/30">
                {memberInitials}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5A93B]">
                    {t.memberPanel.kicker}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#0E291F] border border-[#1E5641] px-2 py-0.5 text-[11px] font-medium text-[#6EE7B7]">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    <span>{t.memberPanel.cloudActiveBadge}</span>
                  </span>
                </div>

                <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F5F2] truncate">
                  {memberDisplayName}
                </h1>

                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#8BA398]">
                  <span>{user.email}</span>
                  {formattedJoinDate && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{t.memberPanel.memberSince(formattedJoinDate)}</span>
                    </>
                  )}
                  {profile.tripStartDate && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[#E5A93B]">
                        {profile.tripStartDate}
                        {profile.tripEndDate ? ` → ${profile.tripEndDate}` : ''}
                      </span>
                    </>
                  )}
                </div>

                {profile.travelBio && (
                  <p className="mt-2 text-xs sm:text-sm text-[#B9CCC2] max-w-2xl">
                    {profile.travelBio}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('expenses')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>{t.memberPanel.tabExpenses}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('itinerary')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#152B23] hover:bg-[#1E3B30] border border-[#244236] text-xs sm:text-sm font-semibold text-[#F3F5F2] transition-colors cursor-pointer whitespace-nowrap"
              >
                <CalendarDays className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
                <span>{t.nav.itinerary}</span>
              </button>
              <button
                type="button"
                onClick={() => void handleSignOutClick()}
                disabled={signingOut}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#07110E] hover:bg-[#241215] border border-[#244236] hover:border-[#7F1D1D] text-xs sm:text-sm font-semibold text-[#B5C8BF] hover:text-[#FCA5A5] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>{signingOut ? t.nav.signingOut : t.memberPanel.signOutBtn}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5A93B]">
                {t.memberPanel.kicker}
              </p>
              <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F5F2]">
                {t.memberPanel.guestBannerTitle}
              </h1>
              <p className="mt-2 text-sm text-[#9BB2A7] leading-relaxed">
                {t.memberPanel.guestBannerBody}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenAuthModal('login')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] text-sm font-bold transition-colors cursor-pointer"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>{t.memberPanel.guestLoginBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenAuthModal('register')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#152B23] hover:bg-[#1E3B30] border border-[#284A3D] text-[#F3F5F2] text-sm font-semibold transition-colors cursor-pointer"
              >
                <UserPlus className="h-4 w-4 text-[#6EE7B7]" aria-hidden="true" />
                <span>{t.memberPanel.guestRegisterBtn}</span>
              </button>
            </div>
          </div>
        )}

        {/* 4 Executive KPI Cards */}
        <div className="relative mt-6 pt-6 border-t border-[#1A3128] grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <button
            type="button"
            onClick={() => setActiveTab('favorites')}
            className="text-left rounded-2xl border border-[#1E372D] bg-[#08130F] hover:border-[#E5A93B]/50 p-4 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between text-xs text-[#8BA398]">
              <span>{t.memberPanel.statFavorites}</span>
              <Heart className="h-4 w-4 text-[#FB7185] fill-current" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-[#F3F5F2] tabular-nums">
              {favoriteSpots.length}
            </p>
            <p className="mt-0.5 text-[11px] text-[#668075] truncate">
              {favRegionsAvailable.length > 0
                ? favRegionsAvailable
                    .slice(0, 2)
                    .map((r) => getRegionLabel(r.region, lang))
                    .join(' · ')
                : t.nav.favorites}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('visited')}
            className="text-left rounded-2xl border border-[#1E372D] bg-[#08130F] hover:border-[#6EE7B7]/50 p-4 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between text-xs text-[#8BA398]">
              <span>{t.memberPanel.statVisited}</span>
              <CheckCircle2 className="h-4 w-4 text-[#6EE7B7]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-[#F3F5F2] tabular-nums">
              {visitedCount}
              <span className="text-xs font-normal text-[#668075]">/{spots.length}</span>
            </p>
            <p className="mt-0.5 text-[11px] text-[#6EE7B7] tabular-nums">
              {t.memberPanel.statExplorePctSub(explorePct)}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('itinerary')}
            className="text-left rounded-2xl border border-[#1E372D] bg-[#08130F] hover:border-[#E5A93B]/50 p-4 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between text-xs text-[#8BA398]">
              <span>{t.memberPanel.statItineraryDays}</span>
              <CalendarDays className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-[#F3F5F2] tabular-nums">
              {itineraryDays.length}
            </p>
            <p className="mt-0.5 text-[11px] text-[#8BA398] tabular-nums">
              {t.memberPanel.statStopsSub(totalStopsCount)}
            </p>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('expenses')}
            className="text-left rounded-2xl border border-[#1E372D] bg-[#08130F] hover:border-[#E5A93B]/50 p-4 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between text-xs text-[#8BA398]">
              <span>{t.memberPanel.statExpenses}</span>
              <Calculator className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-[#F3F5F2] tabular-nums">
              {formatMoney(totalExpenseSummary.eur, 'EUR')}
            </p>
            <p className="mt-0.5 text-[11px] text-[#6EE7B7] font-mono tabular-nums truncate">
              {formatMoney(totalExpenseSummary.usd, 'USD')}
              {totalExpenseSummary.countryCount > 0
                ? ` · ${t.expenseCalc.countryCountLabel(totalExpenseSummary.countryCount)}`
                : ''}
            </p>
          </button>
        </div>
      </header>

      {/* Panel Tab Navigation */}
      <div
        role="tablist"
        aria-label={t.memberPanel.kicker}
        className="flex flex-wrap items-center gap-2 border-b border-[#1A3128] pb-3"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'favorites'}
          onClick={() => setActiveTab('favorites')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'favorites'
              ? 'bg-[#173027] text-[#F3F5F2] border-[#E5A93B]/60'
              : 'bg-[#0B1914] text-[#8BA398] border-[#1E372D] hover:text-[#F3F5F2]'
          }`}
        >
          <Heart
            className={`h-4 w-4 ${activeTab === 'favorites' ? 'text-[#FB7185] fill-current' : ''}`}
            aria-hidden="true"
          />
          <span>{t.memberPanel.tabFavorites}</span>
          <span className="font-mono text-[11px] text-[#E5A93B] tabular-nums">
            ({favoriteSpots.length})
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'expenses'}
          onClick={() => setActiveTab('expenses')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'expenses'
              ? 'bg-[#173027] text-[#F3F5F2] border-[#E5A93B]/60'
              : 'bg-[#0B1914] text-[#8BA398] border-[#1E372D] hover:text-[#F3F5F2]'
          }`}
        >
          <Calculator className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
          <span>{t.memberPanel.tabExpenses}</span>
          <span className="font-mono text-[11px] text-[#6EE7B7] tabular-nums">
            ({expenses.length})
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'overview'}
          onClick={() => setActiveTab('overview')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'overview'
              ? 'bg-[#173027] text-[#F3F5F2] border-[#E5A93B]/60'
              : 'bg-[#0B1914] text-[#8BA398] border-[#1E372D] hover:text-[#F3F5F2]'
          }`}
        >
          <LayoutDashboard className="h-4 w-4 text-[#6EE7B7]" aria-hidden="true" />
          <span>{t.memberPanel.tabOverview}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'profile'}
          onClick={() => setActiveTab('profile')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'profile'
              ? 'bg-[#173027] text-[#F3F5F2] border-[#E5A93B]/60'
              : 'bg-[#0B1914] text-[#8BA398] border-[#1E372D] hover:text-[#F3F5F2]'
          }`}
        >
          <Settings className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
          <span>{t.memberPanel.tabProfile}</span>
        </button>

        {dayToast && (
          <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#6EE7B7]">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{dayToast}</span>
          </span>
        )}
      </div>

      {/* TAB 1: FAVORITES */}
      {activeTab === 'favorites' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F3F5F2]">
                {t.memberPanel.favoritesTitle}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#8BA398]">
                {t.memberPanel.favoritesSubtitle}
              </p>
            </div>

            {favoriteSpots.length > 0 && (
              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#668075]"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={favQuery}
                  onChange={(e) => setFavQuery(e.target.value)}
                  placeholder={t.memberPanel.favoritesSearchPlaceholder}
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-[#0B1914] border border-[#1E372D] rounded-xl text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none"
                />
              </div>
            )}
          </div>

          {favRegionsAvailable.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFavRegionFilter('ALL')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  favRegionFilter === 'ALL'
                    ? 'bg-[#173027] text-[#E5A93B] border-[#E5A93B]/60'
                    : 'bg-[#0B1914] text-[#8BA398] border-[#1E372D] hover:text-[#F3F5F2]'
                }`}
              >
                {t.common.all} ({favoriteSpots.length})
              </button>
              {favRegionsAvailable.map(({ region, count }) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setFavRegionFilter(region)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                    favRegionFilter === region
                      ? 'bg-[#173027] text-[#E5A93B] border-[#E5A93B]/60'
                      : 'bg-[#0B1914] text-[#8BA398] border-[#1E372D] hover:text-[#F3F5F2]'
                  }`}
                >
                  {getRegionLabel(region, lang)} ({count})
                </button>
              ))}
            </div>
          )}

          {filteredFavorites.length === 0 ? (
            <div className="rounded-3xl border border-[#1E372D] bg-[#0B1914] p-8 text-center space-y-4">
              <div className="mx-auto h-12 w-12 rounded-2xl bg-[#192D25] border border-[#27463A] flex items-center justify-center">
                <Heart className="h-6 w-6 text-[#FB7185]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#F3F5F2]">
                  {t.memberPanel.favoritesEmptyTitle}
                </h3>
                <p className="mt-1 text-sm text-[#8BA398] max-w-md mx-auto">
                  {t.memberPanel.favoritesEmptyBody}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('explore')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] text-sm font-bold transition-colors cursor-pointer"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>{t.memberPanel.favoritesExploreBtn}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredFavorites.map((spot) => {
                const visitRec = visited[spot.id];
                const isVisited = Boolean(visitRec);
                return (
                  <article
                    key={spot.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#1E372D] bg-[#0D1C17] hover:border-[#325949] transition-colors"
                  >
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => onOpenSpotDetail(spot.id)}
                        className="block w-full text-left cursor-pointer"
                      >
                        <SpotMedia spot={spot} aspectClass="aspect-[16/10]" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(spot.id)}
                        aria-label={`${spot.name} — ${t.memberPanel.removeFavorite}`}
                        title={t.memberPanel.removeFavorite}
                        className="absolute top-3 right-3 h-9 w-9 rounded-xl bg-[#07110E]/85 hover:bg-[#2A1215] border border-[#FB7185]/45 text-[#FB7185] flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
                      >
                        <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#8BA398]">
                        <span className="font-mono font-semibold text-[#E5A93B]">
                          {getRegionLabel(spot.region, lang)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{getCategoryLabel(spot.category, lang)}</span>
                        {visitRec && visitRec.rating > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-0.5 text-[#E5A93B] font-mono">
                              <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                              {visitRec.rating}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-1.5 font-display text-lg font-bold text-[#F3F5F2] leading-snug">
                        <button
                          type="button"
                          onClick={() => onOpenSpotDetail(spot.id)}
                          className="text-left inline-flex items-baseline gap-1 hover:text-[#E5A93B] transition-colors cursor-pointer"
                        >
                          <span>{spot.name}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 text-[#7F968B]"
                            aria-hidden="true"
                          />
                        </button>
                      </h3>

                      <p className="mt-1.5 text-xs sm:text-sm text-[#A8BEB4] line-clamp-2 leading-relaxed">
                        {spot.shortDescription}
                      </p>

                      <div className="mt-auto pt-4 mt-4 border-t border-[#182E25] flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleVisited(spot.id)}
                          aria-pressed={isVisited}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                            isVisited
                              ? 'bg-[#10B981] text-[#05120D]'
                              : 'bg-[#152B23] text-[#D8E3DD] hover:bg-[#1E3B30]'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{isVisited ? t.explore.visitedBadge : t.explore.markShort}</span>
                        </button>

                        {itineraryDays.length > 0 && (
                          <select
                            defaultValue=""
                            onChange={(e) => {
                              handleQuickAddDay(e.target.value, spot.id);
                              e.target.value = '';
                            }}
                            aria-label={`${spot.name} — ${t.memberPanel.addToDaySelect}`}
                            className="max-w-[155px] px-2.5 py-1.5 text-xs font-medium bg-[#07110E] border border-[#234034] hover:border-[#E5A93B]/60 rounded-lg text-[#D5E0DA] focus:outline-none cursor-pointer"
                          >
                            <option value="" disabled>
                              + {t.memberPanel.addToDaySelect}
                            </option>
                            {itineraryDays.map((day, idx) => (
                              <option key={day.id} value={day.id} className="bg-[#0D1C17]">
                                {t.commandDeck.dayNumberLabel(idx + 1)} · {day.title}
                              </option>
                            ))}
                          </select>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Quick-Pick Suggestions to Enrich Favorites */}
          {quickPickSpots.length > 0 && (
            <div className="pt-4 border-t border-[#1A3128] space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8BA398]">
                {t.memberPanel.favoritesQuickPickTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {quickPickSpots.map((spot) => (
                  <div
                    key={spot.id}
                    className="flex items-center justify-between gap-2.5 rounded-xl border border-[#1E372D] bg-[#0B1914] p-3"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenSpotDetail(spot.id)}
                      className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer group"
                    >
                      <SpotThumb spot={spot} className="h-10 w-12 rounded-lg shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#F3F5F2] group-hover:text-[#E5A93B] truncate">
                          {spot.name}
                        </p>
                        <p className="text-[11px] text-[#7F968B] truncate">
                          {getRegionLabel(spot.region, lang)}
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(spot.id)}
                      aria-label={`${spot.name} — ${t.common.favorite}`}
                      className="h-8 w-8 rounded-lg border border-[#244236] bg-[#07110E] hover:border-[#FB7185]/60 text-[#8BA398] hover:text-[#FB7185] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                      <Heart className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: TRIP EXPENSE & TOUR CALCULATOR */}
      {activeTab === 'expenses' && (
        <TripExpenseCalculator
          expenses={expenses}
          countryBudgets={countryBudgets}
          initialCountry={focusedExpenseCountry}
          onAddExpense={onAddExpense}
          onDeleteExpense={onDeleteExpense}
          onUpdateCountryBudget={onUpdateCountryBudget}
        />
      )}

      {/* TAB 3: OVERVIEW & COUNTRY SPENDING CHARTS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F3F5F2]">
              {t.memberPanel.overviewResumeTitle}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#8BA398]">
              {t.memberPanel.overviewResumeSubtitle}
            </p>
          </div>

          {/* Country-by-Country Visual Spending Charts */}
          <CountrySpendingSummaryGrid
            expenses={expenses}
            onSelectCountry={(country) => {
              setFocusedExpenseCountry(country);
              setActiveTab('expenses');
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Active Itinerary Overview */}
            <div className="lg:col-span-7 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#F3F5F2]">
                  <CalendarDays className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
                  <span>{t.memberPanel.overviewItineraryTitle}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('itinerary')}
                  className="text-xs font-semibold text-[#E5A93B] hover:text-[#F5C45E] cursor-pointer"
                >
                  {t.memberPanel.overviewOpenItinerary} →
                </button>
              </div>

              {itineraryDays.length === 0 ? (
                <p className="text-xs text-[#7F968B]">{t.commandDeck.noPlannedDay}</p>
              ) : (
                <div className="space-y-3">
                  {itineraryDays.map((day, idx) => (
                    <div
                      key={day.id}
                      className="rounded-xl border border-[#1A3128] bg-[#08130F] p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <p className="font-semibold text-[#F3F5F2] truncate">
                          <span className="font-mono text-[#E5A93B]">
                            {t.commandDeck.dayNumberLabel(idx + 1)}
                          </span>
                          <span className="mx-1.5 text-[#416456]">·</span>
                          <span>{day.title}</span>
                        </p>
                        <span className="font-mono text-[11px] text-[#7F968B] shrink-0">
                          {day.date ? `${day.date} · ` : ''}
                          {t.commandDeck.dayStopsCount(day.stops.length)}
                        </span>
                      </div>

                      {day.stops.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {day.stops.map((st) => {
                            const sp = spotById.get(st.spotId);
                            if (!sp) return null;
                            return (
                              <button
                                key={st.instanceId}
                                type="button"
                                onClick={() => onOpenSpotDetail(sp.id)}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#12241D] hover:bg-[#1B352B] border border-[#203D31] text-[11px] text-[#D5E0DA] hover:text-[#E5A93B] transition-colors cursor-pointer"
                              >
                                <span className="font-mono text-[10px] text-[#7F968B]">
                                  {st.timeSlot || '--:--'}
                                </span>
                                <span>{sp.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Saved Phrases & Custom Spots Summary */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#F3F5F2]">
                    <Languages className="h-4 w-4 text-[#6EE7B7]" aria-hidden="true" />
                    <span>
                      {t.memberPanel.overviewSavedPhrasesTitle} ({savedTranslations.length})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('translator')}
                    className="text-xs font-semibold text-[#E5A93B] hover:text-[#F5C45E] cursor-pointer"
                  >
                    {t.memberPanel.overviewOpenTranslator} →
                  </button>
                </div>

                {savedTranslations.length === 0 ? (
                  <p className="text-xs text-[#7F968B]">{t.memberPanel.overviewNoPhrases}</p>
                ) : (
                  <div className="space-y-2">
                    {savedTranslations.slice(0, 4).map((tr) => (
                      <div
                        key={tr.id}
                        className="rounded-xl border border-[#1A3128] bg-[#08130F] px-3 py-2.5"
                      >
                        <p className="text-xs font-semibold text-[#F3F5F2] truncate">
                          {tr.result?.translatedText || tr.sourceText}
                        </p>
                        <p className="text-[11px] text-[#7F968B] truncate mt-0.5">
                          {tr.sourceText}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#F3F5F2]">
                  <MapPin className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
                  <span>
                    {t.memberPanel.overviewCustomSpotsTitle} ({customSpots.length})
                  </span>
                </div>

                {customSpots.length === 0 ? (
                  <p className="text-xs text-[#7F968B]">{t.memberPanel.overviewNoCustomSpots}</p>
                ) : (
                  <div className="space-y-2">
                    {customSpots.slice(0, 4).map((spot) => (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => onOpenSpotDetail(spot.id)}
                        className="w-full flex items-center justify-between gap-2 rounded-xl border border-[#1A3128] bg-[#08130F] hover:border-[#E5A93B]/50 px-3 py-2.5 text-left transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#F3F5F2] truncate">
                            {spot.name}
                          </p>
                          <p className="text-[11px] text-[#7F968B]">
                            {getRegionLabel(spot.region, lang)}
                          </p>
                        </div>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#E5A93B] shrink-0" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 9 Bali Regions Progress Grid */}
          <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 space-y-4">
            <h3 className="text-sm font-semibold text-[#F3F5F2]">
              {t.memberPanel.overviewRegionsTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {regionStats.map(({ region, total, favCount, visCount, pct }) => (
                <div
                  key={region}
                  className="rounded-xl border border-[#1A3128] bg-[#08130F] p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#F3F5F2]">
                      {getRegionLabel(region, lang)}
                    </span>
                    <span className="font-mono text-[10px] text-[#8BA398] tabular-nums">
                      {t.memberPanel.overviewRegionCounts(favCount, visCount, total)}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#152B23] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#10B981] to-[#E5A93B] transition-all duration-300"
                      style={{ width: `${Math.max(pct, visCount > 0 ? 6 : 0)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PROFILE & SETTINGS */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={(e) => void handleSaveProfile(e)}
            className="lg:col-span-7 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-6 space-y-5"
          >
            <div>
              <h2 className="font-display text-xl font-bold text-[#F3F5F2]">
                {t.memberPanel.profileTitle}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#8BA398]">
                {t.memberPanel.profileSubtitle}
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="member-profile-name"
                  className="block text-xs font-medium text-[#C8D6CF]"
                >
                  {t.memberPanel.displayNameLabel}
                </label>
                <input
                  id="member-profile-name"
                  type="text"
                  maxLength={120}
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="member-profile-bio"
                  className="block text-xs font-medium text-[#C8D6CF]"
                >
                  {t.memberPanel.travelBioLabel}
                </label>
                <textarea
                  id="member-profile-bio"
                  rows={3}
                  maxLength={240}
                  value={draftBio}
                  onChange={(e) => setDraftBio(e.target.value)}
                  placeholder={t.memberPanel.travelBioPlaceholder}
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] placeholder:text-[#5B7469] focus:border-[#E5A93B] focus:outline-none resize-none"
                />
              </div>

              <div>
                <label
                  htmlFor="member-profile-region"
                  className="block text-xs font-medium text-[#C8D6CF]"
                >
                  {t.memberPanel.preferredRegionLabel}
                </label>
                <select
                  id="member-profile-region"
                  value={draftRegion}
                  onChange={(e) => setDraftRegion(e.target.value as BaliRegion | '')}
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none cursor-pointer"
                >
                  <option value="" className="bg-[#0D1C17]">
                    {t.memberPanel.preferredRegionNone}
                  </option>
                  {ALL_BALI_REGIONS.map((r) => (
                    <option key={r} value={r} className="bg-[#0D1C17]">
                      {getRegionLabel(r, lang)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="member-trip-start"
                    className="block text-xs font-medium text-[#C8D6CF]"
                  >
                    {t.memberPanel.tripStartLabel}
                  </label>
                  <input
                    id="member-trip-start"
                    type="date"
                    value={draftStartDate}
                    onChange={(e) => setDraftStartDate(e.target.value)}
                    className="mt-1.5 w-full px-3.5 py-2.5 font-mono text-xs sm:text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="member-trip-end"
                    className="block text-xs font-medium text-[#C8D6CF]"
                  >
                    {t.memberPanel.tripEndLabel}
                  </label>
                  <input
                    id="member-trip-end"
                    type="date"
                    value={draftEndDate}
                    onChange={(e) => setDraftEndDate(e.target.value)}
                    className="mt-1.5 w-full px-3.5 py-2.5 font-mono text-xs sm:text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                disabled={savingProfile}
                className="px-5 py-2.5 rounded-xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] text-sm font-bold transition-colors cursor-pointer disabled:opacity-55"
              >
                {savingProfile ? t.memberPanel.savingProfileBtn : t.memberPanel.saveProfileBtn}
              </button>

              {profileFeedback && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6EE7B7]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{profileFeedback}</span>
                </span>
              )}
            </div>
          </form>

          {/* Security & Data Export Card */}
          <div className="lg:col-span-5 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-[#F3F5F2]">
                {t.memberPanel.securitySectionTitle}
              </h3>

              {user?.email && (
                <div className="rounded-xl border border-[#1A3128] bg-[#08130F] p-3.5">
                  <p className="text-[11px] text-[#7F968B]">{t.memberPanel.accountEmailLabel}</p>
                  <p className="mt-1 font-mono text-sm text-[#F3F5F2] break-all">{user.email}</p>
                </div>
              )}

              {user?.email && (
                <form
                  onSubmit={(e) => void handleChangePassword(e)}
                  className="rounded-xl border border-[#1A3128] bg-[#08130F] p-4 space-y-3"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#F3F5F2]">
                    <KeyRound className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
                    <span>{t.memberPanel.changePasswordTitle}</span>
                  </div>
                  <input
                    type="password"
                    required
                    autoComplete="current-password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder={t.memberPanel.currentPasswordLabel}
                    aria-label={t.memberPanel.currentPasswordLabel}
                    className="w-full px-3 py-2 text-xs bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#5B7469] focus:border-[#E5A93B] focus:outline-none"
                  />
                  <input
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder={t.memberPanel.newPasswordLabel}
                    aria-label={t.memberPanel.newPasswordLabel}
                    className="w-full px-3 py-2 text-xs bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#5B7469] focus:border-[#E5A93B] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={changingPassword}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#152B23] hover:bg-[#1E3B30] border border-[#244236] text-xs font-semibold text-[#F3F5F2] transition-colors cursor-pointer disabled:opacity-55"
                  >
                    <span>
                      {changingPassword
                        ? t.memberPanel.changingPasswordBtn
                        : t.memberPanel.changePasswordBtn}
                    </span>
                  </button>
                  {passwordFeedback && (
                    <p
                      className={`text-xs text-center ${
                        passwordFeedback.type === 'success' ? 'text-[#6EE7B7]' : 'text-[#FCA5A5]'
                      }`}
                    >
                      {passwordFeedback.text}
                    </p>
                  )}
                </form>
              )}
            </div>

            <div className="pt-4 border-t border-[#182E25] space-y-2.5">
              <button
                type="button"
                onClick={handleExportBackup}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#07110E] hover:bg-[#13261F] border border-[#244236] hover:border-[#6EE7B7]/50 text-xs sm:text-sm font-semibold text-[#C8D6CF] hover:text-[#F3F5F2] transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#6EE7B7]" aria-hidden="true" />
                <span>{t.memberPanel.exportBackupBtn}</span>
              </button>
              <p className="text-[11px] text-[#7F968B] leading-relaxed">
                {t.memberPanel.exportBackupHint}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
