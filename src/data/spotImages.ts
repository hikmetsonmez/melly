import type { BaliRegion, BaliSpot, SpotCategory } from '../types/bali';

export const LOCAL_BALI_IMAGES = {
  heroTerraces: '/src/assets/images/bali_hero_terraces_1797463899540.jpg',
  duskJungle: '/src/assets/images/bali_dusk_hero_jungle_1797499778298.jpg',
  uluwatuCliff: '/src/assets/images/spot_uluwatu_cliff_1797463900708.jpg',
  sulubanCave: '/src/assets/images/spot_suluban_uluwatu_1797499776975.jpg',
  tirtaEmpul: '/src/assets/images/spot_tirta_empul_1797463903468.jpg',
  tanahLot: '/src/assets/images/spot_tanah_lot_1797463900983.jpg',
  kelingkingPenida: '/src/assets/images/spot_kelingking_penida_1797463901687.jpg',
  diamondBeach: '/src/assets/images/spot_diamond_beach_1797499779636.jpg',
  sidemenAgung: '/src/assets/images/spot_sidemen_agung_1797499778031.jpg',
  sekumpulWaterfall: '/src/assets/images/spot_sekumpul_waterfall_1797463903511.jpg',
  besakihTemple: '/src/assets/images/spot_besakih_mother_temple_1797505608175.jpg',
  sanurSunrise: '/src/assets/images/spot_sanur_sunrise_jukung_1797505606104.jpg',
  jatiluwihWest: '/src/assets/images/spot_jatiluwih_west_bali_1797505607249.jpg',
  lanternDining: '/src/assets/images/spot_bali_lantern_dining_1797505609041.jpg',
  cangguBeachClub: '/src/assets/images/bali_canggu_beach_club_1797509836854.jpg',
  fineDiningPavilion: '/src/assets/images/bali_fine_dining_pavilion_1797509838651.jpg',
  jungleWarungCafe: '/src/assets/images/bali_jungle_warung_cafe_1797509838384.jpg',
  artisanMarket: '/src/assets/images/bali_artisan_market_craft_1797509839036.jpg',
  coralCoveSnorkel: '/src/assets/images/bali_coral_cove_snorkel_1797509838624.jpg',
  highlandVolcanoLake: '/src/assets/images/bali_highland_volcano_lake_1797509855300.jpg',
} as const;

export const REGION_PREVIEW_IMAGES: Record<BaliRegion, string> = {
  Uluwatu: LOCAL_BALI_IMAGES.uluwatuCliff,
  Ubud: LOCAL_BALI_IMAGES.heroTerraces,
  Canggu: LOCAL_BALI_IMAGES.cangguBeachClub,
  Seminyak: LOCAL_BALI_IMAGES.lanternDining,
  'Nusa Penida': LOCAL_BALI_IMAGES.kelingkingPenida,
  'East Bali': LOCAL_BALI_IMAGES.sidemenAgung,
  'North & Kintamani': LOCAL_BALI_IMAGES.highlandVolcanoLake,
  'Sanur & Nusa Dua': LOCAL_BALI_IMAGES.sanurSunrise,
  'West Bali & Tabanan': LOCAL_BALI_IMAGES.jatiluwihWest,
};

export const CATEGORY_PREVIEW_IMAGES: Record<'All' | SpotCategory, string> = {
  All: LOCAL_BALI_IMAGES.duskJungle,
  Temples: LOCAL_BALI_IMAGES.besakihTemple,
  'Fine Dining & Restaurants': LOCAL_BALI_IMAGES.fineDiningPavilion,
  'Beaches & Surf': LOCAL_BALI_IMAGES.sulubanCave,
  'Beach Clubs': LOCAL_BALI_IMAGES.cangguBeachClub,
  'Waterfalls & Nature': LOCAL_BALI_IMAGES.sekumpulWaterfall,
  'Warungs & Cafes': LOCAL_BALI_IMAGES.jungleWarungCafe,
  'Markets & Hidden Gems': LOCAL_BALI_IMAGES.artisanMarket,
};

export const SURPRISE_MOOD_PREVIEW_IMAGES: Record<string, string> = {
  any: LOCAL_BALI_IMAGES.duskJungle,
  temples: LOCAL_BALI_IMAGES.tirtaEmpul,
  dining: LOCAL_BALI_IMAGES.fineDiningPavilion,
  beaches: LOCAL_BALI_IMAGES.diamondBeach,
  nature: LOCAL_BALI_IMAGES.sekumpulWaterfall,
  hidden: LOCAL_BALI_IMAGES.artisanMarket,
};

export const SPOT_PHOTO_BY_ID: Record<string, string> = {
  'uluwatu-temple': LOCAL_BALI_IMAGES.uluwatuCliff,
  'suluban-beach': LOCAL_BALI_IMAGES.sulubanCave,
  'single-fin-uluwatu': LOCAL_BALI_IMAGES.cangguBeachClub,
  'suka-espresso-uluwatu': LOCAL_BALI_IMAGES.jungleWarungCafe,
  'mason-uluwatu': LOCAL_BALI_IMAGES.fineDiningPavilion,
  'tegallalang-rice-terraces': LOCAL_BALI_IMAGES.heroTerraces,
  'tirta-empul': LOCAL_BALI_IMAGES.tirtaEmpul,
  'tanah-lot-temple': LOCAL_BALI_IMAGES.tanahLot,
  'kelingking-beach': LOCAL_BALI_IMAGES.kelingkingPenida,
  'diamond-beach-penida': LOCAL_BALI_IMAGES.diamondBeach,
  'sidemen-rice-valley': LOCAL_BALI_IMAGES.sidemenAgung,
  'besakih-temple': LOCAL_BALI_IMAGES.besakihTemple,
  'sekumpul-waterfall': LOCAL_BALI_IMAGES.sekumpulWaterfall,
  'sanur-sunrise-beach': LOCAL_BALI_IMAGES.sanurSunrise,
  'jatiluwih-rice-terraces': LOCAL_BALI_IMAGES.jatiluwihWest,
  'potato-head-seminyak': LOCAL_BALI_IMAGES.lanternDining,
  'amed-coral-reef': LOCAL_BALI_IMAGES.coralCoveSnorkel,
  'mount-batur-caldera': LOCAL_BALI_IMAGES.highlandVolcanoLake,
};

export function getLocalFallbackImageForSpot(spot: BaliSpot): string {
  switch (spot.category) {
    case 'Fine Dining & Restaurants':
      return spot.region === 'Seminyak' || spot.region === 'Ubud'
        ? LOCAL_BALI_IMAGES.lanternDining
        : LOCAL_BALI_IMAGES.fineDiningPavilion;
    case 'Warungs & Cafes':
      return LOCAL_BALI_IMAGES.jungleWarungCafe;
    case 'Beach Clubs':
      return LOCAL_BALI_IMAGES.cangguBeachClub;
    case 'Markets & Hidden Gems':
      return spot.region === 'North & Kintamani'
        ? LOCAL_BALI_IMAGES.highlandVolcanoLake
        : LOCAL_BALI_IMAGES.artisanMarket;
    case 'Waterfalls & Nature':
      return spot.region === 'North & Kintamani'
        ? LOCAL_BALI_IMAGES.highlandVolcanoLake
        : spot.region === 'Nusa Penida'
          ? LOCAL_BALI_IMAGES.kelingkingPenida
          : LOCAL_BALI_IMAGES.sekumpulWaterfall;
    case 'Beaches & Surf':
      if (spot.region === 'Nusa Penida') return LOCAL_BALI_IMAGES.diamondBeach;
      if (spot.region === 'East Bali' || spot.region === 'West Bali & Tabanan') {
        return LOCAL_BALI_IMAGES.coralCoveSnorkel;
      }
      if (spot.region === 'Sanur & Nusa Dua') return LOCAL_BALI_IMAGES.sanurSunrise;
      return LOCAL_BALI_IMAGES.sulubanCave;
    case 'Temples':
      if (spot.region === 'Uluwatu') return LOCAL_BALI_IMAGES.uluwatuCliff;
      if (spot.region === 'Ubud') return LOCAL_BALI_IMAGES.tirtaEmpul;
      if (spot.region === 'Canggu' || spot.region === 'Seminyak') return LOCAL_BALI_IMAGES.tanahLot;
      if (spot.region === 'North & Kintamani') return LOCAL_BALI_IMAGES.highlandVolcanoLake;
      return LOCAL_BALI_IMAGES.besakihTemple;
    default:
      return REGION_PREVIEW_IMAGES[spot.region] ?? LOCAL_BALI_IMAGES.duskJungle;
  }
}

export function resolveSpotImage(spot: BaliSpot): { primaryUrl: string; fallbackUrl: string } {
  const fallbackUrl = getLocalFallbackImageForSpot(spot);
  const explicit = spot.imageUrl?.trim();
  const mapped = SPOT_PHOTO_BY_ID[spot.id];
  return {
    primaryUrl: explicit || mapped || fallbackUrl,
    fallbackUrl,
  };
}
