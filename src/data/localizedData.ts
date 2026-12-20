import { formatCoords, getCategoryLabel, getRegionLabel } from '../i18n/translations';
import type { AppLanguage } from '../i18n/types';
import type {
  BaliRegion,
  BaliSpot,
  EmergencyContact,
  EmergencyPhrase,
  RegionChapterMeta,
  SpotArchivalDetails,
} from '../types/bali';
import { getSpotArchivalDetails } from './baliSpotDetails';
import { REGION_CHAPTERS } from './baliSpots';
import { BALI_EMERGENCY_CONTACTS, OFFLINE_EMERGENCY_PHRASES } from './emergencyData';
import { resolveSpotImage } from './spotImages';

interface SpotLocaleEntry {
  name: string;
  shortDescription: string;
  description: string;
  bestTime: string;
  etiquetteTip?: string;
  phraseMeaning?: string;
}

const SPOT_LOCALE_EN: Record<string, SpotLocaleEntry> = {
  'uluwatu-temple': {
    name: 'Uluwatu Temple & Kecak Fire Dance',
    shortDescription:
      '11th-century sea temple perched 70 meters above Indian Ocean surf with sunset Kecak performances.',
    description:
      'Dramatically poised on the southwestern limestone cliff of the Bukit Peninsula, Pura Luhur Uluwatu is one of Bali’s six directional guardian temples, celebrated for clifftop walkways and open-air sunset Kecak fire dance.',
    bestTime: '16:30 – 19:00 (sunset & Kecak)',
    etiquetteTip: 'Secure sunglasses and phones away from cliff monkeys; sarong provided at entry.',
    phraseMeaning: 'Where is the Kecak dance ticket counter?',
  },
  'suluban-beach': {
    name: 'Suluban Cave Beach (Blue Point)',
    shortDescription:
      'Iconic limestone sea cave opening onto world-class Uluwatu surf breaks and turquoise tide pools.',
    description:
      'Descend cliffside stairs through a dramatic cavern to reach Suluban, the launch cove for Uluwatu’s famous left-hand reef break and glowing low-tide limestone pools.',
    bestTime: '09:00 – 12:30 (low tide)',
    phraseMeaning: 'Is it low tide right now?',
  },
  'tegallalang-rice-terraces': {
    name: 'Tegallalang Rice Terraces',
    shortDescription: 'Steep emerald Subak rice valley framed by coconut palms north of Ubud.',
    description:
      'Shaped by Bali’s cooperative 9th-century Subak irrigation heritage, Tegallalang glows in early morning light as mist lifts off the palm-lined valley slopes.',
    bestTime: '06:45 – 09:00 (morning sunbeams)',
    phraseMeaning: 'Excuse me, may I pass through here?',
  },
  'tirta-empul': {
    name: 'Tirta Empul Holy Spring Temple',
    shortDescription: 'Sacred 10th-century mountain spring temple renowned for Melukat water purification.',
    description:
      'Built in 962 CE around a naturally bubbling spring, Pura Tirta Empul invites respectful visitors to witness or join the Balinese Melukat cleansing ritual.',
    bestTime: '08:00 – 10:00',
    phraseMeaning: 'Where can I rent a sarong for Melukat?',
  },
  'tanah-lot-temple': {
    name: 'Tanah Lot Sea Temple',
    shortDescription: '16th-century offshore basalt rock shrine framed by dramatic Indian Ocean surf.',
    description:
      'Surrounded by ocean waves at high tide, Pura Tanah Lot is one of Bali’s seven legendary coastal temples and an unforgettable sunset landmark.',
    bestTime: '16:30 – 18:45 (sunset)',
    phraseMeaning: 'What time is sunset today?',
  },
  'diamond-beach-penida': {
    name: 'Diamond Beach & Cliff Stairway',
    shortDescription: 'White limestone cliff stairs descending to a turquoise palm cove on eastern Nusa Penida.',
    description:
      'Hand-carved steps wind down the white cliff face to powdery sand, diamond-shaped sea stacks, and luminous blue waters.',
    bestTime: '07:30 – 10:30',
    phraseMeaning: 'Is the sea safe for swimming today?',
  },
  'kelingking-beach': {
    name: 'Kelingking Cliff (T-Rex Point)',
    shortDescription: '185-meter karst headland overlooking a pristine turquoise bay on Nusa Penida.',
    description:
      'Bali’s most iconic dramatic cliff formation drops straight into vivid blue waters where manta rays can often be spotted from the ridge in the morning.',
    bestTime: '08:00 – 10:00 or 16:30 – 18:00',
    phraseMeaning: 'How long does it take to walk down to the beach?',
  },
  'sidemen-rice-valley': {
    name: 'Sidemen Valley & Mount Agung View',
    shortDescription: 'Peaceful emerald rice terraces framed by sacred Mount Agung in East Bali.',
    description:
      'Preserving the tranquil rhythm of old Bali, Sidemen blends songket weaving villages, cool highland air, and sweeping views of Mount Agung.',
    bestTime: '06:00 – 09:00 (clear Agung peak)',
    phraseMeaning: 'The view of Mount Agung is beautiful!',
  },
  'besakih-temple': {
    name: 'Besakih Mother Temple',
    shortDescription: 'Bali’s largest and holiest 23-temple sanctuary on the slopes of Mount Agung.',
    description:
      'Rising across six terraced levels at 950m elevation, Pura Agung Besakih crowns the sacred slopes of Bali’s highest volcano.',
    bestTime: '08:00 – 10:30',
    phraseMeaning: 'Does this ticket include an official guide?',
  },
  'sekumpul-waterfall': {
    name: 'Sekumpul Rainforest Waterfalls',
    shortDescription: 'Seven soaring 80-meter jungle cascades hidden in northern Bali’s misty canyon.',
    description:
      'Widely considered Bali’s grandest waterfall complex, Sekumpul plunges down lush basalt cliffs surrounded by clove and coffee gardens.',
    bestTime: '08:00 – 11:00',
    phraseMeaning: 'Is the trail slippery today?',
  },
};

const SPOT_LOCALE_DE: Record<string, SpotLocaleEntry> = {
  'uluwatu-temple': {
    name: 'Uluwatu-Tempel & Kecak-Feuertanz',
    shortDescription: 'Meerestempel aus dem 11. Jh. auf 70 m hohen Kalksteinklippen mit Kecak-Tanz bei Sonnenuntergang.',
    description:
      'Hoch über dem Indischen Ozean thront Pura Luhur Uluwatu an der Südwestspitze der Bukit-Halbinsel und zählt zu den sechs wichtigsten Schutztempeln Balis.',
    bestTime: '16:30 – 19:00 (Sonnenuntergang & Kecak)',
    phraseMeaning: 'Wo ist der Ticketschalter für den Kecak-Tanz?',
  },
  'tegallalang-rice-terraces': {
    name: 'Reisterrassen von Tegallalang',
    shortDescription: 'Smaragdgrüne Subak-Reisterrassen mit Kokospalmen nördlich von Ubud.',
    description:
      'Das traditionelle Subak-Bewässerungssystem formt hier ein dramatisches Tal, das besonders im goldenen Morgenlicht verzaubert.',
    bestTime: '06:45 – 09:00',
    phraseMeaning: 'Entschuldigung, darf ich hier durchgehen?',
  },
  'diamond-beach-penida': {
    name: 'Diamond Beach & Klippentreppe',
    shortDescription: 'In weiße Kalksteinklippen gehauene Treppe hinab zu einer türkisfarbenen Traumbucht.',
    description:
      'Im Osten von Nusa Penida führt der eindrucksvolle Klippenweg zu schneeweißem Sand, Palmen und kristallklarem Wasser.',
    bestTime: '07:30 – 10:30',
    phraseMeaning: 'Ist das Meer heute sicher zum Schwimmen?',
  },
};

export function localizeSpot(spot: BaliSpot, lang: AppLanguage): BaliSpot {
  const resolvedImageUrl = resolveSpotImage(spot).primaryUrl;
  const spotWithImage = spot.imageUrl ? spot : { ...spot, imageUrl: resolvedImageUrl };
  if (lang === 'tr' || spot.isCustom) return spotWithImage;
  const entry = lang === 'de' ? SPOT_LOCALE_DE[spot.id] : SPOT_LOCALE_EN[spot.id];
  if (!entry) return spotWithImage;
  return {
    ...spotWithImage,
    name: entry.name,
    shortDescription: entry.shortDescription,
    description: entry.description,
    bestTime: entry.bestTime,
    etiquetteTip: entry.etiquetteTip ?? spot.etiquetteTip,
    localPhrase: {
      indonesian: spot.localPhrase.indonesian,
      meaning: entry.phraseMeaning ?? spot.localPhrase.meaning,
    },
  };
}

const REGION_CHAPTER_EN: Record<BaliRegion, Partial<RegionChapterMeta>> = {
  Uluwatu: {
    title: 'Uluwatu & Bukit Peninsula',
    subtitle: 'Semenanjung Bukit · Southern Limestone Cliffs',
    tagline: '70-meter ocean cliffs, world-class reef surf, sea caves, and clifftop sunsets',
  },
  Ubud: {
    title: 'Ubud & Central Highlands',
    subtitle: 'Gianyar · Subak Terraces & Sacred Rivers',
    tagline: 'Emerald rice terraces, holy water springs, artisan lanes, and botanical dining',
  },
  Canggu: {
    title: 'Canggu, Pererenan & Tanah Lot',
    subtitle: 'West Badung · Volcanic Surf & Cafe Culture',
    tagline: 'Black-sand surf breaks, specialty roasteries, beach clubs, and sea temples',
  },
  Seminyak: {
    title: 'Seminyak & Petitenget',
    subtitle: 'Southwest Coast · Design & Fine Dining',
    tagline: 'Award-winning dining rooms, iconic beach clubs, and sunset promenades',
  },
  'Nusa Penida': {
    title: 'Nusa Penida & Sister Islands',
    subtitle: 'Klungkung Islands · Karst Cliffs & Manta Reefs',
    tagline: 'Diamond coves, dramatic cliffs, and crystal coral snorkeling',
  },
  'East Bali': {
    title: 'East Bali: Sidemen, Amed & Karangasem',
    subtitle: 'Mount Agung Foothills · Water Palaces & Reefs',
    tagline: 'Misty rice valleys, Besakih Mother Temple, and calm coral coves',
  },
  'North & Kintamani': {
    title: 'North Bali, Munduk & Kintamani',
    subtitle: 'Batur Caldera · Crater Lakes & Jungle Waterfalls',
    tagline: 'Active volcanic caldera, highland coffee, and soaring 80-meter waterfalls',
  },
  'Sanur & Nusa Dua': {
    title: 'Sanur & Nusa Dua',
    subtitle: 'Eastern Lagoon Coast · Sunrise & Calm Waters',
    tagline: 'Colorful jukung boats, coastal bike paths, and serene swimming lagoons',
  },
  'West Bali & Tabanan': {
    title: 'West Bali & Tabanan',
    subtitle: 'Jatiluwih UNESCO Terraces · Untouched Nature',
    tagline: 'Sweeping UNESCO rice fields and tranquil rainforest temples',
  },
};

const REGION_CHAPTER_DE: Record<BaliRegion, Partial<RegionChapterMeta>> = {
  Uluwatu: {
    title: 'Uluwatu & Bukit-Halbinsel',
    subtitle: 'Semenanjung Bukit · Südliche Kalksteinklippen',
  },
  Ubud: {
    title: 'Ubud & Zentrales Hochland',
    subtitle: 'Gianyar · Subak-Terrassen & Heilige Quellen',
  },
  Canggu: {
    title: 'Canggu, Pererenan & Tanah Lot',
    subtitle: 'West-Badung · Surfen & Moderne Cafékultur',
  },
  Seminyak: {
    title: 'Seminyak & Petitenget',
    subtitle: 'Südwestküste · Design & Spitzengastronomie',
  },
  'Nusa Penida': {
    title: 'Nusa Penida & Nachbarinseln',
    subtitle: 'Klungkung-Inseln · Karstklippen & Korallenriffe',
  },
  'East Bali': {
    title: 'Ostbali: Sidemen, Amed & Karangasem',
    subtitle: 'Mount Agung · Wasserpaläste & Schnorchelbuchten',
  },
  'North & Kintamani': {
    title: 'Nordbali, Munduk & Kintamani',
    subtitle: 'Batur-Caldera · Kraterseen & Wasserfälle',
  },
  'Sanur & Nusa Dua': {
    title: 'Sanur & Nusa Dua',
    subtitle: 'Ostküste · Sonnenaufgang & Ruhige Lagunen',
  },
  'West Bali & Tabanan': {
    title: 'Westbali & Tabanan',
    subtitle: 'Jatiluwih UNESCO-Terrassen · Unberührte Natur',
  },
};

export function getLocalizedRegionChapters(lang: AppLanguage): RegionChapterMeta[] {
  if (lang === 'tr') return REGION_CHAPTERS;
  const map = lang === 'de' ? REGION_CHAPTER_DE : REGION_CHAPTER_EN;
  return REGION_CHAPTERS.map((ch) => ({
    ...ch,
    ...(map[ch.id] ?? {}),
  }));
}

export function getLocalizedEmergencyContacts(lang: AppLanguage): EmergencyContact[] {
  if (lang === 'tr') return BALI_EMERGENCY_CONTACTS;
  return BALI_EMERGENCY_CONTACTS.map((c) => {
    if (c.id === 'national-112') {
      return {
        ...c,
        name: lang === 'de' ? 'Indonesien Notrufzentrale 112' : 'Indonesia National Emergency 112',
        hours: lang === 'de' ? '24/7 (Kostenlos)' : '24/7 (Toll-free)',
      };
    }
    return c;
  });
}

export function getLocalizedEmergencyPhrases(lang: AppLanguage): EmergencyPhrase[] {
  if (lang === 'tr') return OFFLINE_EMERGENCY_PHRASES;
  const enMap: Record<string, string> = {
    'em-help': 'Please help me, this is an emergency!',
    'em-ambulance': 'Please call an ambulance immediately!',
    'em-police': 'Can you call the police?',
    'em-hospital': 'Where is the nearest international hospital?',
    'em-bali-belly': 'I have nausea and severe stomach pain.',
    'em-fever': 'I have a high fever and feel very weak.',
    'em-allergy': 'I have a severe allergy to peanuts / seafood.',
    'em-pharmacy': 'Where is the nearest pharmacy (Apotek)?',
    'em-passport': 'I lost my passport, I need a police report.',
    'em-taxi': 'Please take me to this address.',
    'em-water': 'May I have bottled mineral water? No ice.',
  };
  const deMap: Record<string, string> = {
    'em-help': 'Bitte helfen Sie mir, es ist ein Notfall!',
    'em-ambulance': 'Bitte rufen Sie sofort einen Krankenwagen!',
    'em-police': 'Können Sie bitte die Polizei rufen?',
    'em-hospital': 'Wo ist das nächste internationale Krankenhaus?',
    'em-bali-belly': 'Mir ist übel und ich habe starke Bauchschmerzen.',
    'em-fever': 'Ich habe hohes Fieber und fühle mich sehr schwach.',
    'em-allergy': 'Ich habe eine schwere Allergie gegen Erdnüsse / Meeresfrüchte.',
    'em-pharmacy': 'Wo ist die nächste Apotheke (Apotek)?',
    'em-passport': 'Ich habe meinen Reisepass verloren und brauche einen Polizeibericht.',
    'em-taxi': 'Bitte fahren Sie mich zu dieser Adresse.',
    'em-water': 'Kann ich bitte eine Flasche Mineralwasser ohne Eis bekommen?',
  };
  const map = lang === 'de' ? deMap : enMap;
  return OFFLINE_EMERGENCY_PHRASES.map((p) => ({
    ...p,
    english: map[p.id] ?? p.english,
  }));
}

export function getLocalizedSpotArchivalDetails(
  spot: BaliSpot,
  lang: AppLanguage,
): SpotArchivalDetails {
  const base = getSpotArchivalDetails(spot);
  if (lang === 'tr') return base;

  const localized = localizeSpot(spot, lang);
  const regionLabel = getRegionLabel(spot.region, lang);
  const categoryLabel = getCategoryLabel(spot.category, lang);
  const elevationStr = spot.elevationMeters ? `${spot.elevationMeters} m` : '0–650 m';

  return {
    ...base,
    history:
      lang === 'de'
        ? `${localized.name} gehört zu den prägendsten Orten der Kategorie ${categoryLabel} in ${regionLabel}. ${localized.description}`
        : `${localized.name} is one of the defining ${categoryLabel.toLowerCase()} destinations in ${regionLabel}. ${localized.description}`,
    dimensionsOrScale:
      lang === 'de'
        ? `Höhenlage ca. ${elevationStr} · Dauer ca. ${spot.durationHours} Std. · ${formatCoords(spot.lat, spot.lng, 'de')}`
        : `Approx. elevation ${elevationStr} · Stay ~${spot.durationHours} h · ${formatCoords(spot.lat, spot.lng, 'en')}`,
    highlights: [
      localized.shortDescription,
      lang === 'de'
        ? `Optimale Besuchszeit: ${localized.bestTime}`
        : `Best visit window: ${localized.bestTime}`,
      localized.etiquetteTip,
    ],
  };
}
