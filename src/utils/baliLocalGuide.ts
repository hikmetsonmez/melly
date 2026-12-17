import { getLocalizedRegionChapters } from '../data/localizedData';
import type { AppLanguage } from '../i18n/types';
import { getCategoryLabel, getRegionLabel } from '../i18n/translations';
import type { BaliRegion, BaliSpot, SpotCategory } from '../types/bali';

export interface LocalGuideAnswer {
  text: string;
  recommendedSpotIds: string[];
}

export interface CuratedSpotContextItem {
  id: string;
  name: string;
  region: string;
  category: string;
  summary: string;
}

const REGION_KEYWORDS: Array<{ region: BaliRegion; terms: string[] }> = [
  { region: 'Uluwatu', terms: ['uluwatu', 'bukit', 'bingin', 'padang padang', 'melasti', 'suluban', 'jimbaran', 'ungasan', 'pecatu'] },
  { region: 'Ubud', terms: ['ubud', 'tegallalang', 'tegalalang', 'monkey forest', 'tirta empul', 'campuhan', 'sayan', 'gianyar'] },
  { region: 'Canggu', terms: ['canggu', 'berawa', 'pererenan', 'batu bolong', 'echo beach'] },
  { region: 'Seminyak', terms: ['seminyak', 'petitenget', 'kuta', 'legian', 'double six'] },
  { region: 'Nusa Penida', terms: ['penida', 'nusa penida', 'lembongan', 'ceningan', 'kelingking', 'diamond beach', 'crystal bay'] },
  { region: 'East Bali', terms: ['east bali', 'doğu bali', 'dogu bali', 'ost-bali', 'ostbali', 'sidemen', 'amed', 'besakih', 'tirta gangga', 'lempuyang', 'karangasem', 'candidasa', 'virgin beach'] },
  { region: 'North & Kintamani', terms: ['north bali', 'kuzey bali', 'kuzey', 'nord-bali', 'kintamani', 'batur', 'lovina', 'munduk', 'bedugul', 'sekumpul', 'ulun danu', 'pemuteran'] },
  { region: 'Sanur & Nusa Dua', terms: ['sanur', 'nusa dua', 'benoa', 'serangan'] },
  { region: 'West Bali & Tabanan', terms: ['west bali', 'batı bali', 'bati bali', 'west-bali', 'tabanan', 'tanah lot', 'jatiluwih', 'balian', 'medewi', 'menjangan'] },
];

const CATEGORY_KEYWORDS: Array<{ category: SpotCategory; terms: string[] }> = [
  { category: 'Temples', terms: ['temple', 'temples', 'tapınak', 'tapinak', 'tapınaklar', 'pura', 'tempel', 'sacred', 'kutsal', 'heilig'] },
  { category: 'Fine Dining & Restaurants', terms: ['restaurant', 'restaurants', 'restoran', 'restoranlar', 'fine dining', 'dinner', 'akşam yemeği', 'aksam yemegi', 'abendessen', 'eat', 'yemek', 'essen', 'lokanta', 'gastronomi'] },
  { category: 'Warungs & Cafes', terms: ['warung', 'warungs', 'cafe', 'cafes', 'kafe', 'kafeler', 'coffee', 'kahve', 'kaffee', 'breakfast', 'kahvaltı', 'kahvalti', 'frühstück', 'brunch', 'local food', 'yerel yemek'] },
  { category: 'Beaches & Surf', terms: ['beach', 'beaches', 'plaj', 'plajlar', 'strand', 'strände', 'surf', 'sörf', 'sorf', 'surfen', 'swim', 'yüzme', 'deniz', 'koy', 'snorkel', 'şnorkel'] },
  { category: 'Beach Clubs', terms: ['beach club', 'beach clubs', 'club', 'sunset', 'gün batımı', 'gun batimi', 'sonnenuntergang', 'pool', 'havuz', 'dj', 'cocktail', 'kokteyl'] },
  { category: 'Waterfalls & Nature', terms: ['waterfall', 'waterfalls', 'şelale', 'selale', 'şelaleler', 'wasserfall', 'wasserfälle', 'nature', 'doğa', 'doga', 'natur', 'rice terrace', 'pirinç', 'teras', 'reisterrassen', 'volcano', 'yanardağ', 'trek', 'hike'] },
  { category: 'Markets & Hidden Gems', terms: ['market', 'markets', 'pazar', 'pazarlar', 'markt', 'hidden', 'gizli', 'geheimtipp', 'shopping', 'alışveriş', 'alisveris', 'craft', 'sanat', 'souvenir', 'hediyelik'] },
];

function normalizeForMatch(text: string): string {
  return text
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'i')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function detectRegions(normQuery: string): BaliRegion[] {
  const found: BaliRegion[] = [];
  for (const entry of REGION_KEYWORDS) {
    if (entry.terms.some((term) => normQuery.includes(normalizeForMatch(term)))) {
      found.push(entry.region);
    }
  }
  return found;
}

function detectCategories(normQuery: string): SpotCategory[] {
  const found: SpotCategory[] = [];
  for (const entry of CATEGORY_KEYWORDS) {
    if (entry.terms.some((term) => normQuery.includes(normalizeForMatch(term)))) {
      found.push(entry.category);
    }
  }
  return found;
}

function detectDayCount(normQuery: string): number | null {
  const match = normQuery.match(/\b([1-7])\s*(gun|gunluk|day|days|tag|tage|tagig|tages)\b/);
  if (match) {
    return Math.min(5, Math.max(1, Number(match[1])));
  }
  if (/(rota|itinerary|route|plan|program)/.test(normQuery)) {
    return 1;
  }
  return null;
}

function scoreSpotForQuery(
  spot: BaliSpot,
  normQuery: string,
  tokens: string[],
  regions: BaliRegion[],
  categories: SpotCategory[],
  lang: AppLanguage,
): number {
  let score = 0;
  const normName = normalizeForMatch(spot.name);
  const normIndo = normalizeForMatch(spot.indonesianName);
  const normDesc = normalizeForMatch(
    `${spot.shortDescription} ${spot.description} ${getRegionLabel(spot.region, lang)} ${getCategoryLabel(spot.category, lang)}`,
  );

  if (normQuery.includes(normName) && normName.length > 3) score += 25;
  if (normIndo.length > 3 && normQuery.includes(normIndo)) score += 18;
  if (regions.includes(spot.region)) score += 10;
  if (categories.includes(spot.category)) score += 9;

  for (const tok of tokens) {
    if (tok.length < 3) continue;
    if (normName.includes(tok)) score += 6;
    else if (normIndo.includes(tok)) score += 4;
    else if (normDesc.includes(tok)) score += 2;
  }

  return score;
}

export function matchCuratedSpotsForQuery(
  query: string,
  spots: BaliSpot[],
  lang: AppLanguage,
  activeSpot: BaliSpot | null,
  limit = 6,
): BaliSpot[] {
  const normQuery = normalizeForMatch(query);
  const tokens = normQuery.split(' ').filter((w) => w.length >= 3);
  const regions = detectRegions(normQuery);
  const categories = detectCategories(normQuery);

  // If user is asking about dining near the active spot
  const asksNearby = /(yakin|cevre|etraf|near|nearby|around|nahe|umgebung)/.test(normQuery);
  if (activeSpot && asksNearby) {
    const diningCats = new Set<SpotCategory>([
      'Fine Dining & Restaurants',
      'Warungs & Cafes',
      'Beach Clubs',
    ]);
    const pool =
      categories.length > 0
        ? spots.filter((s) => s.id !== activeSpot.id && categories.includes(s.category))
        : /(restoran|warung|yemek|kafe|restaurant|cafe|eat|essen)/.test(normQuery)
          ? spots.filter((s) => s.id !== activeSpot.id && diningCats.has(s.category))
          : spots.filter((s) => s.id !== activeSpot.id);

    return [...pool]
      .sort(
        (a, b) =>
          haversineKm(activeSpot.lat, activeSpot.lng, a.lat, a.lng) -
          haversineKm(activeSpot.lat, activeSpot.lng, b.lat, b.lng),
      )
      .slice(0, limit);
  }

  const scored = spots
    .map((spot) => ({
      spot,
      score: scoreSpotForQuery(spot, normQuery, tokens, regions, categories, lang),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length > 0) {
    // Spread picks across multiple requested regions when 2+ regions are mentioned
    if (regions.length >= 2) {
      const balanced: BaliSpot[] = [];
      const seen = new Set<string>();
      for (const r of regions) {
        const regionHits = scored.filter((s) => s.spot.region === r && !seen.has(s.spot.id));
        for (const hit of regionHits.slice(0, Math.ceil(limit / regions.length))) {
          balanced.push(hit.spot);
          seen.add(hit.spot.id);
        }
      }
      for (const hit of scored) {
        if (balanced.length >= limit) break;
        if (!seen.has(hit.spot.id)) {
          balanced.push(hit.spot);
          seen.add(hit.spot.id);
        }
      }
      return balanced.slice(0, limit);
    }

    return scored.slice(0, limit).map((e) => e.spot);
  }

  if (activeSpot) {
    const sameRegion = spots.filter(
      (s) => s.region === activeSpot.region && s.id !== activeSpot.id,
    );
    return [activeSpot, ...sameRegion].slice(0, limit);
  }

  return spots.slice(0, limit);
}

export function buildCuratedContextForApi(
  query: string,
  spots: BaliSpot[],
  lang: AppLanguage,
  activeSpot: BaliSpot | null,
): CuratedSpotContextItem[] {
  return matchCuratedSpotsForQuery(query, spots, lang, activeSpot, 6).map((spot) => ({
    id: spot.id,
    name: spot.name,
    region: getRegionLabel(spot.region, lang),
    category: getCategoryLabel(spot.category, lang),
    summary: `${spot.shortDescription} (${spot.bestTime})`,
  }));
}

export function extractRecommendedSpotIdsFromReply(
  replyText: string,
  spots: BaliSpot[],
  fallbackMatches: BaliSpot[],
  limit = 4,
): string[] {
  const normReply = normalizeForMatch(replyText);
  const mentioned: Array<{ id: string; index: number }> = [];

  for (const spot of spots) {
    const normName = normalizeForMatch(spot.name);
    if (normName.length < 4) continue;
    const idx = normReply.indexOf(normName);
    if (idx >= 0) {
      mentioned.push({ id: spot.id, index: idx });
    }
  }

  mentioned.sort((a, b) => a.index - b.index);
  const result: string[] = [];
  const seen = new Set<string>();

  for (const item of mentioned) {
    if (result.length >= limit) break;
    if (!seen.has(item.id)) {
      result.push(item.id);
      seen.add(item.id);
    }
  }

  if (result.length === 0) {
    for (const spot of fallbackMatches) {
      if (result.length >= Math.min(3, limit)) break;
      if (!seen.has(spot.id)) {
        result.push(spot.id);
        seen.add(spot.id);
      }
    }
  }

  return result;
}

export function answerWithLocalBaliGuide({
  query,
  spots,
  lang,
  activeSpot,
}: {
  query: string;
  spots: BaliSpot[];
  lang: AppLanguage;
  activeSpot: BaliSpot | null;
}): LocalGuideAnswer {
  const normQuery = normalizeForMatch(query);
  const regions = detectRegions(normQuery);
  const categories = detectCategories(normQuery);
  const dayCount = detectDayCount(normQuery);
  const chapters = getLocalizedRegionChapters(lang);

  // 1. Temple Etiquette & Cultural Rules
  if (
    /(gorgu|kural|sarong|giyim|kiyafet|etiquette|etikette|dress code|regeln)/.test(normQuery) &&
    (/(tapinak|temple|tempel|pura|kutsal|sacred)/.test(normQuery) || categories.includes('Temples'))
  ) {
    const templeSpots = matchCuratedSpotsForQuery(
      `${query} temple`,
      spots.filter((s) => s.category === 'Temples'),
      lang,
      activeSpot,
      3,
    );
    const text =
      lang === 'tr'
        ? 'Bali tapınaklarına (Pura) girerken dikkat etmeniz gereken temel görgü kuralları:\n\n' +
          '• Sarong ve Kuşak (Selendang): Hem kadınlar hem erkekler diz altını örten sarong ve bele bağlanan kuşak takmalıdır (çoğu büyük tapınakta giriş ücretine dahil verilir).\n' +
          '• Omuz ve Üst Giyim: Omuzları kapatan sade bir tişört veya şal tercih edin; mayo veya açık plaj kıyafetiyle girilmez.\n' +
          '• Yerel Adetler: Regl dönemindeki kadınların ve açık yarası olanların kutsal alana girmemesi geleneksel olarak rica edilir.\n' +
          '• Saygı ve Fotoğraf: Dua eden yerlilerin önüne geçmeyin, rahiplerden yüksek konumda durmayın ve kaldırımlardaki küçük çiçek sunularına (Canang Sari) basmamaya özen gösterin.\n' +
          '• Giriş & Saat: Çoğu tapınak 50.000–150.000 IDR civarıdır; 07:30–09:30 arası hem daha serin hem daha sakindir.'
        : lang === 'de'
          ? 'Wichtige Etikette-Regeln für heilige balinesische Tempel (Pura):\n\n' +
            '• Sarong & Schärpe (Selendang): Frauen und Männer tragen einen Sarong bis unter die Knie sowie eine Schärpe um die Taille (an großen Tempeln meist im Eintritt enthalten).\n' +
            '• Schultern bedecken: Ein schlichtes T-Shirt oder Tuch über den Schultern ist Pflicht – keine Bade- oder Strandkleidung.\n' +
            '• Traditionelle Regeln: Während der Menstruation oder bei offenen Wunden wird aus religiöser Tradition gebeten, das Innere nicht zu betreten.\n' +
            '• Respekt & Fotos: Nicht vor Betende treten, nicht höher als der Priester stehen und nicht auf die kleinen Blumenopfer (Canang Sari) am Boden treten.\n' +
            '• Eintritt & Zeit: Meist 50.000–150.000 IDR; morgens zwischen 07:30 und 09:30 Uhr ist es am ruhigsten.'
          : 'Essential etiquette rules when visiting sacred Balinese temples (Pura):\n\n' +
            '• Sarong & Sash (Selendang): Both women and men wear a knee-covering sarong and waist sash (usually included with entry at major temples).\n' +
            '• Covered Shoulders: Wear a modest top or shawl covering shoulders—never swimwear.\n' +
            '• Traditional Custom: Out of local religious tradition, visitors who are menstruating or have open wounds are asked not to enter temple grounds.\n' +
            '• Respect & Photography: Never step in front of people praying, avoid standing higher than priests, and watch your step around street flower offerings (Canang Sari).\n' +
            '• Timing & Fees: Entry is typically 50,000–150,000 IDR; visiting between 07:30 and 09:30 AM offers cool light and fewer crowds.';
    return { text, recommendedSpotIds: templeSpots.map((s) => s.id) };
  }

  // 2. Emergency / Health / Safety
  if (/(acil|hastane|polis|doktor|eczane|ambulans|bali belly|emergency|hospital|police|notfall|krankenhaus|polizei)/.test(normQuery)) {
    const text =
      lang === 'tr'
        ? 'Bali acil durum ve sağlık özet bilgileri:\n\n' +
          '• Genel Acil Hat: 112 (ücretsiz, 7/24)\n' +
          '• Ambulans: 118 / 119 · Polis: 110 · Turist Polisi: +62 361 224111\n' +
          '• Uluslararası 7/24 Hastaneler: BIMC Hospital (Kuta & Nusa Dua) ve Siloam Hospital Bali İngilizce destekli acil servis sunar.\n' +
          '• Su ve Mide Sağlığı: Musluk suyu içmeyin; diş fırçalarken bile kapalı şişe su kullanın. Eczanelerde (Apotek) elektrolit (Oralit) ve aktif karbon kolayca bulunur.\n\n' +
          'Üst menüdeki "Acil" sekmesinden tek dokunuşla arama ve Endonezce/Balice acil yardım kartlarını açabilirsiniz.'
        : lang === 'de'
          ? 'Wichtige Notfall- und Gesundheitsinfos für Bali:\n\n' +
            '• Allgemeiner Notruf: 112 (rund um die Uhr)\n' +
            '• Krankenwagen: 118 / 119 · Polizei: 110 · Touristenpolizei: +62 361 224111\n' +
            '• 24/7 Kliniken: BIMC Hospital (Kuta & Nusa Dua) und Siloam Hospital Bali mit englischsprachiger Notaufnahme.\n' +
            '• Trinkwasser: Kein Leitungswasser trinken – auch zum Zähneputzen Flaschenwasser nutzen. In jeder Apotheke (Apotek) gibt es Elektrolyte (Oralit).\n\n' +
            'Im Bereich „Notfall“ oben findest du Direktwahl-Nummern und Offline-Hilfekarten auf Indonesisch.'
          : 'Essential Bali emergency & health info:\n\n' +
            '• General Emergency: 112 (24/7)\n' +
            '• Ambulance: 118 / 119 · Police: 110 · Tourist Police: +62 361 224111\n' +
            '• 24/7 International Hospitals: BIMC Hospital (Kuta & Nusa Dua) and Siloam Hospital Bali.\n' +
            '• Water Safety: Never drink tap water; use bottled water even for brushing teeth. Pharmacies (Apotek) stock Oralit electrolytes.\n\n' +
            'Open the "Emergency" tab in the top bar for one-tap dialing and offline Indonesian/Balinese medical flashcards.';
    return { text, recommendedSpotIds: [] };
  }

  // 3. IDR Budget & Practical Costs
  if (/(butce|fiyat|idr|rupi|para|kac para|maliyet|budget|kosten|price|cost|expensive|cheap)/.test(normQuery) && !dayCount) {
    const budgetSpots = matchCuratedSpotsForQuery(query, spots, lang, activeSpot, 3);
    const text =
      lang === 'tr'
        ? 'Bali güncel günlük bütçe ve IDR rehberi:\n\n' +
          '• Yerel Warung Öğünü: 40.000 – 95.000 IDR (~2,5–6 USD)\n' +
          '• Nitelikli Kahve & Kahvaltı Kafesi: 60.000 – 150.000 IDR\n' +
          '• Şık Restoran / Fine Dining: 350.000 – 1.400.000 IDR / kişi\n' +
          '• Tapınak & Şelale Girişleri: 30.000 – 150.000 IDR (küçük nakit bulundurun)\n' +
          '• Özel Şoförlü Araç (Tam Gün 8–10 saat): 650.000 – 900.000 IDR\n' +
          '• Günlük Scooter Kiralama: 80.000 – 130.000 IDR\n\n' +
          'İpucu: Küçük warunglarda ve tapınak gişelerinde nakit IDR geçer; döviz bozdururken yalnızca yetkili (Authorized Money Changer) ofisleri kullanın.'
        : lang === 'de'
          ? 'Typische Bali-Preise & Tagesbudget in IDR:\n\n' +
            '• Lokaler Warung: 40.000 – 95.000 IDR\n' +
            '• Café & Frühstück: 60.000 – 150.000 IDR\n' +
            '• Fine Dining & Top-Restaurants: 350.000 – 1.400.000 IDR p. P.\n' +
            '• Tempel- & Wasserfall-Eintritt: 30.000 – 150.000 IDR (Barzahlung)\n' +
            '• Privater Fahrer (8–10 Std.): 650.000 – 900.000 IDR\n' +
            '• Roller-Miete pro Tag: 80.000 – 130.000 IDR\n\n' +
            'Tipp: Für Tempel und Warungs immer kleine IDR-Scheine dabeihaben und nur bei lizenzierten Wechselstuben tauschen.'
          : 'Typical Bali daily costs in IDR:\n\n' +
            '• Local Warung Meal: 40,000 – 95,000 IDR\n' +
            '• Specialty Coffee & Brunch Cafe: 60,000 – 150,000 IDR\n' +
            '• Fine Dining & Acclaimed Restaurants: 350,000 – 1,400,000 IDR per person\n' +
            '• Temple & Waterfall Entry: 30,000 – 150,000 IDR (cash preferred)\n' +
            '• Private Driver (Full Day 8–10 hrs): 650,000 – 900,000 IDR\n' +
            '• Daily Scooter Rental: 80,000 – 130,000 IDR\n\n' +
            'Tip: Keep small IDR cash bills for warungs and temple counters, and only exchange money at authorized counters.';
    return { text, recommendedSpotIds: budgetSpots.map((s) => s.id) };
  }

  // 4. Active Spot Nearby Dining or Specific Advice
  if (
    activeSpot &&
    (/(yakin|cevre|near|nearby|nahe)/.test(normQuery) ||
      /(en iyi|saat|ulasim|nasil gid|best time|how to get|anreise|besuchszeit)/.test(normQuery)) &&
    regions.length === 0
  ) {
    const asksFood = /(restoran|warung|yemek|kafe|restaurant|cafe|eat|essen)/.test(normQuery);
    const activeRegionChapter = chapters.find((c) => c.id === activeSpot.region);

    if (asksFood) {
      const nearbyDining = matchCuratedSpotsForQuery(
        `${query} nearby restaurant warung`,
        spots,
        lang,
        activeSpot,
        4,
      );
      const lines = nearbyDining.map((s) => {
        const dist = haversineKm(activeSpot.lat, activeSpot.lng, s.lat, s.lng).toFixed(1);
        return `• ${s.name} (~${dist} km · ${getCategoryLabel(s.category, lang)}): ${s.shortDescription}`;
      });
      const text =
        lang === 'tr'
          ? `${activeSpot.name} çevresindeki en yakın yemek ve kafe durakları:\n\n${lines.join('\n')}\n\nAşağıdaki kartlara dokunarak konum, saat ve Google Maps yol tarifini doğrudan açabilirsiniz.`
          : lang === 'de'
            ? `Die nächsten Restaurants & Warungs rund um ${activeSpot.name}:\n\n${lines.join('\n')}\n\nTippe auf eine Karte unten für Details und Google Maps.`
            : `Closest restaurants & warungs around ${activeSpot.name}:\n\n${lines.join('\n')}\n\nTap any card below to view full details and live Google Maps directions.`;
      return { text, recommendedSpotIds: nearbyDining.map((s) => s.id) };
    }

    const nearbyCompanion = spots
      .filter((s) => s.id !== activeSpot.id && s.region === activeSpot.region)
      .sort(
        (a, b) =>
          haversineKm(activeSpot.lat, activeSpot.lng, a.lat, a.lng) -
          haversineKm(activeSpot.lat, activeSpot.lng, b.lat, b.lng),
      )
      .slice(0, 3);

    const text =
      lang === 'tr'
        ? `${activeSpot.name} (${getRegionLabel(activeSpot.region, lang)}) için pratik ziyaret özeti:\n\n` +
          `• En İdeal Saat: ${activeSpot.bestTime} (Önerilen süre: ~${activeSpot.durationHours} saat)\n` +
          `• Yerel İpucu: ${activeSpot.etiquetteTip}\n` +
          (activeRegionChapter ? `• Ulaşım: ${activeRegionChapter.transportTip}\n` : '') +
          `• Yerel İfade: "${activeSpot.localPhrase.indonesian}" (${activeSpot.localPhrase.meaning})\n\n` +
          `Aynı bölge içinde bu durakla kolayca birleştirebileceğiniz yakın noktaları aşağıda listeledim:`
        : lang === 'de'
          ? `Praktische Infos für ${activeSpot.name} (${getRegionLabel(activeSpot.region, lang)}):\n\n` +
            `• Beste Zeit: ${activeSpot.bestTime} (Dauer: ca. ${activeSpot.durationHours} Std.)\n` +
            `• Praxistipp: ${activeSpot.etiquetteTip}\n` +
            (activeRegionChapter ? `• Anreise: ${activeRegionChapter.transportTip}\n` : '') +
            `• Nützlicher Satz: „${activeSpot.localPhrase.indonesian}“ (${activeSpot.localPhrase.meaning})\n\n` +
            `Passende Ziele in direkter Nähe findest du unten:`
          : `Practical field guide for ${activeSpot.name} (${getRegionLabel(activeSpot.region, lang)}):\n\n` +
            `• Best Time: ${activeSpot.bestTime} (Plan ~${activeSpot.durationHours} hrs)\n` +
            `• Local Tip: ${activeSpot.etiquetteTip}\n` +
            (activeRegionChapter ? `• Getting Around: ${activeRegionChapter.transportTip}\n` : '') +
            `• Useful Phrase: "${activeSpot.localPhrase.indonesian}" (${activeSpot.localPhrase.meaning})\n\n` +
            `Great nearby stops to pair with your visit:`;

    return {
      text,
      recommendedSpotIds: [activeSpot.id, ...nearbyCompanion.map((s) => s.id)].slice(0, 4),
    };
  }

  // 5. Itinerary / Multi-Day Route Builder
  if (dayCount !== null) {
    const targetRegions: BaliRegion[] =
      regions.length > 0
        ? regions
        : activeSpot
          ? [activeSpot.region]
          : ['Ubud', 'Uluwatu', 'East Bali'].slice(0, Math.min(3, dayCount)) as BaliRegion[];

    const dayBlocks: string[] = [];
    const pickedSpots: BaliSpot[] = [];
    const usedIds = new Set<string>();

    for (let d = 0; d < dayCount; d += 1) {
      const regionId = targetRegions[d % targetRegions.length];
      const regionSpots = spots.filter((s) => s.region === regionId && !usedIds.has(s.id));
      const morning =
        regionSpots.find(
          (s) => s.category === 'Temples' || s.category === 'Waterfalls & Nature',
        ) ?? regionSpots[0];
      if (morning) usedIds.add(morning.id);

      const lunch =
        regionSpots.find(
          (s) =>
            !usedIds.has(s.id) &&
            (s.category === 'Warungs & Cafes' || s.category === 'Fine Dining & Restaurants'),
        ) ?? regionSpots.find((s) => !usedIds.has(s.id));
      if (lunch) usedIds.add(lunch.id);

      const afternoon =
        regionSpots.find(
          (s) =>
            !usedIds.has(s.id) &&
            (s.category === 'Beaches & Surf' ||
              s.category === 'Beach Clubs' ||
              s.category === 'Markets & Hidden Gems'),
        ) ?? regionSpots.find((s) => !usedIds.has(s.id));
      if (afternoon) usedIds.add(afternoon.id);

      const dayStops = [morning, lunch, afternoon].filter((s): s is BaliSpot => Boolean(s));
      for (const s of dayStops) {
        if (pickedSpots.length < 4) pickedSpots.push(s);
      }

      const dayTitle =
        lang === 'tr'
          ? `${d + 1}. Gün — ${getRegionLabel(regionId, lang)}`
          : lang === 'de'
            ? `Tag ${d + 1} — ${getRegionLabel(regionId, lang)}`
            : `Day ${d + 1} — ${getRegionLabel(regionId, lang)}`;

      const slotLabels =
        lang === 'tr'
          ? ['Sabah', 'Öğle / Yemek', 'Öğleden Sonra / Gün Batımı']
          : lang === 'de'
            ? ['Morgens', 'Mittags / Essen', 'Nachmittags / Sonnenuntergang']
            : ['Morning', 'Lunch / Break', 'Afternoon / Sunset'];

      const stopLines = dayStops.map(
        (s, idx) => `  • ${slotLabels[idx] ?? '•'}: ${s.name} (${s.bestTime})`,
      );
      dayBlocks.push(`${dayTitle}\n${stopLines.join('\n')}`);
    }

    const header =
      lang === 'tr'
        ? `${dayCount} günlük dengeli Bali rota öneriniz (trafik ve ziyaret saatlerine göre planlandı):`
        : lang === 'de'
          ? `Dein ausgewogener ${dayCount}-Tage-Routenvorschlag für Bali:`
          : `Your balanced ${dayCount}-day Bali itinerary (paced around traffic & best light):`;

    const footer =
      lang === 'tr'
        ? 'İpucu: Güne 07:30–08:00 arasında başlamak ana yollardaki trafiği büyük ölçüde azaltır. Aşağıdaki kartlardan durakları inceleyebilirsiniz.'
        : lang === 'de'
          ? 'Tipp: Ein Start um 07:30–08:00 Uhr umgeht den Hauptverkehr. Tippe unten auf die Karten für alle Details.'
          : 'Tip: Starting around 07:30–08:00 AM avoids peak road congestion. Tap any spot card below to inspect or add to your itinerary.';

    return {
      text: `${header}\n\n${dayBlocks.join('\n\n')}\n\n${footer}`,
      recommendedSpotIds: pickedSpots.map((s) => s.id),
    };
  }

  // 6. Transport / Traffic / Boats
  if (/(ulasim|trafik|scooter|motor|taksi|grab|gojek|tekne|feribot|sofor|transport|traffic|boat|verkehr|fahrer)/.test(normQuery) && categories.length === 0) {
    const regionChapter = regions[0] ? chapters.find((c) => c.id === regions[0]) : undefined;
    const text =
      lang === 'tr'
        ? 'Bali’de en rahat ulaşım tüyoları:\n\n' +
          '• Şehir İçi Kısa Mesafeler: Grab ve Gojek uygulamaları en şeffaf fiyatları sunar (scooter taksi trafikte çok hızlıdır).\n' +
          '• Bölgeler Arası & Tam Gün Geziler: Klimalı özel şoförlü araç (günlük ~650.000–900.000 IDR) en konforlu seçenektir.\n' +
          '• Trafik Saatleri: Canggu–Seminyak ve Ubud çıkışlarında 16:30–19:30 arası yoğunluk artar; uzun sürüşleri 08:00 öncesine alın.\n' +
          '• Nusa Penida Geçişi: Sanur Limanı’ndan sabah 07:30–08:30 hızlı tekneleri (~45 dk) en sakin deniz koşullarını sunar.' +
          (regionChapter ? `\n\n${getRegionLabel(regionChapter.id, lang)} özel notu: ${regionChapter.transportTip}` : '')
        : lang === 'de'
          ? 'Praktische Transport-Tipps für Bali:\n\n' +
            '• Kurze Strecken: Grab und Gojek bieten transparente Preise (Roller-Taxis umgehen den Stau).\n' +
            '• Tagesausflüge: Ein privater Fahrer mit Klimaanlage (~650.000–900.000 IDR/Tag) ist am entspanntesten.\n' +
            '• Verkehr: Zwischen 16:30 und 19:30 Uhr staut es sich rund um Canggu, Seminyak und Ubud – längere Fahrten vor 08:00 Uhr starten.\n' +
            '• Nusa Penida: Schnellboote ab Sanur Harbor um 07:30–08:30 Uhr (~45 Min.) haben meist das ruhigste Wasser.' +
            (regionChapter ? `\n\nTipp für ${getRegionLabel(regionChapter.id, lang)}: ${regionChapter.transportTip}` : '')
          : 'Practical Bali transport tips:\n\n' +
            '• Short Trips: Grab and Gojek give transparent pricing (bike rides cut through traffic quickly).\n' +
            '• Full-Day Exploring: Hiring a private AC driver (~650,000–900,000 IDR/day) is the most comfortable way to connect temples and waterfalls.\n' +
            '• Traffic Windows: Avoid cross-region drives between 4:30 PM and 7:30 PM around Canggu, Seminyak, and Ubud—depart before 8:00 AM.\n' +
            '• Nusa Penida: Catch morning fast boats (07:30–08:30 AM, ~45 min) from Sanur Harbor for calmer seas.' +
            (regionChapter ? `\n\n${getRegionLabel(regionChapter.id, lang)} note: ${regionChapter.transportTip}` : '');

    const matchingSpots = regions.length > 0 ? matchCuratedSpotsForQuery(query, spots, lang, activeSpot, 3) : [];
    return { text, recommendedSpotIds: matchingSpots.map((s) => s.id) };
  }

  // 7. Curated Region / Category / General Spot Discovery
  const matched = matchCuratedSpotsForQuery(query, spots, lang, activeSpot, 4);
  const regionLabelList = regions.map((r) => getRegionLabel(r, lang)).join(' & ');
  const catLabelList = categories.map((c) => getCategoryLabel(c, lang)).join(' & ');
  const singleChapter = regions.length === 1 ? chapters.find((c) => c.id === regions[0]) : undefined;

  const headline =
    lang === 'tr'
      ? regionLabelList && catLabelList
        ? `${regionLabelList} bölgesindeki öne çıkan ${catLabelList} önerileri:`
        : regionLabelList
          ? `${regionLabelList} için seçkin Bali durakları:`
          : catLabelList
            ? `Bali genelinde öne çıkan ${catLabelList} durakları:`
            : '114 mekanlık Bali rehberimizden sorunuzla en uyumlu öneriler:'
      : lang === 'de'
        ? regionLabelList && catLabelList
          ? `Empfohlene ${catLabelList} in ${regionLabelList}:`
          : regionLabelList
            ? `Highlights für ${regionLabelList}:`
            : catLabelList
              ? `Empfohlene ${catLabelList} auf Bali:`
              : 'Passende Empfehlungen aus unserem 114-Orte-Bali-Guide:'
        : regionLabelList && catLabelList
          ? `Top ${catLabelList} picks in ${regionLabelList}:`
          : regionLabelList
            ? `Curated highlights in ${regionLabelList}:`
            : catLabelList
              ? `Top ${catLabelList} across Bali:`
              : 'Top curated recommendations from our 114-spot Bali guide:';

  const bulletLines = matched.map(
    (s) =>
      `• ${s.name} (${getRegionLabel(s.region, lang)} · ${s.bestTime}): ${s.shortDescription}`,
  );

  const chapterTip = singleChapter
    ? lang === 'tr'
      ? `\n\nBölge ulaşım tüyosu: ${singleChapter.transportTip}`
      : lang === 'de'
        ? `\n\nAnreise-Tipp: ${singleChapter.transportTip}`
        : `\n\nRegion transport tip: ${singleChapter.transportTip}`
    : '';

  const tapHint =
    lang === 'tr'
      ? '\n\nDetaylı tarihçe, görgü kuralları ve canlı Google Maps konumu için aşağıdaki mekan kartlarına dokunabilirsiniz.'
      : lang === 'de'
        ? '\n\nTippe unten auf eine Ortskarte für Geschichte, Etikette und die Live-Karte.'
        : '\n\nTap any destination card below for full history, etiquette tips, and live Google Maps.';

  return {
    text: `${headline}\n\n${bulletLines.join('\n')}${chapterTip}${tapHint}`,
    recommendedSpotIds: matched.map((s) => s.id),
  };
}
