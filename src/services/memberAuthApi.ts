import type {
  BaliSpot,
  CountryBudgetConfig,
  ItineraryDay,
  MemberProfile,
  SavedTranslation,
  TripExpense,
  VisitedRecord,
} from '../types/bali';

export interface AuthMember extends MemberProfile {
  id: string;
  email: string;
  createdAt: string;
}

export interface MemberTripData {
  favoriteSpotIds: string[];
  savedSpotIds: string[];
  visited: Record<string, VisitedRecord>;
  customSpots: BaliSpot[];
  itineraryDays: ItineraryDay[];
  savedTranslations: SavedTranslation[];
  expenses: TripExpense[];
  countryBudgets: Record<string, CountryBudgetConfig>;
}

export interface LiveExchangeRatesResponse {
  base: 'EUR';
  rates: Record<string, number>;
  updatedAt: string;
  source: 'live' | 'fallback';
}

export const FALLBACK_EXCHANGE_RATES: LiveExchangeRatesResponse = {
  base: 'EUR',
  rates: {
    EUR: 1,
    USD: 1.08,
    IDR: 17500,
    TRY: 38.5,
    GBP: 0.85,
    AUD: 1.66,
    THB: 37.2,
    JPY: 164.0,
    SGD: 1.45,
    MYR: 4.82,
    VND: 27400,
    CHF: 0.95,
  },
  updatedAt: new Date().toISOString(),
  source: 'fallback',
};

export class MemberAuthApiError extends Error {
  code: string;
  status: number;

  constructor(code: string, message: string, status: number) {
    super(message);
    this.name = 'MemberAuthApiError';
    this.code = code;
    this.status = status;
  }
}

// Held strictly in JS memory (never written to localStorage/sessionStorage).
// Works seamlessly alongside the server's HttpOnly session cookie.
let inMemorySessionToken: string | null = null;

function buildAuthHeaders(isJson = true): Record<string, string> {
  const headers: Record<string, string> = {
    'X-Requested-With': 'XMLHttpRequest',
  };
  if (isJson) {
    headers['Content-Type'] = 'application/json';
  }
  if (inMemorySessionToken) {
    headers.Authorization = `Bearer ${inMemorySessionToken}`;
  }
  return headers;
}

async function parseJsonOrThrow<T>(res: Response): Promise<T> {
  const text = await res.text().catch(() => '');
  let data: Record<string, unknown> = {};
  if (text) {
    try {
      data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      data = {};
    }
  }
  if (!res.ok) {
    const code = typeof data.code === 'string' ? data.code : 'REQUEST_FAILED';
    const message = typeof data.error === 'string' ? data.error : `Request failed (${res.status})`;
    throw new MemberAuthApiError(code, message, res.status);
  }
  return data as T;
}

function normalizeTripData(raw: Partial<MemberTripData> | null | undefined): MemberTripData {
  return {
    favoriteSpotIds: Array.isArray(raw?.favoriteSpotIds) ? raw.favoriteSpotIds : [],
    savedSpotIds: Array.isArray(raw?.savedSpotIds) ? raw.savedSpotIds : [],
    visited: raw?.visited && typeof raw.visited === 'object' ? raw.visited : {},
    customSpots: Array.isArray(raw?.customSpots) ? raw.customSpots : [],
    itineraryDays: Array.isArray(raw?.itineraryDays) ? raw.itineraryDays : [],
    savedTranslations: Array.isArray(raw?.savedTranslations) ? raw.savedTranslations : [],
    expenses: Array.isArray(raw?.expenses) ? raw.expenses : [],
    countryBudgets:
      raw?.countryBudgets && typeof raw.countryBudgets === 'object' ? raw.countryBudgets : {},
  };
}

export async function fetchLiveExchangeRates(
  forceRefresh = false,
): Promise<LiveExchangeRatesResponse> {
  try {
    const url = forceRefresh ? '/api/exchange-rates?refresh=1' : '/api/exchange-rates';
    const res = await fetch(url, { method: 'GET' });
    if (!res.ok) return FALLBACK_EXCHANGE_RATES;
    const data = (await res.json()) as Partial<LiveExchangeRatesResponse>;
    if (!data.rates || typeof data.rates !== 'object') {
      return FALLBACK_EXCHANGE_RATES;
    }
    return {
      base: 'EUR',
      rates: { ...FALLBACK_EXCHANGE_RATES.rates, ...data.rates, EUR: 1 },
      updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : new Date().toISOString(),
      source: data.source === 'live' ? 'live' : 'fallback',
    };
  } catch {
    return FALLBACK_EXCHANGE_RATES;
  }
}

export async function fetchCurrentMemberSession(): Promise<{
  member: AuthMember | null;
  tripData: MemberTripData | null;
}> {
  const res = await fetch('/api/auth/me', {
    method: 'GET',
    credentials: 'include',
    headers: buildAuthHeaders(false),
  });
  const data = await parseJsonOrThrow<{
    member: AuthMember | null;
    tripData: Partial<MemberTripData> | null;
  }>(res);
  return {
    member: data.member ?? null,
    tripData: data.member ? normalizeTripData(data.tripData) : null,
  };
}

export async function registerMemberAccount(payload: {
  email: string;
  password: string;
  displayName?: string;
  rememberMe: boolean;
  initialProfile?: MemberProfile;
  initialTripData?: MemberTripData;
}): Promise<{ member: AuthMember; tripData: MemberTripData }> {
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    credentials: 'include',
    headers: buildAuthHeaders(true),
    body: JSON.stringify(payload),
  });
  const data = await parseJsonOrThrow<{
    member: AuthMember;
    tripData: Partial<MemberTripData>;
    sessionToken?: string;
  }>(res);
  if (typeof data.sessionToken === 'string' && data.sessionToken.length > 0) {
    inMemorySessionToken = data.sessionToken;
  }
  return { member: data.member, tripData: normalizeTripData(data.tripData) };
}

export async function loginMemberAccount(payload: {
  email: string;
  password: string;
  rememberMe: boolean;
}): Promise<{ member: AuthMember; tripData: MemberTripData }> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    credentials: 'include',
    headers: buildAuthHeaders(true),
    body: JSON.stringify(payload),
  });
  const data = await parseJsonOrThrow<{
    member: AuthMember;
    tripData: Partial<MemberTripData>;
    sessionToken?: string;
  }>(res);
  if (typeof data.sessionToken === 'string' && data.sessionToken.length > 0) {
    inMemorySessionToken = data.sessionToken;
  }
  return { member: data.member, tripData: normalizeTripData(data.tripData) };
}

export async function logoutMemberAccount(): Promise<void> {
  try {
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
      headers: buildAuthHeaders(false),
    });
  } finally {
    inMemorySessionToken = null;
  }
}

export async function changeMemberPassword(payload: {
  currentPassword: string;
  newPassword: string;
}): Promise<void> {
  const res = await fetch('/api/auth/change-password', {
    method: 'POST',
    credentials: 'include',
    headers: buildAuthHeaders(true),
    body: JSON.stringify(payload),
  });
  await parseJsonOrThrow<{ ok: boolean }>(res);
}

export async function updateMemberProfileApi(profile: MemberProfile): Promise<AuthMember> {
  const res = await fetch('/api/member/profile', {
    method: 'PUT',
    credentials: 'include',
    headers: buildAuthHeaders(true),
    body: JSON.stringify(profile),
  });
  const data = await parseJsonOrThrow<{ member: AuthMember }>(res);
  return data.member;
}

export async function syncMemberTripDataApi(tripData: MemberTripData): Promise<void> {
  const res = await fetch('/api/member/data', {
    method: 'PUT',
    credentials: 'include',
    headers: buildAuthHeaders(true),
    body: JSON.stringify(tripData),
  });
  await parseJsonOrThrow<{ ok: boolean }>(res);
}
