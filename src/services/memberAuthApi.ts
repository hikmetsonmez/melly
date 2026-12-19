import type {
  BaliSpot,
  ItineraryDay,
  MemberProfile,
  SavedTranslation,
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
}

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
// Works seamlessly alongside the server's HttpOnly; Secure; SameSite=None; Partitioned session cookie.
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
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    const code = typeof data.code === 'string' ? data.code : 'REQUEST_FAILED';
    const message = typeof data.error === 'string' ? data.error : `Request failed (${res.status})`;
    throw new MemberAuthApiError(code, message, res.status);
  }
  return data as T;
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
  return parseJsonOrThrow<{ member: AuthMember | null; tripData: MemberTripData | null }>(res);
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
    tripData: MemberTripData;
    sessionToken?: string;
  }>(res);
  if (typeof data.sessionToken === 'string' && data.sessionToken.length > 0) {
    inMemorySessionToken = data.sessionToken;
  }
  return { member: data.member, tripData: data.tripData };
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
    tripData: MemberTripData;
    sessionToken?: string;
  }>(res);
  if (typeof data.sessionToken === 'string' && data.sessionToken.length > 0) {
    inMemorySessionToken = data.sessionToken;
  }
  return { member: data.member, tripData: data.tripData };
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
