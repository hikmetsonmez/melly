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

export const SURPRISE_MOOD_PREVIEW_IMAGES: Record<
  'any' | 'temples' | 'dining' | 'beaches' | 'nature' | 'hidden',
  string
> = {
  any: LOCAL_BALI_IMAGES.duskJungle,
  temples: LOCAL_BALI_IMAGES.tirtaEmpul,
  dining: LOCAL_BALI_IMAGES.fineDiningPavilion,
  beaches: LOCAL_BALI_IMAGES.diamondBeach,
  nature: LOCAL_BALI_IMAGES.sekumpulWaterfall,
  hidden: LOCAL_BALI_IMAGES.artisanMarket,
};

/**
 * Verified real Bali photographs (Wikimedia Commons & CC-licensed travel photography)
 * plus bespoke local Bali photographs for boutique dining, clubs, warungs, and hidden lanes.
 * Every spot also resolves a guaranteed local `/src/assets/images/*.jpg` fallback.
 */
export const SPOT_PHOTO_BY_ID: Record<string, string> = {
  // Uluwatu & Bukit Peninsula
  'padang-padang-beach':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Padang_Padang_Beach%2C_Bali%2C_Indonesia_RT.jpg/1280px-Padang_Padang_Beach%2C_Bali%2C_Indonesia_RT.jpg',
  'bingin-beach': 'https://live.staticflickr.com/3459/4554099585_094e435907_b.jpg',
  'melasti-beach':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Uluwatu_scenery.jpg/1280px-Uluwatu_scenery.jpg',
  'nyang-nyang-beach': 'https://live.staticflickr.com/3951/14921663704_85f1537e17_b.jpg',
  'single-fin-uluwatu': 'https://live.staticflickr.com/7507/16235218455_5a596244fe_b.jpg',
  'savaya-el-kabron': LOCAL_BALI_IMAGES.cangguBeachClub,
  'sundays-beach-club': LOCAL_BALI_IMAGES.coralCoveSnorkel,
  'suka-espresso-uluwatu': LOCAL_BALI_IMAGES.jungleWarungCafe,
  'mason-uluwatu': LOCAL_BALI_IMAGES.fineDiningPavilion,
  'ulu-cliffhouse-ocean-deck': LOCAL_BALI_IMAGES.cangguBeachClub,
  'kubu-beach-ayana': LOCAL_BALI_IMAGES.lanternDining,
  'jimbaran-bay-seafood': 'https://live.staticflickr.com/7347/16392771680_2d6f85cda5_b.jpg',
  'gwk-cultural-park':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/View_north_over_Bali_from_Garuda_Wisnu_Kencana_Cultural_Park.jpg/1280px-View_north_over_Bali_from_Garuda_Wisnu_Kencana_Cultural_Park.jpg',
  'green-bowl-beach':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Uluwatu_Cliffs%2C_Bali.jpg/1280px-Uluwatu_Cliffs%2C_Bali.jpg',
  'balangan-beach-cliff':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Balangan_Beach.PNG/1280px-Balangan_Beach.PNG',
  'kala-bingin-restaurant': LOCAL_BALI_IMAGES.fineDiningPavilion,

  // Ubud & Central Highlands
  'leke-leke-waterfall':
    'https://upload.wikimedia.org/wikipedia/commons/3/34/Bali_-_Leke_Leke_Waterfall_%282025%29_-_img_11.jpg',
  'tukad-cepung-waterfall': 'https://live.staticflickr.com/2930/32976383603_54b025e7b2_b.jpg',
  'taman-beji-griya': LOCAL_BALI_IMAGES.tirtaEmpul,
  'pura-gunung-lebah':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Campuhan_Ridge_Walk%2C_Ubud%2C_Bali_%2815003626658%29.jpg/1280px-Campuhan_Ridge_Walk%2C_Ubud%2C_Bali_%2815003626658%29.jpg',
  'sacred-monkey-forest': 'https://live.staticflickr.com/5564/14437675034_76cc1139a6_b.jpg',
  'sari-organik-ubud': 'https://live.staticflickr.com/2501/3763968489_84cfe01d27_b.jpg',
  'kajeng-rice-field-market': 'https://live.staticflickr.com/54/205215470_b09b5f232e_b.jpg',
  'mozaic-restaurant-ubud': LOCAL_BALI_IMAGES.lanternDining,
  'hujan-locale-ubud': LOCAL_BALI_IMAGES.fineDiningPavilion,
  'warung-ibu-oka-ubud': 'https://live.staticflickr.com/3542/3774481246_2a06c6fc09_b.jpg',
  'goa-gajah-temple': 'https://live.staticflickr.com/65535/49289694166_1e691e07dc_b.jpg',
  'pura-gunung-kawi-tampaksiring':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Gunung_Kawi_Temple_in_Tampaksiring_-_Bali.jpg/1280px-Gunung_Kawi_Temple_in_Tampaksiring_-_Bali.jpg',
  'pura-taman-saraswati':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Pura_Taman_Saraswati_%28Ubud%2C_Bali%2C_Indonesia%29.jpg/1280px-Pura_Taman_Saraswati_%28Ubud%2C_Bali%2C_Indonesia%29.jpg',
  'kanto-lampo-waterfall':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Kanto_lampo.jpg/1280px-Kanto_lampo.jpg',
  'blanca-museo-neka-ubud':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Antonio_Blanco_le_mus%C3%A9e.JPG/1280px-Antonio_Blanco_le_mus%C3%A9e.JPG',
  'ubud-royal-palace-market':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Market_of_Ubud_200507.jpg/1280px-Market_of_Ubud_200507.jpg',

  // Canggu, Pererenan & West Coast
  'batu-bolong-canggu': 'https://live.staticflickr.com/2618/4136786567_b0083ee36d_b.jpg',
  'warung-mendez-pererenan': LOCAL_BALI_IMAGES.jungleWarungCafe,
  'love-anchor-canggu': LOCAL_BALI_IMAGES.artisanMarket,
  'biliq-munggu-canggu': LOCAL_BALI_IMAGES.jungleWarungCafe,
  'la-brisa-echo-beach':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Beach_Club_Canggu.jpg/1280px-Beach_Club_Canggu.jpg',
  'the-lawn-canggu': 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Mari_beach_club.jpg',
  'skool-kitchen-canggu': LOCAL_BALI_IMAGES.fineDiningPavilion,
  'luma-canggu': LOCAL_BALI_IMAGES.lanternDining,
  'mosto-berawa': LOCAL_BALI_IMAGES.fineDiningPavilion,
  'woods-pererenan': LOCAL_BALI_IMAGES.jungleWarungCafe,
  'warung-varuna-canggu':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Warung_Bu_Tika.jpg/1280px-Warung_Bu_Tika.jpg',
  'pererenan-seseh-beach': 'https://live.staticflickr.com/2655/4221414920_19d32caac5_b.jpg',

  // Seminyak & Petitenget
  'seminyak-beach-desa': 'https://live.staticflickr.com/6086/6095882458_f11aae5200_b.jpg',
  'petitenget-temple':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Seminyak_TempleDoors.JPG/1280px-Seminyak_TempleDoors.JPG',
  'warung-local-seminyak': LOCAL_BALI_IMAGES.jungleWarungCafe,
  'kayu-aya-garden-lanes': LOCAL_BALI_IMAGES.artisanMarket,
  'merah-putih-seminyak': LOCAL_BALI_IMAGES.fineDiningPavilion,
  'bambu-restaurant-seminyak': LOCAL_BALI_IMAGES.lanternDining,
  'sarong-seminyak': LOCAL_BALI_IMAGES.lanternDining,
  'ku-de-ta-seminyak': LOCAL_BALI_IMAGES.cangguBeachClub,
  'sisterfields-revolver-seminyak': LOCAL_BALI_IMAGES.jungleWarungCafe,
  'double-six-beach-seminyak': 'https://live.staticflickr.com/1467/23455302064_f8e2432fb2_b.jpg',
  'nyaman-gallery-seminyak': LOCAL_BALI_IMAGES.artisanMarket,

  // Nusa Penida, Lembongan & Ceningan
  'broken-beach-billabong':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/The_beauty_of_Broken_Beach%2C_Bali.jpg/1280px-The_beauty_of_Broken_Beach%2C_Bali.jpg',
  'rumah-pohon-molenteng':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Amazing_Tree_House_at_Nusa_Penida.jpg/1280px-Amazing_Tree_House_at_Nusa_Penida.jpg',
  'crystal-bay-penida': 'https://live.staticflickr.com/3895/14449081782_8ebdfea51f_b.jpg',
  'pura-goa-giri-putri': 'https://live.staticflickr.com/1253/1368752197_bef3f06a95_b.jpg',
  'manta-point-penida':
    'https://upload.wikimedia.org/wikipedia/commons/0/0d/Angels_Billabong_%28142797899%29.jpeg',
  'teletubbies-hill-penida': LOCAL_BALI_IMAGES.duskJungle,
  'devils-tear-lembongan': 'https://live.staticflickr.com/8248/8605219179_34f8928b1f_b.jpg',
  'blue-lagoon-ceningan': 'https://live.staticflickr.com/7399/13969363589_0bdf04f9a0_b.jpg',
  'mangrove-forest-lembongan': 'https://live.staticflickr.com/7562/15826778142_0a839259a4_b.jpg',
  'amok-sunset-penida': LOCAL_BALI_IMAGES.cangguBeachClub,

  // East Bali: Sidemen, Besakih & Amed
  'usat-liberty-tulamben':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Growing_Habitat_%28220482421%29.jpeg/1280px-Growing_Habitat_%28220482421%29.jpeg',
  'jemeluk-bay-amed': 'https://live.staticflickr.com/675/20441964403_65a0ec2e03_b.jpg',
  'tirta-gangga-water-palace':
    'https://upload.wikimedia.org/wikipedia/commons/d/dc/Tirta_Gangga_Rice_Paddies.jpg',
  'sidemen-endek-weaving': 'https://live.staticflickr.com/7033/6462686437_71e12e87ae_b.jpg',
  'lempuyang-temple': 'https://live.staticflickr.com/6228/6220103084_a7137a9182_b.jpg',
  'taman-ujung-water-palace': 'https://live.staticflickr.com/7305/14040919246_f48e2d72e0_b.jpg',
  'tenganan-bali-aga': 'https://live.staticflickr.com/3120/2586135528_74ba547b46_b.jpg',
  'virgin-beach-karangasem':
    'https://upload.wikimedia.org/wikipedia/commons/d/dc/Ombak_Virgin_Beach_Karangasem_Bali.jpg',
  'asri-dining-sidemen': LOCAL_BALI_IMAGES.fineDiningPavilion,
  'gembleng-waterfall-sidemen': 'https://live.staticflickr.com/4023/34791632774_a5019aee7f_b.jpg',
  'bias-tugel-padangbai':
    'https://upload.wikimedia.org/wikipedia/commons/d/dd/SECRET_BEACH_PANTAI_PASIR_PUTIH_EAST_BALI.jpg',

  // North Bali, Munduk & Kintamani
  'ulun-danu-beratan': 'https://live.staticflickr.com/1741/28973225968_85fa1ec084_b.jpg',
  'mount-batur-ridge':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Sunrise_on_Mount_Batur_-_panoramio.jpg/1280px-Sunrise_on_Mount_Batur_-_panoramio.jpg',
  'munduk-melanting-waterfalls': 'https://live.staticflickr.com/5169/5343373147_56a5cbc8f2_b.jpg',
  'twin-lakes-wanagiri': 'https://live.staticflickr.com/576/21482029296_5400deca79_b.jpg',
  'pura-ulun-danu-batur': 'https://live.staticflickr.com/3692/9529503294_116aeb968c_b.jpg',
  'banyumala-twin-waterfalls':
    'https://upload.wikimedia.org/wikipedia/commons/7/77/Banyumala_Waterfall.jpg',
  'aling-aling-waterfall': LOCAL_BALI_IMAGES.sekumpulWaterfall,
  'lovina-beach-dolphins': 'https://live.staticflickr.com/3932/15437510482_5d55941b90_b.jpg',
  'banjar-hot-springs-vihara':
    'https://upload.wikimedia.org/wikipedia/commons/4/42/Brahmavihara_Arama_Bali.jpg',
  'gitgit-waterfall-buleleng': 'https://live.staticflickr.com/7534/16347761545_7798b9e7fe_b.jpg',
  'akasa-paperhills-kintamani': 'https://live.staticflickr.com/8083/8401602056_9037537ca1_b.jpg',
  'munduk-moding-coffee-dining': 'https://live.staticflickr.com/65535/52462235926_55ceae39b5_b.jpg',

  // Sanur & Nusa Dua
  'warung-mak-beng-sanur': 'https://live.staticflickr.com/8749/16967789742_b7a7f5a58d_b.jpg',
  'pura-blanjong-sanur': 'https://live.staticflickr.com/7180/6989491565_c2a7ae937d_b.jpg',
  'le-mayeur-museum-sanur':
    'https://upload.wikimedia.org/wikipedia/commons/5/54/Puri_Lukisan_Museum_%2817032156926%29.jpg',
  'sindhu-night-market-sanur': 'https://live.staticflickr.com/65535/51562293099_edbb40ddae_b.jpg',
  'waterblow-nusa-dua': 'https://live.staticflickr.com/4474/37781456082_9e2bc54082_b.jpg',
  'koral-aquarium-nusa-dua': LOCAL_BALI_IMAGES.coralCoveSnorkel,

  // West Bali & Tabanan
  'pura-luhur-batukaru': 'https://live.staticflickr.com/8011/7166033329_830db3ba42_b.jpg',
  'menjangan-island-west-bali': 'https://live.staticflickr.com/904/41001042875_2e04dd6968_b.jpg',
  'pemuteran-biorock-bay': 'https://live.staticflickr.com/1382/1427149617_aef509dcfc_b.jpg',
  'medewi-surf-point': 'https://live.staticflickr.com/123/369296684_f8939d7d87_b.jpg',
  'pura-rambut-siwi': 'https://live.staticflickr.com/487/18288181750_2214685905_b.jpg',
  'balian-beach-village': 'https://live.staticflickr.com/7568/15671359813_c5d7e06c6d_b.jpg',
  'taman-ayun-mengwi': 'https://live.staticflickr.com/7425/13992576184_271a66ce8c_b.jpg',
};

/**
 * Deterministic local Bali photograph fallback guaranteed to exist on disk.
 * Ensures zero broken images or imageless cards for every curated and custom spot.
 */
export function getLocalFallbackImageForSpot(spot: Pick<BaliSpot, 'id' | 'region' | 'category'>): string {
  // Prefer category-specific bespoke photography first for strong visual match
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

export function resolveSpotImage(spot: Pick<BaliSpot, 'id' | 'region' | 'category' | 'imageUrl'>): {
  primaryUrl: string;
  fallbackUrl: string;
} {
  const fallbackUrl = getLocalFallbackImageForSpot(spot);
  const explicit = spot.imageUrl?.trim();
  const mapped = SPOT_PHOTO_BY_ID[spot.id];
  const primaryUrl = explicit || mapped || fallbackUrl;
  return { primaryUrl, fallbackUrl };
}
