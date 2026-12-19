import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type {
  BaliRegion,
  BaliSpot,
  ItineraryDay,
  ItineraryStop,
  MemberProfile,
  SavedTranslation,
  SpotCategory,
  VisitedRecord,
} from '../types/bali';

const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
const DATE_PATTERN = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;

const VALID_REGIONS = new Set<BaliRegion>([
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

const VALID_CATEGORIES = new Set<SpotCategory>([
  'Beaches & Surf',
  'Beach Clubs',
  'Temples',
  'Waterfalls & Nature',
  'Fine Dining & Restaurants',
  'Warungs & Cafes',
  'Markets & Hidden Gems',
]);

function normalizeRegion(raw: unknown): BaliRegion {
  if (typeof raw === 'string' && VALID_REGIONS.has(raw as BaliRegion)) {
    return raw as BaliRegion;
  }
  if (raw === 'Tabanan') return 'West Bali & Tabanan';
  if (raw === 'North Bali' || raw === 'Kintamani') return 'North & Kintamani';
  return 'Uluwatu';
}

function normalizeOptionalRegion(raw: unknown): BaliRegion | '' {
  if (typeof raw === 'string' && VALID_REGIONS.has(raw as BaliRegion)) {
    return raw as BaliRegion;
  }
  return '';
}

function normalizeCategory(raw: unknown): SpotCategory {
  if (typeof raw === 'string' && VALID_CATEGORIES.has(raw as SpotCategory)) {
    return raw as SpotCategory;
  }
  if (raw === 'Temple') return 'Temples';
  if (raw === 'Nature') return 'Waterfalls & Nature';
  if (raw === 'Coast') return 'Beaches & Surf';
  if (raw === 'Culinary & Beach') return 'Warungs & Cafes';
  return 'Markets & Hidden Gems';
}

function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  return cleaned.length > 0 && ID_PATTERN.test(cleaned) ? cleaned : `id-${Date.now()}`;
}

function sanitizeDate(raw: string, fallbackToday = true): string {
  if (DATE_PATTERN.test(raw)) return raw;
  return fallbackToday ? new Date().toISOString().slice(0, 10) : '';
}

function sanitizeStops(stops: ItineraryStop[]): ItineraryStop[] {
  return stops.slice(0, 25).map((st) => ({
    instanceId: sanitizeId(st.instanceId),
    spotId: sanitizeId(st.spotId),
    timeSlot: (st.timeSlot || '').slice(0, 10),
    note: (st.note || '').slice(0, 400),
  }));
}

export interface GuestTripSeed {
  savedSpotIds: string[];
  favoriteSpotIds: string[];
  visited: Record<string, VisitedRecord>;
  customSpots: BaliSpot[];
  itineraryDays: ItineraryDay[];
  savedTranslations: SavedTranslation[];
  profile: MemberProfile;
}

export interface CloudTripSnapshot {
  profile: MemberProfile;
  savedSpotIds: string[];
  favoriteSpotIds: string[];
  visited: Record<string, VisitedRecord>;
  customSpots: BaliSpot[];
  itineraryDays: ItineraryDay[];
  savedTranslations: SavedTranslation[];
  isNewProfile: boolean;
}

export async function ensureUserProfileAndLoad(
  user: User,
  guestSeed: GuestTripSeed,
): Promise<CloudTripSnapshot> {
  const uid = user.uid;
  const userDocPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  let isNewProfile = false;
  let savedSpotIds: string[] = [];
  let favoriteSpotIds: string[] = [];
  let profile: MemberProfile = {
    displayName: clampString(
      user.displayName || guestSeed.profile.displayName || user.email?.split('@')[0] || 'Bali Member',
      120,
    ),
    travelBio: '',
    preferredRegion: '',
    tripStartDate: '',
    tripEndDate: '',
  };

  try {
    const snap = await getDoc(userRef);
    if (!snap.exists()) {
      isNewProfile = true;
      savedSpotIds = Array.from(new Set(guestSeed.savedSpotIds.map(sanitizeId))).slice(0, 200);
      favoriteSpotIds = Array.from(new Set(guestSeed.favoriteSpotIds.map(sanitizeId))).slice(0, 200);
      const initialDisplayName =
        clampString(
          user.displayName ||
            guestSeed.profile.displayName ||
            user.email?.split('@')[0] ||
            'Bali Member',
          120,
        ) || 'Bali Member';
      const initialBio = clampString(guestSeed.profile.travelBio || '', 240);
      const initialRegion = normalizeOptionalRegion(guestSeed.profile.preferredRegion);
      const initialStart = sanitizeDate(guestSeed.profile.tripStartDate || '', false);
      const initialEnd = sanitizeDate(guestSeed.profile.tripEndDate || '', false);

      await setDoc(userRef, {
        ownerId: uid,
        displayName: initialDisplayName,
        savedSpotIds,
        favoriteSpotIds,
        travelBio: initialBio,
        preferredRegion: initialRegion,
        tripStartDate: initialStart,
        tripEndDate: initialEnd,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      profile = {
        displayName: initialDisplayName,
        travelBio: initialBio,
        preferredRegion: initialRegion,
        tripStartDate: initialStart,
        tripEndDate: initialEnd,
        createdAt: new Date().toISOString(),
      };
    } else {
      const data = snap.data();
      const createdAtTs = data.createdAt as { toDate?: () => Date } | undefined;
      savedSpotIds = Array.isArray(data.savedSpotIds)
        ? (data.savedSpotIds as string[]).filter((s) => typeof s === 'string').slice(0, 200)
        : [];
      favoriteSpotIds = Array.isArray(data.favoriteSpotIds)
        ? (data.favoriteSpotIds as string[]).filter((s) => typeof s === 'string').slice(0, 200)
        : [];
      profile = {
        displayName:
          typeof data.displayName === 'string' && data.displayName.trim().length > 0
            ? data.displayName
            : user.displayName || user.email?.split('@')[0] || 'Bali Member',
        travelBio: typeof data.travelBio === 'string' ? data.travelBio : '',
        preferredRegion: normalizeOptionalRegion(data.preferredRegion),
        tripStartDate: typeof data.tripStartDate === 'string' ? data.tripStartDate : '',
        tripEndDate: typeof data.tripEndDate === 'string' ? data.tripEndDate : '',
        createdAt: createdAtTs?.toDate ? createdAtTs.toDate().toISOString() : undefined,
      };
    }
  } catch (err) {
    handleFirestoreError(err, isNewProfile ? OperationType.CREATE : OperationType.GET, userDocPath);
  }

  // If brand-new cloud profile, migrate any local guest progress once
  if (isNewProfile) {
    for (let i = 0; i < Math.min(guestSeed.itineraryDays.length, 10); i++) {
      await upsertItineraryDayDoc(uid, guestSeed.itineraryDays[i], i, true);
    }
    const visitedEntries = Object.values(guestSeed.visited).slice(0, 100);
    for (const rec of visitedEntries) {
      await createVisitedSpotDoc(uid, rec);
    }
    for (const custom of guestSeed.customSpots.slice(0, 30)) {
      await createCustomSpotDoc(uid, custom);
    }
    for (const tr of guestSeed.savedTranslations.slice(0, 30)) {
      await createSavedTranslationDoc(uid, tr);
    }
  }

  // Load bounded subcollections with explicit ownerId filter matching security rules
  const visitedPath = `users/${uid}/visitedSpots`;
  const visited: Record<string, VisitedRecord> = {};
  try {
    const q = query(
      collection(db, visitedPath),
      where('ownerId', '==', uid),
      limit(100),
    );
    const res = await getDocs(q);
    res.forEach((docSnap) => {
      const d = docSnap.data();
      const spotId = typeof d.spotId === 'string' ? d.spotId : docSnap.id;
      visited[spotId] = {
        spotId,
        visitedAt: typeof d.visitedAt === 'string' ? d.visitedAt : '',
        rating: typeof d.rating === 'number' ? d.rating : 0,
        notes: typeof d.notes === 'string' ? d.notes : '',
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, visitedPath);
  }

  const customSpotsPath = `users/${uid}/customSpots`;
  const customSpots: BaliSpot[] = [];
  try {
    const q = query(
      collection(db, customSpotsPath),
      where('ownerId', '==', uid),
      limit(60),
    );
    const res = await getDocs(q);
    res.forEach((docSnap) => {
      const d = docSnap.data();
      const spotId = typeof d.spotId === 'string' ? d.spotId : docSnap.id;
      const name = typeof d.name === 'string' ? d.name : 'Custom Bali Spot';
      const region = normalizeRegion(d.region);
      const category = normalizeCategory(d.category);

      customSpots.push({
        id: spotId,
        name,
        indonesianName: typeof d.indonesianName === 'string' ? d.indonesianName : name,
        region,
        category,
        shortDescription: typeof d.shortDescription === 'string' ? d.shortDescription : '',
        description: typeof d.description === 'string' ? d.description : '',
        lat: typeof d.lat === 'number' ? d.lat : -8.4095,
        lng: typeof d.lng === 'number' ? d.lng : 115.1889,
        mapsQuery: typeof d.mapsQuery === 'string' ? d.mapsQuery : `${name}, Bali, Indonesia`,
        bestTime: 'Flexible',
        durationHours: typeof d.durationHours === 'number' ? d.durationHours : 2,
        etiquetteTip: 'Check local opening hours and dress respectfully near temple entrances.',
        localPhrase: {
          indonesian: `Tolong antar saya ke ${name}.`,
          meaning: `Please take me to ${name}.`,
        },
        topographicTone: 'jade',
        isCustom: true,
      });
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, customSpotsPath);
  }

  const daysPath = `users/${uid}/itineraryDays`;
  const rawDays: Array<{ orderIndex: number; day: ItineraryDay }> = [];
  try {
    const q = query(
      collection(db, daysPath),
      where('ownerId', '==', uid),
      limit(40),
    );
    const res = await getDocs(q);
    res.forEach((docSnap) => {
      const d = docSnap.data();
      const dayId = typeof d.dayId === 'string' ? d.dayId : docSnap.id;
      const stops = Array.isArray(d.stops)
        ? (d.stops as ItineraryStop[]).map((st) => ({
            instanceId: String(st.instanceId || ''),
            spotId: String(st.spotId || ''),
            timeSlot: String(st.timeSlot || ''),
            note: String(st.note || ''),
          }))
        : [];
      rawDays.push({
        orderIndex: typeof d.orderIndex === 'number' ? d.orderIndex : 0,
        day: {
          id: dayId,
          title: typeof d.title === 'string' ? d.title : 'Bali Day',
          date: typeof d.date === 'string' ? d.date : '',
          stops,
        },
      });
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, daysPath);
  }
  rawDays.sort((a, b) => a.orderIndex - b.orderIndex);
  const itineraryDays = rawDays.map((item) => item.day);

  const translationsPath = `users/${uid}/savedTranslations`;
  const savedTranslations: SavedTranslation[] = [];
  try {
    const q = query(
      collection(db, translationsPath),
      where('ownerId', '==', uid),
      limit(50),
    );
    const res = await getDocs(q);
    res.forEach((docSnap) => {
      const d = docSnap.data();
      const createdAtTs = d.createdAt as { toDate?: () => Date } | undefined;
      savedTranslations.push({
        id: typeof d.translationId === 'string' ? d.translationId : docSnap.id,
        sourceLang: typeof d.sourceLang === 'string' ? d.sourceLang : 'en',
        targetLang: typeof d.targetLang === 'string' ? d.targetLang : 'id',
        sourceText: typeof d.sourceText === 'string' ? d.sourceText : '',
        result: {
          translatedText: typeof d.translatedText === 'string' ? d.translatedText : '',
          phoneticGuide: typeof d.phoneticGuide === 'string' ? d.phoneticGuide : '',
          literalMeaning: typeof d.literalMeaning === 'string' ? d.literalMeaning : '',
          politenessLevel: typeof d.politenessLevel === 'string' ? d.politenessLevel : '',
          culturalTip: typeof d.culturalTip === 'string' ? d.culturalTip : '',
          localAlternate: typeof d.localAlternate === 'string' ? d.localAlternate : '',
        },
        createdAt: createdAtTs?.toDate ? createdAtTs.toDate().toISOString() : new Date().toISOString(),
      });
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, translationsPath);
  }
  savedTranslations.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return {
    profile,
    savedSpotIds,
    favoriteSpotIds,
    visited,
    customSpots,
    itineraryDays,
    savedTranslations,
    isNewProfile,
  };
}

export async function syncSavedSpotIds(uid: string, savedSpotIds: string[]): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      savedSpotIds: Array.from(new Set(savedSpotIds.map(sanitizeId))).slice(0, 200),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function syncFavoriteSpotIds(uid: string, favoriteSpotIds: string[]): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      favoriteSpotIds: Array.from(new Set(favoriteSpotIds.map(sanitizeId))).slice(0, 200),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function syncMemberProfile(uid: string, profile: MemberProfile): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      displayName: clampString(profile.displayName || 'Bali Member', 120) || 'Bali Member',
      travelBio: clampString(profile.travelBio || '', 240),
      preferredRegion: normalizeOptionalRegion(profile.preferredRegion),
      tripStartDate: sanitizeDate(profile.tripStartDate || '', false),
      tripEndDate: sanitizeDate(profile.tripEndDate || '', false),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function createVisitedSpotDoc(uid: string, record: VisitedRecord): Promise<void> {
  const spotId = sanitizeId(record.spotId);
  const path = `users/${uid}/visitedSpots/${spotId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'visitedSpots', spotId), {
      ownerId: uid,
      spotId,
      visitedAt: sanitizeDate(record.visitedAt, true),
      rating: Math.max(0, Math.min(5, Math.round(record.rating || 0))),
      notes: (record.notes || '').slice(0, 1000),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function updateVisitedSpotDoc(uid: string, record: VisitedRecord): Promise<void> {
  const spotId = sanitizeId(record.spotId);
  const path = `users/${uid}/visitedSpots/${spotId}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'visitedSpots', spotId), {
      visitedAt: sanitizeDate(record.visitedAt, true),
      rating: Math.max(0, Math.min(5, Math.round(record.rating || 0))),
      notes: (record.notes || '').slice(0, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteVisitedSpotDoc(uid: string, spotIdRaw: string): Promise<void> {
  const spotId = sanitizeId(spotIdRaw);
  const path = `users/${uid}/visitedSpots/${spotId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'visitedSpots', spotId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function createCustomSpotDoc(uid: string, spot: BaliSpot): Promise<void> {
  const spotId = sanitizeId(spot.id);
  const path = `users/${uid}/customSpots/${spotId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'customSpots', spotId), {
      ownerId: uid,
      spotId,
      name: clampString(spot.name || 'Custom Bali Spot', 120) || 'Custom Bali Spot',
      indonesianName: clampString(spot.indonesianName || spot.name, 160),
      region: normalizeRegion(spot.region),
      category: normalizeCategory(spot.category),
      shortDescription: (spot.shortDescription || '').slice(0, 300),
      description: (spot.description || '').slice(0, 1000),
      lat: Math.max(-12, Math.min(6, Number(spot.lat) || -8.4095)),
      lng: Math.max(95, Math.min(141, Number(spot.lng) || 115.1889)),
      mapsQuery: clampString(spot.mapsQuery || `${spot.name}, Bali, Indonesia`, 240) || 'Bali, Indonesia',
      durationHours: Math.max(0.5, Math.min(24, Number(spot.durationHours) || 2)),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function upsertItineraryDayDoc(
  uid: string,
  day: ItineraryDay,
  orderIndex: number,
  isCreate: boolean,
): Promise<void> {
  const dayId = sanitizeId(day.id);
  const path = `users/${uid}/itineraryDays/${dayId}`;
  const ref = doc(db, 'users', uid, 'itineraryDays', dayId);
  const safeTitle = clampString(day.title || `Bali Day ${orderIndex + 1}`, 120) || `Bali Day ${orderIndex + 1}`;
  const safeDate = sanitizeDate(day.date || '', false);
  const safeOrder = Math.max(0, Math.min(60, Math.round(orderIndex)));
  const safeStops = sanitizeStops(day.stops);

  try {
    if (isCreate) {
      await setDoc(ref, {
        ownerId: uid,
        dayId,
        title: safeTitle,
        date: safeDate,
        orderIndex: safeOrder,
        stops: safeStops,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        title: safeTitle,
        date: safeDate,
        orderIndex: safeOrder,
        stops: safeStops,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, isCreate ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteItineraryDayDoc(uid: string, dayIdRaw: string): Promise<void> {
  const dayId = sanitizeId(dayIdRaw);
  const path = `users/${uid}/itineraryDays/${dayId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'itineraryDays', dayId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function createSavedTranslationDoc(
  uid: string,
  item: SavedTranslation,
): Promise<void> {
  const translationId = sanitizeId(item.id);
  const path = `users/${uid}/savedTranslations/${translationId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'savedTranslations', translationId), {
      ownerId: uid,
      translationId,
      sourceLang: (item.sourceLang || 'en').slice(0, 10),
      targetLang: (item.targetLang || 'id').slice(0, 10),
      sourceText: clampString(item.sourceText, 1500) || '-',
      translatedText: clampString(item.result.translatedText, 2000) || '-',
      phoneticGuide: (item.result.phoneticGuide || '').slice(0, 1000),
      literalMeaning: (item.result.literalMeaning || '').slice(0, 1000),
      politenessLevel: (item.result.politenessLevel || '').slice(0, 80),
      culturalTip: (item.result.culturalTip || '').slice(0, 1000),
      localAlternate: (item.result.localAlternate || '').slice(0, 1000),
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function deleteSavedTranslationDoc(
  uid: string,
  translationIdRaw: string,
): Promise<void> {
  const translationId = sanitizeId(translationIdRaw);
  const path = `users/${uid}/savedTranslations/${translationId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'savedTranslations', translationId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}
