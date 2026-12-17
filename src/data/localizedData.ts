import type { AppLanguage } from '../i18n/types';
import { formatCoords, getCategoryLabel, getRegionLabel } from '../i18n/translations';
import type {
  BaliRegion,
  BaliSpot,
  EmergencyContact,
  EmergencyPhrase,
  RegionChapterMeta,
  SpotArchivalDetails,
  SpotCategory,
} from '../types/bali';
import { REGION_CHAPTERS } from './baliSpots';
import { getSpotArchivalDetails } from './baliSpotDetails';
import { BALI_EMERGENCY_CONTACTS, OFFLINE_EMERGENCY_PHRASES } from './emergencyData';
import { resolveSpotImage } from './spotImages';
import {
  SPOT_LOCALIZATIONS_PART1_DE,
  SPOT_LOCALIZATIONS_PART1_EN,
} from './spotLocalizationsPart1';
import type { SpotLocaleEntry } from './spotLocalizationsPart1';
import {
  SPOT_LOCALIZATIONS_PART2_DE,
  SPOT_LOCALIZATIONS_PART2_EN,
} from './spotLocalizationsPart2';

const SPOT_LOCALE_EN: Record<string, SpotLocaleEntry> = {
  ...SPOT_LOCALIZATIONS_PART1_EN,
  ...SPOT_LOCALIZATIONS_PART2_EN,
};

const SPOT_LOCALE_DE: Record<string, SpotLocaleEntry> = {
  ...SPOT_LOCALIZATIONS_PART1_DE,
  ...SPOT_LOCALIZATIONS_PART2_DE,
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

const REGION_CHAPTER_EN: Record<
  BaliRegion,
  Pick<RegionChapterMeta, 'title' | 'subtitle' | 'tagline' | 'overview' | 'transportTip' | 'bestWindow' | 'coordinatesLabel'>
> = {
  Uluwatu: {
    title: 'Uluwatu & Bukit Peninsula',
    subtitle: 'Semenanjung Bukit · Southern Limestone Cliffs',
    tagline: '70-meter ocean cliffs, world-class reef breaks, sea-cave coves, and lantern-lit sunsets',
    overview:
      'On Bali’s dramatic southern peninsula, flat beaches give way to sheer white limestone cliffs, stair-accessed hidden coves, legendary left-hand surf reefs, and cliff-edge sacred temples.',
    transportTip:
      'Scooter or private driver recommended. Main junctions back up between 16:00 and 19:00 before sunset—leave early for Kecak or cliff clubs.',
    bestWindow: 'Dry-season surf (Apr–Oct) · Sunset 17:45–18:30',
    coordinatesLabel: '8.829°S, 115.085°E',
  },
  Ubud: {
    title: 'Ubud & Central Highlands',
    subtitle: 'Gianyar & Bangli · Sacred Forests & Subak Valleys',
    tagline: 'Misty emerald rice terraces, canyon waterfalls, holy purification springs, and timber cafes',
    overview:
      'Bali’s spiritual and artistic heart rests between lush river gorges and terraced hillsides. Two lanes off the main streets reveal tranquil Subak footpaths, family warungs, and centuries-old shrines.',
    transportTip:
      'Start waterfall and rice terrace excursions before 07:30 to beat central Ubud traffic and catch golden morning mist.',
    bestWindow: '06:30–10:30 for morning light & mist',
    coordinatesLabel: '8.507°S, 115.262°E',
  },
  Canggu: {
    title: 'Canggu, Pererenan & West Coast',
    subtitle: 'Badung Barat & Tabanan · Black-Sand Surf & Local Warungs',
    tagline: 'Longboard rollers, bamboo craft markets, volcanic sea temple, and honest neighborhood kitchens',
    overview:
      'Stretching north from Batu Bolong through calmer Pererenan toward Tabanan’s volcanic sea temple, the west coast blends vibrant surf culture with artisan bazaars and authentic warungs.',
    transportTip:
      'Use the quieter Pererenan backroads when heading north to Tanah Lot to bypass Jalan Pantai Batu Bolong congestion.',
    bestWindow: '07:00–10:00 surf · 17:00–18:45 sunset',
    coordinatesLabel: '8.659°S, 115.130°E',
  },
  Seminyak: {
    title: 'Seminyak & Petitenget',
    subtitle: 'Pantai Seminyak · Coastal Architecture & Gastronomy Spine',
    tagline: 'Wide sunset sands, contemporary Indonesian design, ancient sea shrine, and leafy backstreets',
    overview:
      'A walkable stretch of golden sunset beach bringing together landmark Indonesian architecture, revered coastal temples, acclaimed fine dining, and tucked-away local wartegs.',
    transportTip:
      'Walking along the sand from Double Six to Petitenget is effortless; for short inland hops, Gojek or Grab scooter taxis beat car traffic.',
    bestWindow: '15:30–21:00 beach walk & dinner',
    coordinatesLabel: '8.680°S, 115.150°E',
  },
  'Nusa Penida': {
    title: 'Nusa Penida, Lembongan & Ceningan',
    subtitle: 'Klungkung Islands · Sheer Karst Cliffs, Cave Temples & Turquoise Bays',
    tagline: 'Towering coastal headlands, rock-carved stairs, manta ray reefs, and Yellow Bridge lagoons',
    overview:
      'Just 45 minutes by fast boat from Sanur Harbor, the Nusa island trio delivers raw, untamed coastal beauty—from Kelingking’s cliffs and Goa Giri Putri cave temple to Lembongan’s serene mangroves.',
    transportTip:
      'Island roads are steep and narrow; unless you are a highly experienced rider, hiring a local island driver is much safer and more relaxed.',
    bestWindow: '2 days / 1 night · Early 07:00 start',
    coordinatesLabel: '8.751°S, 115.474°E',
  },
  'East Bali': {
    title: 'East Bali: Sidemen, Besakih & Amed',
    subtitle: 'Karangasem · Volcanic Coast & Quiet Mountain Valleys',
    tagline: 'Rice valleys under Mount Agung, Besakih Mother Temple, royal water palaces, and shore-entry reefs',
    overview:
      'Far from southern traffic, East Bali moves at a peaceful rhythm: emerald terraces framing Mount Agung in Sidemen, Bali’s holiest mountain temples, and calm black-sand snorkel reefs in Amed.',
    transportTip:
      'Plan a scenic east loop via Sidemen, Tirta Gangga, and Amed with at least one overnight stay for sunrise volcano clarity.',
    bestWindow: '06:30–11:00 clear volcano skies & calm reefs',
    coordinatesLabel: '8.438°S, 115.560°E',
  },
  'North & Kintamani': {
    title: 'North Bali, Munduk & Kintamani',
    subtitle: 'Buleleng & Bangli · Crater Lakes, Cloud Coffee & Giant Waterfalls',
    tagline: 'Volcanic calderas, highland coffee roasters, Sekumpul’s 80-meter cascades, and calm Bali Sea dawns',
    overview:
      'Rise into cool mountain air above 1,200 meters where volcanic lakes, misty clove forests, thunderous jungle waterfalls, and glass-terraced caldera cafes overlook active Mount Batur.',
    transportTip:
      'Pack a light jacket for highland mornings and allow extra driving time on winding mountain switchbacks.',
    bestWindow: '06:00–11:00 before highland mist gathers',
    coordinatesLabel: '8.250°S, 115.160°E',
  },
  'Sanur & Nusa Dua': {
    title: 'Sanur & Nusa Dua',
    subtitle: 'Southeast Coast · Sunrise Boardwalks, Heritage & Reef Lagoons',
    tagline: '7 km beachfront cycling promenade, Bali’s oldest 914 CE stone pillar, legendary fish soup, and calm bays',
    overview:
      'Bali’s relaxed southeastern coastline offers reef-protected turquoise lagoons, historic 1930s artist villas, traditional jukung fishing boats, and effortless ferry access to the Nusa islands.',
    transportTip:
      'Sanur is Bali’s most walkable and bicycle-friendly coastal town; use the Bali Mandara toll bridge for quick transfers to Nusa Dua.',
    bestWindow: '05:45–10:30 sunrise & calm lagoon tides',
    coordinatesLabel: '8.705°S, 115.262°E',
  },
  'West Bali & Tabanan': {
    title: 'West Bali, Jatiluwih & Menjangan',
    subtitle: 'Tabanan & Jembrana · UNESCO Terraces, Rainforest Temples & Coral Walls',
    tagline: '600-hectare UNESCO rice terraces, untouched national park coral walls, and Bali’s longest left surf point',
    overview:
      'Discover Bali’s quiet western frontier: sweeping Batukaru rice terraces, sacred forest sanctuaries, community-restored Biorock coral reefs in Pemuteran, and wild deer on Menjangan Island.',
    transportTip:
      'West Bali rewards unhurried road trips—stop at Taman Ayun and Jatiluwih on the scenic drive north toward Pemuteran and Menjangan.',
    bestWindow: '07:00–12:00 mountain clarity & calm diving',
    coordinatesLabel: '8.368°S, 115.130°E',
  },
};

const REGION_CHAPTER_DE: Record<
  BaliRegion,
  Pick<RegionChapterMeta, 'title' | 'subtitle' | 'tagline' | 'overview' | 'transportTip' | 'bestWindow' | 'coordinatesLabel'>
> = {
  Uluwatu: {
    title: 'Uluwatu & Bukit-Halbinsel',
    subtitle: 'Semenanjung Bukit · Südliche Kalksteinklippen',
    tagline: '70-Meter-Klippen, Weltklasse-Riffwellen, Höhlenbuchten und Sonnenuntergänge im Laternenlicht',
    overview:
      'Auf Balis dramatischer Südhalbinsel weichen flache Strände steilen weißen Kalksteinklippen, über Treppen erreichbaren Buchten, legendären Surfriffen und heiligen Klippentempeln.',
    transportTip:
      'Roller oder Privatfahrer empfohlen. Zwischen 16:00 und 19:00 staut es sich an den Hauptkreuzungen – für Kecak oder Beach Clubs früh aufbrechen.',
    bestWindow: 'Trockenzeit-Surf (Apr–Okt) · Sunset 17:45–18:30',
    coordinatesLabel: '8.829°S, 115.085°O',
  },
  Ubud: {
    title: 'Ubud & Zentrales Hochland',
    subtitle: 'Gianyar & Bangli · Heilige Wälder & Subak-Täler',
    tagline: 'Neblige Reisterrassen, Dschungel-Wasserfälle, heilige Quelltempel und Holzcafés',
    overview:
      'Balis spirituelles und künstlerisches Herz liegt zwischen grünen Flussschluchten und Terrassenhängen. Schon zwei Gassen abseits warten ruhige Subak-Pfade, Familien-Warungs und uralte Schreine.',
    transportTip:
      'Ausflüge zu Wasserfällen und Reisterrassen vor 07:30 starten, um den Stadtverkehr zu umgehen und den Morgennebel zu erleben.',
    bestWindow: '06:30–10:30 für Morgenlicht & Nebel',
    coordinatesLabel: '8.507°S, 115.262°O',
  },
  Canggu: {
    title: 'Canggu, Pererenan & Westküste',
    subtitle: 'Badung Barat & Tabanan · Vulkansand-Surf & Lokale Warungs',
    tagline: 'Sanfte Longboard-Wellen, Bambusmärkte, Vulkan-Meerestempel und ehrliche Nachbarschaftsküche',
    overview:
      'Von Batu Bolong nordwärts über das ruhigere Pererenan bis zum Meerestempel Tanah Lot vereint die Westküste entspannte Surfkultur mit Kunsthandwerk und authentischen Warungs.',
    transportTip:
      'Auf dem Weg Richtung Tanah Lot die ruhigeren Nebenstraßen durch Pererenan nutzen, um den Verkehr auf der Batu Bolong zu umgehen.',
    bestWindow: '07:00–10:00 Surf · 17:00–18:45 Sunset',
    coordinatesLabel: '8.659°S, 115.130°O',
  },
  Seminyak: {
    title: 'Seminyak & Petitenget',
    subtitle: 'Pantai Seminyak · Küstenarchitektur & Gastronomie-Meile',
    tagline: 'Weite Sonnenuntergangsstrände, modernes indonesisches Design, alter Küstentempel und grüne Gassen',
    overview:
      'Ein wunderbar begehbarer goldener Strandabschnitt, der zeitgenössische balinesische Architektur, verehrte Meerestempel, Spitzenrestaurants und versteckte lokale Wartegs verbindet.',
    transportTip:
      'Am Strand entlang lässt es sich entspannt von Double Six bis Petitenget spazieren; für kurze Strecken im Landesinneren sind Gojek/Grab ideal.',
    bestWindow: '15:30–21:00 Strandspaziergang & Dinner',
    coordinatesLabel: '8.680°S, 115.150°O',
  },
  'Nusa Penida': {
    title: 'Nusa Penida, Lembongan & Ceningan',
    subtitle: 'Klungkung-Inseln · Steile Karstklippen, Höhlentempel & Türkise Buchten',
    tagline: 'Gewaltige Landzungen, Felstreppen, Mantarochen-Riffe und die Lagunen der Gelben Brücke',
    overview:
      'Nur 45 Minuten per Schnellboot ab Sanur erwartet dich wilde Inselnatur: die Karstklippen von Kelingking, der unterirdische Höhlentempel Goa Giri Putri und Lembongans stille Mangroven.',
    transportTip:
      'Die Inselstraßen sind steil und eng – ohne viel Rollererfahrung ist ein lokaler Inselfahrer deutlich entspannter und sicherer.',
    bestWindow: '2 Tage / 1 Nacht · Start ab 07:00',
    coordinatesLabel: '8.751°S, 115.474°O',
  },
  'East Bali': {
    title: 'Ost-Bali: Sidemen, Besakih & Amed',
    subtitle: 'Karangasem · Vulkanküste & Stille Bergtäler',
    tagline: 'Reistäler am Mount Agung, Muttertempel Besakih, königliche Wasserpaläste und Hausriffe',
    overview:
      'Fernab vom Verkehr im Süden fließt Ost-Bali in sanftem Rhythmus: smaragdgrüne Terrassen vor dem Mount Agung in Sidemen, heilige Bergtempel und ruhige Korallenriffe vor Amed.',
    transportTip:
      'Mindestens eine Übernachtung in Sidemen oder Amed einplanen, um frühmorgens freie Sicht auf den Mount Agung zu genießen.',
    bestWindow: '06:30–11:00 klare Vulkansicht & ruhige Riffe',
    coordinatesLabel: '8.438°S, 115.560°O',
  },
  'North & Kintamani': {
    title: 'Nord-Bali, Munduk & Kintamani',
    subtitle: 'Buleleng & Bangli · Kraterseen, Wolkenkaffee & Riesenwasserfälle',
    tagline: 'Vulkankalderen, Hochland-Kaffeeröstereien, 80-Meter-Kaskaden bei Sekumpul und ruhige Morgen an der Balisee',
    overview:
      'Über 1.200 Meter Höhe warten kühle Bergluft, heilige Kraterseen, duftende Nelkenwälder, mächtige Dschungel-Wasserfälle und Panoramacafés direkt gegenüber dem Vulkan Batur.',
    transportTip:
      'Für kühle Bergmorgen eine leichte Jacke einpacken und für die kurvenreichen Passstraßen ausreichend Zeit einplanen.',
    bestWindow: '06:00–11:00 vor dem Nachmittagsnebel',
    coordinatesLabel: '8.250°S, 115.160°O',
  },
  'Sanur & Nusa Dua': {
    title: 'Sanur & Nusa Dua',
    subtitle: 'Südostküste · Sonnenaufgangspromenade, Geschichte & Lagunen',
    tagline: '7 km lange Strand- und Radpromenade, Balis älteste Inschrift (914 n. Chr.), legendäre Fischsuppe und ruhige Buchten',
    overview:
      'Balis gelassene Südostküste bietet riffgeschützte türkise Lagunen, Künstlervillen der 1930er Jahre, bunte Jukung-Fischerboote und schnelle Bootsverbindungen zu den Nusa-Inseln.',
    transportTip:
      'Sanur lässt sich perfekt zu Fuß oder mit dem Fahrrad erkunden; über die Bali-Mandara-Brücke geht es rasch nach Nusa Dua.',
    bestWindow: '05:45–10:30 Sonnenaufgang & ruhige Lagune',
    coordinatesLabel: '8.705°S, 115.262°O',
  },
  'West Bali & Tabanan': {
    title: 'West-Bali, Jatiluwih & Menjangan',
    subtitle: 'Tabanan & Jembrana · UNESCO-Terrassen, Urwaldtempel & Korallenwände',
    tagline: '600 Hektar UNESCO-Reisterrassen, unberührte Nationalpark-Steilwände und Balis längste Linkswelle',
    overview:
      'Entdecke Balis stillen Westen: weite Reisterrassen am Mount Batukaru, mystische Waldtempel, das Biorock-Korallenriff in Pemuteran und wilde Hirsche auf der Insel Menjangan.',
    transportTip:
      'Perfekt für einen entspannten Roadtrip – verbinde Taman Ayun und Jatiluwih auf dem Weg Richtung Pemuteran und Menjangan.',
    bestWindow: '07:00–12:00 klare Berge & ruhiges Schnorcheln',
    coordinatesLabel: '8.368°S, 115.130°O',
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

const EMERGENCY_CONTACTS_EN: Record<
  string,
  Pick<EmergencyContact, 'name' | 'region' | 'hours' | 'description'>
> = {
  'national-112': {
    name: 'Indonesia National Emergency Line',
    region: 'All of Bali & Indonesia',
    hours: '24/7 Toll-Free',
    description: 'Single unified emergency dispatch for ambulance, police, fire, and rescue. Works even with minimal signal.',
  },
  'ambulance-118': {
    name: 'Ambulance & Emergency Medical',
    region: 'All of Bali',
    hours: '24/7',
    description: 'Public Safety Center emergency medical response and ambulance dispatch line.',
  },
  'police-110': {
    name: 'Police Emergency Line',
    region: 'All of Bali',
    hours: '24/7',
    description: 'General police assistance for traffic accidents, theft, or urgent safety incidents.',
  },
  'tourist-police': {
    name: 'Bali Tourist Police (Polda Bali)',
    region: 'Denpasar & Island-Wide',
    hours: '24/7 English Support',
    description: 'Dedicated unit for lost passports, official police reports for travel insurance, and visitor assistance.',
  },
  'basarnas-115': {
    name: 'Search & Rescue (BASARNAS Bali)',
    region: 'Coast, Ocean & Mountains',
    hours: '24/7',
    description: 'Emergency marine rescue, boat incidents, cliff evacuations, and volcano/hiking emergencies.',
  },
  'fire-113': {
    name: 'Fire Department',
    region: 'All of Bali',
    hours: '24/7',
    description: 'Emergency fire response and hazardous incident rescue team.',
  },
  'bimc-kuta': {
    name: 'BIMC Hospital Kuta',
    region: 'Kuta / Seminyak / Canggu',
    hours: '24/7 International ER',
    description: 'International emergency center with English-speaking doctors and direct travel insurance coordination.',
  },
  'bimc-nusa-dua': {
    name: 'BIMC Siloam Nusa Dua',
    region: 'Nusa Dua / Uluwatu / Bukit',
    hours: '24/7 International ER',
    description: 'Nearest international hospital serving Uluwatu, Jimbaran, and the southern Bukit Peninsula.',
  },
  'siloam-denpasar': {
    name: 'Siloam Hospital Denpasar',
    region: 'Kuta / Sunset Road / Seminyak',
    hours: '24/7 Trauma & ER',
    description: 'Full-service hospital on Sunset Road with trauma unit, imaging diagnostics, and ambulance fleet.',
  },
  'kenak-medika-ubud': {
    name: 'Kenak Medika Hospital Ubud',
    region: 'Ubud & Central Highlands',
    hours: '24/7 ER & Clinic',
    description: 'Modern hospital serving Ubud and Gianyar with 24/7 emergency care, rabies, and tetanus vaccinations.',
  },
  'prof-ngoerah-sanglah': {
    name: 'Prof. Ngoerah (Sanglah) Hospital',
    region: 'Denpasar',
    hours: '24/7 Referral Hospital',
    description: 'Bali’s main public referral hospital featuring a hyperbaric dive chamber and specialist trauma care.',
  },
};

const EMERGENCY_CONTACTS_DE: Record<
  string,
  Pick<EmergencyContact, 'name' | 'region' | 'hours' | 'description'>
> = {
  'national-112': {
    name: 'Indonesischer Nationaler Notruf',
    region: 'Ganz Bali & Indonesien',
    hours: '24/7 Kostenfrei',
    description: 'Einheitlicher Notruf für Krankenwagen, Polizei, Feuerwehr und Rettung. Funktioniert auch bei schwachem Netz.',
  },
  'ambulance-118': {
    name: 'Krankenwagen & Rettungsdienst',
    region: 'Ganz Bali',
    hours: '24/7',
    description: 'Medizinischer Notdienst und Krankenwagen-Leitstelle (PSC).',
  },
  'police-110': {
    name: 'Polizei-Notruf',
    region: 'Ganz Bali',
    hours: '24/7',
    description: 'Allgemeine Polizeihilfe bei Verkehrsunfällen, Diebstahl oder Sicherheitsnotfällen.',
  },
  'tourist-police': {
    name: 'Bali Touristenpolizei (Polda Bali)',
    region: 'Denpasar & Inselweit',
    hours: '24/7 Englischsprachig',
    description: 'Spezialeinheit für verlorene Pässe, Polizeiberichte für Reiseversicherungen und Besuchersicherheit.',
  },
  'basarnas-115': {
    name: 'Such- & Rettungsdienst (BASARNAS Bali)',
    region: 'Küste, Meer & Berge',
    hours: '24/7',
    description: 'Seenotrettung, Bootsunfälle, Klippenbergung und Berg-/Vulkannotfälle.',
  },
  'fire-113': {
    name: 'Feuerwehr',
    region: 'Ganz Bali',
    hours: '24/7',
    description: 'Brandbekämpfung und technische Gefahrenabwehr.',
  },
  'bimc-kuta': {
    name: 'BIMC Krankenhaus Kuta',
    region: 'Kuta / Seminyak / Canggu',
    hours: '24/7 Internationale Notaufnahme',
    description: 'Internationale Notfallklinik mit englischsprachigen Ärzten und direkter Reiseversicherungs-Abwicklung.',
  },
  'bimc-nusa-dua': {
    name: 'BIMC Siloam Nusa Dua',
    region: 'Nusa Dua / Uluwatu / Bukit',
    hours: '24/7 Internationale Notaufnahme',
    description: 'Nächstgelegenes internationales Krankenhaus für Uluwatu, Jimbaran und die Bukit-Halbinsel.',
  },
  'siloam-denpasar': {
    name: 'Siloam Krankenhaus Denpasar',
    region: 'Kuta / Sunset Road / Seminyak',
    hours: '24/7 Trauma & Notaufnahme',
    description: 'Voll ausgestattetes Krankenhaus an der Sunset Road mit Traumazentrum, Bildgebung und Rettungswagen.',
  },
  'kenak-medika-ubud': {
    name: 'Kenak Medika Krankenhaus Ubud',
    region: 'Ubud & Zentrales Hochland',
    hours: '24/7 Notaufnahme & Klinik',
    description: 'Moderne Klinik für Ubud und Gianyar mit 24/7-Notfallversorgung sowie Tollwut- und Tetanus-Impfungen.',
  },
  'prof-ngoerah-sanglah': {
    name: 'Prof. Ngoerah (Sanglah) Krankenhaus',
    region: 'Denpasar',
    hours: '24/7 Zentralklinik',
    description: 'Balis größtes staatliches Überweisungskrankenhaus mit Tauchdruckkammer und spezialisierter Traumaversorgung.',
  },
};

export function getLocalizedEmergencyContacts(lang: AppLanguage): EmergencyContact[] {
  if (lang === 'tr') return BALI_EMERGENCY_CONTACTS;
  const map = lang === 'de' ? EMERGENCY_CONTACTS_DE : EMERGENCY_CONTACTS_EN;
  return BALI_EMERGENCY_CONTACTS.map((c) => ({
    ...c,
    ...(map[c.id] ?? {}),
  }));
}

const EMERGENCY_PHRASES_EN: Record<string, { text: string; note?: string }> = {
  'em-help': {
    text: 'Help! This is an emergency.',
    note: 'Shout "Tolong!" loudly to draw immediate attention.',
  },
  'em-ambulance': { text: 'Please call an ambulance right now!' },
  'em-hospital': { text: 'Please take me to the nearest hospital.' },
  'em-accident': { text: 'There has been a motorbike accident.' },
  'em-fire': { text: 'Fire! Please evacuate immediately.' },
  'em-english': { text: 'Is there anyone here who speaks English?' },
  'med-doctor': { text: 'I need a doctor.' },
  'med-breathing': { text: 'I am having trouble breathing.' },
  'med-chest': { text: 'I have severe chest pain.' },
  'med-stomach': {
    text: 'I have severe stomach pain, nausea, and diarrhea (Bali belly).',
    note: 'Ask any pharmacy (Apotek) for electrolyte packets ("Oralit").',
  },
  'med-fever': { text: 'I have a high fever and chills.' },
  'med-bite': {
    text: 'I was bitten by a monkey / dog. I need a rabies check.',
    note: 'Wash immediately with soap and running water for 15 minutes and go straight to an ER.',
  },
  'med-bleeding': { text: 'I am injured and bleeding here.' },
  'med-dizzy': { text: 'I feel dizzy and dehydrated.' },
  'all-pharmacy': { text: 'Where is the nearest 24-hour pharmacy?' },
  'all-severe': { text: 'I have a severe allergy to peanuts / seafood / penicillin.' },
  'all-no-peanuts': { text: 'No peanuts or peanut sauce please, I have a severe allergy.' },
  'all-antiseptic': { text: 'I need antiseptic, bandages, and pain relief.' },
  'all-electrolytes': {
    text: 'Do you have Oralit (electrolytes) or activated charcoal (Norit)?',
    note: 'Oralit and Norit are stocked at all Bali pharmacies (Kimia Farma / Guardian).',
  },
  'all-insurance': { text: 'I have travel health insurance. May I have an official receipt?' },
  'pol-call': { text: 'Please call the police.' },
  'pol-passport': { text: 'I lost my passport and need an official police report.' },
  'pol-stolen': { text: 'My bag / phone was stolen.' },
  'pol-embassy': { text: 'I need to contact my country’s embassy / consulate.' },
  'day-thanks': { text: 'Thank you very much.' },
  'day-excuse': { text: 'Excuse me / Sorry to bother you.' },
  'day-stop': { text: 'Please stop right here.' },
  'day-lost': { text: 'I am lost. Could you help me find this address?' },
  'day-price': { text: 'How much is this? Could you offer a small discount?' },
  'day-spicy': { text: 'Not spicy, please.' },
};

const EMERGENCY_PHRASES_DE: Record<string, { text: string; note?: string }> = {
  'em-help': {
    text: 'Hilfe! Dies ist ein Notfall.',
    note: 'Rufe laut „Tolong!“, um sofort Aufmerksamkeit zu bekommen.',
  },
  'em-ambulance': { text: 'Bitte rufen Sie sofort einen Krankenwagen!' },
  'em-hospital': { text: 'Bitte bringen Sie mich ins nächste Krankenhaus.' },
  'em-accident': { text: 'Es gab einen Roller- bzw. Motorradunfall.' },
  'em-fire': { text: 'Feuer! Bitte sofort hinausgehen.' },
  'em-english': { text: 'Spricht hier jemand Englisch?' },
  'med-doctor': { text: 'Ich brauche einen Arzt.' },
  'med-breathing': { text: 'Ich bekomme schlecht Luft / habe Atemnot.' },
  'med-chest': { text: 'Ich habe starke Schmerzen in der Brust.' },
  'med-stomach': {
    text: 'Ich habe starke Bauchschmerzen, Übelkeit und Durchfall (Bali Belly).',
    note: 'In jeder Apotheke (Apotek) nach Elektrolytpulver („Oralit“) fragen.',
  },
  'med-fever': { text: 'Ich habe hohes Fieber und Schüttelfrost.' },
  'med-bite': {
    text: 'Ich wurde von einem Affen / Hund gebissen. Ich brauche eine Tollwut-Abklärung.',
    note: 'Sofort 15 Minuten mit viel Seife und fließendem Wasser auswaschen und direkt in die Notaufnahme fahren.',
  },
  'med-bleeding': { text: 'Ich bin verletzt und blute hier.' },
  'med-dizzy': { text: 'Mir ist schwindelig und ich bin dehydriert.' },
  'all-pharmacy': { text: 'Wo ist die nächste 24-Stunden-Apotheke?' },
  'all-severe': { text: 'Ich habe eine schwere Allergie gegen Erdnüsse / Meeresfrüchte / Penicillin.' },
  'all-no-peanuts': { text: 'Bitte keine Erdnüsse oder Erdnusssoße, ich habe eine schwere Allergie.' },
  'all-antiseptic': { text: 'Ich brauche Desinfektionsmittel, Verbandszeug und Schmerzmittel.' },
  'all-electrolytes': {
    text: 'Haben Sie Oralit (Elektrolyte) oder Aktivkohle (Norit)?',
    note: 'Oralit und Norit gibt es in allen Apotheken auf Bali (Kimia Farma / Guardian).',
  },
  'all-insurance': { text: 'Ich habe eine Reisekrankenversicherung. Bekomme ich eine offizielle Quittung?' },
  'pol-call': { text: 'Bitte rufen Sie die Polizei.' },
  'pol-passport': { text: 'Ich habe meinen Reisepass verloren und brauche einen Polizeibericht.' },
  'pol-stolen': { text: 'Meine Tasche / mein Handy wurde gestohlen.' },
  'pol-embassy': { text: 'Ich muss die Botschaft / das Konsulat meines Landes kontaktieren.' },
  'day-thanks': { text: 'Vielen herzlichen Dank.' },
  'day-excuse': { text: 'Entschuldigung / Verzeihung für die Störung.' },
  'day-stop': { text: 'Bitte halten Sie genau hier an.' },
  'day-lost': { text: 'Ich habe mich verlaufen. Können Sie mir helfen, diese Adresse zu finden?' },
  'day-price': { text: 'Wie viel kostet das? Ist ein kleiner Nachlass möglich?' },
  'day-spicy': { text: 'Bitte nicht scharf.' },
};

export function getLocalizedEmergencyPhrases(lang: AppLanguage): EmergencyPhrase[] {
  if (lang === 'tr') return OFFLINE_EMERGENCY_PHRASES;
  const map = lang === 'de' ? EMERGENCY_PHRASES_DE : EMERGENCY_PHRASES_EN;
  return OFFLINE_EMERGENCY_PHRASES.map((phrase) => {
    const entry = map[phrase.id];
    if (!entry) return phrase;
    return {
      ...phrase,
      english: entry.text,
      note: entry.note ?? undefined,
    };
  });
}

// Rich iconic monument archival overrides in EN and DE
const ICONIC_ARCHIVAL_EN: Record<string, Partial<SpotArchivalDetails>> = {
  'uluwatu-temple': {
    history:
      'First founded in the 11th century by Javanese sage Mpu Kuturan, Pura Luhur Uluwatu received its sacred Padmasana shrine in the 16th century from reformist priest Dang Hyang Nirartha. It serves as the southwestern guardian among Bali’s six supreme directional temples (Sad Kahyangan).',
    eraOrBuilt: '11th century (expanded 16th century)',
    physicalSummary:
      'Crowning the sharp edge of a sheer 70-meter white coral-limestone promontory directly above Indian Ocean swells, flanked by scenic cliff-edge stone walkways.',
    dimensionsOrScale: '70 m vertical cliff drop · ~450 m coastal rampart trail',
    architectureOrGeology:
      'Miocene marine coral limestone blocks carved into winged Candi Bentar split gates and guardian Ganesha statues.',
    admissionFee: '50,000 IDR temple entry · Kecak dance ~150,000 IDR',
    openingHours: '07:00 – 19:00 (Kecak fire dance at 18:00)',
    dressCode: 'Sarong and waist sash mandatory (provided free at gate)',
    highlights: [
      'Dramatic sunset silhouette atop a sheer 70-meter ocean cliff',
      'Open-air cliffside amphitheater hosting a 70-performer Kecak fire dance',
      'Panoramic north and south coastal rampart paths along the karst rim',
    ],
  },
  'tirta-empul': {
    history:
      'Founded in 926 CE during the Warmadewa Dynasty around a bubbling natural volcanic spring. According to Balinese lore, the god Indra pierced the earth with his staff to create Amerta—the sacred water of immortality—to revive his poisoned army.',
    eraOrBuilt: '926 CE (Warmadewa Dynasty)',
    physicalSummary:
      'Classic three-courtyard temple layout (Jaba, Jaba Tengah, Jeroan) centered on a sand-bottom boiling spring and 30 carved stone purification spouts.',
    dimensionsOrScale: '540 m elevation · 2 main purification pools · 30 stone water spouts',
    architectureOrGeology:
      'Natural volcanic artesian spring, moss-carved padas volcanic tuff spouts, overlooked by the 1954 Tampaksiring Presidential Palace on the hilltop.',
    admissionFee: '50,000 IDR (Melukat green sarong + locker ~25,000 IDR)',
    openingHours: '08:00 – 18:00',
    dressCode: 'Sarong mandatory at entry; rental green ceremonial sarong required in pools',
    highlights: [
      'Crystal-clear volcanic spring bubbling continuously for over 1,100 years',
      'Traditional Melukat water cleansing ritual across 30 carved spouts',
      'Tranquil inner koi courtyard and classic carved Balinese temple pavilions',
    ],
  },
  'tanah-lot-temple': {
    history:
      'Established in the 16th century after revered sage Dang Hyang Nirartha meditated overnight on this coastal rock outcrop and asked local fishermen to build a shrine honoring sea god Baruna.',
    eraOrBuilt: '16th century',
    physicalSummary:
      'Dark volcanic basalt sea stack rising 50 meters offshore; completely surrounded by ocean surf at high tide and reachable on foot at low tide.',
    dimensionsOrScale: '12–15 m rock height · 20 m natural sea cave at base',
    architectureOrGeology:
      'Eroded dark coastal basalt rock partially stabilized in the 1980s, remarkably concealing a sacred freshwater spring right beside salty ocean waves.',
    admissionFee: '75,000 IDR',
    openingHours: '07:00 – 19:00',
    dressCode: 'Casual beachwear (water-friendly sandals recommended at low tide)',
    highlights: [
      'Freshwater holy spring blessing beneath the ocean cliff at low tide',
      'Views north toward the natural Batu Bolong rock arch temple',
      'Bali’s most iconic sunset silhouette over the Indian Ocean',
    ],
  },
  'besakih-mother-temple': {
    history:
      'Revered as Bali’s Mother Temple for over a millennium, Pura Agung Besakih unites 23 distinct terraced sanctuaries climbing the sacred southern slope of 3,031-meter Mount Agung—miraculously spared by lava flows during the 1963 eruption.',
    eraOrBuilt: '8th–10th century origins (expanded through Gelgel era)',
    physicalSummary:
      'Monumental axial stone staircase ascending six grand terraced levels toward multi-tiered black sugar-palm Meru pagodas.',
    dimensionsOrScale: '1,000 m elevation · 23 temples · 86 individual shrines',
    architectureOrGeology:
      'Carved black volcanic andesite stonework and towering ijuk (sugar-palm fiber) Meru roofs aligned directly toward Mount Agung’s crater.',
    admissionFee: '150,000 IDR (includes shuttle, sarong, and official local guide)',
    openingHours: '08:00 – 18:00',
    dressCode: 'Sarong and covered shoulders mandatory',
    highlights: [
      'Six-level monumental stairway leading to Pura Penataran Agung',
      'Soaring 11-tier black Meru shrines framed by Mount Agung',
      'Panoramic highland views across eastern Bali valleys',
    ],
  },
  'jatiluwih-rice-terraces': {
    history:
      'Inscribed on the UNESCO World Heritage List in 2012, Jatiluwih preserves Bali’s cooperative 9th-century Subak irrigation system guided by the Tri Hita Karana philosophy of harmony between spirit, people, and nature.',
    eraOrBuilt: '9th-century Subak heritage · UNESCO 2012',
    physicalSummary:
      'Over 600 hectares of sweeping amphitheater-like irrigated rice terraces following the natural contours of Mount Batukaru.',
    dimensionsOrScale: '700 m elevation · 600+ hectares · 5 marked walking trails (1.5–5.5 km)',
    architectureOrGeology:
      'Mineral-rich volcanic clay soils irrigated solely by gravity-fed mountain channels, bamboo sluices, and neighborhood water temples.',
    admissionFee: '50,000 IDR',
    openingHours: '07:00 – 18:00',
    dressCode: 'Comfortable walking shoes and sun hat',
    highlights: [
      'Over 600 hectares of tranquil UNESCO-protected Subak paddies',
      'Heirloom organic Bali red rice (Beras Merah) grown nowhere else at this scale',
      'Quiet well-marked footpath loops and e-bike trails far from southern crowds',
    ],
  },
  'kelingking-beach': {
    history:
      'Known locally as "Karang Dawa" (Long Cliff), Kelingking ("pinky finger" in Indonesian) became one of the world’s most photographed coastal cliffs after aerial views revealed its striking coastal dinosaur-spine outline.',
    eraOrBuilt: 'Natural Miocene karst formation',
    physicalSummary:
      'Narrow green limestone ridge jutting into deep sapphire ocean, dropping 185 vertical meters via steep bamboo-railed stairs to untouched white sand.',
    dimensionsOrScale: '185 m cliff height · ~450 steep steps (45-min descent)',
    architectureOrGeology:
      'Hard marine limestone karst blocks meeting deep Lombok Strait upwellings frequented by oceanic manta rays.',
    admissionFee: '10,000 IDR regional entry + small parking fee',
    openingHours: 'Open all day (climb back up before sunset)',
    dressCode: 'Closed sneakers essential if hiking down to the beach',
    highlights: [
      'World-famous T-Rex-shaped karst cliff headland panorama',
      'Frequent surface sightings of gliding manta rays from the ridge',
      'Powdery white beach framed by dramatic turquoise surf below',
    ],
  },
};

const ICONIC_ARCHIVAL_DE: Record<string, Partial<SpotArchivalDetails>> = {
  'uluwatu-temple': {
    history:
      'Im 11. Jahrhundert vom javanischen Weisen Mpu Kuturan gegründet, erhielt Pura Luhur Uluwatu im 16. Jahrhundert seinen heiligen Padmasana-Schrein durch den Reformpriester Dang Hyang Nirartha. Er ist der südwestliche Schutztempel unter Balis sechs heiligen Richtungstempeln (Sad Kahyangan).',
    eraOrBuilt: '11. Jahrhundert (16. Jh. erweitert)',
    physicalSummary:
      'Thront direkt an der Kante einer senkrechten, 70 Meter hohen weißen Korallenkalk-Klippe über dem Indischen Ozean mit panoramischen Klippenwegen.',
    dimensionsOrScale: '70 m vertikale Klippenhöhe · ca. 450 m Küstenpfad',
    architectureOrGeology:
      'Miozäne Korallenkalkblöcke mit geflügelten Candi-Bentar-Toren und kunstvollen Ganesha-Wächterfiguren.',
    admissionFee: '50.000 IDR Tempel-Eintritt · Kecak-Tanz ca. 150.000 IDR',
    openingHours: '07:00 – 19:00 (Kecak-Feuertanz um 18:00)',
    dressCode: 'Sarong und Schärpe Pflicht (kostenlos am Eingang)',
    highlights: [
      'Dramatische Sonnenuntergangs-Silhouette auf 70 m hoher Klippe',
      'Freiluft-Amphitheater mit 70-köpfigem Kecak-Feuertanzchor',
      'Aussichtsreiche Nord- und Süd-Klippenwege entlang der Küste',
    ],
  },
  'tirta-empul': {
    history:
      '926 n. Chr. unter der Warmadewa-Dynastie rund um eine natürliche vulkanische Quelle erbaut. Der Legende nach schlug der Gott Indra seinen Stab in die Erde, sodass das heilige Unsterblichkeitswasser (Amerta) entsprang.',
    eraOrBuilt: '926 n. Chr. (Warmadewa-Dynastie)',
    physicalSummary:
      'Klassische Drei-Hof-Tempelanlage (Jaba, Jaba Tengah, Jeroan) mit sandigem Quellbecken und 30 geschnitzten Reinigungsbrunnen.',
    dimensionsOrScale: '540 m Höhe · 2 Haupt-Reinigungsbecken · 30 Stein-Wasserspeier',
    architectureOrGeology:
      'Natürliche vulkanische artesische Quelle, bemooste Padas-Tuffstein-Speier, überragt vom Präsidentenpalast Tampaksiring (1954).',
    admissionFee: '50.000 IDR (grüner Melukat-Sarong + Schließfach ca. 25.000 IDR)',
    openingHours: '08:00 – 18:00',
    dressCode: 'Tempelsarong am Eingang Pflicht; Leih-Sarong für das Wasserbecken',
    highlights: [
      'Seit über 1.100 Jahren ununterbrochen sprudelnde kristallklare Quelle',
      'Traditionelles Melukat-Reinigungsritual an 30 geschnitzten Brunnen',
      'Ruhiger Innenhof mit Koiteich und klassischer balinesischer Architektur',
    ],
  },
  'tanah-lot-temple': {
    history:
      'Im 16. Jahrhundert gegründet, nachdem der Priester Dang Hyang Nirartha auf diesem Küstenfelsen meditierte und lokale Fischer bat, dem Meeresgott Baruna hier einen Schrein zu errichten.',
    eraOrBuilt: '16. Jahrhundert',
    physicalSummary:
      'Dunkler Basalt-Meeresfelsen rund 50 Meter vor der Küste – bei Flut eine Insel, bei Ebbe zu Fuß über schwarzen Sand erreichbar.',
    dimensionsOrScale: '12–15 m Felsenhöhe · 20 m breite natürliche Meereshöhle',
    architectureOrGeology:
      'Vulkanischer Küstenbasalt mit einer bemerkenswerten heiligen Süßwasserquelle am Felsenfuß mitten im Salzwasser.',
    admissionFee: '75.000 IDR',
    openingHours: '07:00 – 19:00',
    dressCode: 'Alltagskleidung (wasserfeste Sandalen bei Ebbe empfohlen)',
    highlights: [
      'Heiliger Süßwasser-Quellsegen in der Meereshöhle bei Ebbe',
      'Blick nordwärts auf den natürlichen Felsbogen von Batu Bolong',
      'Balis ikonischste Sonnenuntergangs-Silhouette über dem Ozean',
    ],
  },
  'besakih-mother-temple': {
    history:
      'Seit über tausend Jahren als Balis Muttertempel verehrt, umfasst Pura Agung Besakih 23 terrassenförmige Tempel am heiligen Hang des 3.031 m hohen Mount Agung – beim Ausbruch 1963 auf wundersame Weise von der Lava verschont.',
    eraOrBuilt: '8.–10. Jahrhundert (erweitert in der Gelgel-Ära)',
    physicalSummary:
      'Monumentale Steintreppe über sechs Terrassenebenen hinauf zu den mehrstufigen schwarzen Zuckerpalmen-Meru-Pagoden.',
    dimensionsOrScale: '1.000 m Höhe · 23 Tempel · 86 einzelne Schreine',
    architectureOrGeology:
      'Behauener dunkler Vulkan-Andesit und hohe Ijuk-Dächer (Zuckerpalmenfaser), exakt auf den Krater des Mount Agung ausgerichtet.',
    admissionFee: '150.000 IDR (inkl. Elektro-Shuttle, Sarong und offizieller Führung)',
    openingHours: '08:00 – 18:00',
    dressCode: 'Sarong und bedeckte Schultern Pflicht',
    highlights: [
      'Sechsstufige Monumentaltreppe hinauf zum Pura Penataran Agung',
      '11-stufige schwarze Meru-Türme vor dem Panorama des Mount Agung',
      'Weitblick über die grünen Bergtäler Ost-Balis',
    ],
  },
  'jatiluwih-rice-terraces': {
    history:
      'Seit 2012 UNESCO-Welterbe: Jatiluwih bewahrt Balis genossenschaftliches Subak-Bewässerungssystem aus dem 9. Jahrhundert nach der Tri-Hita-Karana-Philosophie.',
    eraOrBuilt: '9. Jahrhundert Subak-Erbe · UNESCO 2012',
    physicalSummary:
      'Über 600 Hektar weitläufige, amphitheaterartig geschwungene Reisterrassen an den fruchtbaren Hängen des Mount Batukaru.',
    dimensionsOrScale: '700 m Höhe · 600+ Hektar · 5 markierte Wanderrouten (1,5–5,5 km)',
    architectureOrGeology:
      'Mineralreiche vulkanische Lehmböden, rein durch Schwerkraft über Bergkanäle, Bambuswehre und Wassertempel bewässert.',
    admissionFee: '50.000 IDR',
    openingHours: '07:00 – 18:00',
    dressCode: 'Bequeme Wanderschuhe und Sonnenschutz',
    highlights: [
      'Über 600 Hektar ruhige UNESCO-geschützte Subak-Reisfelder',
      'Traditioneller roter Bio-Naturreis (Beras Merah)',
      'Bestens markierte Wander- und E-Bike-Routen fernab des Trubels',
    ],
  },
  'kelingking-beach': {
    history:
      'Bei Einheimischen als „Karang Dawa“ (Lange Klippe) bekannt, wurde Kelingking („kleiner Finger“) durch seine markante Küsten-Silhouette weltberühmt.',
    eraOrBuilt: 'Natürliche miozäne Karstformation',
    physicalSummary:
      'Schmaler grüner Kalksteinkamm hoch über tiefblauem Meer mit 185 m steilem Abstieg über Bambusgeländer zum weißen Sandstrand.',
    dimensionsOrScale: '185 m Klippenhöhe · ca. 450 steile Stufen (45 Min. Abstieg)',
    architectureOrGeology:
      'Harte Meereskalk-Karstblöcke an den tiefen Strömungen der Lombok-Straße – regelmäßiges Revier für Mantarochen.',
    admissionFee: '10.000 IDR Gebietseintritt + kleine Parkgebühr',
    openingHours: 'Ganztägig geöffnet (vor Sonnenuntergang wieder aufsteigen)',
    dressCode: 'Feste Turnschuhe zwingend für den Abstieg zum Strand',
    highlights: [
      'Weltberühmtes T-Rex-Klippenkap-Panorama',
      'Häufige Sichtungen gleitender Mantarochen von der oberen Kante',
      'Puderweißer Strand und kraftvolle türkise Brandung im Tal',
    ],
  },
};

function synthesizeLocalizedArchival(
  spot: BaliSpot,
  base: SpotArchivalDetails,
  lang: 'en' | 'de',
): SpotArchivalDetails {
  const localized = localizeSpot(spot, lang);
  const regionLabel = getRegionLabel(spot.region, lang);
  const categoryLabel = getCategoryLabel(spot.category, lang);
  const elevationStr = spot.elevationMeters
    ? `${spot.elevationMeters} m`
    : spot.region === 'North & Kintamani' || spot.region === 'West Bali & Tabanan'
      ? '600–1,400 m'
      : spot.region === 'Ubud' || spot.region === 'East Bali'
        ? '180–650 m'
        : '0–75 m';

  const byCatEn: Record<
    SpotCategory,
    {
      era: string;
      physical: string;
      arch: string;
      fee: string;
      hours: string;
      dress: string;
    }
  > = {
    Temples: {
      era: 'Traditional Balinese Hindu Sanctuary',
      physical: `Multi-courtyard sacred compound set in ${regionLabel} with carved padas-stone gateways, open pavilions, and ceremonial shrines.`,
      arch: 'Classic Balinese Tri Mandala temple plan built from hand-carved volcanic tuff, red brick, and tiered timber-and-thatch Meru roofs.',
      fee: spot.priceTier === 'Free' ? 'Donation-based (10,000–25,000 IDR)' : '30,000 – 75,000 IDR',
      hours: '07:00 – 18:00',
      dress: 'Sarong, waist sash, and covered shoulders mandatory',
    },
    'Beaches & Surf': {
      era: 'Natural Volcanic & Coral Coastline',
      physical: `Scenic ${regionLabel} shoreline shaped by Indian Ocean or Bali Sea tides, coral reef shelves, and coastal sand coves.`,
      arch: 'Formed by Bali’s volcanic basalt slopes or Miocene marine limestone reefs with tide-dependent surf and swimming channels.',
      fee: spot.priceTier === 'Free' ? 'Free (parking 5,000–15,000 IDR)' : '10,000 – 25,000 IDR beach access',
      hours: 'Open daily (check tide windows)',
      dress: 'Swimwear, reef-safe sunscreen, and grippy sandals',
    },
    'Beach Clubs': {
      era: 'Contemporary Bali Coastal Hospitality',
      physical: `Open-air oceanfront terrace and pool lounge in ${regionLabel} oriented directly toward golden-hour coastal horizons.`,
      arch: 'Tropical modernist bamboo, reclaimed teak, natural limestone decking, and cantilevered sunset pools.',
      fee: 'Free walk-in or minimum daybed spend (350,000+ IDR)',
      hours: '10:00 – 22:00',
      dress: 'Resort casual & swimwear',
    },
    'Waterfalls & Nature': {
      era: 'Volcanic Highland & Subak Landscape',
      physical: `Lush tropical valley environment in ${regionLabel} featuring clear mountain water, basalt canyon walls, and dense fern canopy.`,
      arch: 'Carved over millennia into Bali’s central volcanic ridge by mountain springs and traditional Subak gravity irrigation.',
      fee: '20,000 – 50,000 IDR community trail ticket',
      hours: '07:00 – 17:30',
      dress: 'Grippy trail shoes or water sandals + light dry bag',
    },
    'Fine Dining & Restaurants': {
      era: 'Contemporary Bali Culinary Destination',
      physical: `Design-led dining room and tropical garden terrace in ${regionLabel} celebrating archipelago and wood-fired gastronomy.`,
      arch: 'Open tropical timber pavilions, natural stone, hand-crafted ceramics, and open hearth kitchens.',
      fee: spot.priceTier === 'Upscale' ? '350,000 – 1,200,000+ IDR per guest' : '150,000 – 350,000 IDR per guest',
      hours: '12:00 – 22:00 (reservations recommended)',
      dress: 'Smart casual evening attire',
    },
    'Warungs & Cafes': {
      era: 'Authentic Local Kitchen & Roastery Culture',
      physical: `Welcoming open-air neighborhood kitchen or specialty cafe in ${regionLabel} frequented by locals and travelers alike.`,
      arch: 'Traditional Balinese timber bale seating, breezy garden courtyards, and fresh daily glass-case displays.',
      fee: '35,000 – 120,000 IDR per person',
      hours: '07:30 – 21:00',
      dress: 'Relaxed everyday island wear',
    },
    'Markets & Hidden Gems': {
      era: 'Living Cultural Heritage & Local Craft',
      physical: `Atmospheric local gathering place, artisan lane, or panoramic highland lookout in ${regionLabel}.`,
      arch: 'Traditional village pavilions, bamboo market halls, or natural caldera ridge trails showcasing living Balinese craft.',
      fee: spot.priceTier === 'Free' ? 'Free entry' : '15,000 – 50,000 IDR',
      hours: '08:00 – 18:00',
      dress: 'Comfortable walking wear & small IDR cash',
    },
  };

  const byCatDe: Record<
    SpotCategory,
    {
      era: string;
      physical: string;
      arch: string;
      fee: string;
      hours: string;
      dress: string;
    }
  > = {
    Temples: {
      era: 'Traditionelles balinesisches Hindu-Heiligtum',
      physical: `Mehrstufige heilige Tempelanlage in ${regionLabel} mit geschnitzten Padas-Steintoren, offenen Pavillons und Schreinen.`,
      arch: 'Klassischer balinesischer Tri-Mandala-Grundriss aus vulkanischem Tuffstein, Ziegeln und mehrstufigen Meru-Dächern.',
      fee: spot.priceTier === 'Free' ? 'Spendenbasis (10.000–25.000 IDR)' : '30.000 – 75.000 IDR',
      hours: '07:00 – 18:00',
      dress: 'Sarong, Schärpe und bedeckte Schultern Pflicht',
    },
    'Beaches & Surf': {
      era: 'Natürliche Vulkan- & Korallenküste',
      physical: `Malerischer Küstenabschnitt in ${regionLabel}, geprägt von Gezeiten, Korallenriffen und geschützten Sandbuchten.`,
      arch: 'Entstanden aus vulkanischen Basalthängen oder miozänen Kalksteinriffen mit gezeitenabhängigen Surf- und Badezonen.',
      fee: spot.priceTier === 'Free' ? 'Kostenlos (Parken 5.000–15.000 IDR)' : '10.000 – 25.000 IDR Strandzugang',
      hours: 'Täglich offen (Gezeiten beachten)',
      dress: 'Badekleidung, riffschonender Sonnenschutz & feste Sandalen',
    },
    'Beach Clubs': {
      era: 'Moderne balinesische Küstenkultur',
      physical: `Offene Strandterrasse und Pool-Lounge in ${regionLabel} mit direkter Ausrichtung auf den Sonnenuntergang.`,
      arch: 'Tropische Moderne aus Bambus, recyceltem Teakholz, Naturkalkstein und Pools direkt am Meer.',
      fee: 'Freier Eintritt oder Mindestverzehr für Liegen (ab 350.000 IDR)',
      hours: '10:00 – 22:00',
      dress: 'Resort Casual & Badekleidung',
    },
    'Waterfalls & Nature': {
      era: 'Vulkanisches Hochland & Subak-Landschaft',
      physical: `Üppiges tropisches Flusstal in ${regionLabel} mit klarem Bergwasser, Basaltschluchten und dichtem Farnwald.`,
      arch: 'Über Jahrtausende von Bergquellen in Balis Vulkankette geformt und teils mit traditionellen Subak-Kanälen verknüpft.',
      fee: '20.000 – 50.000 IDR lokales Wegticket',
      hours: '07:00 – 17:30',
      dress: 'Griffige Schuhe oder Wassersandalen + Drybag',
    },
    'Fine Dining & Restaurants': {
      era: 'Zeitgenössische Bali-Spitzengastronomie',
      physical: `Designorientiertes Restaurant und tropische Gartenterrasse in ${regionLabel} für gehobene Archipel- und Feuerküche.`,
      arch: 'Offene Holzpavillons, Naturstein, handgefertigte Keramik und offene Holzkohle- oder Holzofenküchen.',
      fee: spot.priceTier === 'Upscale' ? '350.000 – 1.200.000+ IDR pro Person' : '150.000 – 350.000 IDR pro Person',
      hours: '12:00 – 22:00 (Reservierung empfohlen)',
      dress: 'Smart Casual Abendkleidung',
    },
    'Warungs & Cafes': {
      era: 'Authentische lokale Küche & Kaffeekultur',
      physical: `Herzliche offene Nachbarschaftsküche oder Spezialitäten-Café in ${regionLabel}, beliebt bei Einheimischen und Gästen.`,
      arch: 'Traditionelle balinesische Holz-Bale, schattige Innenhöfe und täglich frisch gekochte Auslagen.',
      fee: '35.000 – 120.000 IDR pro Person',
      hours: '07:30 – 21:00',
      dress: 'Entspannte Inselkleidung',
    },
    'Markets & Hidden Gems': {
      era: 'Lebendiges Kulturerbe & Handwerk',
      physical: `Stimmungsvoller lokaler Treffpunkt, Kunsthandwerksgasse oder weiter Hochland-Aussichtspunkt in ${regionLabel}.`,
      arch: 'Traditionelle Dorfpavillons, Bambushallen oder natürliche Kammwege mitten im authentischen Bali.',
      fee: spot.priceTier === 'Free' ? 'Freier Eintritt' : '15.000 – 50.000 IDR',
      hours: '08:00 – 18:00',
      dress: 'Bequeme Kleidung & kleine IDR-Scheine',
    },
  };

  const defaults = lang === 'de' ? byCatDe[spot.category] : byCatEn[spot.category];
  const iconic = lang === 'de' ? ICONIC_ARCHIVAL_DE[spot.id] : ICONIC_ARCHIVAL_EN[spot.id];

  const historyText =
    iconic?.history ??
    (lang === 'de'
      ? `${localized.name} zählt zu den prägendsten Orten der Kategorie ${categoryLabel} in ${regionLabel}. ${localized.description} Besucher schätzen die authentische Atmosphäre und die enge Verbindung zur lokalen balinesischen Kultur.`
      : `${localized.name} stands among the defining ${categoryLabel.toLowerCase()} landmarks of ${regionLabel}. ${localized.description} Travelers value its authentic sense of place and deep roots in Balinese island life.`);

  const dimensionsText =
    iconic?.dimensionsOrScale ??
    (lang === 'de'
      ? `Höhenlage ca. ${elevationStr} · Empfohlene Dauer ${spot.durationHours} Std. · ${formatCoords(spot.lat, spot.lng, 'de')}`
      : `Approx. elevation ${elevationStr} · Recommended stay ${spot.durationHours} h · ${formatCoords(spot.lat, spot.lng, 'en')}`);

  const highlights =
    iconic?.highlights ??
    (lang === 'de'
      ? [
          localized.shortDescription,
          `Optimales Zeitfenster: ${localized.bestTime}`,
          localized.etiquetteTip,
        ]
      : [
          localized.shortDescription,
          `Ideal visit window: ${localized.bestTime}`,
          localized.etiquetteTip,
        ]);

  return {
    history: historyText,
    eraOrBuilt: iconic?.eraOrBuilt ?? defaults.era,
    physicalSummary: iconic?.physicalSummary ?? defaults.physical,
    dimensionsOrScale: dimensionsText,
    architectureOrGeology: iconic?.architectureOrGeology ?? defaults.arch,
    accessDifficulty: base.accessDifficulty,
    admissionFee: iconic?.admissionFee ?? defaults.fee,
    openingHours: iconic?.openingHours ?? defaults.hours,
    dressCode: iconic?.dressCode ?? defaults.dress,
    highlights,
  };
}

export function getLocalizedSpotArchivalDetails(
  spot: BaliSpot,
  lang: AppLanguage,
): SpotArchivalDetails {
  const base = getSpotArchivalDetails(spot);
  if (lang === 'tr') return base;
  return synthesizeLocalizedArchival(spot, base, lang);
}
