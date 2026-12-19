import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type { Express, NextFunction, Request, Response } from 'express';

const SESSION_COOKIE_NAME = 'fm_session';
const SESSION_TTL_REMEMBER_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
const SESSION_TTL_SHORT_MS = 24 * 60 * 60 * 1000; // 24 hours
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_PATTERN = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;
const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;

const VALID_REGIONS = new Set([
  'Uluwatu',
  'Ubud',
  'Canggu',
  'Seminyak',
  'Nusa Penida',
  'East Bali',
  'North & Kintamani',
  'Sanur & Nusa Dua',
  'West Bali & Tabanan',
]);

export interface MemberPublicProfile {
  id: string;
  email: string;
  displayName: string;
  travelBio: string;
  preferredRegion: string;
  tripStartDate: string;
  tripEndDate: string;
  createdAt: string;
}

export interface MemberTripPayload {
  favoriteSpotIds: string[];
  savedSpotIds: string[];
  visited: Record<
    string,
    { spotId: string; visitedAt: string; rating: number; notes: string }
  >;
  customSpots: unknown[];
  itineraryDays: unknown[];
  savedTranslations: unknown[];
}

interface MemberRow {
  id: string;
  email: string;
  password_hash: string;
  password_salt: string;
  display_name: string;
  travel_bio: string;
  preferred_region: string;
  trip_start_date: string;
  trip_end_date: string;
  created_at: string;
  updated_at: string;
}

interface TripDataRow {
  member_id: string;
  favorite_spot_ids_json: string;
  saved_spot_ids_json: string;
  visited_json: string;
  custom_spots_json: string;
  itinerary_days_json: string;
  saved_translations_json: string;
  updated_at: string;
}

interface SessionMemberRow extends MemberRow {
  session_expires_at: number;
}

// In-memory rate limiter for auth routes (max 25 attempts per 15 min per IP)
const authRateMap = new Map<string, { count: number; resetAt: number }>();

function checkAuthRateLimit(req: Request, res: Response): boolean {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const entry = authRateMap.get(ip);
  if (!entry || entry.resetAt <= now) {
    authRateMap.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 25) {
    res.status(429).json({ code: 'TOO_MANY_REQUESTS', error: 'Too many requests.' });
    return false;
  }
  entry.count += 1;
  return true;
}

function hashPassword(password: string, saltHex?: string): Promise<{ hash: string; salt: string }> {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, 64, { N: 16384, r: 8, p: 1 }, (err, derivedKey) => {
      if (err) {
        reject(err);
        return;
      }
      resolve({ hash: derivedKey.toString('hex'), salt });
    });
  });
}

async function verifyPassword(password: string, saltHex: string, expectedHashHex: string): Promise<boolean> {
  const { hash } = await hashPassword(password, saltHex);
  const a = Buffer.from(hash, 'hex');
  const b = Buffer.from(expectedHashHex, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function sha256Hex(raw: string): string {
  return crypto.createHash('sha256').update(raw).digest('hex');
}

function parseCookieHeader(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = part.slice(0, eqIdx).trim();
    const val = part.slice(eqIdx + 1).trim();
    if (key) {
      try {
        out[key] = decodeURIComponent(val);
      } catch {
        out[key] = val;
      }
    }
  }
  return out;
}

function extractSessionToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (token.length >= 32 && token.length <= 128) {
      return token;
    }
  }
  const cookies = parseCookieHeader(req.headers.cookie);
  const cookieToken = cookies[SESSION_COOKIE_NAME];
  if (cookieToken && cookieToken.length >= 32 && cookieToken.length <= 128) {
    return cookieToken;
  }
  return null;
}

function setSessionCookie(res: Response, token: string, rememberMe: boolean): void {
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'Secure',
    'SameSite=None',
    'Partitioned',
  ];
  if (rememberMe) {
    parts.push(`Max-Age=${Math.floor(SESSION_TTL_REMEMBER_MS / 1000)}`);
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearSessionCookie(res: Response): void {
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=None; Partitioned; Max-Age=0`,
  );
}

function verifyMutationCsrf(req: Request, res: Response, next: NextFunction): void {
  const xrw = req.headers['x-requested-with'];
  if (typeof xrw === 'string' && xrw.toLowerCase() === 'xmlhttprequest') {
    next();
    return;
  }
  const origin = req.headers.origin;
  const host = (req.headers['x-forwarded-host'] as string | undefined) || req.headers.host;
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost === host) {
        next();
        return;
      }
    } catch {
      // Invalid origin falls through to 403
    }
  }
  res.status(403).json({ code: 'CSRF_CHECK_FAILED', error: 'Invalid request origin.' });
}

function sanitizeIdList(raw: unknown, max = 200): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of raw) {
    if (typeof item !== 'string') continue;
    const cleaned = item.trim().slice(0, 128);
    if (!cleaned || !ID_PATTERN.test(cleaned) || seen.has(cleaned)) continue;
    seen.add(cleaned);
    out.push(cleaned);
    if (out.length >= max) break;
  }
  return out;
}

function sanitizeVisited(
  raw: unknown,
): Record<string, { spotId: string; visitedAt: string; rating: number; notes: string }> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const entries = Object.entries(raw as Record<string, unknown>).slice(0, 150);
  const out: Record<string, { spotId: string; visitedAt: string; rating: number; notes: string }> = {};
  for (const [key, val] of entries) {
    if (!ID_PATTERN.test(key) || !val || typeof val !== 'object') continue;
    const rec = val as Record<string, unknown>;
    const spotId = typeof rec.spotId === 'string' && ID_PATTERN.test(rec.spotId) ? rec.spotId : key;
    const visitedAt =
      typeof rec.visitedAt === 'string' && DATE_PATTERN.test(rec.visitedAt)
        ? rec.visitedAt
        : new Date().toISOString().slice(0, 10);
    const ratingRaw = Number(rec.rating);
    const rating = Number.isFinite(ratingRaw) ? Math.max(0, Math.min(5, Math.round(ratingRaw))) : 0;
    const notes = typeof rec.notes === 'string' ? rec.notes.slice(0, 1000) : '';
    out[spotId] = { spotId, visitedAt, rating, notes };
  }
  return out;
}

function sanitizeTripPayload(raw: unknown): MemberTripPayload {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  return {
    favoriteSpotIds: sanitizeIdList(obj.favoriteSpotIds, 200),
    savedSpotIds: sanitizeIdList(obj.savedSpotIds, 200),
    visited: sanitizeVisited(obj.visited),
    customSpots: Array.isArray(obj.customSpots) ? obj.customSpots.slice(0, 60) : [],
    itineraryDays: Array.isArray(obj.itineraryDays) ? obj.itineraryDays.slice(0, 40) : [],
    savedTranslations: Array.isArray(obj.savedTranslations)
      ? obj.savedTranslations.slice(0, 50)
      : [],
  };
}

function safeJsonParse<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function toPublicProfile(row: MemberRow): MemberPublicProfile {
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    travelBio: row.travel_bio,
    preferredRegion: row.preferred_region,
    tripStartDate: row.trip_start_date,
    tripEndDate: row.trip_end_date,
    createdAt: row.created_at,
  };
}

function toTripPayload(row: TripDataRow | undefined): MemberTripPayload {
  if (!row) {
    return {
      favoriteSpotIds: [],
      savedSpotIds: [],
      visited: {},
      customSpots: [],
      itineraryDays: [],
      savedTranslations: [],
    };
  }
  return {
    favoriteSpotIds: safeJsonParse<string[]>(row.favorite_spot_ids_json, []),
    savedSpotIds: safeJsonParse<string[]>(row.saved_spot_ids_json, []),
    visited: safeJsonParse<MemberTripPayload['visited']>(row.visited_json, {}),
    customSpots: safeJsonParse<unknown[]>(row.custom_spots_json, []),
    itineraryDays: safeJsonParse<unknown[]>(row.itinerary_days_json, []),
    savedTranslations: safeJsonParse<unknown[]>(row.saved_translations_json, []),
  };
}

export function registerMemberAuthRoutes(app: Express, rootDir: string): void {
  const dataDir = path.resolve(rootDir, 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  const dbPath = path.join(dataDir, 'members.db');
  const db = new DatabaseSync(dbPath);

  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS members (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      password_salt TEXT NOT NULL,
      display_name TEXT NOT NULL,
      travel_bio TEXT NOT NULL DEFAULT '',
      preferred_region TEXT NOT NULL DEFAULT '',
      trip_start_date TEXT NOT NULL DEFAULT '',
      trip_end_date TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      member_id TEXT NOT NULL,
      remember_me INTEGER NOT NULL DEFAULT 1,
      expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_member_id ON sessions(member_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);

    CREATE TABLE IF NOT EXISTS member_trip_data (
      member_id TEXT PRIMARY KEY,
      favorite_spot_ids_json TEXT NOT NULL,
      saved_spot_ids_json TEXT NOT NULL,
      visited_json TEXT NOT NULL,
      custom_spots_json TEXT NOT NULL,
      itinerary_days_json TEXT NOT NULL,
      saved_translations_json TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE
    );
  `);

  const stmtFindMemberByEmail = db.prepare('SELECT * FROM members WHERE email = ?');
  const stmtFindMemberById = db.prepare('SELECT * FROM members WHERE id = ?');
  const stmtInsertMember = db.prepare(`
    INSERT INTO members (
      id, email, password_hash, password_salt, display_name,
      travel_bio, preferred_region, trip_start_date, trip_end_date,
      created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const stmtUpdateProfile = db.prepare(`
    UPDATE members
    SET display_name = ?, travel_bio = ?, preferred_region = ?,
        trip_start_date = ?, trip_end_date = ?, updated_at = ?
    WHERE id = ?
  `);
  const stmtUpdatePassword = db.prepare(`
    UPDATE members SET password_hash = ?, password_salt = ?, updated_at = ? WHERE id = ?
  `);

  const stmtInsertSession = db.prepare(`
    INSERT INTO sessions (token_hash, member_id, remember_me, expires_at, created_at)
    VALUES (?, ?, ?, ?, ?)
  `);
  const stmtFindSessionMember = db.prepare(`
    SELECT m.*, s.expires_at AS session_expires_at
    FROM sessions s
    INNER JOIN members m ON m.id = s.member_id
    WHERE s.token_hash = ?
  `);
  const stmtDeleteSession = db.prepare('DELETE FROM sessions WHERE token_hash = ?');
  const stmtDeleteOtherSessions = db.prepare(
    'DELETE FROM sessions WHERE member_id = ? AND token_hash != ?',
  );
  const stmtCleanupExpiredSessions = db.prepare('DELETE FROM sessions WHERE expires_at <= ?');

  const stmtGetTripData = db.prepare('SELECT * FROM member_trip_data WHERE member_id = ?');
  const stmtUpsertTripData = db.prepare(`
    INSERT INTO member_trip_data (
      member_id, favorite_spot_ids_json, saved_spot_ids_json, visited_json,
      custom_spots_json, itinerary_days_json, saved_translations_json, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(member_id) DO UPDATE SET
      favorite_spot_ids_json = excluded.favorite_spot_ids_json,
      saved_spot_ids_json = excluded.saved_spot_ids_json,
      visited_json = excluded.visited_json,
      custom_spots_json = excluded.custom_spots_json,
      itinerary_days_json = excluded.itinerary_days_json,
      saved_translations_json = excluded.saved_translations_json,
      updated_at = excluded.updated_at
  `);

  function createSessionForMember(memberId: string, rememberMe: boolean): string {
    const now = Date.now();
    stmtCleanupExpiredSessions.run(now);
    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = sha256Hex(rawToken);
    const expiresAt = now + (rememberMe ? SESSION_TTL_REMEMBER_MS : SESSION_TTL_SHORT_MS);
    stmtInsertSession.run(tokenHash, memberId, rememberMe ? 1 : 0, expiresAt, now);
    return rawToken;
  }

  function resolveAuthenticatedMember(req: Request): { member: MemberRow; tokenHash: string } | null {
    const rawToken = extractSessionToken(req);
    if (!rawToken) return null;
    const tokenHash = sha256Hex(rawToken);
    const row = stmtFindSessionMember.get(tokenHash) as SessionMemberRow | undefined;
    if (!row) return null;
    if (row.session_expires_at <= Date.now()) {
      stmtDeleteSession.run(tokenHash);
      return null;
    }
    return { member: row, tokenHash };
  }

  // POST /api/auth/register — Direct Email & Password registration
  app.post('/api/auth/register', verifyMutationCsrf, async (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    if (!checkAuthRateLimit(req, res)) return;

    try {
      const body = (req.body || {}) as Record<string, unknown>;
      const rawEmail = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      const rawPassword = typeof body.password === 'string' ? body.password : '';
      const rawName = typeof body.displayName === 'string' ? body.displayName.trim() : '';
      const rememberMe = body.rememberMe !== false;

      if (!rawEmail || rawEmail.length > 180 || !EMAIL_PATTERN.test(rawEmail)) {
        res.status(400).json({ code: 'INVALID_EMAIL', error: 'Please enter a valid email address.' });
        return;
      }

      if (rawPassword.length < 6 || rawPassword.length > 128) {
        res.status(400).json({ code: 'WEAK_PASSWORD', error: 'Password must be at least 6 characters.' });
        return;
      }

      const existing = stmtFindMemberByEmail.get(rawEmail) as MemberRow | undefined;
      if (existing) {
        res.status(409).json({ code: 'EMAIL_IN_USE', error: 'An account with this email already exists.' });
        return;
      }

      const memberId = `mem_${crypto.randomBytes(12).toString('hex')}`;
      const { hash, salt } = await hashPassword(rawPassword);
      const displayName = (rawName || rawEmail.split('@')[0] || 'Bali Member').slice(0, 120);
      const nowIso = new Date().toISOString();

      const seedProfile =
        body.initialProfile && typeof body.initialProfile === 'object'
          ? (body.initialProfile as Record<string, unknown>)
          : {};
      const travelBio =
        typeof seedProfile.travelBio === 'string' ? seedProfile.travelBio.trim().slice(0, 240) : '';
      const preferredRegion =
        typeof seedProfile.preferredRegion === 'string' && VALID_REGIONS.has(seedProfile.preferredRegion)
          ? seedProfile.preferredRegion
          : '';
      const tripStartDate =
        typeof seedProfile.tripStartDate === 'string' && DATE_PATTERN.test(seedProfile.tripStartDate)
          ? seedProfile.tripStartDate
          : '';
      const tripEndDate =
        typeof seedProfile.tripEndDate === 'string' && DATE_PATTERN.test(seedProfile.tripEndDate)
          ? seedProfile.tripEndDate
          : '';

      const initialTripData = sanitizeTripPayload(body.initialTripData);

      stmtInsertMember.run(
        memberId,
        rawEmail,
        hash,
        salt,
        displayName,
        travelBio,
        preferredRegion,
        tripStartDate,
        tripEndDate,
        nowIso,
        nowIso,
      );

      stmtUpsertTripData.run(
        memberId,
        JSON.stringify(initialTripData.favoriteSpotIds),
        JSON.stringify(initialTripData.savedSpotIds),
        JSON.stringify(initialTripData.visited),
        JSON.stringify(initialTripData.customSpots),
        JSON.stringify(initialTripData.itineraryDays),
        JSON.stringify(initialTripData.savedTranslations),
        nowIso,
      );

      const sessionToken = createSessionForMember(memberId, rememberMe);
      setSessionCookie(res, sessionToken, rememberMe);

      const createdRow = stmtFindMemberById.get(memberId) as unknown as MemberRow | undefined;
      if (!createdRow) {
        res.status(500).json({ code: 'SERVER_ERROR', error: 'Could not load created account.' });
        return;
      }
      res.status(201).json({
        member: toPublicProfile(createdRow),
        tripData: initialTripData,
        sessionToken,
      });
    } catch (err) {
      console.error('Register error:', err);
      res.status(500).json({ code: 'SERVER_ERROR', error: 'Could not create account.' });
    }
  });

  // POST /api/auth/login — Direct Email & Password sign in
  app.post('/api/auth/login', verifyMutationCsrf, async (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    if (!checkAuthRateLimit(req, res)) return;

    try {
      const body = (req.body || {}) as Record<string, unknown>;
      const rawEmail = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      const rawPassword = typeof body.password === 'string' ? body.password : '';
      const rememberMe = body.rememberMe !== false;

      if (!rawEmail || !EMAIL_PATTERN.test(rawEmail) || !rawPassword) {
        res.status(400).json({ code: 'INVALID_CREDENTIALS', error: 'Invalid email or password.' });
        return;
      }

      const memberRow = stmtFindMemberByEmail.get(rawEmail) as MemberRow | undefined;
      if (!memberRow) {
        res.status(401).json({ code: 'INVALID_CREDENTIALS', error: 'Invalid email or password.' });
        return;
      }

      const passwordMatches = await verifyPassword(
        rawPassword,
        memberRow.password_salt,
        memberRow.password_hash,
      );
      if (!passwordMatches) {
        res.status(401).json({ code: 'INVALID_CREDENTIALS', error: 'Invalid email or password.' });
        return;
      }

      const sessionToken = createSessionForMember(memberRow.id, rememberMe);
      setSessionCookie(res, sessionToken, rememberMe);

      const tripRow = stmtGetTripData.get(memberRow.id) as TripDataRow | undefined;
      res.json({
        member: toPublicProfile(memberRow),
        tripData: toTripPayload(tripRow),
        sessionToken,
      });
    } catch (err) {
      console.error('Login error:', err);
      res.status(500).json({ code: 'SERVER_ERROR', error: 'Could not sign in.' });
    }
  });

  // GET /api/auth/me — Restore remembered member session & full persisted trip data
  app.get('/api/auth/me', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const resolved = resolveAuthenticatedMember(req);
    if (!resolved) {
      res.json({ member: null, tripData: null });
      return;
    }

    const tripRow = stmtGetTripData.get(resolved.member.id) as TripDataRow | undefined;
    res.json({
      member: toPublicProfile(resolved.member),
      tripData: toTripPayload(tripRow),
    });
  });

  // POST /api/auth/logout — Revoke active session and clear cookie
  app.post('/api/auth/logout', verifyMutationCsrf, (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const rawToken = extractSessionToken(req);
    if (rawToken) {
      stmtDeleteSession.run(sha256Hex(rawToken));
    }
    clearSessionCookie(res);
    res.json({ ok: true });
  });

  // POST /api/auth/change-password — Authenticated password change
  app.post('/api/auth/change-password', verifyMutationCsrf, async (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    if (!checkAuthRateLimit(req, res)) return;

    const resolved = resolveAuthenticatedMember(req);
    if (!resolved) {
      res.status(401).json({ code: 'UNAUTHORIZED', error: 'Authentication required.' });
      return;
    }

    try {
      const body = (req.body || {}) as Record<string, unknown>;
      const currentPassword = typeof body.currentPassword === 'string' ? body.currentPassword : '';
      const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';

      if (newPassword.length < 6 || newPassword.length > 128) {
        res.status(400).json({ code: 'WEAK_PASSWORD', error: 'Password must be at least 6 characters.' });
        return;
      }

      const valid = await verifyPassword(
        currentPassword,
        resolved.member.password_salt,
        resolved.member.password_hash,
      );
      if (!valid) {
        res.status(401).json({ code: 'INVALID_CREDENTIALS', error: 'Current password is incorrect.' });
        return;
      }

      const { hash, salt } = await hashPassword(newPassword);
      stmtUpdatePassword.run(hash, salt, new Date().toISOString(), resolved.member.id);
      stmtDeleteOtherSessions.run(resolved.member.id, resolved.tokenHash);
      res.json({ ok: true });
    } catch (err) {
      console.error('Change password error:', err);
      res.status(500).json({ code: 'SERVER_ERROR', error: 'Could not update password.' });
    }
  });

  // PUT /api/member/profile — Update authenticated member's profile & trip dates
  app.put('/api/member/profile', verifyMutationCsrf, (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const resolved = resolveAuthenticatedMember(req);
    if (!resolved) {
      res.status(401).json({ code: 'UNAUTHORIZED', error: 'Authentication required.' });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const displayName =
      typeof body.displayName === 'string' && body.displayName.trim().length > 0
        ? body.displayName.trim().slice(0, 120)
        : resolved.member.display_name;
    const travelBio =
      typeof body.travelBio === 'string' ? body.travelBio.trim().slice(0, 240) : '';
    const preferredRegion =
      typeof body.preferredRegion === 'string' && VALID_REGIONS.has(body.preferredRegion)
        ? body.preferredRegion
        : '';
    const tripStartDate =
      typeof body.tripStartDate === 'string' && DATE_PATTERN.test(body.tripStartDate)
        ? body.tripStartDate
        : '';
    const tripEndDate =
      typeof body.tripEndDate === 'string' && DATE_PATTERN.test(body.tripEndDate)
        ? body.tripEndDate
        : '';

    const nowIso = new Date().toISOString();
    stmtUpdateProfile.run(
      displayName,
      travelBio,
      preferredRegion,
      tripStartDate,
      tripEndDate,
      nowIso,
      resolved.member.id,
    );

    const updated = stmtFindMemberById.get(resolved.member.id) as unknown as MemberRow | undefined;
    if (!updated) {
      res.status(404).json({ code: 'NOT_FOUND', error: 'Member not found.' });
      return;
    }
    res.json({ member: toPublicProfile(updated) });
  });

  // PUT /api/member/data — Persist authenticated member's favorites, itinerary, visited, custom spots, and phrases
  app.put('/api/member/data', verifyMutationCsrf, (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const resolved = resolveAuthenticatedMember(req);
    if (!resolved) {
      res.status(401).json({ code: 'UNAUTHORIZED', error: 'Authentication required.' });
      return;
    }

    const sanitized = sanitizeTripPayload(req.body);
    const nowIso = new Date().toISOString();

    stmtUpsertTripData.run(
      resolved.member.id,
      JSON.stringify(sanitized.favoriteSpotIds),
      JSON.stringify(sanitized.savedSpotIds),
      JSON.stringify(sanitized.visited),
      JSON.stringify(sanitized.customSpots),
      JSON.stringify(sanitized.itineraryDays),
      JSON.stringify(sanitized.savedTranslations),
      nowIso,
    );

    res.json({ ok: true, updatedAt: nowIso });
  });
}
