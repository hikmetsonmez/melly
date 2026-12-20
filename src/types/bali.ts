export type NavSection =
  | 'explore'
  | 'translator'
  | 'itinerary'
  | 'flights'
  | 'calculator'
  | 'visited'
  | 'emergency'
  | 'member';

export interface MemberProfile {
  displayName: string;
  travelBio: string;
  preferredRegion: BaliRegion | '';
  tripStartDate: string; // YYYY-MM-DD or ''
  tripEndDate: string; // YYYY-MM-DD or ''
  createdAt?: string;
}

export type ExpenseCategory =
  | 'food'
  | 'transport'
  | 'accommodation'
  | 'transfer'
  | 'tour';

export interface TripExpense {
  id: string;
  country: string;
  category: ExpenseCategory;
  title: string;
  date: string; // YYYY-MM-DD
  inputCurrency: string; // e.g. 'IDR', 'EUR', 'USD', 'TRY', 'THB', 'JPY'
  inputAmount: number;
  amountIdr: number;
  amountEur: number;
  amountUsd: number;
  rateIdrPerEur: number;
  rateIdrPerUsd: number;
  createdAt: string;
}

export interface CountryBudgetConfig {
  targetEur: number;
  defaultCurrency: string;
}

export type BaliRegion =
  | 'Uluwatu'
  | 'Ubud'
  | 'Canggu'
  | 'Seminyak'
  | 'Nusa Penida'
  | 'East Bali'
  | 'North & Kintamani'
  | 'Sanur & Nusa Dua'
  | 'West Bali & Tabanan';

export type SpotCategory =
  | 'Beaches & Surf'
  | 'Beach Clubs'
  | 'Temples'
  | 'Waterfalls & Nature'
  | 'Fine Dining & Restaurants'
  | 'Warungs & Cafes'
  | 'Markets & Hidden Gems';

export interface RegionChapterMeta {
  id: BaliRegion;
  slug: string;
  chapterNumber: string;
  title: string;
  subtitle: string;
  tagline: string;
  overview: string;
  transportTip: string;
  bestWindow: string;
  coordinatesLabel: string;
  leadSpotId: string;
}

export interface SpotArchivalDetails {
  history: string;
  eraOrBuilt: string;
  physicalSummary: string;
  dimensionsOrScale: string;
  architectureOrGeology: string;
  accessDifficulty: 'Kolay' | 'Orta' | 'Zorlu';
  admissionFee: string;
  openingHours: string;
  dressCode: string;
  highlights: string[];
}

export interface BaliSpot {
  id: string;
  name: string;
  indonesianName: string;
  region: BaliRegion;
  category: SpotCategory;
  shortDescription: string;
  description: string;
  lat: number;
  lng: number;
  mapsQuery: string;
  bestTime: string;
  durationHours: number;
  priceTier?: 'Free' | 'Budget' | 'Mid-Range' | 'Upscale';
  etiquetteTip: string;
  localPhrase: {
    indonesian: string;
    meaning: string;
  };
  imageUrl?: string;
  topographicTone?: 'jade' | 'ocean' | 'volcanic' | 'mist' | 'amber' | 'highland';
  elevationMeters?: number;
  isCustom?: boolean;
  // Optional embedded encyclopedic details (merged with archival dictionary)
  history?: string;
  eraOrBuilt?: string;
  physicalSummary?: string;
  dimensionsOrScale?: string;
  architectureOrGeology?: string;
  accessDifficulty?: 'Kolay' | 'Orta' | 'Zorlu';
  admissionFee?: string;
  openingHours?: string;
  dressCode?: string;
  highlights?: string[];
}

export interface VisitedRecord {
  spotId: string;
  visitedAt: string; // YYYY-MM-DD
  rating: number; // 0 to 5
  notes: string;
}

export interface ItineraryStop {
  instanceId: string;
  spotId: string;
  timeSlot: string; // e.g. "08:30"
  note: string;
}

export interface ItineraryDay {
  id: string;
  title: string;
  date: string; // optional YYYY-MM-DD or empty
  stops: ItineraryStop[];
}

export interface TranslationResult {
  translatedText: string;
  phoneticGuide: string;
  literalMeaning: string;
  politenessLevel: string;
  culturalTip: string;
  localAlternate: string;
}

export interface SavedTranslation {
  id: string;
  sourceLang: string;
  targetLang: string;
  sourceText: string;
  result: TranslationResult;
  createdAt: string;
}

export type EmergencyCategory =
  | 'Urgent & Safety'
  | 'Medical & Symptoms'
  | 'Allergies & Pharmacy'
  | 'Police & Lost Items'
  | 'Everyday & Transport';

export interface EmergencyPhrase {
  id: string;
  category: EmergencyCategory;
  english: string;
  indonesian: string;
  balinese?: string;
  phonetic: string;
  urgent?: boolean;
  note?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  indonesianName: string;
  number: string;
  dialNumber: string;
  category: 'Emergency Line' | '24/7 Hospital' | 'Tourist Support';
  region: string;
  hours: string;
  description: string;
  mapsQuery?: string;
}

export type ChatModelMode = 'fast' | 'balanced' | 'local';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  createdAt: string;
  modelUsed?: string;
  source?: 'ai' | 'local';
  recommendedSpotIds?: string[];
}
