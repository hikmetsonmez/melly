import type { BaliSpot, RegionChapterMeta } from '../types/bali';

export const HERO_IMAGE_URL = '/src/assets/images/bali_dusk_hero_jungle_1797499778298.jpg';

export const REGION_CHAPTERS: RegionChapterMeta[] = [
  {
    id: 'Uluwatu',
    slug: 'region-uluwatu',
    chapterNumber: '01',
    title: 'Uluwatu & Bukit Peninsula',
    subtitle: 'Semenanjung Bukit · Southern Limestone Cliffs',
    tagline: '70-meter sea cliffs, reef-break barrels, cave coves, and lantern-lit clifftop sunsets',
    overview:
      'Bali’s dramatic southern peninsula trades flat beaches for sheer white limestone cliffs, hidden staircase coves, world-class left-hand reef surf breaks, and iconic clifftop temples and sunset lounges.',
    transportTip:
      'Scooter or private driver recommended. Major junctions bottleneck from 16:00–19:00 before sunset—leave early for Kecak or beach clubs.',
    bestWindow: 'Dry season surf (Apr–Oct) · Sunset 17:45–18:30',
    coordinatesLabel: '8.829°S, 115.085°E',
    leadSpotId: 'uluwatu-temple',
  },
  {
    id: 'Ubud',
    slug: 'region-ubud',
    chapterNumber: '02',
    title: 'Ubud & Central Highlands',
    subtitle: 'Gianyar & Bangli · Sacred Jungle & Subak Valleys',
    tagline: 'Misty emerald rice terraces, hidden cave waterfalls, purification springs, and joglo farm cafes',
    overview:
      'Bali’s spiritual and artistic heart sits amid river gorges and terraced hillsides. Step two lanes off the central streets to discover quiet subak footpaths, family warungs, and centuries-old river shrines.',
    transportTip:
      'Start waterfall and terrace trips before 07:30 to beat central Ubud traffic and catch morning mist and sunbeams.',
    bestWindow: '06:30–10:30 for light & mist',
    coordinatesLabel: '8.507°S, 115.262°E',
    leadSpotId: 'tegallalang-rice-terraces',
  },
  {
    id: 'Canggu',
    slug: 'region-canggu',
    chapterNumber: '03',
    title: 'Canggu, Pererenan & West Coast',
    subtitle: 'Badung Barat & Tabanan · Black Sand Surf & Local Warungs',
    tagline: 'Rolling longboard breaks, creative bamboo bazaars, offshore sea shrines, and hidden home-style warungs',
    overview:
      'Stretching from Batu Bolong north through quieter Pererenan toward Tabanan’s volcanic sea temple, Bali’s west coast pairs vibrant surf culture with pockets of deeply authentic neighborhood markets and wartegs.',
    transportTip:
      'Use the Pererenan backroads when heading north toward Tanah Lot to bypass Jalan Pantai Batu Bolong gridlock.',
    bestWindow: '07:00–10:00 surf · 17:00–18:45 dusk',
    coordinatesLabel: '8.659°S, 115.130°E',
    leadSpotId: 'tanah-lot-temple',
  },
  {
    id: 'Seminyak',
    slug: 'region-seminyak',
    chapterNumber: '04',
    title: 'Seminyak & Petitenget',
    subtitle: 'Pantai Seminyak · Coastal Architecture & Culinary Strip',
    tagline: 'Wide twilight shorelines, contemporary Balinese design, ancient coastal temples, and hidden garden lanes',
    overview:
      'Wide walkable golden sand meets bold Indonesian architecture, revered sea temples, and refined dining tucked beside lively local nasi campur counters down quiet residential gangs.',
    transportTip:
      'Very walkable along the beachfront boardwalk from Double Six to Petitenget; use Gojek/Grab bikes for short inland hops.',
    bestWindow: '15:30–21:00 coastal walk & dinner',
    coordinatesLabel: '8.680°S, 115.150°E',
    leadSpotId: 'seminyak-beach-desa',
  },
  {
    id: 'Nusa Penida',
    slug: 'region-nusa-penida',
    chapterNumber: '05',
    title: 'Nusa Penida',
    subtitle: 'Klungkung Islands · Rugged Karst Cliffs & Turquoise Coves',
    tagline: 'Towering coastal headlands, cliff-carved staircases, natural rock arches, and electric sapphire surf',
    overview:
      'Just 45 minutes by fast boat from Sanur Harbor, Nusa Penida delivers raw geological drama—split your island visit between the wild West Coast arches and the sunrise limestone bays of the East.',
    transportTip:
      'Roads are steep and narrow; hire a local island driver rather than riding a scooter unless highly experienced.',
    bestWindow: '2 days / 1 night · Early 07:00 starts',
    coordinatesLabel: '8.751°S, 115.474°E',
    leadSpotId: 'kelingking-beach',
  },
  {
    id: 'East Bali',
    slug: 'region-east-bali',
    chapterNumber: '06',
    title: 'East Bali: Sidemen & Amed',
    subtitle: 'Karangasem · Volcanic Coast & Quiet Mountain Valleys',
    tagline: 'Tranquil Mount Agung rice valleys, handloom Endek weavers, black-sand fishing coves, and shore-entry reefs',
    overview:
      'Far removed from southern traffic, East Bali unfolds in unhurried rhythms—misty emerald terraces beneath Mount Agung in Sidemen, royal stone water gardens, and coral reefs meters off Amed’s volcanic shore.',
    transportTip:
      'Combine Sidemen (1–2 nights) with Amed (1–2 nights) on a scenic coastal-to-highland loop via private car.',
    bestWindow: 'Sunrise views of Mt. Agung (06:00–08:30)',
    coordinatesLabel: '8.485°S, 115.445°E',
    leadSpotId: 'sidemen-rice-valley',
  },
  {
    id: 'North & Kintamani',
    slug: 'region-north-kintamani',
    chapterNumber: '07',
    title: 'North Bali & Kintamani',
    subtitle: 'Bedugul, Munduk & Bangli · Crater Lakes & Cloud Forests',
    tagline: 'Cool mountain mist, floating lake temples, active volcanic calderas, and towering rainforest cascades',
    overview:
      'Bali’s cool northern highlands rise past clove plantations and crater lakes to 1,700-meter volcanic ridges. Expect crisp air, dramatic waterfall canyons, and organic highland Arabica coffee farms.',
    transportTip:
      'Pack a light jacket and rain shell—highland temperatures drop 8–10°C cooler than the southern coast.',
    bestWindow: '03:30 Batur sunrise · 07:30–11:30 waterfalls',
    coordinatesLabel: '8.242°S, 115.187°E',
    leadSpotId: 'sekumpul-waterfall',
  },
];

export const CURATED_BALI_SPOTS: BaliSpot[] = [
  // =========================================================================
  // 01. ULUWATU & BUKIT PENINSULA (10 SPOTS)
  // =========================================================================
  {
    id: 'uluwatu-temple',
    name: 'Pura Luhur Uluwatu Cliff Temple',
    indonesianName: 'Pura Luhur Uluwatu, Pecatu',
    region: 'Uluwatu',
    category: 'Temples',
    shortDescription:
      'Eleventh-century directional sea temple perched 70 meters above Indian Ocean surf with open-air sunset Kecak fire dance.',
    description:
      'One of Bali’s six sacred Sad Kahyangan guardian sanctuaries, Pura Luhur Uluwatu clings to the sheer southwestern limestone cliff of the Bukit Peninsula. Stroll the dramatic clifftop walls before dusk to watch the rhythmic Kecak fire dance against a glowing horizon.',
    lat: -8.8291,
    lng: 115.0849,
    mapsQuery: 'Pura Luhur Uluwatu, Pecatu, Badung, Bali, Indonesia',
    bestTime: '16:30 – 19:00',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Sarong and sash are included at entry. Tuck away sunglasses, earrings, and loose phones around cliffside macaques.',
    localPhrase: {
      indonesian: 'Jam berapa pertunjukan tari Kecak mulai?',
      meaning: 'What time does the Kecak dance performance start?',
    },
    imageUrl: '/src/assets/images/spot_uluwatu_cliff_1797463900708.jpg',
    elevationMeters: 70,
  },
  {
    id: 'suluban-beach',
    name: 'Suluban Beach & Blue Point Cave',
    indonesianName: 'Pantai Suluban, Uluwatu',
    region: 'Uluwatu',
    category: 'Beaches & Surf',
    shortDescription:
      'Iconic limestone sea cave opening onto Uluwatu’s legendary left-hand reef break (The Peak, Racetrack, and Outside Corner).',
    description:
      'Descend terraced cliffside walkways past surf shacks and squeeze through a dramatic natural rock fissure onto wet white sand. At low tide, wander hidden tide pools and watch experienced surfers paddle straight out through the sacred cave channel.',
    lat: -8.8149,
    lng: 115.0884,
    mapsQuery: 'Suluban Beach Blue Point, Pecatu, Uluwatu, Bali, Indonesia',
    bestTime: 'Low tide · 07:30 – 10:30 or 16:30 – 18:15',
    durationHours: 2,
    priceTier: 'Free',
    etiquetteTip:
      'Check daily tide charts before heading down—high tide floods the cave sand completely. Reef break is for advanced surfers.',
    localPhrase: {
      indonesian: 'Apakah air laut sedang surut di pantai?',
      meaning: 'Is the tide low down at the beach right now?',
    },
    imageUrl: '/src/assets/images/spot_suluban_uluwatu_1797499776975.jpg',
    elevationMeters: 8,
  },
  {
    id: 'padang-padang-beach',
    name: 'Padang Padang Beach',
    indonesianName: 'Pantai Labuan Sait, Pecatu',
    region: 'Uluwatu',
    category: 'Beaches & Surf',
    shortDescription:
      'Sheltered white-sand cove reached down a narrow carved stone staircase between towering limestone boulders.',
    description:
      'Framed by dramatic overhanging cliffs and calm turquoise water inside the reef, Padang Padang is Uluwatu’s favorite swimming cove and home to the famous "Balinese Pipeline" outer surf break plus mellower Baby Padang waves for improvers.',
    lat: -8.8112,
    lng: 115.1038,
    mapsQuery: 'Padang Padang Beach, Pecatu, Badung, Bali, Indonesia',
    bestTime: '07:00 – 10:00 (quietest before midday)',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Bring cash for the small cliffside entry booth (approx. 15k IDR). Morning light illuminates the water best with minimal crowds.',
    localPhrase: {
      indonesian: 'Boleh sewa payung pantai untuk dua jam?',
      meaning: 'May I rent a beach umbrella for two hours?',
    },
    topographicTone: 'ocean',
    elevationMeters: 5,
  },
  {
    id: 'bingin-beach',
    name: 'Bingin Beach & Impossibles Reef',
    indonesianName: 'Pantai Bingin, Pecatu',
    region: 'Uluwatu',
    category: 'Beaches & Surf',
    shortDescription:
      'Laid-back cliffside surf enclave with cascading stairs, fast hollow left-hand barrels, and sunset grilled seafood shacks.',
    description:
      'Winding stone steps weave past whitewashed surf guesthouses down to a tight-knit cove where hollow turquoise barrels peel cleanly over shallow coral reef. Stay through dusk for freshly grilled red snapper with sambal matah right on the sand.',
    lat: -8.8056,
    lng: 115.1131,
    mapsQuery: 'Bingin Beach, Pecatu, Badung, Bali, Indonesia',
    bestTime: 'Mid-tide surf · 17:00 – 20:00 sunset dinner',
    durationHours: 3,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Wear comfortable sandals for the steep multi-tier cliff descent and pack reef booties if paddling out at low tide.',
    localPhrase: {
      indonesian: 'Ikan bakar dengan sambal matah, satu porsi.',
      meaning: 'One serving of grilled fish with Balinese shallot relish.',
    },
    topographicTone: 'amber',
    elevationMeters: 14,
  },
  {
    id: 'melasti-beach',
    name: 'Melasti Beach Limestone Pass',
    indonesianName: 'Pantai Melasti, Ungasan',
    region: 'Uluwatu',
    category: 'Beaches & Surf',
    shortDescription:
      'Sweeping crystal-clear white sand beach reached via a monumental winding road sliced directly through sheer limestone cliffs.',
    description:
      'Unlike Uluwatu’s tiny staircases, Melasti opens wide along the southernmost tip of Bali with brilliant aquamarine shallows, dramatic carved limestone canyon walls, twin coastal pavilions, and calmer swimming bays.',
    lat: -8.8482,
    lng: 115.1607,
    mapsQuery: 'Melasti Beach, Ungasan, Badung, Bali, Indonesia',
    bestTime: '08:30 – 11:30 or 16:00 – 18:15',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Pull over safely only at designated cliff viewpoints along the canyon descent. Sun loungers are available from local beach vendors.',
    localPhrase: {
      indonesian: 'Apakah aman untuk berenang di sebelah sini?',
      meaning: 'Is it safe to swim on this side?',
    },
    topographicTone: 'ocean',
    elevationMeters: 6,
  },
  {
    id: 'nyang-nyang-beach',
    name: 'Nyang Nyang Wild White Shore',
    indonesianName: 'Pantai Nyang Nyang, Pecatu',
    region: 'Uluwatu',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Kilometer-long untouched white-sand coastline backed by dramatic green coastal cliffs and paragliding thermals.',
    description:
      'Just east of Uluwatu Temple, a steep paved lane drops down the cliff face onto one of the widest, least developed beaches in South Bali—ideal for quiet barefoot walks, wild ocean spray, and peaceful golden hour solitude.',
    lat: -8.8398,
    lng: 115.0933,
    mapsQuery: 'Nyang Nyang Beach, Pecatu, Badung, Bali, Indonesia',
    bestTime: '08:00 – 11:00 or 16:00 – 18:00',
    durationHours: 2.5,
    priceTier: 'Free',
    etiquetteTip:
      'Carry drinking water and sunscreen; small local shuttle ojek bikes are usually available if you prefer not to hike back up.',
    localPhrase: {
      indonesian: 'Berapa biaya ojek untuk naik ke atas?',
      meaning: 'How much for a motorbike lift back up the hill?',
    },
    topographicTone: 'jade',
    elevationMeters: 95,
  },
  {
    id: 'single-fin-uluwatu',
    name: 'Single Fin Cliffside Deck',
    indonesianName: 'Single Fin Bali, Pantai Suluban',
    region: 'Uluwatu',
    category: 'Beach Clubs',
    shortDescription:
      'Multi-level clifftop surf institution perched directly above the Uluwatu break with legendary Sunday sunset sessions.',
    description:
      'An essential Bukit Peninsula landmark offering front-row balconies over surging Indian Ocean barrels. Relaxed coffees and poke bowls by morning give way to acoustic sets, cold Bintang, and electric Sunday night DJ energy.',
    lat: -8.8147,
    lng: 115.0887,
    mapsQuery: 'Single Fin Bali, Jl. Labuansait, Pecatu, Uluwatu, Bali, Indonesia',
    bestTime: '16:00 – 20:30 (especially Sundays)',
    durationHours: 2.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Reserve a cliff-rail table 2–3 days ahead for Sunday sunset sessions; weekday afternoons are easy walk-ins.',
    localPhrase: {
      indonesian: 'Apakah ada meja di balkon menghadap laut?',
      meaning: 'Is there an available table on the ocean-facing balcony?',
    },
    topographicTone: 'amber',
    elevationMeters: 42,
  },
  {
    id: 'savaya-el-kabron',
    name: 'Savaya & El Kabron Cliff Lounges',
    indonesianName: 'Savaya Ungasan & El Kabron Pecatu',
    region: 'Uluwatu',
    category: 'Beach Clubs',
    shortDescription:
      'Architectural glass-and-limestone cliffside clubs towering 100 meters over the ocean with infinity pools and international DJs.',
    description:
      'For high-design dusk atmosphere on the Bukit, choose between Savaya’s dramatic cantilevered crystal cube above Ungasan’s cliffs or El Kabron’s Mediterranean circular infinity pool, Spanish tapas, and uninterrupted sunset panoramas.',
    lat: -8.8427,
    lng: 115.1342,
    mapsQuery: 'Savaya Bali, Jl. Belimbing Sari, Pecatu, Bali, Indonesia',
    bestTime: '15:30 – 21:00',
    durationHours: 3.5,
    priceTier: 'Upscale',
    etiquetteTip:
      'Check dress codes and daybed minimum spends online ahead of arrival; book a return driver in advance for late evenings.',
    localPhrase: {
      indonesian: 'Saya sudah punya reservasi atas nama saya.',
      meaning: 'I already have a reservation under my name.',
    },
    topographicTone: 'volcanic',
    elevationMeters: 105,
  },
  {
    id: 'sundays-beach-club',
    name: 'Sundays Beach Club Cove',
    indonesianName: 'Sundays Beach Club, Ungasan',
    region: 'Uluwatu',
    category: 'Beach Clubs',
    shortDescription:
      'Private white-sand lagoon reached via clifftop inclinator featuring calm snorkeling water, kayaks, and twilight beach bonfires.',
    description:
      'Ride the scenic cliffside inclinator down to a pristine turquoise bay sheltered by towering limestone walls. Spend the afternoon paddleboarding over clear coral shallows before gathering around crackling beachside fire pits after sunset.',
    lat: -8.8442,
    lng: 115.1494,
    mapsQuery: 'Sundays Beach Club, Jl. Pantai Selatan Gau, Ungasan, Bali, Indonesia',
    bestTime: '10:00 – 19:30',
    durationHours: 4,
    priceTier: 'Upscale',
    etiquetteTip:
      'Day passes include water sports equipment and food/beverage credit; arrive before noon for prime beachfront beanbags.',
    localPhrase: {
      indonesian: 'Di mana tempat meminjam alat snorkeling?',
      meaning: 'Where can I borrow snorkeling gear?',
    },
    topographicTone: 'ocean',
    elevationMeters: 3,
  },
  {
    id: 'suka-espresso-uluwatu',
    name: 'Suka Espresso & Labuan Sait Warungs',
    indonesianName: 'Jl. Labuansait Coffee & Warung Strip',
    region: 'Uluwatu',
    category: 'Warungs & Cafes',
    shortDescription:
      'Bukit’s specialty coffee and surf-fuel corridor pairing roasted Indonesian beans at Suka & BGS with hearty family warungs.',
    description:
      'Along the lively Labuan Sait road leading toward Padang Padang, start your morning with single-origin Kintamani espresso at Suka Espresso or BGS surf coffee bar, then duck into local cliffside warungs for fragrant nasi goreng and fresh lime juice.',
    lat: -8.8141,
    lng: 115.1098,
    mapsQuery: 'Suka Espresso Uluwatu, Jl. Labuansait, Pecatu, Bali, Indonesia',
    bestTime: '07:30 – 11:30 breakfast · 12:30 – 14:30 warung lunch',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Small family warungs prefer cash (IDR) while specialty cafes accept cards and QRIS.',
    localPhrase: {
      indonesian: 'Satu es kopi susu dan nasi campur tidak pedas.',
      meaning: 'One iced milk coffee and mild nasi campur, please.',
    },
    topographicTone: 'amber',
    elevationMeters: 52,
  },

  // =========================================================================
  // 02. UBUD & CENTRAL HIGHLANDS (9 SPOTS)
  // =========================================================================
  {
    id: 'tegallalang-rice-terraces',
    name: 'Tegallalang Rice Terraces',
    indonesianName: 'Terasering Sawah Tegallalang',
    region: 'Ubud',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Iconic emerald valley terraces shaped by the thousand-year-old Subak cooperative water irrigation heritage.',
    description:
      'Carved dramatically across the hillside north of Ubud, Tegallalang showcases Bali’s UNESCO-recognized Subak tradition. Arrive just after sunrise when cool valley mist lifts through coconut palms and farmers tend the lower tiers.',
    lat: -8.4312,
    lng: 115.2793,
    mapsQuery: 'Tegallalang Rice Terrace, Gianyar, Bali, Indonesia',
    bestTime: '06:30 – 09:00',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Carry small IDR notes (10k–20k) for local farmer trail donations and stick to designated earthen ridges.',
    localPhrase: {
      indonesian: 'Permisi, boleh saya lewat jalur ini?',
      meaning: 'Excuse me, may I walk along this path?',
    },
    imageUrl: '/src/assets/images/bali_hero_terraces_1797463899540.jpg',
    elevationMeters: 620,
  },
  {
    id: 'tirta-empul',
    name: 'Tirta Empul Sacred Water Temple',
    indonesianName: 'Pura Tirta Empul, Tampaksiring',
    region: 'Ubud',
    category: 'Temples',
    shortDescription:
      'Ancient 926 AD mountain spring complex renowned for its mossy carved volcanic stone melukat purification fountains.',
    description:
      'Built around a bubbling crystal-clear natural spring, Tirta Empul remains one of Bali’s most revered spiritual sanctuaries. Visitors may respectfully observe or join the melukat cleansing ritual moving left to right beneath the cool stone spouts.',
    lat: -8.4157,
    lng: 115.3153,
    mapsQuery: 'Pura Tirta Empul, Tampaksiring, Gianyar, Bali, Indonesia',
    bestTime: '07:30 – 09:30',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Rent a dedicated green water sarong inside before entering the purification pool; keep voices hushed around active prayers.',
    localPhrase: {
      indonesian: 'Di mana saya bisa menyewa kain sarung untuk melukat?',
      meaning: 'Where can I rent a sarong for the water purification ritual?',
    },
    imageUrl: '/src/assets/images/spot_tirta_empul_1797463903468.jpg',
    elevationMeters: 540,
  },
  {
    id: 'leke-leke-waterfall',
    name: 'Leke Leke Jungle Ravine Waterfall',
    indonesianName: 'Air Terjun Leke-Leke, Mekarsari',
    region: 'Ubud',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Secluded slender waterfall plunging into a lush fern-draped amphitheater reached across bamboo footbridges.',
    description:
      'Tucked in a verdant mountain ravine north of Ubud, Leke Leke trades tour-bus crowds for a peaceful 15-minute rainforest walk over rickety bamboo bridges and wild ginger plants leading to a cool emerald plunge basin.',
    lat: -8.3627,
    lng: 115.1749,
    mapsQuery: 'Leke-Leke Waterfall, Mekarsari, Baturiti, Bali, Indonesia',
    bestTime: '07:30 – 10:00',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Trail stones get slick after tropical showers—wear grip sandals or water shoes.',
    localPhrase: {
      indonesian: 'Berapa menit jalan kaki ke air terjun?',
      meaning: 'How many minutes is the walk to the waterfall?',
    },
    topographicTone: 'jade',
    elevationMeters: 780,
  },
  {
    id: 'tukad-cepung-waterfall',
    name: 'Tukad Cepung Cave Waterfall',
    indonesianName: 'Air Terjun Tukad Cepung, Bangli',
    region: 'Ubud',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Ethereal cascade hidden inside a circular sandstone canyon where mid-morning sunlight cuts down in glowing shafts.',
    description:
      'Wade ankle-deep through a narrow mossy river gorge into a cathedral-like stone cave. Between 09:30 and 11:30 on clear mornings, golden sunbeams pierce the jungle canopy above and illuminate drifting waterfall mist.',
    lat: -8.4408,
    lng: 115.3867,
    mapsQuery: 'Tukad Cepung Waterfall, Tembuku, Bangli, Bali, Indonesia',
    bestTime: '09:00 – 11:30 (sunbeam window)',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Expect to wade shin-deep over smooth canyon stones—pack a waterproof pouch for your phone.',
    localPhrase: {
      indonesian: 'Apakah air sungai cukup tenang hari ini?',
      meaning: 'Is the river stream calm today?',
    },
    topographicTone: 'mist',
    elevationMeters: 460,
  },
  {
    id: 'taman-beji-griya',
    name: 'Taman Beji Griya Sacred Waterfall',
    indonesianName: 'Air Terjun Taman Beji Griya, Punggul',
    region: 'Ubud',
    category: 'Temples',
    shortDescription:
      'Hidden temple canyon waterfall dedicated to authentic Balinese Melukat blessings amid carved grottoes.',
    description:
      'Far quieter than commercialized water parks, this sacred temple complex west of Ubud invites visitors into moss-covered stone caves and twin canyon cascades guided by local temple hosts for traditional Balinese purification ceremonies.',
    lat: -8.5236,
    lng: 115.2073,
    mapsQuery: 'Taman Beji Griya Waterfall, Punggul, Abiansemal, Bali, Indonesia',
    bestTime: '08:00 – 11:00',
    durationHours: 2.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Modest swimwear under a temple sarong is required; offerings (canang sari) and sarongs are provided on-site.',
    localPhrase: {
      indonesian: 'Terima kasih banyak atas bimbingannya.',
      meaning: 'Thank you very much for your guidance.',
    },
    topographicTone: 'jade',
    elevationMeters: 210,
  },
  {
    id: 'pura-gunung-lebah',
    name: 'Pura Gunung Lebah & Campuhan Ridge',
    indonesianName: 'Pura Gunung Lebah & Bukit Campuhan',
    region: 'Ubud',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Eighth-century river-confluence sanctuary opening onto Ubud’s serene two-kilometer highland ridge footpath.',
    description:
      'Begin at the tranquil mossy courtyards of Pura Gunung Lebah where two sacred rivers meet, then climb onto the paved Campuhan Ridge spine curving past waving alang-alang grass toward artisan studios in Bangkiang Sidem.',
    lat: -8.5037,
    lng: 115.2548,
    mapsQuery: 'Campuhan Ridge Walk, Ubud, Gianyar, Bali, Indonesia',
    bestTime: '06:00 – 08:00 or 16:45 – 18:15',
    durationHours: 1.5,
    priceTier: 'Free',
    etiquetteTip:
      'Exposed hilltop trail with minimal shade—walk early morning and stop at a ridge cafe for fresh young coconut.',
    localPhrase: {
      indonesian: 'Boleh pesan kelapa muda dingin satu?',
      meaning: 'Could I order one cold young coconut?',
    },
    topographicTone: 'mist',
    elevationMeters: 240,
  },
  {
    id: 'sacred-monkey-forest',
    name: 'Sacred Monkey Forest Sanctuary',
    indonesianName: 'Mandala Suci Wenara Wana, Ubud',
    region: 'Ubud',
    category: 'Temples',
    shortDescription:
      'Ancient nutmeg rainforest reserve sheltering 14th-century moss-draped stone bridges, banyan roots, and long-tailed macaques.',
    description:
      'Rooted in the Balinese philosophy of Tri Hita Karana—harmony between people, nature, and spirit—Wenara Wana winds through towering banyan canopies, sacred cremation temples, and cool shaded ravine walkways.',
    lat: -8.5194,
    lng: 115.2606,
    mapsQuery: 'Sacred Monkey Forest Sanctuary, Ubud, Bali, Indonesia',
    bestTime: '08:30 – 10:30',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Leave snacks and plastic bags behind, keep zippers closed, and avoid direct eye contact or reaching toward macaques.',
    localPhrase: {
      indonesian: 'Di mana arah pintu keluar utama?',
      meaning: 'Which way is the main exit?',
    },
    topographicTone: 'jade',
    elevationMeters: 215,
  },
  {
    id: 'sari-organik-ubud',
    name: 'Sari Organik & Subak Joglo Cafes',
    indonesianName: 'Warung Bodag Maliah, Subak Sok Wayah',
    region: 'Ubud',
    category: 'Warungs & Cafes',
    shortDescription:
      'Open-air wooden joglo farm kitchen reachable only by foot along active rice-paddy irrigation paths above Ubud.',
    description:
      'Escape central Ubud’s scooter hum with a 20-minute scenic walk past hand-tended paddies, duck ponds, and small painters’ workshops to reach farm-to-table salads, roasted Balinese coffee, and panoramic terrace dining.',
    lat: -8.4979,
    lng: 115.2591,
    mapsQuery: 'Sari Organik, Subak Sok Wayah, Ubud, Bali, Indonesia',
    bestTime: '08:30 – 11:30 or 15:30 – 17:30',
    durationHours: 2,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Path is foot and narrow motorbike only—walk in from Jalan Raya Ubud and yield calmly to passing local farmers.',
    localPhrase: {
      indonesian: 'Makanannya segar sekali, terima kasih.',
      meaning: 'The food is very fresh, thank you.',
    },
    topographicTone: 'amber',
    elevationMeters: 265,
  },
  {
    id: 'kajeng-rice-field-market',
    name: 'Kajeng Rice Field Walk & Penestanan Warungs',
    indonesianName: 'Jalan Kajeng & Desa Penestanan, Ubud',
    region: 'Ubud',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Quiet back-lane artisan walkway lined with family woodcarvers, organic stalls, and generations-old Balinese warungs.',
    description:
      'Skip the crowded souvenir stalls and stroll north up Jalan Kajeng onto narrow paddy tracks where local artisans sell hand-carved crafts outside their family compounds, then enjoy authentic sate lilit and nasi campur in neighboring Penestanan.',
    lat: -8.5021,
    lng: 115.2614,
    mapsQuery: 'Kajeng Rice Field Walk, Ubud, Gianyar, Bali, Indonesia',
    bestTime: '07:30 – 11:00',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Carry small bills for direct purchases from independent village artisans and neighborhood warungs.',
    localPhrase: {
      indonesian: 'Apakah ini buatan tangan sendiri?',
      meaning: 'Is this handmade by you?',
    },
    topographicTone: 'jade',
    elevationMeters: 235,
  },

  // =========================================================================
  // 03. CANGGU, PERERENAN & WEST COAST (5 SPOTS)
  // =========================================================================
  {
    id: 'tanah-lot-temple',
    name: 'Tanah Lot Volcanic Sea Temple',
    indonesianName: 'Pura Tanah Lot, Tabanan',
    region: 'Canggu',
    category: 'Temples',
    shortDescription:
      'Iconic offshore dark volcanic rock shrine circled by pounding west-coast surf at high tide and walkable reefs at low tide.',
    description:
      'Just 25 minutes northwest of Canggu along coastal rice fields, Tanah Lot honors Balinese sea deities atop an ocean-carved basalt islet. At low tide, walk across glistening black sand to receive fresh holy spring water at the shrine’s base.',
    lat: -8.6212,
    lng: 115.0868,
    mapsQuery: 'Tanah Lot Temple, Beraban, Tabanan, Bali, Indonesia',
    bestTime: '16:45 – 18:45 sunset',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Only worshippers may ascend the upper temple steps; check tide schedules if hoping to walk across to the rock base.',
    localPhrase: {
      indonesian: 'Jam berapa matahari terbenam hari ini?',
      meaning: 'What time is sunset today?',
    },
    imageUrl: '/src/assets/images/spot_tanah_lot_1797463900983.jpg',
    elevationMeters: 12,
  },
  {
    id: 'batu-bolong-canggu',
    name: 'Batu Bolong & Echo Beach Surf Break',
    indonesianName: 'Pantai Batu Bolong & Pantai Echo, Canggu',
    region: 'Canggu',
    category: 'Beaches & Surf',
    shortDescription:
      'Volcanic black-sand surf promenade pairing mellow rolling longboard waves with beachfront warung corn and twilight gatherings.',
    description:
      'Canggu’s coastal spine links Old Man’s forgiving longboard peaks at Batu Bolong with Echo Beach’s punchier reef breaks just north—perfect for sunrise surf lessons, roasted sweet corn from beach carts, and fiery Indian Ocean sunsets.',
    lat: -8.6594,
    lng: 115.1301,
    mapsQuery: 'Pantai Batu Bolong, Canggu, Badung, Bali, Indonesia',
    bestTime: '06:30 – 09:30 surf · 17:15 – 18:45 sunset',
    durationHours: 3,
    priceTier: 'Free',
    etiquetteTip:
      'Afternoon traffic clogs Jalan Pantai Batu Bolong heavily—walk along the beach between Batu Bolong and Echo Beach.',
    localPhrase: {
      indonesian: 'Berapa sewa papan longboard untuk dua jam?',
      meaning: 'How much to rent a longboard for two hours?',
    },
    topographicTone: 'ocean',
    elevationMeters: 4,
  },
  {
    id: 'warung-mendez-pererenan',
    name: 'Warung Mendez Pererenan',
    indonesianName: 'Warung Mendez, Pererenan',
    region: 'Canggu',
    category: 'Warungs & Cafes',
    shortDescription:
      'Beloved neighborhood Indonesian kitchen serving generous, authentic home-cooked Nasi Campur away from tourist markups.',
    description:
      'Positioned near the quieter Canggu–Pererenan border, Warung Mendez is a favorite among both locals and long-stay travelers for freshly prepared tempeh orek, shredded spicy chicken, vegetable lawar, and crisp sambal.',
    lat: -8.6418,
    lng: 115.1255,
    mapsQuery: 'Warung Mendez, Pererenan, Mengwi, Badung, Bali, Indonesia',
    bestTime: '11:30 – 14:30 (freshest buffet spread)',
    durationHours: 1,
    priceTier: 'Budget',
    etiquetteTip:
      'Point to your preferred dishes behind the glass counter—dishes are freshest right around noon.',
    localPhrase: {
      indonesian: 'Saya mau nasi campur dengan tempe dan ayam suwir.',
      meaning: 'I would like nasi campur with tempeh and shredded chicken.',
    },
    topographicTone: 'amber',
    elevationMeters: 18,
  },
  {
    id: 'love-anchor-canggu',
    name: 'Love Anchor Bamboo Bazaar',
    indonesianName: 'Pasar Kreatif Love Anchor, Batu Bolong',
    region: 'Canggu',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Soaring open-air bamboo pavilion showcasing independent Bali jewelry makers, linen apparel, leatherwork, and ceramics.',
    description:
      'Anchored by dramatic woven bamboo architecture along central Batu Bolong, this lively daily and weekend creative market glows with warm string lights after dusk and gathers dozens of local craftspeople under one roof.',
    lat: -8.6542,
    lng: 115.1342,
    mapsQuery: 'Love Anchor Canggu, Jl. Pantai Batu Bolong No.56, Bali, Indonesia',
    bestTime: '16:00 – 21:00 (especially weekend bazaars)',
    durationHours: 1.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Polite bargaining is welcome at independent stalls—always keep exchanges warm and smiling.',
    localPhrase: {
      indonesian: 'Boleh kurang sedikit kalau saya beli dua?',
      meaning: 'Could you offer a small discount if I buy two?',
    },
    topographicTone: 'amber',
    elevationMeters: 10,
  },
  {
    id: 'biliq-munggu-canggu',
    name: 'Biliq Garden Cafe & Munggu Morning Market',
    indonesianName: 'Biliq Canggu & Pasar Pagi Munggu',
    region: 'Canggu',
    category: 'Warungs & Cafes',
    shortDescription:
      'Community-driven tropical garden workspace cafe paired with authentic non-touristy Balinese morning market life nearby.',
    description:
      'Begin at sunrise exploring Munggu’s traditional morning market just west of Pererenan for tropical rambutan and pandan jajan pasar sweets, then settle into Biliq’s tranquil poolside garden cafe for specialty coffee and calm focus.',
    lat: -8.6347,
    lng: 115.1181,
    mapsQuery: 'Pasar Munggu, Mengwi, Badung, Bali, Indonesia',
    bestTime: '06:00 – 08:00 market · 09:00 – 13:00 cafe',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Traditional morning markets wind down rapidly by 08:30 AM—bring small 5k and 10k IDR bills.',
    localPhrase: {
      indonesian: 'Jajan pasar ini rasanya manis atau gurih?',
      meaning: 'Is this traditional market snack sweet or savory?',
    },
    topographicTone: 'jade',
    elevationMeters: 15,
  },

  // =========================================================================
  // 04. SEMINYAK & PETITENGET (4 SPOTS)
  // =========================================================================
  {
    id: 'seminyak-beach-desa',
    name: 'Desa Potato Head & Seminyak Beach',
    indonesianName: 'Desa Potato Head, Pantai Petitenget',
    region: 'Seminyak',
    category: 'Beach Clubs',
    shortDescription:
      'Iconic shutter-clad cultural village and zero-waste beachfront architecture opening onto Seminyak’s wide sunset sand.',
    description:
      'More than a beach club, Desa Potato Head blends hand-laid recycled brick architecture, Indonesian culinary craft at Kaum, vinyl listening bars, and an oceanfront amphitheater framing Seminyak’s luminous twilight horizon.',
    lat: -8.6797,
    lng: 115.1502,
    mapsQuery: 'Desa Potato Head, Jl. Petitenget No.51B, Seminyak, Bali, Indonesia',
    bestTime: '15:30 – 21:00',
    durationHours: 3,
    priceTier: 'Upscale',
    etiquetteTip:
      'Reserve sunset daybed or Kaum restaurant tables 1–2 days ahead; the beachfront courtyard is welcoming for walk-in drinks.',
    localPhrase: {
      indonesian: 'Apakah ada meja kosong untuk makan malam?',
      meaning: 'Is there an available table for dinner?',
    },
    topographicTone: 'amber',
    elevationMeters: 5,
  },
  {
    id: 'petitenget-temple',
    name: 'Pura Petitenget Sea Temple',
    indonesianName: 'Pura Masceti Petitenget, Seminyak',
    region: 'Seminyak',
    category: 'Temples',
    shortDescription:
      'Centuries-old red-brick Balinese sea sanctuary standing calmly along Seminyak’s shoreline amid modern coastal venues.',
    description:
      'Built in the 16th century by revered priest Dang Hyang Nirartha to guard the coast, Pura Petitenget anchors Seminyak in living spiritual heritage—especially atmospheric during vibrant Odalan processions and evening offerings.',
    lat: -8.6799,
    lng: 115.1492,
    mapsQuery: 'Pura Petitenget, Kerobokan Kelod, Kuta Utara, Bali, Indonesia',
    bestTime: '08:00 – 10:30 or 16:30 – 18:00',
    durationHours: 1,
    priceTier: 'Budget',
    etiquetteTip:
      'Wear a sarong and cover shoulders (available at the entrance). Maintain respectful distance during local ceremonies.',
    localPhrase: {
      indonesian: 'Apakah hari ini ada upacara di pura?',
      meaning: 'Is there a temple ceremony today?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 6,
  },
  {
    id: 'warung-local-seminyak',
    name: 'Warung Local Balinese Warteg',
    indonesianName: 'Warung Local, Seminyak',
    region: 'Seminyak',
    category: 'Warungs & Cafes',
    shortDescription:
      'Clean, contemporary take on the classic Indonesian glass-counter warteg serving crisp beef rendang, ayam sisit, and sambal.',
    description:
      'A refreshing antidote to pricey beach-strip dining, Warung Local lets you customize hearty plates of slow-cooked rendang, fragrant yellow rice, crispy tempeh, and house-made sambal matah at everyday local prices.',
    lat: -8.6854,
    lng: 115.1614,
    mapsQuery: 'Warung Local, Seminyak, Bali, Indonesia',
    bestTime: '12:00 – 14:30 or 18:00 – 20:30',
    durationHours: 1,
    priceTier: 'Budget',
    etiquetteTip:
      'Ask for sambal on the side ("sambal dipisah") if you prefer to adjust your own spice level.',
    localPhrase: {
      indonesian: 'Tolong sambalnya dipisah, ya.',
      meaning: 'Please serve the chili sambal on the side.',
    },
    topographicTone: 'amber',
    elevationMeters: 9,
  },
  {
    id: 'kayu-aya-garden-lanes',
    name: 'Kayu Aya Lanes & Hidden Garden Cafes',
    indonesianName: 'Gang Jalan Kayu Aya (Oberoi), Seminyak',
    region: 'Seminyak',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Tucked-away residential gangs branching off Eat Street hiding quiet tropical courtyard roasters, boutiques, and bookshops.',
    description:
      'Step off bustling Jalan Kayu Aya down shaded garden alleys to discover independent Indonesian textile designers, small-batch cold-brew bars, and peaceful leafy patios ideal for escaping midday coastal heat.',
    lat: -8.6845,
    lng: 115.1563,
    mapsQuery: 'Jalan Kayu Aya, Seminyak, Kuta, Bali, Indonesia',
    bestTime: '09:30 – 13:00',
    durationHours: 2,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Explore on foot—lanes are narrow and charming to wander without scooter parking stress.',
    localPhrase: {
      indonesian: 'Kopi lokal Bali apa yang paling direkomendasikan?',
      meaning: 'Which local Bali coffee do you recommend most?',
    },
    topographicTone: 'jade',
    elevationMeters: 8,
  },

  // =========================================================================
  // 05. NUSA PENIDA (4 SPOTS)
  // =========================================================================
  {
    id: 'kelingking-beach',
    name: 'Kelingking Beach Headland',
    indonesianName: 'Pantai Kelingking, Nusa Penida',
    region: 'Nusa Penida',
    category: 'Beaches & Surf',
    shortDescription:
      'Iconic curving limestone headland dropping steeply into electric turquoise water and sheltered white sand.',
    description:
      'Nusa Penida’s signature coastal panorama frames a towering verdant cliff jutting into deep sapphire swell. Admire sweeping manta-ray sightings from the upper spine or tackle the steep bamboo-railed descent down to the cove.',
    lat: -8.7511,
    lng: 115.4737,
    mapsQuery: 'Kelingking Beach, Bunga Mekar, Nusa Penida, Bali, Indonesia',
    bestTime: '07:30 – 10:30 (before ferry tour waves)',
    durationHours: 3,
    priceTier: 'Budget',
    etiquetteTip:
      'Wear closed grip shoes if hiking down (45 mins each way). Heavy shorebreak and rip currents make swimming dangerous.',
    localPhrase: {
      indonesian: 'Berapa lama perjalanan kembali ke pelabuhan?',
      meaning: 'How long is the drive back to the boat harbor?',
    },
    imageUrl: '/src/assets/images/spot_kelingking_penida_1797463901687.jpg',
    elevationMeters: 185,
  },
  {
    id: 'diamond-beach-penida',
    name: 'Diamond Beach & Atuh Cliff Stairs',
    indonesianName: 'Pantai Diamond & Pantai Atuh, Nusa Penida',
    region: 'Nusa Penida',
    category: 'Beaches & Surf',
    shortDescription:
      'Dramatic white limestone stairway hand-carved down sheer East Penida cliffs toward jagged diamond sea karsts.',
    description:
      'On Nusa Penida’s wild eastern coast, descend the iconic rock-cut staircase onto powdery white sand backed by towering pale cliffs and turquoise surf, with calm Atuh Beach tucked just over the adjacent ridge.',
    lat: -8.7764,
    lng: 115.6209,
    mapsQuery: 'Diamond Beach, Pejukutan, Nusa Penida, Bali, Indonesia',
    bestTime: '07:00 – 10:30 (morning sun hits the cove)',
    durationHours: 3,
    priceTier: 'Budget',
    etiquetteTip:
      'Lower steps rely on a safety rope along limestone ledges—take your time and keep hands free of loose bags.',
    localPhrase: {
      indonesian: 'Apakah tangga ke bawah dibuka hari ini?',
      meaning: 'Are the stairs down to the beach open today?',
    },
    imageUrl: '/src/assets/images/spot_diamond_beach_1797499779636.jpg',
    elevationMeters: 140,
  },
  {
    id: 'broken-beach-billabong',
    name: 'Broken Beach Arch & Angel’s Billabong',
    indonesianName: 'Pasih Uug & Angel’s Billabong, Nusa Penida',
    region: 'Nusa Penida',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Natural circular cliff amphitheater pierced by an ocean stone arch beside an emerald coastal rock infinity pool.',
    description:
      'Walk the full perimeter above Pasih Uug as turquoise surf surges through a monumental limestone archway, then continue five minutes to Angel’s Billabong where crystalline tidal waters shimmer green and gold across carved rock.',
    lat: -8.7332,
    lng: 115.4511,
    mapsQuery: 'Broken Beach Pasih Uug, Bunga Mekar, Nusa Penida, Bali, Indonesia',
    bestTime: 'Low tide · 08:00 – 11:00',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Never stand near the edge of Angel’s Billabong at mid or high tide—rogue Indian Ocean swells surge unpredictably.',
    localPhrase: {
      indonesian: 'Apakah ombak sedang besar sekarang?',
      meaning: 'Are the waves strong right now?',
    },
    topographicTone: 'ocean',
    elevationMeters: 55,
  },
  {
    id: 'rumah-pohon-molenteng',
    name: 'Rumah Pohon & Thousand Islands Viewpoint',
    indonesianName: 'Rumah Pohon Molenteng & Raja Lima',
    region: 'Nusa Penida',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Clifftop timber treehouse overlooking jagged coastal islets, turquoise bays, and glowing East Penida sunrises.',
    description:
      'Perched high along the Molenteng ridge minutes from Diamond Beach, the Thousand Islands (Raja Lima) lookout rewards early risers with panoramic vistas over sculpted sea stacks and glowing ocean haze.',
    lat: -8.7793,
    lng: 115.6197,
    mapsQuery: 'Rumah Pohon Treehouse, Pejukutan, Nusa Penida, Bali, Indonesia',
    bestTime: '06:00 – 08:30 sunrise',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Arrive early for clear morning views without photo queues; bring small cash for local entrance and viewpoint maintenance.',
    localPhrase: {
      indonesian: 'Pemandangan dari sini luar biasa indah.',
      meaning: 'The view from here is extraordinarily beautiful.',
    },
    topographicTone: 'highland',
    elevationMeters: 210,
  },

  // =========================================================================
  // 06. EAST BALI: SIDEMEN & AMED (5 SPOTS)
  // =========================================================================
  {
    id: 'sidemen-rice-valley',
    name: 'Sidemen Rice Valley & Mount Agung View',
    indonesianName: 'Lembah Sawah Sidemen, Karangasem',
    region: 'East Bali',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Unhurried emerald terraced valleys and traditional farming hamlets resting peacefully beneath the silhouette of Mount Agung.',
    description:
      'Often celebrated as Bali as it felt decades ago, Sidemen unfolds in sweeping terraced hills, bamboo suspension bridges, and mist-draped mornings where sacred Mount Agung rises glowing amber above the palms.',
    lat: -8.4852,
    lng: 115.4451,
    mapsQuery: 'Sidemen Rice Terrace, Karangasem, Bali, Indonesia',
    bestTime: '06:00 – 09:00 or 16:30 – 18:15',
    durationHours: 3,
    priceTier: 'Free',
    etiquetteTip:
      'Hire a local Sidemen village guide for a 2-hour valley loop through irrigation paths, spice gardens, and river crossings.',
    localPhrase: {
      indonesian: 'Apakah Gunung Agung terlihat jelas pagi ini?',
      meaning: 'Is Mount Agung clearly visible this morning?',
    },
    imageUrl: '/src/assets/images/spot_sidemen_agung_1797499778031.jpg',
    elevationMeters: 420,
  },
  {
    id: 'usat-liberty-tulamben',
    name: 'USAT Liberty Shipwreck Reef',
    indonesianName: 'Bangkai Kapal USAT Liberty, Tulamben',
    region: 'East Bali',
    category: 'Beaches & Surf',
    shortDescription:
      'World-renowned 120-meter WWII shipwreck resting just 30 meters off a calm volcanic pebble shore, teeming with coral and reef fish.',
    description:
      'Accessible directly from the black-pebble beach of Tulamben, the coral-encrusted hull starts just five meters deep—making it extraordinary for both snorkelers and scuba divers looking for bumphead parrotfish, sea fans, and gentle currents.',
    lat: -8.2741,
    lng: 115.5931,
    mapsQuery: 'USAT Liberty Shipwreck, Tulamben, Karangasem, Bali, Indonesia',
    bestTime: '06:30 – 09:30 (glassy water & morning light)',
    durationHours: 3,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Wear neoprene booties or sturdy water sandals over smooth hot volcanic shore pebbles and never touch the corals.',
    localPhrase: {
      indonesian: 'Di mana tempat sewa masker dan kaki katak?',
      meaning: 'Where can I rent a snorkel mask and fins?',
    },
    topographicTone: 'ocean',
    elevationMeters: 2,
  },
  {
    id: 'jemeluk-bay-amed',
    name: 'Jemeluk Bay Coral Garden & Sunset Point',
    indonesianName: 'Teluk Jemeluk, Amed',
    region: 'East Bali',
    category: 'Beaches & Surf',
    shortDescription:
      'Calm volcanic black-sand cove lined with outrigger jukung fishing boats, shore-entry reefs, and panoramic Mount Agung sunsets.',
    description:
      'Swim straight off Amed’s sheltered bay into vibrant hard-coral gardens and underwater temple sculptures, then climb five minutes up to the cliffside Jemeluk Viewpoint for cold drinks as Mount Agung glows deep crimson at dusk.',
    lat: -8.3356,
    lng: 115.6594,
    mapsQuery: 'Jemeluk Bay, Amed, Karangasem, Bali, Indonesia',
    bestTime: '08:00 – 11:00 snorkel · 17:15 – 18:30 viewpoint',
    durationHours: 3.5,
    priceTier: 'Free',
    etiquetteTip:
      'Use reef-safe mineral sunscreen to protect Amed’s shallow living coral gardens.',
    localPhrase: {
      indonesian: 'Boleh saya pesan ikan segar bakar hari ini?',
      meaning: 'May I order today’s fresh grilled catch?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 15,
  },
  {
    id: 'tirta-gangga-water-palace',
    name: 'Tirta Gangga Royal Water Palace',
    indonesianName: 'Taman Air Tirta Gangga, Karangasem',
    region: 'East Bali',
    category: 'Temples',
    shortDescription:
      'Former Karangasem royal spring gardens famed for carved guardian statues, tiered stone fountains, and stepping-stone koi ponds.',
    description:
      'Built in 1946 around sacred mountain springs, Tirta Gangga invites unhurried wandering across octagonal stone stepping pads above gleaming golden koi, lotus basins, and cool natural spring pools shaded by tropical palms.',
    lat: -8.4123,
    lng: 115.5873,
    mapsQuery: 'Tirta Gangga Water Palace, Ababi, Karangasem, Bali, Indonesia',
    bestTime: '07:00 – 09:00',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Arrive near opening time for tranquil reflection photos before midday East Bali tour buses arrive.',
    localPhrase: {
      indonesian: 'Apakah kolam renang mata air boleh dipakai?',
      meaning: 'Is the natural spring swimming pool open for guests?',
    },
    topographicTone: 'jade',
    elevationMeters: 310,
  },
  {
    id: 'sidemen-endek-weaving',
    name: 'Sidemen Endek & Songket Weaving Villages',
    indonesianName: 'Sentra Tenun Ikat Endek Sidemen',
    region: 'East Bali',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Family-run highland workshops preserving centuries-old Balinese double-ikat Endek and ceremonial gold-thread Songket looms.',
    description:
      'Visit quiet courtyard weaving collectives in Sidemen where master artisans dye cotton and silk yarns with natural roots and weave intricate ceremonial textiles by hand on traditional wooden looms—one piece can take weeks to complete.',
    lat: -8.4776,
    lng: 115.4472,
    mapsQuery: 'Pelangi Traditional Weaving, Sidemen, Karangasem, Bali, Indonesia',
    bestTime: '09:00 – 15:00',
    durationHours: 1.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Ask politely before photographing artisans up close; purchasing directly from the family workshop supports living craft.',
    localPhrase: {
      indonesian: 'Berapa lama waktu untuk menenun kain ini?',
      meaning: 'How long does it take to weave this textile?',
    },
    topographicTone: 'amber',
    elevationMeters: 440,
  },

  // =========================================================================
  // 07. NORTH BALI & KINTAMANI (5 SPOTS)
  // =========================================================================
  {
    id: 'sekumpul-waterfall',
    name: 'Sekumpul Twin Canyon Waterfalls',
    indonesianName: 'Air Terjun Sekumpul, Buleleng',
    region: 'North & Kintamani',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Towering 80-meter twin rainforest cascades plunging down moss-and-fern basalt cliffs into a misty northern valley.',
    description:
      'Widely celebrated as Bali’s grandest waterfall amphitheater, Sekumpul sits deep inside Buleleng’s green hills. Descend shaded jungle stairs and cross a shallow mountain stream to feel the cool mist of seven surrounding falls.',
    lat: -8.1704,
    lng: 115.1869,
    mapsQuery: 'Sekumpul Waterfall, Sawan, Buleleng, Bali, Indonesia',
    bestTime: '08:00 – 11:30',
    durationHours: 3,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Register only at the official village ticket counter for a licensed local guide and wear water shoes for the river crossing.',
    localPhrase: {
      indonesian: 'Apakah jalur turun ke air terjun licin hari ini?',
      meaning: 'Is the trail down to the waterfall slippery today?',
    },
    imageUrl: '/src/assets/images/spot_sekumpul_waterfall_1797463903511.jpg',
    elevationMeters: 480,
  },
  {
    id: 'ulun-danu-beratan',
    name: 'Pura Ulun Danu Beratan Lake Temple',
    indonesianName: 'Pura Ulun Danu Beratan, Bedugul',
    region: 'North & Kintamani',
    category: 'Temples',
    shortDescription:
      'Eleven-tiered lakeside water sanctuary appearing to float atop cool mountain reflections on highland Lake Beratan.',
    description:
      'Dedicated to Dewi Danu, goddess of lakes and fertile waters, this 17th-century shrine sits 1,239 meters high in Bedugul’s crisp mountain mist. Pair with the nearby Bali Botanic Garden’s quiet pine and orchid trails.',
    lat: -8.2752,
    lng: 115.1668,
    mapsQuery: 'Ulun Danu Beratan Temple, Bedugul, Tabanan, Bali, Indonesia',
    bestTime: '07:00 – 09:30 (clear glass reflections)',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Mountain mist and brief afternoon showers arrive fast—bring a light sweater and compact umbrella.',
    localPhrase: {
      indonesian: 'Udara pegunungan di sini sejuk sekali.',
      meaning: 'The mountain air here is wonderfully cool.',
    },
    topographicTone: 'highland',
    elevationMeters: 1239,
  },
  {
    id: 'mount-batur-ridge',
    name: 'Mount Batur Sunrise Caldera Ridge',
    indonesianName: 'Gunung Batur & Danau Batur, Kintamani',
    region: 'North & Kintamani',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Active 1,717-meter volcanic summit and black-lava caldera overlooking Lake Batur and crimson Mount Agung dawns.',
    description:
      'Climb by headlamp with a local Kintamani guide to reach the crater rim before first light, or visit the caldera rim cafes at sunrise for hot Kintamani Arabica coffee overlooking sweeping volcanic lava fields and cloud-filled valleys.',
    lat: -8.2421,
    lng: 115.3752,
    mapsQuery: 'Mount Batur, Kintamani, Bangli, Bali, Indonesia',
    bestTime: '03:30 – 08:30 sunrise',
    durationHours: 4.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Pre-dawn summit temperatures drop to 13–15°C—pack a windbreaker, grippy trail shoes, and headlamp.',
    localPhrase: {
      indonesian: 'Berapa lama lagi sampai ke puncak?',
      meaning: 'How much longer until we reach the summit?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 1717,
  },
  {
    id: 'munduk-melanting-waterfalls',
    name: 'Munduk & Melanting Highland Waterfalls',
    indonesianName: 'Air Terjun Munduk & Melanting, Buleleng',
    region: 'North & Kintamani',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Secluded cloud-forest waterfall trekking loop weaving through fragrant clove orchards and organic Arabica coffee farms.',
    description:
      'High above North Bali’s coast, Munduk’s scenic waterfall loop connects Red Coral, Melanting, and Labuhan Kebo cascades via cool forest footpaths dotted with family coffee roasting huts overlooking misty northern ridges.',
    lat: -8.2602,
    lng: 115.0717,
    mapsQuery: 'Munduk Waterfall, Banjar, Buleleng, Bali, Indonesia',
    bestTime: '08:00 – 12:00',
    durationHours: 3,
    priceTier: 'Budget',
    etiquetteTip:
      'Stop at a small roadside warung along the loop to taste freshly roasted Munduk Arabica coffee and fried banana (pisang goreng).',
    localPhrase: {
      indonesian: 'Boleh saya coba kopi Arabika lokal Munduk?',
      meaning: 'May I try the local Munduk Arabica coffee?',
    },
    topographicTone: 'jade',
    elevationMeters: 860,
  },
  {
    id: 'twin-lakes-wanagiri',
    name: 'Twin Lakes Viewpoint (Buyan & Tamblingan)',
    indonesianName: 'Pemandangan Danau Kembar Buyan & Tamblingan',
    region: 'North & Kintamani',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Cloud-forest ridge panorama gazing over twin volcanic crater lakes divided by untouched primeval rainforest.',
    description:
      'Drive the winding mountain crest between Bedugul and Munduk to admire emerald Lake Buyan and sacred Lake Tamblingan side by side, or descend to Tamblingan’s quiet lakeside wooden canoes and mossy lakeside temple.',
    lat: -8.2485,
    lng: 115.1074,
    mapsQuery: 'Twin Lake Viewpoint Buyan Tamblingan, Wanagiri, Bali, Indonesia',
    bestTime: '07:00 – 10:00 (before ridge clouds roll in)',
    durationHours: 1.5,
    priceTier: 'Free',
    etiquetteTip:
      'Fog often blankets the ridge after noon; morning stops guarantee sweeping views across both crater lakes.',
    localPhrase: {
      indonesian: 'Apakah kabut biasanya turun siang hari?',
      meaning: 'Does the mist usually roll in by afternoon?',
    },
    topographicTone: 'highland',
    elevationMeters: 1290,
  },
];

export function getGoogleMapsSpotUrl(
  spot: Pick<BaliSpot, 'lat' | 'lng' | 'mapsQuery' | 'name'>,
): string {
  const query = spot.mapsQuery?.trim()
    ? `${spot.mapsQuery}`
    : `${spot.lat},${spot.lng}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function getGoogleMapsDayRouteUrl(spots: BaliSpot[]): string {
  if (spots.length === 0) {
    return 'https://www.google.com/maps/search/?api=1&query=Bali%2C+Indonesia';
  }
  if (spots.length === 1) {
    return getGoogleMapsSpotUrl(spots[0]);
  }
  const origin = encodeURIComponent(
    spots[0].mapsQuery || `${spots[0].lat},${spots[0].lng}`,
  );
  const destination = encodeURIComponent(
    spots[spots.length - 1].mapsQuery ||
      `${spots[spots.length - 1].lat},${spots[spots.length - 1].lng}`,
  );
  const middle = spots.slice(1, -1);
  const waypoints =
    middle.length > 0
      ? `&waypoints=${middle
          .map((s) => encodeURIComponent(s.mapsQuery || `${s.lat},${s.lng}`))
          .join('|')}`
      : '';
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${waypoints}&travelmode=driving`;
}
