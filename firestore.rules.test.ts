/**
 * Security Rule Verification Suite for Dewata Bali Travel Companion.
 * Verifies the "Dirty Dozen" adversarial payloads documented in security_spec.md
 * against firestore.rules when run with the Firebase Rules Unit Testing emulator.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email_verified: boolean } | null;
  path: string;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_PAYLOADS: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Identity Spoofing on User Create',
    operation: 'create',
    auth: { uid: 'userA', email_verified: true },
    path: '/users/userB',
    payload: { ownerId: 'userB', displayName: 'Spoof', savedSpotIds: [] },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Owner Field Tampering on Subcollection Create',
    operation: 'create',
    auth: { uid: 'userA', email_verified: true },
    path: '/users/userA/visitedSpots/uluwatu-temple',
    payload: {
      ownerId: 'userB',
      spotId: 'uluwatu-temple',
      visitedAt: '2026-12-16',
      rating: 5,
      notes: 'Tampered owner',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Unverified Email Write',
    operation: 'create',
    auth: { uid: 'userA', email_verified: false },
    path: '/users/userA',
    payload: { ownerId: 'userA', displayName: 'Unverified', savedSpotIds: [] },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Shadow / Ghost Field Injection',
    operation: 'create',
    auth: { uid: 'userA', email_verified: true },
    path: '/users/userA/visitedSpots/tanah-lot-temple',
    payload: {
      ownerId: 'userA',
      spotId: 'tanah-lot-temple',
      visitedAt: '2026-12-16',
      rating: 4,
      notes: 'Nice sunset',
      isAdmin: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Orphaned Subcollection Write without Parent User Doc',
    operation: 'create',
    auth: { uid: 'orphanUser', email_verified: true },
    path: '/users/orphanUser/itineraryDays/day-1',
    payload: {
      ownerId: 'orphanUser',
      dayId: 'day-1',
      title: 'Day 1',
      date: '',
      orderIndex: 0,
      stops: [],
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'ID Poisoning with Invalid Characters',
    operation: 'create',
    auth: { uid: 'userA', email_verified: true },
    path: '/users/userA/visitedSpots/invalid..id$$$',
    payload: {
      ownerId: 'userA',
      spotId: 'invalid..id$$$',
      visitedAt: '2026-12-16',
      rating: 3,
      notes: '',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Oversized Notes String (>1000 chars)',
    operation: 'update',
    auth: { uid: 'userA', email_verified: true },
    path: '/users/userA/visitedSpots/tanah-lot-temple',
    payload: { notes: 'x'.repeat(1500) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Saved Spot Array Overflow (>100 items)',
    operation: 'update',
    auth: { uid: 'userA', email_verified: true },
    path: '/users/userA',
    payload: { savedSpotIds: Array.from({ length: 120 }, (_, i) => `spot-${i}`) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Value Poisoning on Rating Field',
    operation: 'update',
    auth: { uid: 'userA', email_verified: true },
    path: '/users/userA/visitedSpots/tanah-lot-temple',
    payload: { rating: 99 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Immutable Field Mutation (ownerId / createdAt)',
    operation: 'update',
    auth: { uid: 'userA', email_verified: true },
    path: '/users/userA/itineraryDays/day-1',
    payload: { ownerId: 'userB' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Client Forged Timestamp',
    operation: 'create',
    auth: { uid: 'userA', email_verified: true },
    path: '/users/userA/savedTranslations/tr-1',
    payload: {
      ownerId: 'userA',
      translationId: 'tr-1',
      sourceLang: 'en',
      targetLang: 'id',
      sourceText: 'Hello',
      translatedText: 'Halo',
      phoneticGuide: 'HAH-loh',
      literalMeaning: 'Hello',
      politenessLevel: 'Friendly',
      culturalTip: 'Common greeting.',
      localAlternate: 'Om Swastiastu',
      createdAt: '2020-01-01T00:00:00Z',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Cross-User Read and Listing',
    operation: 'list',
    auth: { uid: 'userB', email_verified: true },
    path: '/users/userA/visitedSpots',
    expected: 'PERMISSION_DENIED',
  },
];
