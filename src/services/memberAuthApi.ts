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

// Tracks whether the current host serves the Express /api/auth backend or is a
// static frontend deployment (e.g. Vercel static build without Express).
let authBackendMode: 'unknown' | 'server' | 'static_local' = 'unknown';

const STATIC_VAULT_MEMBERS_KEY = 'fm_static_members_v1';
const STATIC_VAULT_ACTIVE_KEY = 'fm_static_active_member_v1';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Holds active static-host member ID in JS memory when rememberMe is unchecked
let inMemoryStaticMemberId: string | null = null;

interface StoredStaticMember {
  member: AuthMember;
  passwordSaltHex: string;
  passwordHashHex: string;
  tripData: MemberTripData;
}

class StaticHostNoBackendError extends Error {
  constructor() {
    super('STATIC_HOST_NO_BACKEND');
    this.name = 'StaticHostNoBackendError';
  }
}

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

async function parseServerJsonOrThrow<T>(res: Response): Promise<T> {
  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  const isJsonResponse = contentType.includes('application/json');
  const text = await res.text().catch(() => '');

  let data: Record<string, unknown> = {};
  let parsedValidJson = false;
  if (text) {
    try {
      const parsed = JSON.parse(text) as unknown;
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        data = parsed as Record<string, unknown>;
        parsedValidJson = true;
      }
    } catch {
      parsedValidJson = false;
    }
  }

  // Detect static hosting deployments (e.g. Vercel static SPA) where /api/auth/*
  // does not exist: either 404/405/501 without JSON error payload, or 200 HTML SPA fallback.
  if (
    (!isJsonResponse && !parsedValidJson) ||
    ((res.status === 404 || res.status === 405 || res.status === 501) &&
      typeof data.code !== 'string')
  ) {
    authBackendMode = 'static_local';
    throw new StaticHostNoBackendError();
  }

  authBackendMode = 'server';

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

// --- Static-host Local Member Vault (Web Crypto PBKDF2-SHA256) ---

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex: string): Uint8Array {
  const clean = hex.length % 2 === 0 ? hex : `0${hex}`;
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function constantTimeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function generateRandomHex(byteLen: number): string {
  const buf = new Uint8Array(byteLen);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(buf);
  } else {
    for (let i = 0; i < byteLen; i++) {
      buf[i] = Math.floor(Math.random() * 256);
    }
  }
  return bytesToHex(buf);
}

async function deriveStaticPasswordHash(
  password: string,
  saltHex?: string,
): Promise<{ saltHex: string; hashHex: string }> {
  const salt = saltHex || generateRandomHex(16);
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoder = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      encoder.encode(password),
      { name: 'PBKDF2' },
      false,
      ['deriveBits'],
    );
    const derived = await crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: hexToBytes(salt) as BufferSource,
        iterations: 100_000,
        hash: 'SHA-256',
      },
      keyMaterial,
      256,
    );
    return { saltHex: salt, hashHex: bytesToHex(new Uint8Array(derived)) };
  }
  throw new MemberAuthApiError(
    'SECURE_CONTEXT_REQUIRED',
    'Web Crypto API requires HTTPS or localhost.',
    500,
  );
}

function loadStaticVaultMap(): Record<string, StoredStaticMember> {
  try {
    const raw = window.localStorage.getItem(STATIC_VAULT_MEMBERS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as Record<string, StoredStaticMember>;
  } catch {
    return {};
  }
}

function saveStaticVaultMap(map: Record<string, StoredStaticMember>): void {
  try {
    window.localStorage.setItem(STATIC_VAULT_MEMBERS_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota issues
  }
}

function getActiveStaticMemberId(): string | null {
  if (inMemoryStaticMemberId) return inMemoryStaticMemberId;
  try {
    const saved = window.localStorage.getItem(STATIC_VAULT_ACTIVE_KEY);
    return saved && saved.trim().length > 0 ? saved.trim() : null;
  } catch {
    return null;
  }
}

function setActiveStaticMemberId(memberId: string | null, rememberMe: boolean): void {
  inMemoryStaticMemberId = memberId;
  try {
    if (memberId && rememberMe) {
      window.localStorage.setItem(STATIC_VAULT_ACTIVE_KEY, memberId);
    } else {
      window.localStorage.removeItem(STATIC_VAULT_ACTIVE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function findStaticMemberById(
  map: Record<string, StoredStaticMember>,
  memberId: string,
): { emailKey: string; record: StoredStaticMember } | null {
  for (const [emailKey, record] of Object.entries(map)) {
    if (record?.member?.id === memberId) {
      return { emailKey, record };
    }
  }
  return null;
}

function localFetchCurrentMemberSession(): {
  member: AuthMember | null;
  tripData: MemberTripData | null;
} {
  const activeId = getActiveStaticMemberId();
  if (!activeId) return { member: null, tripData: null };
  const map = loadStaticVaultMap();
  const found = findStaticMemberById(map, activeId);
  if (!found) {
    setActiveStaticMemberId(null, false);
    return { member: null, tripData: null };
  }
  return {
    member: found.record.member,
    tripData: normalizeTripData(found.record.tripData),
  };
}

async function localRegisterMemberAccount(payload: {
  email: string;
  password: string;
  displayName?: string;
  rememberMe: boolean;
  initialProfile?: MemberProfile;
  initialTripData?: MemberTripData;
}): Promise<{ member: AuthMember; tripData: MemberTripData }> {
  const cleanEmail = payload.email.trim().toLowerCase();
  if (!cleanEmail || cleanEmail.length > 180 || !EMAIL_PATTERN.test(cleanEmail)) {
    throw new MemberAuthApiError('INVALID_EMAIL', 'Please enter a valid email address.', 400);
  }
  if (payload.password.length < 6 || payload.password.length > 128) {
    throw new MemberAuthApiError(
      'WEAK_PASSWORD',
      'Password must be at least 6 characters.',
      400,
    );
  }

  const map = loadStaticVaultMap();
  if (map[cleanEmail]) {
    throw new MemberAuthApiError(
      'EMAIL_IN_USE',
      'An account with this email already exists.',
      409,
    );
  }

  const { saltHex, hashHex } = await deriveStaticPasswordHash(payload.password);
  const nowIso = new Date().toISOString();
  const displayName = (
    payload.displayName?.trim() ||
    payload.initialProfile?.displayName?.trim() ||
    cleanEmail.split('@')[0] ||
    'Bali Member'
  ).slice(0, 120);

  const member: AuthMember = {
    id: `mem_${generateRandomHex(12)}`,
    email: cleanEmail,
    displayName,
    travelBio: (payload.initialProfile?.travelBio || '').trim().slice(0, 240),
    preferredRegion: payload.initialProfile?.preferredRegion || '',
    tripStartDate: payload.initialProfile?.tripStartDate || '',
    tripEndDate: payload.initialProfile?.tripEndDate || '',
    createdAt: nowIso,
  };
  const tripData = normalizeTripData(payload.initialTripData);

  map[cleanEmail] = {
    member,
    passwordSaltHex: saltHex,
    passwordHashHex: hashHex,
    tripData,
  };
  saveStaticVaultMap(map);
  setActiveStaticMemberId(member.id, payload.rememberMe);

  return { member, tripData };
}

async function localLoginMemberAccount(payload: {
  email: string;
  password: string;
  rememberMe: boolean;
}): Promise<{ member: AuthMember; tripData: MemberTripData }> {
  const cleanEmail = payload.email.trim().toLowerCase();
  if (!cleanEmail || !EMAIL_PATTERN.test(cleanEmail) || !payload.password) {
    throw new MemberAuthApiError('INVALID_CREDENTIALS', 'Invalid email or password.', 400);
  }

  const map = loadStaticVaultMap();
  const record = map[cleanEmail];
  if (!record) {
    throw new MemberAuthApiError('INVALID_CREDENTIALS', 'Invalid email or password.', 401);
  }

  const { hashHex } = await deriveStaticPasswordHash(payload.password, record.passwordSaltHex);
  if (!constantTimeEqualHex(hashHex, record.passwordHashHex)) {
    throw new MemberAuthApiError('INVALID_CREDENTIALS', 'Invalid email or password.', 401);
  }

  setActiveStaticMemberId(record.member.id, payload.rememberMe);
  return {
    member: record.member,
    tripData: normalizeTripData(record.tripData),
  };
}

async function localChangeMemberPassword(payload: {
  currentPassword: string;
  newPassword: string;
}): Promise<void> {
  if (payload.newPassword.length < 6 || payload.newPassword.length > 128) {
    throw new MemberAuthApiError(
      'WEAK_PASSWORD',
      'Password must be at least 6 characters.',
      400,
    );
  }
  const activeId = getActiveStaticMemberId();
  if (!activeId) {
    throw new MemberAuthApiError('UNAUTHORIZED', 'Authentication required.', 401);
  }
  const map = loadStaticVaultMap();
  const found = findStaticMemberById(map, activeId);
  if (!found) {
    throw new MemberAuthApiError('UNAUTHORIZED', 'Authentication required.', 401);
  }

  const currentCheck = await deriveStaticPasswordHash(
    payload.currentPassword,
    found.record.passwordSaltHex,
  );
  if (!constantTimeEqualHex(currentCheck.hashHex, found.record.passwordHashHex)) {
    throw new MemberAuthApiError('INVALID_CREDENTIALS', 'Current password is incorrect.', 401);
  }

  const next = await deriveStaticPasswordHash(payload.newPassword);
  map[found.emailKey] = {
    ...found.record,
    passwordSaltHex: next.saltHex,
    passwordHashHex: next.hashHex,
  };
  saveStaticVaultMap(map);
}

function localUpdateMemberProfile(profile: MemberProfile): AuthMember {
  const activeId = getActiveStaticMemberId();
  if (!activeId) {
    throw new MemberAuthApiError('UNAUTHORIZED', 'Authentication required.', 401);
  }
  const map = loadStaticVaultMap();
  const found = findStaticMemberById(map, activeId);
  if (!found) {
    throw new MemberAuthApiError('UNAUTHORIZED', 'Authentication required.', 401);
  }

  const updatedMember: AuthMember = {
    ...found.record.member,
    displayName:
      profile.displayName.trim().slice(0, 120) || found.record.member.displayName,
    travelBio: (profile.travelBio || '').trim().slice(0, 240),
    preferredRegion: profile.preferredRegion || '',
    tripStartDate: profile.tripStartDate || '',
    tripEndDate: profile.tripEndDate || '',
  };

  map[found.emailKey] = {
    ...found.record,
    member: updatedMember,
  };
  saveStaticVaultMap(map);
  return updatedMember;
}

function localSyncMemberTripData(tripData: MemberTripData): void {
  const activeId = getActiveStaticMemberId();
  if (!activeId) return;
  const map = loadStaticVaultMap();
  const found = findStaticMemberById(map, activeId);
  if (!found) return;
  map[found.emailKey] = {
    ...found.record,
    tripData: normalizeTripData(tripData),
  };
  saveStaticVaultMap(map);
}

// --- Public API Functions (Server-First, Static-Host Resilient) ---

export async function fetchLiveExchangeRates(
  forceRefresh = false,
): Promise<LiveExchangeRatesResponse> {
  try {
    const url = forceRefresh ? '/api/exchange-rates?refresh=1' : '/api/exchange-rates';
    const res = await fetch(url, { method: 'GET' });
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (res.ok && contentType.includes('application/json')) {
      const data = (await res.json()) as Partial<LiveExchangeRatesResponse>;
      if (data.rates && typeof data.rates === 'object') {
        return {
          base: 'EUR',
          rates: { ...FALLBACK_EXCHANGE_RATES.rates, ...data.rates, EUR: 1 },
          updatedAt:
            typeof data.updatedAt === 'string' ? data.updatedAt : new Date().toISOString(),
          source: data.source === 'live' ? 'live' : 'fallback',
        };
      }
    }
  } catch {
    // Fall through to public CORS exchange-rate feed for static deployments
  }

  try {
    const direct = await fetch('https://open.er-api.com/v6/latest/EUR', { method: 'GET' });
    if (direct.ok) {
      const data = (await direct.json()) as {
        rates?: Record<string, number>;
        time_last_update_utc?: string;
      };
      if (data.rates && typeof data.rates === 'object') {
        return {
          base: 'EUR',
          rates: { ...FALLBACK_EXCHANGE_RATES.rates, ...data.rates, EUR: 1 },
          updatedAt: data.time_last_update_utc || new Date().toISOString(),
          source: 'live',
        };
      }
    }
  } catch {
    // Use bundled fallback rates
  }

  return FALLBACK_EXCHANGE_RATES;
}

export async function fetchCurrentMemberSession(): Promise<{
  member: AuthMember | null;
  tripData: MemberTripData | null;
}> {
  if (authBackendMode === 'static_local') {
    return localFetchCurrentMemberSession();
  }
  try {
    const res = await fetch('/api/auth/me', {
      method: 'GET',
      credentials: 'include',
      headers: buildAuthHeaders(false),
    });
    const data = await parseServerJsonOrThrow<{
      member: AuthMember | null;
      tripData: Partial<MemberTripData> | null;
    }>(res);
    return {
      member: data.member ?? null,
      tripData: data.member ? normalizeTripData(data.tripData) : null,
    };
  } catch (err) {
    if (err instanceof StaticHostNoBackendError || err instanceof TypeError) {
      authBackendMode = 'static_local';
      return localFetchCurrentMemberSession();
    }
    throw err;
  }
}

export async function registerMemberAccount(payload: {
  email: string;
  password: string;
  displayName?: string;
  rememberMe: boolean;
  initialProfile?: MemberProfile;
  initialTripData?: MemberTripData;
}): Promise<{ member: AuthMember; tripData: MemberTripData }> {
  if (authBackendMode === 'static_local') {
    return localRegisterMemberAccount(payload);
  }
  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      credentials: 'include',
      headers: buildAuthHeaders(true),
      body: JSON.stringify(payload),
    });
    const data = await parseServerJsonOrThrow<{
      member: AuthMember;
      tripData: Partial<MemberTripData>;
      sessionToken?: string;
    }>(res);
    if (typeof data.sessionToken === 'string' && data.sessionToken.length > 0) {
      inMemorySessionToken = data.sessionToken;
    }
    return { member: data.member, tripData: normalizeTripData(data.tripData) };
  } catch (err) {
    if (err instanceof StaticHostNoBackendError) {
      return localRegisterMemberAccount(payload);
    }
    throw err;
  }
}

export async function loginMemberAccount(payload: {
  email: string;
  password: string;
  rememberMe: boolean;
}): Promise<{ member: AuthMember; tripData: MemberTripData }> {
  if (authBackendMode === 'static_local') {
    return localLoginMemberAccount(payload);
  }
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      credentials: 'include',
      headers: buildAuthHeaders(true),
      body: JSON.stringify(payload),
    });
    const data = await parseServerJsonOrThrow<{
      member: AuthMember;
      tripData: Partial<MemberTripData>;
      sessionToken?: string;
    }>(res);
    if (typeof data.sessionToken === 'string' && data.sessionToken.length > 0) {
      inMemorySessionToken = data.sessionToken;
    }
    return { member: data.member, tripData: normalizeTripData(data.tripData) };
  } catch (err) {
    if (err instanceof StaticHostNoBackendError) {
      return localLoginMemberAccount(payload);
    }
    throw err;
  }
}

export async function logoutMemberAccount(): Promise<void> {
  if (authBackendMode === 'static_local') {
    setActiveStaticMemberId(null, false);
    inMemorySessionToken = null;
    return;
  }
  try {
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
      headers: buildAuthHeaders(false),
    });
  } catch {
    // Clear client session state even if network call fails
  } finally {
    inMemorySessionToken = null;
    setActiveStaticMemberId(null, false);
  }
}

export async function changeMemberPassword(payload: {
  currentPassword: string;
  newPassword: string;
}): Promise<void> {
  if (authBackendMode === 'static_local') {
    return localChangeMemberPassword(payload);
  }
  try {
    const res = await fetch('/api/auth/change-password', {
      method: 'POST',
      credentials: 'include',
      headers: buildAuthHeaders(true),
      body: JSON.stringify(payload),
    });
    await parseServerJsonOrThrow<{ ok: boolean }>(res);
  } catch (err) {
    if (err instanceof StaticHostNoBackendError) {
      return localChangeMemberPassword(payload);
    }
    throw err;
  }
}

export async function updateMemberProfileApi(profile: MemberProfile): Promise<AuthMember> {
  if (authBackendMode === 'static_local') {
    return localUpdateMemberProfile(profile);
  }
  try {
    const res = await fetch('/api/member/profile', {
      method: 'PUT',
      credentials: 'include',
      headers: buildAuthHeaders(true),
      body: JSON.stringify(profile),
    });
    const data = await parseServerJsonOrThrow<{ member: AuthMember }>(res);
    return data.member;
  } catch (err) {
    if (err instanceof StaticHostNoBackendError) {
      return localUpdateMemberProfile(profile);
    }
    throw err;
  }
}

export async function syncMemberTripDataApi(tripData: MemberTripData): Promise<void> {
  if (authBackendMode === 'static_local') {
    localSyncMemberTripData(tripData);
    return;
  }
  try {
    const res = await fetch('/api/member/data', {
      method: 'PUT',
      credentials: 'include',
      headers: buildAuthHeaders(true),
      body: JSON.stringify(tripData),
    });
    await parseServerJsonOrThrow<{ ok: boolean }>(res);
  } catch (err) {
    if (err instanceof StaticHostNoBackendError) {
      localSyncMemberTripData(tripData);
      return;
    }
    throw err;
  }
}
