import type { BaliSpot, RegionChapterMeta } from '../types/bali';

export const HERO_IMAGE_URL = '/src/assets/images/bali_dusk_hero_jungle_1797499778298.jpg';

export const REGION_CHAPTERS: RegionChapterMeta[] = [
  {
    id: 'Uluwatu',
    slug: 'region-uluwatu',
    chapterNumber: '01',
    title: 'Uluwatu ve Bukit Yarımadası',
    subtitle: 'Semenanjung Bukit · Güney Kireçtaşı Falezleri',
    tagline:
      '70 metrelik deniz falezleri, dünya çapında resif dalgaları, mağara koyları ve fener ışıklı gün batımları',
    overview:
      'Bali’nin etkileyici güney yarımadasında düz plajların yerini dik beyaz kireçtaşı falezleri, merdivenle inilen gizli koylar, efsanevi sol resif sörf kırılmaları ve uçurum tepesindeki kutsal tapınaklar alır.',
    transportTip:
      'Motosiklet veya özel şoför önerilir. Gün batımı öncesinde 16:00–19:00 arası ana kavşaklarda yoğunluk olur; Kecak veya plaj kulüpleri için erken çıkın.',
    bestWindow: 'Kuru sezon sörf (Nis–Eki) · Gün batımı 17:45–18:30',
    coordinatesLabel: '8.829°G, 115.085°D',
    leadSpotId: 'uluwatu-temple',
  },
  {
    id: 'Ubud',
    slug: 'region-ubud',
    chapterNumber: '02',
    title: 'Ubud ve Merkez Yaylalar',
    subtitle: 'Gianyar · Subak Terasları ve Kutsal Nehir Vadileri',
    tagline: 'Zümrüt pirinç terasları, bin yıllık arınma pınarları, şifa mutfağı ve sanat atölyeleri',
    overview:
      'Bali’nin kültürel ve ruhani kalbi olan Ubud, sisli nehir kanyonları, UNESCO tescilli Subak pirinç tarlaları, el sanatları köyleri ve dünyanın en rafine botanik restoranlarını bir araya getirir.',
    transportTip:
      'Ubud merkez yürüyerek keyiflidir; Tegallalang ve Tirta Empul için sabah 07:00 çıkışlı özel şoför trafiği tamamen atlatır.',
    bestWindow: 'Sabah ışığı 06:30–09:30 · Serin yayla akşamları',
    coordinatesLabel: '8.507°G, 115.262°D',
    leadSpotId: 'tegallalang-rice-terraces',
  },
  {
    id: 'Canggu',
    slug: 'region-canggu',
    chapterNumber: '03',
    title: 'Canggu, Pererenan ve Tanah Lot',
    subtitle: 'Badung Batı Kıyısı · Siyah Kum ve Çağdaş Sahil Kültürü',
    tagline: 'Volkanik siyah kumlu sörf plajları, tasarım kafeler, gün batımı kulüpleri ve deniz tapınağı',
    overview:
      'Pirinç tarlaları ile Hint Okyanusu dalgalarının buluştuğu Canggu ve komşusu Pererenan, üçüncü dalga kahveciler, odun ateşli restoranlar ve Tanah Lot gün batımı hattıyla adanın en enerjik kıyı şerididir.',
    transportTip:
      'Batu Bolong–Berawa kısayollarında akşam trafiği yoğundur; yürüyüş veya Gojek scooter en hızlı çözümdür.',
    bestWindow: 'Sabah sörf 06:30–09:30 · Gün batımı 17:30–18:30',
    coordinatesLabel: '8.647°G, 115.138°D',
    leadSpotId: 'tanah-lot-temple',
  },
  {
    id: 'Seminyak',
    slug: 'region-seminyak',
    chapterNumber: '04',
    title: 'Seminyak ve Petitenget',
    subtitle: 'Güneybatı Kıyısı · Tasarım, Gastronomi ve Sahil Bulvarı',
    tagline: 'Ödüllü fine dining restoranları, mimari plaj kulüpleri ve butik tasarım sokakları',
    overview:
      '16. yüzyıl Petitenget tapınağının gölgesinde şekillenen Seminyak, rafine akşam yemekleri, gün batımı kokteylleri ve geniş altın kumlu sahil yürüyüşleriyle zarif bir tatil ritmi sunar.',
    transportTip:
      'Petitenget ve Kayu Aya caddeleri akşamları yürüyerek gezmek için idealdir.',
    bestWindow: '16:30 gün batımı yürüyüşü · 19:00 sonrası gastronomi',
    coordinatesLabel: '8.691°G, 115.168°D',
    leadSpotId: 'potato-head-seminyak',
  },
  {
    id: 'Nusa Penida',
    slug: 'region-nusa-penida',
    chapterNumber: '05',
    title: 'Nusa Penida ve Nusa Adaları',
    subtitle: 'Klungkung Adaları · Dramatik Karstik Falezler ve Manta Resifleri',
    tagline: 'Elmas koylar, T-Rex falezi, berrak mercan duvarları ve manta vatozlarıyla şnorkel',
    overview:
      'Sanur’dan 45 dakikalık hızlı tekneyle ulaşılan Nusa Penida, anakaradan çok daha ham ve çarpıcı beyaz kireçtaşı uçurumları, falez merdivenleri ve kristal berraklığında koylarıyla unutulmazdır.',
    transportTip:
      'Ada yolları dar ve diktir; deneyimli yerel şoförle tam gün tur veya 1 gece konaklama önerilir.',
    bestWindow: 'Sabah 07:30 hızlı tekne · Kuru sezon deniz sakinliği',
    coordinatesLabel: '8.727°G, 115.544°D',
    leadSpotId: 'diamond-beach-penida',
  },
  {
    id: 'East Bali',
    slug: 'region-east-bali',
    chapterNumber: '06',
    title: 'Doğu Bali: Sidemen, Amed ve Karangasem',
    subtitle: 'Agung Yanardağı Etekleri · Su Sarayları ve Mercan Kıyıları',
    tagline: 'Kutsal Agung manzaralı vadiler, Ana Tapınak Besakih ve sakin şnorkel koyları',
    overview:
      'Bali’nin eski ve en huzurlu yüzünü koruyan Doğu Bali; Sidemen’in sisli pirinç vadilerini, kraliyet su saraylarını, 3.031 m yüksekliğindeki Agung Yanardağı’nı ve Amed’in sakin dalış kıyılarını barındırır.',
    transportTip:
      'Özel şoförle 1–2 gecelik sakin rota yapmak bu bölgenin büyüsünü tam yaşatır.',
    bestWindow: 'Agung zirvesi için 06:00–08:30 açık sabah gökyüzü',
    coordinatesLabel: '8.458°G, 115.448°D',
    leadSpotId: 'sidemen-rice-valley',
  },
  {
    id: 'North & Kintamani',
    slug: 'region-north-kintamani',
    chapterNumber: '07',
    title: 'Kuzey Bali, Munduk ve Kintamani',
    subtitle: 'Batur Kalderası & Buleleng · Krater Gölleri ve Dev Şelaleler',
    tagline: 'Aktif volkan kalderası, bulut ormanı gölleri, kahve yaylaları ve 80 metrelik şelaleler',
    overview:
      'Serin dağ havası ve sisli yağmur ormanlarıyla güney sahillerinden bambaşka bir iklim sunan Kuzey Bali; Batur gün doğumu manzaraları ve adanın en görkemli şelalelerine ev sahipliği yapar.',
    transportTip:
      'Yayla havası sabahları 15–18°C’ye düşebilir; hafif bir ceket ve kaymayan ayakkabı alın.',
    bestWindow: 'Gün doğumu 05:30–09:30 (öğlen sis inmeden)',
    coordinatesLabel: '8.242°G, 115.375°D',
    leadSpotId: 'sekumpul-waterfall',
  },
  {
    id: 'Sanur & Nusa Dua',
    slug: 'region-sanur-nusa-dua',
    chapterNumber: '08',
    title: 'Sanur ve Nusa Dua',
    subtitle: 'Doğu Lagün Kıyısı · Gün Doğumu ve Sakin Mercan Suları',
    tagline: 'Geleneksel jukung tekneleri, bisikletli sahil bandı, sakin yüzme lagünleri ve Nusa Penida iskelesi',
    overview:
      'Dış resif sayesinde yıl boyu sakin kalan sularıyla Sanur ve Nusa Dua; huzurlu sabah yürüyüşleri, renkli balıkçı tekneleri ve aile dostu yüzme plajları için Bali’nin en dingin sahilidir.',
    transportTip:
      'Nusa Penida hızlı tekneleri Sanur yeni limanından kalkar; tekne öncesi sahilde kahvaltı harikadır.',
    bestWindow: 'Gün doğumu 05:45–07:30 · Yüksek gelgitte yüzme',
    coordinatesLabel: '8.693°G, 115.262°D',
    leadSpotId: 'sanur-sunrise-beach',
  },
  {
    id: 'West Bali & Tabanan',
    slug: 'region-west-bali',
    chapterNumber: '09',
    title: 'Batı Bali ve Tabanan',
    subtitle: 'Jatiluwih UNESCO Terasları · Batukaru ve Bakir Kıyılar',
    tagline: 'Ufka uzanan UNESCO pirinç terasları, yağmur ormanı tapınakları ve sakin batı kıyıları',
    overview:
      'Turist kalabalığından tamamen uzaklaşmak isteyenler için Tabanan ve Batı Bali; 600 hektarlık Jatiluwih pirinç terasları ve Batukaru Dağı eteklerindeki yosunlu tapınaklarla otantik Bali’yi yaşatır.',
    transportTip:
      'Ubud veya Canggu’dan yarım günlük keyifli bir manzara sürüşüyle ulaşılır.',
    bestWindow: '08:00–11:30 açık vadi manzarası',
    coordinatesLabel: '8.368°G, 115.131°D',
    leadSpotId: 'jatiluwih-rice-terraces',
  },
];

export const CURATED_BALI_SPOTS: BaliSpot[] = [
  // ULUWATU
  {
    id: 'uluwatu-temple',
    name: 'Uluwatu Tapınağı ve Kecak Ateş Dansı',
    indonesianName: 'Pura Luhur Uluwatu',
    region: 'Uluwatu',
    category: 'Temples',
    shortDescription:
      'Hint Okyanusu’nun 70 metre üzerinde yükselen 11. yüzyıl falez tapınağı ve gün batımı Kecak gösterisi.',
    description:
      'Bukit Yarımadası’nın en batı ucundaki dik beyaz kireçtaşı burnuna kurulu Pura Luhur Uluwatu, Bali’nin altı ana koruyucu tapınağından biridir. Falez kenarındaki yürüyüş surları ve gün batımında sahnelenen Kecak ateş dansı adanın en unutulmaz anlarındandır.',
    lat: -8.8291,
    lng: 115.0849,
    mapsQuery: 'Uluwatu Temple, Pecatu, Bali, Indonesia',
    bestTime: '16:30 – 19:00 (gün batımı ve Kecak)',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Gözlük, şapka ve telefonunuzu maymunlardan korumak için çantanızda sıkıca saklayın; girişte sarong verilir.',
    localPhrase: {
      indonesian: 'Di mana loket tiket tari Kecak?',
      meaning: 'Kecak dansı bilet gişesi nerede?',
    },
    imageUrl: '/src/assets/images/spot_uluwatu_cliff_1797463900708.jpg',
    topographicTone: 'ocean',
    elevationMeters: 70,
  },
  {
    id: 'suluban-beach',
    name: 'Suluban Mağara Plajı (Blue Point)',
    indonesianName: 'Pantai Suluban, Uluwatu',
    region: 'Uluwatu',
    category: 'Beaches & Surf',
    shortDescription:
      'Kireçtaşı mağara kemerlerinin altından geçilerek ulaşılan efsanevi sörf koyu ve turkuaz gelgit havuzları.',
    description:
      'Dar merdivenlerden aşağı inip doğal deniz mağarasından geçerek ulaştığınız Suluban, dünyaca ünlü Uluwatu sörf kırılmasının giriş kapısıdır. Alçak gelgitte kaya kemerleri arasında yürüyüp sakin doğal havuzlarda serinleyebilirsiniz.',
    lat: -8.8149,
    lng: 115.0884,
    mapsQuery: 'Suluban Beach, Pecatu, Bali, Indonesia',
    bestTime: '09:00 – 12:30 (alçak gelgit)',
    durationHours: 2,
    priceTier: 'Free',
    etiquetteTip: 'Mağara tabanı ıslak ve kaygan olabilir; kaymayan sandalet giyin ve gelgit saatini kontrol edin.',
    localPhrase: {
      indonesian: 'Apakah air sedang surut sekarang?',
      meaning: 'Şu an deniz çekilmiş (alçak gelgit) durumda mı?',
    },
    imageUrl: '/src/assets/images/spot_suluban_uluwatu_1797499776975.jpg',
    topographicTone: 'ocean',
    elevationMeters: 15,
  },
  {
    id: 'single-fin-uluwatu',
    name: 'Single Fin Uluwatu Gün Batımı Terası',
    indonesianName: 'Single Fin Bali, Jl. Mamo, Uluwatu',
    region: 'Uluwatu',
    category: 'Beach Clubs',
    shortDescription:
      'Suluban falezlerinin tam tepesinde sörfçüleri ve Hint Okyanusu gün batımını izleyen ikonik teras.',
    description:
      'Uluwatu sörf noktasının hemen üzerindeki çok katlı ahşap teraslarıyla Single Fin, soğuk içecekler, canlı DJ performansları ve kesintisiz okyanus manzarasıyla Bukit’in en sevilen gün batımı klasiğidir.',
    lat: -8.8147,
    lng: 115.0886,
    mapsQuery: 'Single Fin Bali, Uluwatu, Indonesia',
    bestTime: '16:30 – 20:00 (Pazar akşamları canlı müzik)',
    durationHours: 2.5,
    priceTier: 'Mid-Range',
    etiquetteTip: 'Ön sıra gün batımı masaları için 16:00 civarında gelmek veya önceden rezervasyon yaptırmak idealdir.',
    localPhrase: {
      indonesian: 'Apakah ada meja kosong menghadap laut?',
      meaning: 'Denize bakan boş masanız var mı?',
    },
    imageUrl: '/src/assets/images/bali_canggu_beach_club_1797509836854.jpg',
    topographicTone: 'amber',
    elevationMeters: 45,
  },
  {
    id: 'suka-espresso-uluwatu',
    name: 'Suka Espresso Uluwatu',
    indonesianName: 'Suka Espresso, Jl. Labuansait, Pecatu',
    region: 'Uluwatu',
    category: 'Warungs & Cafes',
    shortDescription:
      'Kintamani çekirdeklerinden nitelikli kahve ve taze tropikal kahvaltı kaseleriyle sabah klasiği.',
    description:
      'Padang Padang ve Suluban yolu üzerindeki Suka Espresso, sörf veya tapınak turu öncesi serin atmosferi, ev yapımı ekşi maya tostları ve özenli kahveleriyle Uluwatu’nun en tutarlı sabah durağıdır.',
    lat: -8.8152,
    lng: 115.1074,
    mapsQuery: 'Suka Espresso Uluwatu, Pecatu, Bali, Indonesia',
    bestTime: '07:30 – 10:30',
    durationHours: 1,
    priceTier: 'Mid-Range',
    etiquetteTip: 'Sabah 09:00 sonrası kısa sıra olabilir; serin bahçe masaları için erken uğrayın.',
    localPhrase: {
      indonesian: 'Satu es kopi susu, kurang gula ya.',
      meaning: 'Bir adet az şekerli buzlu sütlü kahve lütfen.',
    },
    imageUrl: '/src/assets/images/bali_jungle_warung_cafe_1797509838384.jpg',
    topographicTone: 'jade',
    elevationMeters: 85,
  },
  {
    id: 'mason-uluwatu',
    name: 'Mason Uluwatu Odun Ateşi Restoranı',
    indonesianName: 'Mason, Jl. Pantai Labuansait, Uluwatu',
    region: 'Uluwatu',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Açık odun fırını, 48 saat fermente ekşi maya pideleri ve füme deniz ürünleriyle Bukit’in gözde restoranı.',
    description:
      'Kireçtaşı dokulu modern avlusu ve odun ateşinde pişen Akdeniz–Avustralya mutfağıyla Mason Uluwatu, gün batımı sonrası şık akşam yemeği için yarımadanın en güçlü gastronomi adresidir.',
    lat: -8.8156,
    lng: 115.1049,
    mapsQuery: 'Mason Uluwatu, Pecatu, Bali, Indonesia',
    bestTime: '18:30 – 21:30',
    durationHours: 2,
    priceTier: 'Upscale',
    etiquetteTip: 'Akşam yemeği için 1–2 gün önceden online masa rezervasyonu yaptırın.',
    localPhrase: {
      indonesian: 'Saya sudah reservasi atas nama...',
      meaning: '... adına rezervasyonum var.',
    },
    imageUrl: '/src/assets/images/bali_fine_dining_pavilion_1797509838651.jpg',
    topographicTone: 'amber',
    elevationMeters: 80,
  },
  {
    id: 'padang-padang-beach',
    name: 'Padang Padang Plajı',
    indonesianName: 'Pantai Labuan Sait (Padang Padang)',
    region: 'Uluwatu',
    category: 'Beaches & Surf',
    shortDescription:
      'Dar kireçtaşı kaya yarığından inilen berrak yüzme koyu ve ikonik Bukit sahili.',
    description:
      'İki dev kaya bloğunun arasındaki taş merdivenlerden inerek ulaştığınız Padang Padang, korunaklı turkuaz sularıyla yüzmek ve güneşlenmek için Bukit’in en kolay erişilen koyudur.',
    lat: -8.8112,
    lng: 115.1038,
    mapsQuery: 'Padang Padang Beach, Pecatu, Bali, Indonesia',
    bestTime: '08:00 – 11:00',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip: 'Öğle saatlerinde kalabalıklaşır; sabah erken saatlerde hem gölge hem berrak su bulursunuz.',
    localPhrase: {
      indonesian: 'Berapa tiket masuk pantai?',
      meaning: 'Plaj giriş ücreti ne kadar?',
    },
    imageUrl: '/src/assets/images/spot_suluban_uluwatu_1797499776975.jpg',
    topographicTone: 'ocean',
    elevationMeters: 10,
  },

  // UBUD
  {
    id: 'tegallalang-rice-terraces',
    name: 'Tegallalang Pirinç Terasları',
    indonesianName: 'Terasering Sawah Tegallalang',
    region: 'Ubud',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Palmiyelerle çevrili dik zümrüt vadi yamacında bin yıllık Subak sulama mirası.',
    description:
      'Ubud’un kuzeyindeki bu ikonik vadi, gün doğumunun ilk ışıkları palmiyelerin arasından süzülürken Bali’nin en büyüleyici manzaralarından birini sunar. Ana caddeden aşağı vadi patikasına inerek terasların kalbinde yürüyebilirsiniz.',
    lat: -8.4312,
    lng: 115.2793,
    mapsQuery: 'Tegallalang Rice Terrace, Gianyar, Bali, Indonesia',
    bestTime: '06:45 – 09:00 (sabah sisi ve ışık)',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip: 'Teras geçişlerinde yerel çiftçilere küçük bağış (10.000–25.000 IDR) için yanınızda küçük banknot taşıyın.',
    localPhrase: {
      indonesian: 'Permisi, boleh saya lewat sini?',
      meaning: 'Affedersiniz, buradan geçebilir miyim?',
    },
    imageUrl: '/src/assets/images/bali_hero_terraces_1797463899540.jpg',
    topographicTone: 'jade',
    elevationMeters: 620,
  },
  {
    id: 'tirta-empul',
    name: 'Tirta Empul Kutsal Su Tapınağı',
    indonesianName: 'Pura Tirta Empul, Tampaksiring',
    region: 'Ubud',
    category: 'Temples',
    shortDescription:
      'MS 962’den beri kabarcıklı kutsal dağ kaynağında Melukat arınma ritüelinin yapıldığı tapınak.',
    description:
      'Tampaksiring vadisinde yer alan Pura Tirta Empul, berrak yeraltı kaynağından beslenen oymalı taş çeşmeleri ve huzurlu avlularıyla Bali Hindu inancının en canlı su tapınağıdır.',
    lat: -8.4157,
    lng: 115.3153,
    mapsQuery: 'Tirta Empul Temple, Tampaksiring, Bali, Indonesia',
    bestTime: '08:00 – 10:00',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip: 'Arınma havuzuna girecekseniz fotoğraf çekerken ibadet edenlerin önünden geçmeyin; yedek kuru kıyafet alın.',
    localPhrase: {
      indonesian: 'Di mana tempat sewa kain untuk melukat?',
      meaning: 'Melukat arınması için sarong nereden kiralanır?',
    },
    imageUrl: '/src/assets/images/spot_tirta_empul_1797463903468.jpg',
    topographicTone: 'mist',
    elevationMeters: 540,
  },
  {
    id: 'campuhan-ridge-walk',
    name: 'Campuhan Sırt Yürüyüş Yolu',
    indonesianName: 'Bukit Campuhan, Ubud',
    region: 'Ubud',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'İki tropikal nehir vadisi arasında uzanan, palmiyeli ve ücretsiz sabah yürüyüş parkuru.',
    description:
      'Ubud merkezdeki Pura Gunung Lebah tapınağının yanından başlayan taş döşeli sırt yolu, yaklaşık 2 km boyunca yemyeşil alang-alang otları ve serin vadi manzarası eşliğinde Karsa’ya kadar uzanır.',
    lat: -8.5034,
    lng: 115.2546,
    mapsQuery: 'Campuhan Ridge Walk, Ubud, Bali, Indonesia',
    bestTime: '06:30 – 08:30 veya 16:30 – 18:00',
    durationHours: 1.5,
    priceTier: 'Free',
    etiquetteTip: 'Gölge az olduğu için öğle sıcağından kaçının; yanınıza su alın.',
    localPhrase: {
      indonesian: 'Apakah ini jalan ke Bukit Campuhan?',
      meaning: 'Campuhan sırt yolu buradan mı gidiyor?',
    },
    imageUrl: '/src/assets/images/bali_dusk_hero_jungle_1797499778298.jpg',
    topographicTone: 'jade',
    elevationMeters: 230,
  },
  {
    id: 'locavore-nxt-ubud',
    name: 'Nusantara by Locavore',
    indonesianName: 'Restoran Nusantara, Jl. Dewisita, Ubud',
    region: 'Ubud',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Endonezya takımadalarının nadir bölgesel reçetelerini modern dokunuşla sunan ödüllü mutfak.',
    description:
      'Sumatra’dan Sulawesi’ye uzanan otantik baharatlar ve yerel organik üreticilerin ürünleriyle hazırlanan tadım menüleriyle Ubud’un en özgün Endonezya mutfağı deneyimidir.',
    lat: -8.5094,
    lng: 115.2644,
    mapsQuery: 'Nusantara by Locavore, Ubud, Bali, Indonesia',
    bestTime: '18:30 – 21:00',
    durationHours: 2,
    priceTier: 'Upscale',
    etiquetteTip: 'Baharat hassasiyetiniz varsa rezervasyon notunda belirtin; takımada tadım menüsünü deneyin.',
    localPhrase: {
      indonesian: 'Bisa tidak terlalu pedas?',
      meaning: 'Çok acı olmadan hazırlanabilir mi?',
    },
    imageUrl: '/src/assets/images/spot_bali_lantern_dining_1797505609041.jpg',
    topographicTone: 'amber',
    elevationMeters: 210,
  },
  {
    id: 'ubud-art-market',
    name: 'Ubud Sanat ve El Sanatları Pazarı',
    indonesianName: 'Pasar Seni Ubud',
    region: 'Ubud',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'El dokuması ikat kumaşlar, rattan çantalar, ahşap oymalar ve yerel zanaatkâr tezgâhları.',
    description:
      'Ubud Kraliyet Sarayı’nın tam karşısında yenilenen çok katlı pazar binası ve çevresindeki ara sokaklar; sabahın erken saatlerinde taze meyve pazarı, gün boyu ise zengin el sanatları galerisidir.',
    lat: -8.5069,
    lng: 115.2634,
    mapsQuery: 'Ubud Art Market, Gianyar, Bali, Indonesia',
    bestTime: '08:30 – 11:00',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip: 'Güler yüzle pazarlık yapmak normaldir; sabah ilk alışveriş ("penglaris") şans sayıldığı için fiyatlar daha uygundur.',
    localPhrase: {
      indonesian: 'Boleh kurang sedikit harganya?',
      meaning: 'Fiyatta biraz indirim olabilir mi?',
    },
    imageUrl: '/src/assets/images/bali_artisan_market_craft_1797509839036.jpg',
    topographicTone: 'amber',
    elevationMeters: 215,
  },

  // CANGGU
  {
    id: 'tanah-lot-temple',
    name: 'Tanah Lot Deniz Tapınağı',
    indonesianName: 'Pura Tanah Lot, Tabanan',
    region: 'Canggu',
    category: 'Temples',
    shortDescription:
      'Yükselen gelgitte okyanusun ortasında adaya dönüşen 16. yüzyıl bazalt kaya tapınağı.',
    description:
      'Bali’nin en ikonik siluetlerinden Pura Tanah Lot, siyah volkanik kaya kütlesi üzerinde Hint Okyanusu dalgalarına meydan okur. Gün batımında kuzeydeki Batu Bolong kemeriyle birlikte olağanüstü kareler verir.',
    lat: -8.6212,
    lng: 115.0868,
    mapsQuery: 'Tanah Lot Temple, Beraban, Tabanan, Bali, Indonesia',
    bestTime: '16:30 – 18:45 (gün batımı)',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip: 'Alçak gelgitte kaya tabanına yürüyebilirsiniz; tapınak üst avlusuna yalnızca ibadet edenler çıkabilir.',
    localPhrase: {
      indonesian: 'Jam berapa matahari terbenam hari ini?',
      meaning: 'Bugün gün batımı saat kaçta?',
    },
    imageUrl: '/src/assets/images/spot_tanah_lot_1797463900983.jpg',
    topographicTone: 'volcanic',
    elevationMeters: 12,
  },
  {
    id: 'la-brisa-canggu',
    name: 'La Brisa Echo Beach',
    indonesianName: 'La Brisa Bali, Pantai Echo, Canggu',
    region: 'Canggu',
    category: 'Beach Clubs',
    shortDescription:
      'Geri dönüştürülmüş balıkçı teknelerinden inşa edilmiş bohem sahil kulübü ve Pazar organik pazarı.',
    description:
      'Echo Beach’in volkanik kumlarına bakan La Brisa, 500’den fazla eski balıkçı teknesinin ahşabıyla tasarlanmış benzersiz mimarisi, palmiye gölgeli havuzları ve gün batımı atmosferiyle Canggu’nun ruhunu yansıtır.',
    lat: -8.6548,
    lng: 115.1257,
    mapsQuery: 'La Brisa Bali, Echo Beach, Canggu, Indonesia',
    bestTime: '15:30 – 19:00 · Pazar 10:00 organik pazar',
    durationHours: 3,
    priceTier: 'Mid-Range',
    etiquetteTip: 'Pazar günleri kurulan yerel üretici pazarında el yapımı seramik, kahve ve doğal ürünler bulabilirsiniz.',
    localPhrase: {
      indonesian: 'Apakah ada minimum pemesanan untuk daybed?',
      meaning: 'Şezlong / daybed için minimum harcama var mı?',
    },
    imageUrl: '/src/assets/images/bali_canggu_beach_club_1797509836854.jpg',
    topographicTone: 'ocean',
    elevationMeters: 8,
  },
  {
    id: 'warung-varuna-canggu',
    name: 'Warung Varuna Batu Bolong',
    indonesianName: 'Warung Varuna, Jl. Pantai Batu Bolong',
    region: 'Canggu',
    category: 'Warungs & Cafes',
    shortDescription:
      'Taze Nasi Campur vitrini, ızgara tempeh ve çıtır rendang seçenekleriyle samimi yerel mutfak.',
    description:
      'Canggu’nun kalbinde yerel ve gezginlerin her gün uğradığı Warung Varuna’da cam vitrinden dilediğiniz taze sebze, ızgara balık, tavuk satay ve sambal çeşitlerini seçip kendi tabağınızı oluşturabilirsiniz.',
    lat: -8.6531,
    lng: 115.1332,
    mapsQuery: 'Warung Varuna, Batu Bolong, Canggu, Bali, Indonesia',
    bestTime: '12:00 – 14:30 (vitrindeki yemekler en taze)',
    durationHours: 1,
    priceTier: 'Budget',
    etiquetteTip: 'Sambal acı sosunu önce yan tarafta isteyip tadına bakın.',
    localPhrase: {
      indonesian: 'Nasi campur satu, sambalnya dipisah ya.',
      meaning: 'Bir Nasi Campur lütfen, acı sosu ayrı olsun.',
    },
    imageUrl: '/src/assets/images/bali_jungle_warung_cafe_1797509838384.jpg',
    topographicTone: 'jade',
    elevationMeters: 15,
  },

  // SEMINYAK
  {
    id: 'potato-head-seminyak',
    name: 'Desa Potato Head Beach Club',
    indonesianName: 'Desa Potato Head, Jl. Petitenget, Seminyak',
    region: 'Seminyak',
    category: 'Beach Clubs',
    shortDescription:
      'Antika Endonezya panjurlarından oluşan ikonik cephesiyle tasarım, müzik ve gün batımı mabedi.',
    description:
      'Sıfır atık tasarım anlayışı, okyanusa uzanan sonsuzluk havuzu ve çağdaş sanat enstalasyonlarıyla Desa Potato Head, Seminyak’ta mimari ve sahil kültürünü en rafine biçimde birleştirir.',
    lat: -8.6795,
    lng: 115.1499,
    mapsQuery: 'Desa Potato Head, Seminyak, Bali, Indonesia',
    bestTime: '15:00 – 19:30',
    durationHours: 3,
    priceTier: 'Upscale',
    etiquetteTip: 'Plaj kenarı daybedler hızla dolar; gün batımından 2 saat önce giriş yapın veya önceden ayırtın.',
    localPhrase: {
      indonesian: 'Boleh lihat daftar minuman mocktail?',
      meaning: 'Alkolsüz kokteyl listesini görebilir miyim?',
    },
    imageUrl: '/src/assets/images/spot_bali_lantern_dining_1797505609041.jpg',
    topographicTone: 'amber',
    elevationMeters: 6,
  },
  {
    id: 'merah-putih-seminyak',
    name: 'Merah Putih Restoran',
    indonesianName: 'Merah Putih, Jl. Petitenget No.100X',
    region: 'Seminyak',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Yağmur suyu toplayan cam sütunlu tropikal salonunda çağdaş Endonezya fine dining deneyimi.',
    description:
      'İç mekândaki dev tropikal palmiyeleri ve sütun mimarisiyle nefes kesen Merah Putih, geleneksel Endonezya baharatlarını şık paylaşım tabaklarında sunarak Seminyak akşamlarını özel kılar.',
    lat: -8.6766,
    lng: 115.1544,
    mapsQuery: 'Merah Putih Restaurant, Petitenget, Seminyak, Bali, Indonesia',
    bestTime: '19:00 – 21:30',
    durationHours: 2,
    priceTier: 'Upscale',
    etiquetteTip: 'Smart casual kıyafet kuralı uygulanır; paylaşımlı yemek konsepti iki kişi için 3–4 tabak idealdir.',
    localPhrase: {
      indonesian: 'Menu mana yang paling direkomendasikan?',
      meaning: 'En çok hangi yemeği önerirsiniz?',
    },
    imageUrl: '/src/assets/images/bali_fine_dining_pavilion_1797509838651.jpg',
    topographicTone: 'amber',
    elevationMeters: 12,
  },

  // NUSA PENIDA
  {
    id: 'diamond-beach-penida',
    name: 'Diamond Plajı ve Atuh Falez Merdiveni',
    indonesianName: 'Pantai Diamond & Pantai Atuh, Nusa Penida',
    region: 'Nusa Penida',
    category: 'Beaches & Surf',
    shortDescription:
      'Beyaz kireçtaşı uçurumuna oyulmuş basamaklarla inilen elmas kayalı turkuaz cennet koy.',
    description:
      'Nusa Penida’nın doğu ucundaki Diamond Beach, sivri deniz kayaları, palmiye korusu ve falez kenarından aşağı kıvrılan kaya merdiveniyle Endonezya’nın en fotojenik koylarından biridir.',
    lat: -8.7764,
    lng: 115.6203,
    mapsQuery: 'Diamond Beach, Nusa Penida, Bali, Indonesia',
    bestTime: '07:30 – 10:30 (güneş koya doğrudan vururken)',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip: 'Merdivenin alt kısmı diktir; kaymayan ayakkabı giyin ve güçlü doğu akıntısında açığa yüzmeyin.',
    localPhrase: {
      indonesian: 'Apakah aman untuk berenang hari ini?',
      meaning: 'Bugün yüzmek için deniz güvenli mi?',
    },
    imageUrl: '/src/assets/images/spot_diamond_beach_1797499779636.jpg',
    topographicTone: 'ocean',
    elevationMeters: 130,
  },
  {
    id: 'kelingking-beach',
    name: 'Kelingking Falezi (T-Rex Burnu)',
    indonesianName: 'Pantai Kelingking, Nusa Penida',
    region: 'Nusa Penida',
    category: 'Waterfalls & Nature',
    shortDescription:
      '185 metrelik T-Rex biçimli kireçtaşı burnu ve aşağıda parlayan pudra beyazı gizli kumsal.',
    description:
      'Nusa Penida’nın batı kıyısındaki Kelingking, dimdik yükselen beyaz falez duvarları ve derin turkuaz okyanusuyla Bali gezinizin en çarpıcı panoramasını sunar. Sabah saatlerinde aşağıda süzülen manta vatozları görülebilir.',
    lat: -8.7509,
    lng: 115.4744,
    mapsQuery: 'Kelingking Beach, Nusa Penida, Bali, Indonesia',
    bestTime: '08:00 – 10:00 veya 16:30 – 18:00',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip: 'Sırt manzarası herkes için kolaydır; kumsala iniş çok dik ve zorludur, mutlaka bol su alın.',
    localPhrase: {
      indonesian: 'Berapa lama jalan turun ke pantai?',
      meaning: 'Plaja yürüyerek inmek ne kadar sürer?',
    },
    imageUrl: '/src/assets/images/spot_kelingking_penida_1797463901687.jpg',
    topographicTone: 'ocean',
    elevationMeters: 185,
  },

  // EAST BALI
  {
    id: 'sidemen-rice-valley',
    name: 'Sidemen Vadisi ve Agung Manzarası',
    indonesianName: 'Lembah Sawah Sidemen, Karangasem',
    region: 'East Bali',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Kutsal Agung Yanardağı’nın eteklerinde eski Bali’nin huzurunu koruyan zümrüt pirinç vadisi.',
    description:
      '30 yıl önceki sakin Ubud’u andıran Sidemen; geleneksel songket dokuma köyleri, sabah sisinde yükselen Agung Yanardağı silueti ve serin nehir patikalarıyla adanın en dingin kaçış noktasıdır.',
    lat: -8.4847,
    lng: 115.4447,
    mapsQuery: 'Sidemen Valley, Karangasem, Bali, Indonesia',
    bestTime: '06:00 – 09:00 (Agung zirvesi bulutsuzken)',
    durationHours: 3,
    priceTier: 'Free',
    etiquetteTip: 'Köy içindeki pirinç patikalarında yerel rehberle 2 saatlik sabah yürüyüşü yapmak harikadır.',
    localPhrase: {
      indonesian: 'Pemandangan Gunung Agung sangat indah!',
      meaning: 'Agung Yanardağı manzarası çok güzel!',
    },
    imageUrl: '/src/assets/images/spot_sidemen_agung_1797499778031.jpg',
    topographicTone: 'jade',
    elevationMeters: 480,
  },
  {
    id: 'besakih-temple',
    name: 'Besakih Ana Tapınağı',
    indonesianName: 'Pura Agung Besakih, Karangasem',
    region: 'East Bali',
    category: 'Temples',
    shortDescription:
      'Agung Yanardağı’nın 950 metre rakımlı yamacına kurulu 23 tapınaklı Bali’nin en kutsal kompleksi.',
    description:
      'Bin yılı aşkın geçmişiyle Bali Hinduizminin ruhani merkezi olan Pura Agung Besakih, siyah volkanik taştan yükselen 11 katlı Meru kuleleri ve dağ sisleriyle büyüleyici bir atmosfere sahiptir.',
    lat: -8.3743,
    lng: 115.4509,
    mapsQuery: 'Besakih Great Temple, Karangasem, Bali, Indonesia',
    bestTime: '08:00 – 10:30',
    durationHours: 2.5,
    priceTier: 'Mid-Range',
    etiquetteTip: 'Resmi gişeden alınan bilete elektrikli shuttle ve resmi rehber dahildir; girişte sarong verilir.',
    localPhrase: {
      indonesian: 'Apakah tiket ini sudah termasuk pemandu resmi?',
      meaning: 'Bu bilete resmi rehber dahil mi?',
    },
    imageUrl: '/src/assets/images/spot_besakih_mother_temple_1797505608175.jpg',
    topographicTone: 'volcanic',
    elevationMeters: 950,
  },
  {
    id: 'amed-coral-reef',
    name: 'Amed ve Jemeluk Mercan Koyu',
    indonesianName: 'Teluk Jemeluk, Amed, Karangasem',
    region: 'East Bali',
    category: 'Beaches & Surf',
    shortDescription:
      'Kıyıdan birkaç kulaçta ulaşılan canlı mercan bahçeleri ve sakin siyah kumlu balıkçı koyu.',
    description:
      'Dalgalardan korunan kristal berraklığındaki Jemeluk koyu, şnorkel maskenizi takıp doğrudan kıyıdan rengârenk tropikal balıklar ve sualtı tapınak heykelleri arasında yüzebileceğiniz eşsiz bir noktadır.',
    lat: -8.3347,
    lng: 115.6579,
    mapsQuery: 'Jemeluk Bay, Amed, Karangasem, Bali, Indonesia',
    bestTime: '07:30 – 11:00 (en berrak su görüşü)',
    durationHours: 3,
    priceTier: 'Free',
    etiquetteTip: 'Mercanlara asla dokunmayın ve resif dostu (reef-safe) güneş kremi kullanın.',
    localPhrase: {
      indonesian: 'Boleh sewa alat snorkeling di sini?',
      meaning: 'Buradan şnorkel ekipmanı kiralayabilir miyim?',
    },
    imageUrl: '/src/assets/images/bali_coral_cove_snorkel_1797509838624.jpg',
    topographicTone: 'ocean',
    elevationMeters: 5,
  },

  // NORTH & KINTAMANI
  {
    id: 'sekumpul-waterfall',
    name: 'Sekumpul Yağmur Ormanı Şelaleleri',
    indonesianName: 'Air Terjun Sekumpul, Buleleng',
    region: 'North & Kintamani',
    category: 'Waterfalls & Nature',
    shortDescription:
      '80 metrelik bazalt kanyondan yan yana dökülen yedi çağlayanıyla Bali’nin en görkemli şelalesi.',
    description:
      'Kuzey Bali’nin kahve ve karanfil bahçelerinin derin vadisinde yer alan Sekumpul, yüksek tropikal nemi, gökkuşağı oluşturan su sisi ve el değmemiş kanyon yürüyüşüyle adanın en etkileyici doğa harikasıdır.',
    lat: -8.1704,
    lng: 115.1858,
    mapsQuery: 'Sekumpul Waterfall, Sawan, Buleleng, Bali, Indonesia',
    bestTime: '08:00 – 11:00',
    durationHours: 3,
    priceTier: 'Mid-Range',
    etiquetteTip: 'Dere geçişi olduğu için kaymayan sandalet ve su geçirmez telefon kılıfı getirin.',
    localPhrase: {
      indonesian: 'Apakah jalannya licin hari ini?',
      meaning: 'Bugün yürüyüş yolu kaygan mı?',
    },
    imageUrl: '/src/assets/images/spot_sekumpul_waterfall_1797463903511.jpg',
    topographicTone: 'mist',
    elevationMeters: 520,
  },
  {
    id: 'mount-batur-caldera',
    name: 'Kintamani Batur Kalderası ve Krater Gölü',
    indonesianName: 'Kaldera Gunung Batur, Kintamani',
    region: 'North & Kintamani',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Aktif Batur Yanardağı’na, siyah lav tarlalarına ve krater gölüne bakan serin yayla kafeleri.',
    description:
      '1.450 metre rakımlı Penelokan sırtı boyunca uzanan panoramik kafelerde yerel Kintamani Arabica kahvenizi yudumlarken dev volkan konisini ve bulut denizini seyredebilirsiniz.',
    lat: -8.2827,
    lng: 115.3629,
    mapsQuery: 'Penelokan Main Viewpoint, Kintamani, Bali, Indonesia',
    bestTime: '06:00 – 09:30 (bulutlar yükselmeden)',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip: 'Sabahları serin ve rüzgârlı olur; ince bir hırka alın.',
    localPhrase: {
      indonesian: 'Saya mau kopi Kintamani panas.',
      meaning: 'Sıcak Kintamani kahvesi istiyorum.',
    },
    imageUrl: '/src/assets/images/bali_highland_volcano_lake_1797509855300.jpg',
    topographicTone: 'highland',
    elevationMeters: 1450,
  },

  // SANUR & NUSA DUA
  {
    id: 'sanur-sunrise-beach',
    name: 'Sanur Gün Doğumu Sahili ve Jukung Tekneleri',
    indonesianName: 'Pantai Karang Sanur, Denpasar',
    region: 'Sanur & Nusa Dua',
    category: 'Beaches & Surf',
    shortDescription:
      'Renkli geleneksel balıkçı tekneleri, 5 km’lik sahil bisiklet yolu ve sakin yüzme lagünü.',
    description:
      'Güneşin Nusa Penida ve Agung Yanardağı ufkundan doğuşunu izlemek için Bali’nin en huzurlu sahili olan Sanur, sakin suları ve deniz kenarındaki sabah kahvecileriyle nefes aldırır.',
    lat: -8.6987,
    lng: 115.2647,
    mapsQuery: 'Karang Beach, Sanur, Denpasar, Bali, Indonesia',
    bestTime: '05:45 – 08:30 (gün doğumu)',
    durationHours: 2,
    priceTier: 'Free',
    etiquetteTip: 'Sahil boyunca bisiklet kiralayıp (30.000 IDR) tüm lagün hattını gezebilirsiniz.',
    localPhrase: {
      indonesian: 'Di mana tempat sewa sepeda?',
      meaning: 'Bisiklet kiralama yeri nerede?',
    },
    imageUrl: '/src/assets/images/spot_sanur_sunrise_jukung_1797505606104.jpg',
    topographicTone: 'ocean',
    elevationMeters: 4,
  },

  // WEST BALI & TABANAN
  {
    id: 'jatiluwih-rice-terraces',
    name: 'Jatiluwih UNESCO Pirinç Terasları',
    indonesianName: 'Sawah Terasering Jatiluwih, Tabanan',
    region: 'West Bali & Tabanan',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Batukaru Dağı eteklerinde 600 hektara yayılan, sakin ve görkemli UNESCO Dünya Mirası terasları.',
    description:
      'Tegallalang’dan çok daha geniş, sakin ve otantik olan Jatiluwih’te işaretli yürüyüş parkurlarını takip ederek organik kırmızı pirinç tarlaları ve bambu sulama kanalları arasında saatlerce yürüyebilirsiniz.',
    lat: -8.3687,
    lng: 115.1306,
    mapsQuery: 'Jatiluwih Rice Terraces, Tabanan, Bali, Indonesia',
    bestTime: '08:00 – 11:30',
    durationHours: 3,
    priceTier: 'Budget',
    etiquetteTip: 'Kırmızı pirinçten yapılan yerel Jatiluwih çayını (Teh Beras Merah) mutlaka tadın.',
    localPhrase: {
      indonesian: 'Apakah ada teh beras merah lokal?',
      meaning: 'Yerel kırmızı pirinç çayınız var mı?',
    },
    imageUrl: '/src/assets/images/spot_jatiluwih_west_bali_1797505607249.jpg',
    topographicTone: 'jade',
    elevationMeters: 700,
  },
];

export function getGoogleMapsSpotUrl(spot: BaliSpot): string {
  const query = spot.mapsQuery?.trim() ? `${spot.mapsQuery}` : `${spot.lat},${spot.lng}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function getGoogleMapsDayRouteUrl(spots: BaliSpot[]): string {
  if (spots.length === 0) {
    return 'https://www.google.com/maps/search/?api=1&query=Bali%2C+Indonesia';
  }
  if (spots.length === 1) return getGoogleMapsSpotUrl(spots[0]);
  const origin = encodeURIComponent(spots[0].mapsQuery || `${spots[0].lat},${spots[0].lng}`);
  const destination = encodeURIComponent(
    spots[spots.length - 1].mapsQuery ||
      `${spots[spots.length - 1].lat},${spots[spots.length - 1].lng}`,
  );
  const middle = spots.slice(1, -1);
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${
    middle.length > 0
      ? `&waypoints=${middle
          .map((s) => encodeURIComponent(s.mapsQuery || `${s.lat},${s.lng}`))
          .join('|')}`
      : ''
  }&travelmode=driving`;
}
