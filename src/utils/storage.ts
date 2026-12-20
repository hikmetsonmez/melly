import type {
  BaliSpot,
  CountryBudgetConfig,
  ItineraryDay,
  MemberProfile,
  SavedTranslation,
  TripExpense,
  VisitedRecord,
} from '../types/bali';

const KEYS = {
  VISITED: 'dewata_visited_v1',
  SAVED_SPOT_IDS: 'dewata_saved_spot_ids_v1',
  FAVORITE_SPOT_IDS: 'dewata_favorite_spot_ids_v1',
  MEMBER_PROFILE: 'dewata_member_profile_v1',
  CUSTOM_SPOTS: 'dewata_custom_spots_v1',
  ITINERARY: 'dewata_itinerary_v1',
  TRANSLATIONS: 'dewata_saved_translations_v1',
  EXPENSES: 'dewata_trip_expenses_v1',
  COUNTRY_BUDGETS: 'dewata_country_budgets_v1',
} as const;

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export const DEFAULT_SAVED_SPOT_IDS: string[] = [
  'uluwatu-temple',
  'suluban-beach',
  'single-fin-uluwatu',
  'tegallalang-rice-terraces',
  'tirta-empul',
  'sidemen-rice-valley',
  'diamond-beach-penida',
];

export const DEFAULT_FAVORITE_SPOT_IDS: string[] = [
  'uluwatu-temple',
  'tegallalang-rice-terraces',
  'diamond-beach-penida',
];

export const DEFAULT_MEMBER_PROFILE: MemberProfile = {
  displayName: '',
  travelBio: '',
  preferredRegion: '',
  tripStartDate: '',
  tripEndDate: '',
};

export const DEFAULT_ITINERARY_DAYS: ItineraryDay[] = [
  {
    id: 'day-1',
    title: 'Uluwatu Falezleri, Suluban ve Gün Batımı Kecak',
    date: '',
    stops: [
      {
        instanceId: 'seed-stop-1',
        spotId: 'suka-espresso-uluwatu',
        timeSlot: '08:00',
        note: 'Mağara koyuna inmeden önce Kintamani espressosu ve kahvaltı.',
      },
      {
        instanceId: 'seed-stop-2',
        spotId: 'suluban-beach',
        timeSlot: '10:00',
        note: 'Alçak gelgitte Blue Point deniz mağarasını gez ve resif dalgalarını izle.',
      },
      {
        instanceId: 'seed-stop-3',
        spotId: 'uluwatu-temple',
        timeSlot: '16:30',
        note: 'Gün batımından önce falez kapısından Kecak ateş dansı bileti al.',
      },
    ],
  },
  {
    id: 'day-2',
    title: 'Ubud Subak Terasları ve Kutsal Pınarlar',
    date: '',
    stops: [
      {
        instanceId: 'seed-stop-4',
        spotId: 'tegallalang-rice-terraces',
        timeSlot: '07:00',
        note: 'Alt teras sırtlarında sabah vadisinin sisini yakala.',
      },
      {
        instanceId: 'seed-stop-5',
        spotId: 'tirta-empul',
        timeSlot: '10:30',
        note: 'Kaynak suyu arınma ritüeli için yedek kuru kıyafet getir.',
      },
    ],
  },
];

export function loadVisitedRecords(): Record<string, VisitedRecord> {
  return safeRead<Record<string, VisitedRecord>>(KEYS.VISITED, {});
}

export function saveVisitedRecords(records: Record<string, VisitedRecord>): void {
  safeWrite(KEYS.VISITED, records);
}

export function loadSavedSpotIds(): string[] {
  return safeRead<string[]>(KEYS.SAVED_SPOT_IDS, DEFAULT_SAVED_SPOT_IDS);
}

export function saveSavedSpotIds(ids: string[]): void {
  safeWrite(KEYS.SAVED_SPOT_IDS, ids);
}

export function loadFavoriteSpotIds(): string[] {
  return safeRead<string[]>(KEYS.FAVORITE_SPOT_IDS, DEFAULT_FAVORITE_SPOT_IDS);
}

export function saveFavoriteSpotIds(ids: string[]): void {
  safeWrite(KEYS.FAVORITE_SPOT_IDS, ids);
}

export function loadMemberProfile(): MemberProfile {
  return {
    ...DEFAULT_MEMBER_PROFILE,
    ...safeRead<Partial<MemberProfile>>(KEYS.MEMBER_PROFILE, {}),
  };
}

export function saveMemberProfile(profile: MemberProfile): void {
  safeWrite(KEYS.MEMBER_PROFILE, profile);
}

export function loadCustomSpots(): BaliSpot[] {
  return safeRead<BaliSpot[]>(KEYS.CUSTOM_SPOTS, []);
}

export function saveCustomSpots(spots: BaliSpot[]): void {
  safeWrite(KEYS.CUSTOM_SPOTS, spots);
}

export function loadItineraryDays(): ItineraryDay[] {
  return safeRead<ItineraryDay[]>(KEYS.ITINERARY, DEFAULT_ITINERARY_DAYS);
}

export function saveItineraryDays(days: ItineraryDay[]): void {
  safeWrite(KEYS.ITINERARY, days);
}

export function loadSavedTranslations(): SavedTranslation[] {
  return safeRead<SavedTranslation[]>(KEYS.TRANSLATIONS, []);
}

export function saveSavedTranslations(items: SavedTranslation[]): void {
  safeWrite(KEYS.TRANSLATIONS, items);
}

export function loadTripExpenses(): TripExpense[] {
  return safeRead<TripExpense[]>(KEYS.EXPENSES, []);
}

export function saveTripExpenses(items: TripExpense[]): void {
  safeWrite(KEYS.EXPENSES, items);
}

export function loadCountryBudgets(): Record<string, CountryBudgetConfig> {
  return safeRead<Record<string, CountryBudgetConfig>>(KEYS.COUNTRY_BUDGETS, {});
}

export function saveCountryBudgets(map: Record<string, CountryBudgetConfig>): void {
  safeWrite(KEYS.COUNTRY_BUDGETS, map);
}
