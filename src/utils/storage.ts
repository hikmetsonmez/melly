import type {
  BaliSpot,
  ItineraryDay,
  SavedTranslation,
  VisitedRecord,
} from '../types/bali';

const KEYS = {
  VISITED: 'dewata_visited_v1',
  SAVED_SPOT_IDS: 'dewata_saved_spot_ids_v1',
  CUSTOM_SPOTS: 'dewata_custom_spots_v1',
  ITINERARY: 'dewata_itinerary_v1',
  TRANSLATIONS: 'dewata_saved_translations_v1',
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

export const DEFAULT_ITINERARY_DAYS: ItineraryDay[] = [
  {
    id: 'day-1',
    title: 'Uluwatu Cliffs, Suluban & Sunset Kecak',
    date: '',
    stops: [
      {
        instanceId: 'seed-stop-1',
        spotId: 'suka-espresso-uluwatu',
        timeSlot: '08:00',
        note: 'Kintamani espresso and breakfast before heading to the caves.',
      },
      {
        instanceId: 'seed-stop-2',
        spotId: 'suluban-beach',
        timeSlot: '10:00',
        note: 'Explore Blue Point sea cave at low tide and watch the reef break.',
      },
      {
        instanceId: 'seed-stop-3',
        spotId: 'uluwatu-temple',
        timeSlot: '16:30',
        note: 'Secure Kecak fire dance tickets at the cliff gate before sunset.',
      },
    ],
  },
  {
    id: 'day-2',
    title: 'Ubud Subak Terraces & Sacred Springs',
    date: '',
    stops: [
      {
        instanceId: 'seed-stop-4',
        spotId: 'tegallalang-rice-terraces',
        timeSlot: '07:00',
        note: 'Catch morning valley mist along the lower terrace ridges.',
      },
      {
        instanceId: 'seed-stop-5',
        spotId: 'tirta-empul',
        timeSlot: '10:30',
        note: 'Bring dry change of clothes for the spring water ritual.',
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
