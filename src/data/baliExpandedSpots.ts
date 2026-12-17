import type { BaliSpot } from '../types/bali';

export const EXPANDED_BALI_SPOTS: BaliSpot[] = [
  // =========================================================================
  // 01. ULUWATU & BUKIT YARIMADASI EKLEMELERİ (8 NOKTA)
  // =========================================================================
  {
    id: 'mason-uluwatu',
    name: 'Mason Uluwatu Odun Ateşi Restoranı',
    indonesianName: 'Mason, Jl. Pantai Labuansait, Uluwatu',
    region: 'Uluwatu',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Açık odun fırını, 48 saat fermente ekşi maya pideleri, füme deniz ürünleri ve ev yapımı şarküterisiyle Bukit’in gözde restoranı.',
    description:
      'Canggu’nun kült restoranının Bukit şubesi olan Mason Uluwatu, kireçtaşı dokulu modern avlusu ve odun ateşinde pişen Akdeniz–Avustralya mutfağıyla gün batımı sonrası akşam yemeği için ilk sıralarda yer alır.',
    lat: -8.8144,
    lng: 115.1072,
    mapsQuery: 'Mason Uluwatu, Jl. Labuansait, Pecatu, Badung, Bali, Indonesia',
    bestTime: '18:30 – 22:00 akşam yemeği',
    durationHours: 2,
    priceTier: 'Upscale',
    etiquetteTip:
      'Akşam 19:00–20:30 arası çok yoğundur; en az 1–2 gün önceden masa ayırtmanız önerilir.',
    localPhrase: {
      indonesian: 'Boleh minta rekomendasi menu panggang kayu malam ini?',
      meaning: 'Bu akşam için odun ateşinden en çok hangi yemeği önerirsiniz?',
    },
    topographicTone: 'amber',
    elevationMeters: 54,
    history:
      '2018’de Canggu’da sade malzeme odaklı zanaat mutfağı olarak doğan Mason markası, 2023 sonrasında Bukit Yarımadası’nın yükselen gastronomi sahnesine kireçtaşı mimarili bu şubeyle katıldı.',
    eraOrBuilt: '2023',
    physicalSummary:
      'Açık mutfaklı, yüksek tavanlı kireçtaşı ve tik ağacı avlu; özel odun fırını ve şarap kavı içerir.',
    dimensionsOrScale: 'Yaklaşık 90 kişilik iç ve teras oturma kapasitesi',
    architectureOrGeology:
      'Bukit bölgesinin yerel beyaz kireçtaşı blokları ile el işçiliği tik ahşap mobilyaların tropikal modernist sentezi.',
    accessDifficulty: 'Kolay',
    admissionFee: 'Ücretsiz giriş · Kişi başı ortalama 350.000–600.000 IDR',
    openingHours: '12:00 – 23:00',
    dressCode: 'Smart casual (plaj terliği yerine özenli günlük kıyafet)',
    highlights: [
      '48 saat fermente odun fırını ekşi maya ekmekleri',
      'Kömürde pişmiş kuzu kol ve taze Bali mercan balığı',
      'Ev yapımı zeytin, peynir ve doğal şarap seçkisi',
    ],
  },
  {
    id: 'ulu-cliffhouse-ocean-deck',
    name: 'Ulu Cliffhouse ve Okyanus Güvertesi',
    indonesianName: 'Ulu Cliffhouse, Jalan Labuan Sait, Pecatu',
    region: 'Uluwatu',
    category: 'Beach Clubs',
    shortDescription:
      '60 metrelik kayalıktan aşağı inen özel falez güvertesi, 25 metrelik sonsuzluk havuzu ve okyanus üstü kokteyl barı.',
    description:
      'Palm Springs esintili retro-tropikal tasarımıyla dikkat çeken Ulu Cliffhouse, hem yukarıda geniş havuz terası hem de kayalara oyulu merdivenle inilen doğrudan deniz seviyesindeki Ocean Deck platformunu sunar.',
    lat: -8.8178,
    lng: 115.0879,
    mapsQuery: 'Ulu Cliffhouse, Jl. Labuansait No.315, Pecatu, Bali, Indonesia',
    bestTime: '14:00 – 19:00',
    durationHours: 3,
    priceTier: 'Upscale',
    etiquetteTip:
      'Ocean Deck bölümüne iniş için kaymaz sandalet tercih edin; gün batımı öncesi havuz başı minderleri erken dolar.',
    localPhrase: {
      indonesian: 'Apakah akses ke dek bawah laut sedang buka?',
      meaning: 'Aşağıdaki okyanus güvertesine geçiş şu an açık mı?',
    },
    topographicTone: 'ocean',
    elevationMeters: 58,
  },
  {
    id: 'kubu-beach-ayana',
    name: 'Kubu Plajı ve Rock Bar Falez Hattı',
    indonesianName: 'Pantai Kubu & Rock Bar, Jimbaran',
    region: 'Uluwatu',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Jimbaran kireçtaşı kayalıklarının dibindeki doğal kaya formasyonlarına kurulu ikonik gün batımı barı ve deniz ürünleri terası.',
    description:
      'Hint Okyanusu dalgalarının 14 metre üzerinde doğal kaya çıkıntılarına yerleştirilen Rock Bar, gün batımında altın ışık ve dalga sesleriyle Bali’nin en ünlü mimari deneyimleri arasındadır.',
    lat: -8.7862,
    lng: 115.1384,
    mapsQuery: 'Rock Bar Bali, AYANA, Jimbaran, Badung, Bali, Indonesia',
    bestTime: '16:30 – 19:30',
    durationHours: 2.5,
    priceTier: 'Upscale',
    etiquetteTip:
      'Füniküler kuyruğu 17:00’de uzar; 16:15 gibi varmak ve özenli akşam kıyafeti giymek gerekir (kolsuz tişört ve mayo kabul edilmez).',
    localPhrase: {
      indonesian: 'Di mana antrean lift menuju Rock Bar?',
      meaning: 'Rock Bar’a inen asansör sırası nerede?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 14,
  },
  {
    id: 'jimbaran-bay-seafood',
    name: 'Jimbaran Koyu Kum Üstü Balık Restoranları',
    indonesianName: 'Pantai Muaya & Kedonganan, Jimbaran',
    region: 'Uluwatu',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Hindistan cevizi kabuğu közünde pişen taze ıstakoz, karides ve mercan balığıyla ünlü geleneksel gün batımı sahil masaları.',
    description:
      'Jimbaran balıkçı filosunun her sabah Kedonganan Pazarı’na getirdiği taze avlar, akşamüstü doğrudan kumsala kurulan masalarda Bali baharatlı (bumbu Bali) közde ızgara olarak servis edilir.',
    lat: -8.7787,
    lng: 115.1662,
    mapsQuery: 'Jimbaran Bay Seafood Restaurants, Pantai Muaya, Bali, Indonesia',
    bestTime: '17:30 – 20:30',
    durationHours: 2,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Balık seçerken kilogram fiyatını tartım öncesinde netleştirin; yanındaki kangkung sebzesi, pilav ve sambal matah genelde pakete dahildir.',
    localPhrase: {
      indonesian: 'Berapa harga ikan kakap merah per kilogram?',
      meaning: 'Kırmızı mercan balığının kilogram fiyatı ne kadar?',
    },
    topographicTone: 'amber',
    elevationMeters: 3,
  },
  {
    id: 'gwk-cultural-park',
    name: 'Garuda Wisnu Kencana Kültür Parkı (GWK)',
    indonesianName: 'Taman Budaya Garuda Wisnu Kencana, Ungasan',
    region: 'Uluwatu',
    category: 'Temples',
    shortDescription:
      '121 metre yüksekliğiyle dünyanın en uzun heykellerinden biri olan anıtsal Vişnu ve Garuda heykeli ile kireçtaşı kanyon parkı.',
    description:
      'Heykeltıraş Nyoman Nuarta’nın 28 yıllık emeğiyle tamamlanan 121 metrelik bakır-pirinç anıt, eski bir kireçtaşı ocağının devasa dikey kaya duvarlarıyla çevrili 60 hektarlık kültür parkının merkezinde yükselir.',
    lat: -8.8104,
    lng: 115.1676,
    mapsQuery: 'Garuda Wisnu Kencana Cultural Park, Ungasan, Bali, Indonesia',
    bestTime: '15:30 – 19:00 (gün batımı ve akşam dansı)',
    durationHours: 2.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Heykelin 23. katındaki seyir galerisine çıkmak için ekstra üst kat bileti alabilirsiniz; şapka ve su bulundurun.',
    localPhrase: {
      indonesian: 'Apakah tiket sudah termasuk naik ke lantai atas patung?',
      meaning: 'Bilete heykelin üst seyir katına çıkış dahil mi?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 146,
    history:
      'Tasarımına 1990’da başlanan ve ünlü Balili heykeltıraş I Nyoman Nuarta tarafından yönetilen anıt, 754 ayrı bakır ve pirinç modülün birleştirilmesiyle 2018 yılında resmi olarak açıldı.',
    eraOrBuilt: '1997–2018 (Açılış: Eylül 2018)',
    physicalSummary:
      '121 metre toplam yükseklik (kaide dahil), 64 metre kanat açıklığı ve 3.000 tonun üzerinde bakır-çelik konstrüksiyon ağırlığına sahip dev anıt.',
    dimensionsOrScale: '121 m yükseklik · 64 m genişlik · 60 hektar kültür parkı',
    architectureOrGeology:
      'Terk edilmiş Bukit kireçtaşı ocağının 25 metrelik kesme kaya duvarları içinde konumlanan antikorozyon patinalı bakır-pirinç heykelsi mühendislik.',
    accessDifficulty: 'Kolay',
    admissionFee: '125.000 IDR (park girişi) · Üst galeri ek 200.000 IDR',
    openingHours: '09:00 – 20:00',
    dressCode: 'Rahat yürüyüş ayakkabısı ve güneş koruması',
    highlights: [
      'Özgürlük Heykeli’nden daha yüksek 121 metrelik Vişnu-Garuda anıtı',
      'Lotus Pond dev kireçtaşı kanyon amfitiyatrosu',
      'Gün boyu ücretsiz geleneksel Barong ve Legong dans gösterileri',
    ],
  },
  {
    id: 'green-bowl-beach',
    name: 'Green Bowl Gizli Mağara Plajı',
    indonesianName: 'Pantai Green Bowl, Ungasan',
    region: 'Uluwatu',
    category: 'Beaches & Surf',
    shortDescription:
      '300 basamaklık orman merdiveniyle inilen, iki dev gölgeli kireçtaşı yarasa mağarası ve turkuaz resifli saklı koy.',
    description:
      'Ungasan’ın güney falezlerinin dibinde gizlenen Green Bowl, alçak gelgitte ortaya çıkan zümrüt yosunlu resif havuzları ve gün boyu doğal gölge sağlayan derin kaya mağaralarıyla kalabalıktan uzaktır.',
    lat: -8.8488,
    lng: 115.1712,
    mapsQuery: 'Green Bowl Beach, Ungasan, Badung, Bali, Indonesia',
    bestTime: 'Alçak gelgit · 08:00 – 11:30',
    durationHours: 2,
    priceTier: 'Free',
    etiquetteTip:
      '300 basamağı geri tırmanmak sıcak saatlerde yorucudur; yanınıza en az 1 litre su alın ve eşyalarınızı makaklardan koruyun.',
    localPhrase: {
      indonesian: 'Apakah air sedang surut di Pantai Green Bowl?',
      meaning: 'Green Bowl Plajı’nda deniz şu an çekik durumda mı?',
    },
    topographicTone: 'jade',
    elevationMeters: 75,
  },
  {
    id: 'balangan-beach-cliff',
    name: 'Balangan Plajı ve Falez Seyir Burnu',
    indonesianName: 'Pantai Balangan, Jimbaran',
    region: 'Uluwatu',
    category: 'Beaches & Surf',
    shortDescription:
      'Yarım kilometrelik altın kumlu sörf koyu, salaş bambu sahil warungları ve kuzey ucunda ikonik fotoğraf kayalığı.',
    description:
      'Uluwatu’nun en uzun doğal plajlarından biri olan Balangan, kuzeydeki sarp kayalık burnundan tüm kıvrımlı koyu panoramik olarak izleme imkânı ve uzun sol resif dalgaları sunar.',
    lat: -8.7918,
    lng: 115.1235,
    mapsQuery: 'Balangan Beach, Jimbaran, Badung, Bali, Indonesia',
    bestTime: '08:00 – 11:00 sörf · 17:00 – 18:30 gün batımı',
    durationHours: 2.5,
    priceTier: 'Free',
    etiquetteTip:
      'Falez seyir noktası gün batımında düğün fotoğrafçılarıyla kalabalıklaşır; sabah ışığı hem sakin hem berraktır.',
    localPhrase: {
      indonesian: 'Di mana jalan menuju tebing pemandangan Balangan?',
      meaning: 'Balangan falez seyir noktasına giden yol nerede?',
    },
    topographicTone: 'ocean',
    elevationMeters: 28,
  },
  {
    id: 'kala-bingin-restaurant',
    name: 'Kala ve Gooseberry Bingin Restoranları',
    indonesianName: 'Kala Uluwatu & Gooseberry, Bingin',
    region: 'Uluwatu',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Bingin falez köyünde Yunan-Akdeniz esintili taş fırın mutfağı (Kala) ve Fransız-tropikal bistro (Gooseberry).',
    description:
      'Bukit’in en yaratıcı yeme-içme mahallesi haline gelen Bingin’de, taze deniz ürünleri ve meze tabaklarıyla Kala veya avlu havuzu çevresinde Fransız teknikli akşam yemekleriyle Gooseberry öne çıkar.',
    lat: -8.8077,
    lng: 115.1156,
    mapsQuery: 'Kala Uluwatu, Jl. Labuansait, Pecatu, Bali, Indonesia',
    bestTime: '18:00 – 22:00',
    durationHours: 2,
    priceTier: 'Upscale',
    etiquetteTip:
      'Bingin ara sokakları dar olduğundan motosiklet veya ana caddede inip 3 dakika yürümek en rahatıdır.',
    localPhrase: {
      indonesian: 'Boleh saya lihat daftar minuman dan makanan laut?',
      meaning: 'İçecek ve deniz ürünleri menüsünü görebilir miyim?',
    },
    topographicTone: 'amber',
    elevationMeters: 44,
  },

  // =========================================================================
  // 02. UBUD VE MERKEZ YAYLALAR EKLEMELERİ (10 NOKTA)
  // =========================================================================
  {
    id: 'locavore-nxt-ubud',
    name: 'Locavore NXT Sürdürülebilir Gastronomi',
    indonesianName: 'Locavore NXT, Lodtunduh, Ubud',
    region: 'Ubud',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Tamamen Endonezya menşeli yabani bitkiler, mantarlar ve yerel üreticilerle hazırlanan Asya’nın en ödüllü tadım menüsü.',
    description:
      'Pirinç tarlaları ortasına kurulu kendi permakültür çiftliği, mantar odası ve fermantasyon laboratuvarına sahip Locavore NXT, konuklarını bahçe turundan başlayıp çok aşamalı sanatsal bir Bali tadım yolculuğuna çıkarır.',
    lat: -8.5453,
    lng: 115.2646,
    mapsQuery: 'Locavore NXT, Lodtunduh, Ubud, Gianyar, Bali, Indonesia',
    bestTime: '18:00 – 22:00 (önceden rezervasyon zorunlu)',
    durationHours: 3.5,
    priceTier: 'Upscale',
    etiquetteTip:
      'Haftalar öncesinden çevrimiçi rezervasyon gerekir; bitki bazlı veya standart Endonezya tadım menüsünü önceden belirtin.',
    localPhrase: {
      indonesian: 'Bahan lokal Bali apa yang paling unik di menu ini?',
      meaning: 'Bu menüdeki en özgün yerel Bali malzemesi hangisi?',
    },
    imageUrl: '/src/assets/images/spot_bali_lantern_dining_1797505609041.jpg',
    elevationMeters: 165,
    history:
      'Şef Eelke Plasmeijer ve Ray Adriansyah’ın 2013’te başlattığı Locavore hareketinin yeni nesil kampüsü olarak 2023 sonunda Lodtunduh pirinç tarlaları içinde açıldı; Asya’nın En İyi 50 Restoranı listesinde Sürdürülebilirlik Ödülü kazandı.',
    eraOrBuilt: '2023 (Kökeni: 2013)',
    physicalSummary:
      'Kendi mantar mahzeni, çatı gıda ormanı, fermantasyon odası ve açık mutfak salonunu barındıran ekolojik beton-ahşap gastronomi kompleksi.',
    dimensionsOrScale: '2.500 m² gıda ormanı ve 40 kişilik özel tadım salonu',
    architectureOrGeology:
      'Doğal çapraz havalandırmalı ham brüt beton, geri kazanılmış Endonezya sert ağacı ve yaşanabilir yeşil çatı bahçesi.',
    accessDifficulty: 'Kolay',
    admissionFee: 'Tadım menüsü kişi başı ~1.850.000 IDR (+ vergi/servis)',
    openingHours: 'Çarşamba–Cumartesi 18:00 – 22:30 (öğle sadece Cuma–Cumartesi)',
    dressCode: 'Smart casual',
    highlights: [
      '%100 Endonezya kaynaklı ultra-yerel tadım menüsü',
      'Yemek öncesi çatı bahçesi ve mantar mahzeni gezisi',
      'Fermente tropikal meyvelerle eşsiz alkolsüz ve kokteyl eşleşmeleri',
    ],
  },
  {
    id: 'mozaic-restaurant-ubud',
    name: 'Mozaic Gastronomi Bahçesi',
    indonesianName: 'Mozaic Restaurant Gastronomique, Sanggingan, Ubud',
    region: 'Ubud',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      '20 yılı aşkın mirasıyla Fransız mutfak tekniklerini nadir Bali baharatlarıyla buluşturan fener ışıklı tropikal bahçe restoranı.',
    description:
      'Les Grandes Tables du Monde üyesi ilk Güneydoğu Asya restoranı olan Mozaic, yıldızların altında tropikal ağaçlarla çevrili bahçesinde 6 ve 8 aşamalı mevsimsel tadım menüleri sunar.',
    lat: -8.5015,
    lng: 115.2528,
    mapsQuery: 'Mozaic Restaurant Gastronomique, Jl. Raya Sanggingan, Ubud, Bali, Indonesia',
    bestTime: '18:00 – 21:30',
    durationHours: 3,
    priceTier: 'Upscale',
    etiquetteTip:
      'Daha rahat ve şarap odaklı bir akşam için girişteki The Tippling Room bar bölümünü de tercih edebilirsiniz.',
    localPhrase: {
      indonesian: 'Saya punya reservasi makan malam di taman.',
      meaning: 'Bahçe bölümünde akşam yemeği rezervasyonum var.',
    },
    topographicTone: 'jade',
    elevationMeters: 255,
  },
  {
    id: 'hujan-locale-ubud',
    name: 'Hujan Locale Endonezya Mutfağı',
    indonesianName: 'Hujan Locale, Jl. Sri Wedari, Ubud',
    region: 'Ubud',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Sumatra’dan Sulawesi’ye Endonezya takımadalarının unutulmuş tariflerini modern dokunuşla sunan şık ahşap restoran.',
    description:
      'Şef Will Meyrick’in kurduğu Hujan Locale, iki katlı ferah kolonyal-tropikal mekanında çıtır ördek bebek betutu, odun ateşinde karides ve baharatlı Endonezya körileriyle Ubud’un en dengeli lezzet duraklarından biridir.',
    lat: -8.5048,
    lng: 115.2651,
    mapsQuery: 'Hujan Locale, Jl. Sri Wedari No.5, Ubud, Bali, Indonesia',
    bestTime: '12:30 – 15:00 veya 18:30 – 21:30',
    durationHours: 1.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Üst kat balkonu akşam esintisi için idealdir; paylaşmalı 3–4 tabak sipariş etmek takımada lezzetlerini tatmanın en iyi yoludur.',
    localPhrase: {
      indonesian: 'Menu khas Nusantara apa yang paling populer di sini?',
      meaning: 'Burada en sevilen geleneksel Endonezya yemeği hangisi?',
    },
    topographicTone: 'amber',
    elevationMeters: 225,
  },
  {
    id: 'warung-ibu-oka-ubud',
    name: 'Warung Babi Guling Ibu Oka ve Sun Sun Warung',
    indonesianName: 'Jalan Suweta & Jalan Jembawan, Ubud Merkez',
    region: 'Ubud',
    category: 'Warungs & Cafes',
    shortDescription:
      'Ubud Sarayı yakınında geleneksel Bali sokak lezzetleri, baharatlı lawar ve aile avlusu içinde ev yapımı nasi campur.',
    description:
      'Ubud’un tarihi sokaklarında otantik aile yemekleri arayanlar için Ibu Oka (geleneksel baharatlı Bali mutfağı) ve hemen arka sokaktaki avlusuyla helal/vejetaryen dostu Warung Sun Sun harika seçeneklerdir.',
    lat: -8.5063,
    lng: 115.2634,
    mapsQuery: 'Sun Sun Warung, Jl. Jembawan, Ubud, Gianyar, Bali, Indonesia',
    bestTime: '11:30 – 14:30',
    durationHours: 1,
    priceTier: 'Budget',
    etiquetteTip:
      'Geleneksel Bali warunglarında domuz (babi) içermeyen seçenekler için "tidak pakai babi / halal" ifadesini kullanabilirsiniz.',
    localPhrase: {
      indonesian: 'Apakah ada pilihan menu ayam atau vegetarian tanpa babi?',
      meaning: 'Domuz eti içermeyen tavuklu veya vejetaryen seçeneğiniz var mı?',
    },
    topographicTone: 'amber',
    elevationMeters: 215,
  },
  {
    id: 'goa-gajah-temple',
    name: 'Goa Gajah (Fil Mağarası) Arkeoloji Tapınağı',
    indonesianName: 'Pura Goa Gajah, Bedulu, Gianyar',
    region: 'Ubud',
    category: 'Temples',
    shortDescription:
      '9. yüzyıldan kalma oyma kaya mağarası girişi, antik kutsal yıkanma havuzları ve yosunlu nehir vadisi kalıntıları.',
    description:
      'Şivaizm ve Budizm’in Bali’deki erken dönem birlikteliğini belgeleyen Goa Gajah, dev kabartmalı kaya mağarası, 1954’te kazılarla gün yüzüne çıkarılan altı melek heykelli çeşme havuzu ve aşağıdaki serin orman vadisiyle büyüleyicidir.',
    lat: -8.5234,
    lng: 115.2896,
    mapsQuery: 'Goa Gajah Elephant Cave, Bedulu, Gianyar, Bali, Indonesia',
    bestTime: '08:00 – 10:00',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Sadece mağarayı görüp dönmeyin; güneydeki taş merdivenlerden inerek Budist stupa kabartmalarını ve şelaleli vadiyi de gezin.',
    localPhrase: {
      indonesian: 'Di mana jalan turun ke lembah reruntuhan kuno?',
      meaning: 'Antik kalıntıların olduğu vadiye inen yol nerede?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 195,
    history:
      'MS 9. ila 11. yüzyıllar arasında Warmadewa Hanedanı döneminde inşa edildiği bilinen tapınak, 1365 tarihli Nagarakretagama elyazmasında "Lwa Gajah" adıyla anılır. Avludaki antik havuzlar 1954 yılındaki arkeolojik kazılarda toprak altından çıkarılmıştır.',
    eraOrBuilt: '9.–11. yüzyıl (Warmadewa Dönemi)',
    physicalSummary:
      'T-biçimli dar volkanik tüf mağarası (13 m derinlik), önünde 6 taş su perisi heykelli iki dikdörtgen kutsal arınma havuzu ve derin nehir vadisi.',
    dimensionsOrScale: '13 m derinliğinde oyma mağara · 2 hektarı aşan vadi arkeoloji alanı',
    architectureOrGeology:
      'Yumuşak volkanik tüf kayasına (padas) elle oyulmuş koruyucu Boma/Kala kabartması, içeride Ganeşa heykeli ve üçlü Şiva Lingam sunağı.',
    accessDifficulty: 'Kolay',
    admissionFee: '50.000 IDR (sarong giriş biletine dahildir)',
    openingHours: '08:00 – 17:00',
    dressCode: 'Sarong ve omuzları örten giysi zorunludur',
    highlights: [
      '1.000 yıllık volkanik kayaya oyulu korkutucu koruyucu mağara kapısı',
      '1954 kazılarıyla ortaya çıkarılan 6 heykelli antik Petirtaan havuzu',
      'Vadi tabanındaki yıkık Budist stupa kaya kabartmaları',
    ],
  },
  {
    id: 'pura-gunung-kawi-tampaksiring',
    name: 'Gunung Kawi Kraliyet Kaya Anıtları',
    indonesianName: 'Pura Gunung Kawi, Tampaksiring',
    region: 'Ubud',
    category: 'Temples',
    shortDescription:
      'Pakerisan Nehri vadisindeki dik kaya duvarlarına 7 metre yüksekliğinde oyulmuş 11. yüzyıl kraliyet anıt tapınakları.',
    description:
      'Pirinç teraslarının arasından 300 taş basamakla inilen bu görkemli vadi, Kral Anak Wungsu ve kraliyet ailesi onuruna tek parça volkanik falez içine oyulmuş on adet dev candi anıtına ev sahipliği yapar.',
    lat: -8.4231,
    lng: 115.3125,
    mapsQuery: 'Gunung Kawi Tampaksiring, Gianyar, Bali, Indonesia',
    bestTime: '08:00 – 10:30',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'İnişteki 300 taş basamak gölgelidir ancak dönüşte nemli olabilir; nehrin her iki yakasındaki kaya nişlerini gezin.',
    localPhrase: {
      indonesian: 'Apakah jembatan ke candi di seberang sungai bisa dilewati?',
      meaning: 'Nehrin karşı yakasındaki kaya tapınaklarına geçen köprü açık mı?',
    },
    topographicTone: 'jade',
    elevationMeters: 485,
    history:
      'MS 1080 civarında Bali Kralı Anak Wungsu tarafından babası Kral Udayana ve kraliyet ailesi anısına yaptırıldığı kabul edilir. Bali’nin ayakta kalan en görkemli 11. yüzyıl kaya mimarisi örneğidir.',
    eraOrBuilt: '11. yüzyıl (yaklaşık MS 1080)',
    physicalSummary:
      'Pakerisan Nehri’nin doğu ve batı kanyon duvarlarında, her biri 7–8 metre yüksekliğinde derin nişler içine oyulmuş 10 anıtsal taş candi.',
    dimensionsOrScale: '7–8 m yüksekliğinde 10 kaya anıtı · ~300 basamaklı vadi inişi',
    architectureOrGeology:
      'Nehir kanyonunun yekpare volkanik padas kayasına doğrudan yontulmuş klasik Hint-Cava etkili Bali candi cepheleri ve keşiş mağara hücreleri.',
    accessDifficulty: 'Orta',
    admissionFee: '50.000 IDR (sarong dahil)',
    openingHours: '08:00 – 18:00',
    dressCode: 'Sarong ve bel kuşağı zorunludur',
    highlights: [
      'Pakerisan Nehri’nin iki yakasındaki 10 devasa oyma kaya anıtı',
      'Zümrüt pirinç terasları arasından inen taş basamaklı yürüyüş',
      'Kaya içine oyulmuş antik keşiş meditasyon avlusu',
    ],
  },
  {
    id: 'pura-taman-saraswati',
    name: 'Pura Taman Saraswati Nilüfer Tapınağı',
    indonesianName: 'Pura Taman Kemuda Saraswati, Ubud',
    region: 'Ubud',
    category: 'Temples',
    shortDescription:
      'Ubud merkezinde pembe nilüfer göletleriyle çevrili zarif su sarayı ve bilgi-sanat tanrıçası Saraswati tapınağı.',
    description:
      'Ünlü Balili mimar I Gusti Nyoman Lempad’ın 1950’lerde tasarladığı bu zarif su tapınağı, pembe lotus çiçekleriyle dolu iki geniş havuzun ortasından geçen taş köprüyle anıtsal kırmızı tuğla kapıya ulaşır.',
    lat: -8.5064,
    lng: 115.2611,
    mapsQuery: 'Pura Taman Saraswati, Jl. Kajeng, Ubud, Bali, Indonesia',
    bestTime: '08:00 – 10:00 (lotus çiçekleri açıkken)',
    durationHours: 1,
    priceTier: 'Budget',
    etiquetteTip:
      'Akşamları 19:30’da tapınak kapısı önünde geleneksel Legong dans gösterisi düzenlenir; biletler girişten alınır.',
    localPhrase: {
      indonesian: 'Apakah bunga teratai sedang mekar pagi ini?',
      meaning: 'Lotus çiçekleri bu sabah açmış durumda mı?',
    },
    topographicTone: 'mist',
    elevationMeters: 218,
  },
  {
    id: 'kanto-lampo-waterfall',
    name: 'Kanto Lampo Basamaklı Kaya Şelalesi',
    indonesianName: 'Air Terjun Kanto Lampo, Gianyar',
    region: 'Ubud',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Siyah basamaklı volkanik kayaların üzerinden tül gibi akan, ulaşımı son derece kolay serin orman şelalesi.',
    description:
      'Ubud’a sadece 25 dakika uzaklıktaki Beng köyünde yer alan Kanto Lampo, yaklaşık 15 metre yükseklikten doğal taş basamaklara çarparak dökülen suyunun sesi ve berrak sığ havuzuyla ferahlatıcı bir duraktır.',
    lat: -8.5322,
    lng: 115.3308,
    mapsQuery: 'Kanto Lampo Waterfall, Beng, Gianyar, Bali, Indonesia',
    bestTime: '07:00 – 09:00',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Kayalar yosunlu ve kaygandır; deniz ayakkabısı giyin ve ıslak kayalara tırmanırken yerel görevlilerin yönlendirmesine uyun.',
    localPhrase: {
      indonesian: 'Di mana tempat ganti baju dan loker barang?',
      meaning: 'Üst değiştirme kabini ve eşya dolabı nerede?',
    },
    topographicTone: 'jade',
    elevationMeters: 175,
  },
  {
    id: 'ubud-royal-palace-market',
    name: 'Ubud Kraliyet Sarayı ve Geleneksel Sanat Çarşısı',
    indonesianName: 'Puri Saren Agung & Pasar Seni Ubud',
    region: 'Ubud',
    category: 'Markets & Hidden Gems',
    shortDescription:
      '19. yüzyıl Bali kraliyet mimarisinin zarif oymalı avluları ve hemen karşısında yenilenen geleneksel el sanatları çarşısı.',
    description:
      'Ubud kraliyet ailesinin hâlâ yaşadığı Puri Saren Agung’un altın varaklı kapılarını ve oymalı pavyonlarını ücretsiz gezdikten sonra, sabah erken saatlerde kurulan yerel pazar ile el dokuması rattan çanta tezgâhlarını keşfedin.',
    lat: -8.5068,
    lng: 115.2625,
    mapsQuery: 'Ubud Palace Puri Saren Agung, Gianyar, Bali, Indonesia',
    bestTime: '07:00 – 09:30 (sabah pazarı ve sakin saray avlusu)',
    durationHours: 1.5,
    priceTier: 'Free',
    etiquetteTip:
      'Saray avlusunda yalnızca ziyarete açık dış avlulara girin; "Private" yazılı aile konut bölümlerine saygı gösterin.',
    localPhrase: {
      indonesian: 'Boleh saya foto di halaman depan istana?',
      meaning: 'Sarayın ön avlusunda fotoğraf çekebilir miyim?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 218,
  },
  {
    id: 'blanca-museo-neka-ubud',
    name: 'Blanco Rönesans Müzesi ve Agung Rai (ARMA)',
    indonesianName: 'Museum Antonio Blanco & ARMA Museum, Ubud',
    region: 'Ubud',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Campuhan nehir vadisine bakan eklektik sanat tepesi ve klasik Bali resim sanatını yaşatan bahçeli kültür müzesi.',
    description:
      'Ubud’un uluslararası sanat tarihini anlamak için Campuhan tepesindeki renkli Antonio Blanco Müzesi’ni veya Walter Spies ile klasik Kamasan-Batuan tablolarını barındıran sakin ARMA Müze bahçelerini ziyaret edin.',
    lat: -8.5069,
    lng: 115.2546,
    mapsQuery: 'The Blanco Renaissance Museum, Campuhan, Ubud, Bali, Indonesia',
    bestTime: '09:30 – 12:30',
    durationHours: 2,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'ARMA Müzesi biletine genelde bahçe kafesinde yerel Bali kahvesi veya çayı ikramı dahildir; fişinizi saklayın.',
    localPhrase: {
      indonesian: 'Apakah ada jadwal lokakarya melukis atau gamelan hari ini?',
      meaning: 'Bugün resim veya gamelan atölyesi programı var mı?',
    },
    topographicTone: 'mist',
    elevationMeters: 230,
  },

  // =========================================================================
  // 03. CANGGU, PERERENAN VE BATI KIYISI EKLEMELERİ (8 NOKTA)
  // =========================================================================
  {
    id: 'skool-kitchen-canggu',
    name: 'Skool Kitchen Açık Ateş Restoranı',
    indonesianName: 'Skool Kitchen, Pantai Batu Bolong, Canggu',
    region: 'Canggu',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Batu Bolong okyanus manzarasına karşı her yemeğin yalnızca odun közünde piştiği yüksek enerjili gastronomi mekanı.',
    description:
      'The Lawn’ın üst katında yer alan Skool Kitchen, tütsülenmiş tereyağlı kömür ekmeğinden közde ahtapot ve odun ateşinde dinlendirilmiş ete kadar her tabağı ilkel ateş tekniğiyle yorumlar.',
    lat: -8.6591,
    lng: 115.1302,
    mapsQuery: 'Skool Kitchen, Jl. Pura Dalem, Canggu, Bali, Indonesia',
    bestTime: '17:30 – 21:30 (gün batımı terası)',
    durationHours: 2,
    priceTier: 'Upscale',
    etiquetteTip:
      'Gün batımı saatinde pencere kenarı masalar günler öncesinden dolar; 17:30 seansına rezervasyon yaptırın.',
    localPhrase: {
      indonesian: 'Kami ingin duduk di dekat jendela menghadap pantai.',
      meaning: 'Plaja bakan pencere kenarında oturmak istiyoruz.',
    },
    topographicTone: 'volcanic',
    elevationMeters: 10,
  },
  {
    id: 'luma-canggu',
    name: 'Luma Akdeniz & Bali Mutfağı',
    indonesianName: 'Luma, Jl. Pantai Batu Bolong, Canggu',
    region: 'Canggu',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Ödüllü şeflerin yerel Bali deniz ürünlerini Güney Avrupa teknikleri ve odun fırınıyla buluşturduğu zarif restoran.',
    description:
      'Yemyeşil zümrüt seramik duvarları, kemerli taş fırını ve incelikli şarap listesiyle Luma, Canggu’nun en rafine akşam yemeği ve Pazar öğle yemeği adreslerinden biridir.',
    lat: -8.6525,
    lng: 115.1355,
    mapsQuery: 'Luma Canggu, Jl. Pantai Batu Bolong No.91, Bali, Indonesia',
    bestTime: '18:30 – 22:00',
    durationHours: 2,
    priceTier: 'Upscale',
    etiquetteTip:
      'El yapımı taze makarnaları ve odun ateşinde pişmiş günlük balık seçeneklerini şef tavsiyesi olarak sorabilirsiniz.',
    localPhrase: {
      indonesian: 'Ikan tangkapan segar apa yang tersedia hari ini?',
      meaning: 'Bugün taze yakalanmış hangi balık çeşitleri var?',
    },
    topographicTone: 'jade',
    elevationMeters: 12,
  },
  {
    id: 'mosto-berawa',
    name: 'Mosto Doğal Şarap Barı ve Bistro',
    indonesianName: 'Mosto, Jl. Pantai Berawa, Canggu',
    region: 'Canggu',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Endonezya’nın ilk doğal şarap barı; yaratıcı küçük paylaşım tabakları ve canlı akşam sohbet atmosferi.',
    description:
      'Berawa’nın kalbinde sıcak terakota tonlarıyla öne çıkan Mosto, seçkin doğal şaraplar, el yapımı şarküteri ve mevsimlik bistro tabaklarıyla Canggu akşamlarının buluşma noktasıdır.',
    lat: -8.6604,
    lng: 115.1407,
    mapsQuery: 'Mosto Bali, Jl. Pantai Berawa No.99, Canggu, Bali, Indonesia',
    bestTime: '18:00 – 22:30',
    durationHours: 2,
    priceTier: 'Upscale',
    etiquetteTip:
      'Bar tezgâhında oturmak hem sommelier önerileri almak hem de açık mutfağı izlemek için çok keyiflidir.',
    localPhrase: {
      indonesian: 'Boleh rekomendasikan segelas anggur yang ringan dan segar?',
      meaning: 'Hafif ve ferah bir kadeh şarap önerebilir misiniz?',
    },
    topographicTone: 'amber',
    elevationMeters: 9,
  },
  {
    id: 'the-lawn-canggu',
    name: 'The Lawn Canggu Sahil Kulübü',
    indonesianName: 'The Lawn, Pantai Batu Bolong, Canggu',
    region: 'Canggu',
    category: 'Beach Clubs',
    shortDescription:
      'Batu Bolong dalgalarına sıfır palmiyeli çim teras, sonsuzluk havuzu ve rahat gün batımı müzikleri.',
    description:
      'Canggu’nun dev parti kulüplerine kıyasla daha sıcak ve sofistike bir sahil atmosferi sunan The Lawn, gün batımında sörfçülerin siluetlerini izleyerek dinlenmek için harikadır.',
    lat: -8.6592,
    lng: 115.1303,
    mapsQuery: 'The Lawn Canggu, Jl. Pura Dalem, Canggu, Bali, Indonesia',
    bestTime: '15:30 – 19:30',
    durationHours: 3,
    priceTier: 'Upscale',
    etiquetteTip:
      'Ön sıra yataklar minimum harcama gerektirir; çim alandaki yüksek masalar ve bar bölümü daha esnektir.',
    localPhrase: {
      indonesian: 'Apakah ada batas minimum pemesanan untuk kursi pantai?',
      meaning: 'Plaj şezlongları için minimum harcama limiti var mı?',
    },
    topographicTone: 'ocean',
    elevationMeters: 5,
  },
  {
    id: 'la-brisa-echo-beach',
    name: 'La Brisa Echo Beach ve Pazar Pazarı',
    indonesianName: 'La Brisa Bali, Pantai Echo, Canggu',
    region: 'Canggu',
    category: 'Beach Clubs',
    shortDescription:
      '500’den fazla eski balıkçı teknesinin geri kazanılmış ahşabıyla inşa edilmiş bohem sahil kulübü ve ünlü Pazar organik pazarı.',
    description:
      'Echo Beach’in siyah kumlarına bakan La Brisa, denizci halatları, ağaç ev pavyonları ve sürdürülebilir deniz ürünleri menüsüyle öne çıkar. Her Pazar 10:00–16:00 arası kurulan La Brisa Sunday Market adanın en iyi üretici pazarıdır.',
    lat: -8.6549,
    lng: 115.1257,
    mapsQuery: 'La Brisa Bali, Jl. Pantai Batu Mejan, Echo Beach, Canggu, Bali, Indonesia',
    bestTime: 'Pazar 10:00 – 15:00 pazar · Her gün 16:00 – 19:30 gün batımı',
    durationHours: 3,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Pazar günleri organik ekmekler, yerel bal, seramikler ve doğal bakım ürünleri için yanınızda bez çanta ve nakit getirin.',
    localPhrase: {
      indonesian: 'Pasar Minggu hari ini buka sampai jam berapa?',
      meaning: 'Bugünkü Pazar pazarı saat kaça kadar açık?',
    },
    topographicTone: 'amber',
    elevationMeters: 6,
  },
  {
    id: 'woods-pererenan',
    name: 'Woods Pererenan Ahşap Restoran & Caz',
    indonesianName: 'Woods Bali, Jl. Pantai Pererenan, Mengwi',
    region: 'Canggu',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Tamamen geri dönüştürülmüş Cava tik ağacıyla inşa edilmiş sıcak tropikal restoran ve canlı akustik caz akşamları.',
    description:
      'Sakin Pererenan caddesinde ferah bahçesi ve ahşap mimarisiyle dikkat çeken Woods, sabah sağlıklı kahvaltılardan akşamları odun ateşinde pişen yemeklere ve seçkin caz gecelerine kadar gün boyu yaşayan bir mekandır.',
    lat: -8.6478,
    lng: 115.1232,
    mapsQuery: 'Woods Pererenan, Jl. Pantai Pererenan No.101, Bali, Indonesia',
    bestTime: '09:00 – 11:30 veya 19:00 – 22:00',
    durationHours: 2,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Canlı caz akşamları için Perşembe veya hafta sonu takvimini önceden kontrol edip bahçe masası ayırtın.',
    localPhrase: {
      indonesian: 'Apakah malam ini ada pertunjukan musik jazz?',
      meaning: 'Bu akşam canlı caz müzik performansı var mı?',
    },
    topographicTone: 'jade',
    elevationMeters: 14,
  },
  {
    id: 'pererenan-seseh-beach',
    name: 'Pererenan ve Seseh Siyah Kum Sahili',
    indonesianName: 'Pantai Pererenan & Pantai Seseh, Mengwi',
    region: 'Canggu',
    category: 'Beaches & Surf',
    shortDescription:
      'Canggu gürültüsünden 10 dakika kuzeyde yer alan, taş tapınaklı sakin siyah kumlu balıkçı kıyısı ve güçlü sörf dalgaları.',
    description:
      'Pererenan’daki efsanevi Gajah Mina heykelinden kuzeye, geleneksel Seseh köyü sahiline yürüdüğünüzde; gün batımında balıkçıları, sakin sahil tapınaklarını ve tertemiz bir ufku görebilirsiniz.',
    lat: -8.6457,
    lng: 115.1135,
    mapsQuery: 'Pantai Seseh, Cemagi, Mengwi, Badung, Bali, Indonesia',
    bestTime: '07:00 – 09:30 veya 17:00 – 18:30',
    durationHours: 2,
    priceTier: 'Free',
    etiquetteTip:
      'Seseh köyü geleneksel yapıdadır; plaj dışındaki köy sokaklarında tişört/örtü giymeye özen gösterin.',
    localPhrase: {
      indonesian: 'Apakah boleh jalan kaki dari Pantai Pererenan ke Seseh?',
      meaning: 'Pererenan Plajı’ndan Seseh’e sahilden yürüyebilir miyim?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 4,
  },
  {
    id: 'warung-varuna-canggu',
    name: 'Warung Varuna ve Crate Kafe Hattı',
    indonesianName: 'Warung Varuna, Jl. Pantai Batu Bolong, Canggu',
    region: 'Canggu',
    category: 'Warungs & Cafes',
    shortDescription:
      'Canggu’nun kalbinde taze günlük nasi campur tezgâhı ile yaratıcı sabah kahvaltısı kültürünün iki sevilen klasiği.',
    description:
      'Yıllardır kalitesini koruyan Warung Varuna’da dumanı tüten rendang, perkedel mısır köftesi ve baharatlı sebzelerle dolu uygun fiyatlı bir öğle tabağı hazırlatabilirsiniz.',
    lat: -8.6531,
    lng: 115.1348,
    mapsQuery: 'Warung Varuna, Jl. Pantai Batu Bolong No.89X, Canggu, Bali, Indonesia',
    bestTime: '11:30 – 14:30',
    durationHours: 1,
    priceTier: 'Budget',
    etiquetteTip:
      'Öğle saat 12:30’da kısa bir sıra oluşur ama servis çok hızlıdır; taze meyve sularını buzsuz (tanpa es) veya buzlu isteyebilirsiniz.',
    localPhrase: {
      indonesian: 'Satu nasi merah dengan tempe manis dan sayur urap.',
      meaning: 'Tatlı tempeh ve urap sebzeli bir kırmızı pirinç tabağı lütfen.',
    },
    topographicTone: 'amber',
    elevationMeters: 11,
  },

  // =========================================================================
  // 04. SEMINYAK VE PETITENGET EKLEMELERİ (7 NOKTA)
  // =========================================================================
  {
    id: 'merah-putih-seminyak',
    name: 'Merah Putih Endonezya Gastronomi Katedrali',
    indonesianName: 'Merah Putih Restaurant, Jl. Petitenget, Seminyak',
    region: 'Seminyak',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Yağmur suyunu toplayan yarı saydam dev sütunları ve bahçeli cam mimarisi içinde Endonezya’nın en zarif yüksek mutfağı.',
    description:
      'Adını Endonezya bayrağının kırmızı-beyaz renklerinden alan Merah Putih, hem geleneksel takımada tariflerini hem de modern yorumlarını ikonik tropikal-sürdürülebilir cam mimarisi altında sunar.',
    lat: -8.6789,
    lng: 115.1545,
    mapsQuery: 'Merah Putih Restaurant, Jl. Petitenget No.100X, Seminyak, Bali, Indonesia',
    bestTime: '18:30 – 22:00',
    durationHours: 2.5,
    priceTier: 'Upscale',
    etiquetteTip:
      'Menü "Geleneksel" ve "Modern" olarak ikiye ayrılır; ikisinden de seçip masada paylaşmanız önerilir.',
    localPhrase: {
      indonesian: 'Boleh kami pesan kombinasi menu tradisional dan modern?',
      meaning: 'Geleneksel ve modern menüden karışık sipariş verebilir miyiz?',
    },
    topographicTone: 'jade',
    elevationMeters: 7,
    history:
      '2013 yılında açılan restoran, Endonezya mutfağını uluslararası fine-dining seviyesine taşıyan öncü mekanlardan biri oldu. Mimarisi yağmur suyunu güneş ışığıyla süzen ters şemsiye formlu sütunlarıyla uluslararası tasarım ödülleri aldı.',
    eraOrBuilt: '2013',
    physicalSummary:
      'Güneş ısısını filtreleyen cam cephe, iç mekânda gerçek tropikal ağaçlar ve yağmur suyunu geri dönüştüren üç dev huni sütun.',
    dimensionsOrScale: '120 kişilik yüksek tavanlı ana salon ve üst kat kokteyl galerisi',
    architectureOrGeology:
      'Yarı saydam güneş kontrol camları, yerel Bali taş havuzları ve el oyması Endonezya tik panelleri.',
    accessDifficulty: 'Kolay',
    admissionFee: 'Ücretsiz giriş · Kişi başı ortalama 450.000–850.000 IDR',
    openingHours: '12:00 – 15:00 ve 17:30 – 22:30',
    dressCode: 'Smart casual (şort ve plaj terliği önerilmez)',
    highlights: [
      'Yağmur suyu hasadı yapan ödüllü katedral cam sütun mimarisi',
      'Klasik Endonezya rendang, babi guling ve baharatlı deniz ürünleri',
      'İç mekân tropikal ağaçları ve etkileyici akşam aydınlatması',
    ],
  },
  {
    id: 'bambu-restaurant-seminyak',
    name: 'Bambu Su Üstü Endonezya Restoranı',
    indonesianName: 'Bambu Restaurant, Jl. Petitenget, Seminyak',
    region: 'Seminyak',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Kandil ışıklı sakin koi havuzu üzerinde yüzen antik Cava joglo pavyonu ve kusursuz takımada lezzetleri.',
    description:
      'Seminyak’ın kalabalık caddesinden adım attığınız anda sessiz bir su bahçesine açılan Bambu; çıtır yumuşak kabuklu yengeç, Bali usulü balık sate lilit ve geleneksel baharat soslarıyla unutulmaz bir akşam sunar.',
    lat: -8.6782,
    lng: 115.1541,
    mapsQuery: 'Bambu Restaurant, Jl. Petitenget No.198, Seminyak, Bali, Indonesia',
    bestTime: '19:00 – 22:00',
    durationHours: 2,
    priceTier: 'Upscale',
    etiquetteTip:
      'Yüzen joglo pavyonundaki masalar için en az 3 gün önceden rezervasyon yapın.',
    localPhrase: {
      indonesian: 'Apakah ada meja di paviliun joglo di atas kolam?',
      meaning: 'Havuz üzerindeki joglo pavyonunda boş masa var mı?',
    },
    topographicTone: 'amber',
    elevationMeters: 7,
  },
  {
    id: 'sarong-seminyak',
    name: 'Sarong Asya Baharat Mutfağı',
    indonesianName: 'Sarong Restaurant, Jl. Petitenget, Seminyak',
    region: 'Seminyak',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Avizeli romantik bahçe pavyonu altında Endonezya, Tayland ve Hint sokak yemeklerinin rafine yorumları.',
    description:
      'Güneydoğu Asya’nın sokak mutfaklarından ilham alan Sarong, ağır ateşte pişmiş körileri, taze çıtır betel yaprağı başlangıçları ve loş fenerli bahçesiyle Seminyak’ın zamansız klasiklerindendir.',
    lat: -8.6768,
    lng: 115.1558,
    mapsQuery: 'Sarong Restaurant, Jl. Petitenget No.19X, Seminyak, Bali, Indonesia',
    bestTime: '18:30 – 22:30',
    durationHours: 2,
    priceTier: 'Upscale',
    etiquetteTip:
      'Bahçe pavyonu (garden pavilion) atmosferi çok etkileyicidir; rezervasyonda özellikle bu alanı isteyin.',
    localPhrase: {
      indonesian: 'Tingkat kepedasan kari ini bisa dibuat sedang?',
      meaning: 'Bu körinin acılık düzeyi orta seviye yapılabilir mi?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 8,
  },
  {
    id: 'ku-de-ta-seminyak',
    name: 'KU DE TA Seminyak Sahil Terası',
    indonesianName: 'KU DE TA, Jl. Kayu Aya, Seminyak',
    region: 'Seminyak',
    category: 'Beach Clubs',
    shortDescription:
      '2000 yılından beri Bali sahil kulübü kültürünün öncüsü olan ikonik kırmızı şemsiyeli okyanus terası ve Mejekawi mutfağı.',
    description:
      'Seminyak kumsalına sıfır konumuyla gün boyu sakin okyanus esintisi, akşamüstü ise kızıl gün batımı eşliğinde seçkin kokteyller ve Akdeniz–Asya mutfağı sunar.',
    lat: -8.6869,
    lng: 115.1544,
    mapsQuery: 'KU DE TA, Jl. Kayu Aya No.9, Seminyak, Bali, Indonesia',
    bestTime: '16:30 – 20:30',
    durationHours: 2.5,
    priceTier: 'Upscale',
    etiquetteTip:
      'Ön çim yataklar için erken gelin; aileler için sabah kahvaltısı saatleri çok sakin ve keyiflidir.',
    localPhrase: {
      indonesian: 'Kami ingin meja menghadap matahari terbenam.',
      meaning: 'Gün batımına bakan bir masa istiyoruz.',
    },
    topographicTone: 'ocean',
    elevationMeters: 4,
  },
  {
    id: 'sisterfields-revolver-seminyak',
    name: 'Revolver Espresso ve Sisterfields',
    indonesianName: 'Gang 51 & Jl. Kayu Cendana, Seminyak',
    region: 'Seminyak',
    category: 'Warungs & Cafes',
    shortDescription:
      'Seminyak’ın gizli ara sokağında Bali’nin ilk butik kahve kavurucusu Revolver ve hemen yanında ödüllü brunch klasiği.',
    description:
      'Jalan Kayu Aya’dan küçük bir geçide saptığınızda karşınıza çıkan Revolver Espresso, koyu ahşap dekoru ve Bali-Papua çekirdekli harmanlarıyla adanın kahve kültürünü başlatan mekandır.',
    lat: -8.6849,
    lng: 115.1566,
    mapsQuery: 'Revolver Seminyak, Jl. Kayu Aya Gang 51, Seminyak, Bali, Indonesia',
    bestTime: '07:30 – 11:00',
    durationHours: 1.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Revolver’ın kendi kavurduğu taze çekirdek paketlerinden hediyelik olarak alabilirsiniz.',
    localPhrase: {
      indonesian: 'Satu flat white dengan biji kopi sangrai lokal Bali.',
      meaning: 'Yerel Bali kavrumlu çekirdekle bir flat white lütfen.',
    },
    topographicTone: 'amber',
    elevationMeters: 8,
  },
  {
    id: 'double-six-beach-seminyak',
    name: 'Double Six Plajı ve Renkli Puf Gün Batımı',
    indonesianName: 'Pantai Double Six (Blue Ocean), Legian–Seminyak',
    region: 'Seminyak',
    category: 'Beaches & Surf',
    shortDescription:
      'Altın kumlu geniş sahil şeridi, başlangıç dostu yumuşak sörf dalgaları ve akşamüstü canlı akustik müzikli sahil pufları.',
    description:
      'Kuta’dan Seminyak’a kesintisiz yürüyebileceğiniz bu geniş plaj, gün batımında kumsala dizilen rengârenk minderler, taze hindistan cevizi ve canlı akustik gitar ezgileriyle klasik bir Bali akşamı yaşatır.',
    lat: -8.6987,
    lng: 115.1626,
    mapsQuery: 'Double Six Beach, Seminyak, Kuta, Bali, Indonesia',
    bestTime: '07:30 – 10:00 sörf · 17:00 – 19:00 gün batımı',
    durationHours: 2.5,
    priceTier: 'Free',
    etiquetteTip:
      'Plajdaki minderlerde oturmak için genelde bir içecek siparişi yeterlidir; akıntı bayraklarına dikkat edin.',
    localPhrase: {
      indonesian: 'Boleh duduk di beanbag sambil pesan minuman?',
      meaning: 'İçecek siparişi vererek bu puf minderlere oturabilir miyiz?',
    },
    topographicTone: 'ocean',
    elevationMeters: 3,
  },
  {
    id: 'nyaman-gallery-seminyak',
    name: 'Nyaman Çağdaş Sanat Galerisi ve Biasa',
    indonesianName: 'Nyaman Gallery, Jl. Basangkasa, Seminyak',
    region: 'Seminyak',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Çağdaş Endonezyalı ressamlar, fotoğrafçılar ve geleneksel ahşap heykel sanatçılarını buluşturan modern sanat galerisi.',
    description:
      'Seminyak’ta alışverişin ötesinde yaratıcı bir mola için Nyaman Gallery’de güncel Endonezya sergilerini ve hemen yakınındaki doğal keten tasarım evi Biasa’yı gezebilirsiniz.',
    lat: -8.6867,
    lng: 115.1645,
    mapsQuery: 'Nyaman Gallery, Jl. Raya Basangkasa No.88, Seminyak, Bali, Indonesia',
    bestTime: '11:00 – 16:00 (öğle sıcağında serin mola)',
    durationHours: 1.5,
    priceTier: 'Free',
    etiquetteTip:
      'Galeri girişi ücretsizdir; sergi küratöründen eserlerin hikayelerini dinlemek deneyimi çok zenginleştirir.',
    localPhrase: {
      indonesian: 'Siapa seniman di balik pameran bulan ini?',
      meaning: 'Bu ayki serginin arkasındaki sanatçı kim?',
    },
    topographicTone: 'mist',
    elevationMeters: 9,
  },

  // =========================================================================
  // 05. NUSA PENIDA, LEMBONGAN VE CENINGAN EKLEMELERİ (8 NOKTA)
  // =========================================================================
  {
    id: 'crystal-bay-penida',
    name: 'Crystal Bay Palmiye Koyu ve Şnorkel',
    indonesianName: 'Pantai Crystal Bay, Sakti, Nusa Penida',
    region: 'Nusa Penida',
    category: 'Beaches & Surf',
    shortDescription:
      'Dev hindistan cevizi korusunun açıldığı sakin hilal biçimli yüzme koyu, mercan bahçesi ve berrak gün batımı manzarası.',
    description:
      'Nusa Penida’nın dik merdivensiz ulaşılabilen nadir yüzme plajlarından Crystal Bay, kıyıya birkaç metre mesafedeki renkli resif balıkları ve temmuz–ekim arası açık denizdeki Mola-Mola (ay balığı) dalış noktasıyla ünlüdür.',
    lat: -8.7145,
    lng: 115.4588,
    mapsQuery: 'Crystal Bay Beach, Sakti, Nusa Penida, Bali, Indonesia',
    bestTime: '08:30 – 11:30 şnorkel · 17:15 – 18:30 gün batımı',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Koy dışındaki kanalda güçlü aşağı akıntı olabilir; şnorkelle yalnızca koy içindeki şamandıra sınırında kalın.',
    localPhrase: {
      indonesian: 'Boleh sewa masker dan kaki katak untuk snorkeling?',
      meaning: 'Şnorkel için maske ve palet kiralayabilir miyim?',
    },
    topographicTone: 'ocean',
    elevationMeters: 5,
  },
  {
    id: 'pura-goa-giri-putri',
    name: 'Pura Goa Giri Putri Kutsal Mağara Tapınağı',
    indonesianName: 'Pura Goa Giri Putri, Suana, Nusa Penida',
    region: 'Nusa Penida',
    category: 'Temples',
    shortDescription:
      'Daracık bir kaya yarığından sürünerek girilen, içeride 300 metre uzunluğunda dev katedral benzeri kutsal karst mağarası.',
    description:
      'Nusa Penida’nın en şaşırtıcı manevi durağı olan Goa Giri Putri, dışarıdan küçük bir kaya açıklığı gibi görünse de içeri geçtiğinizde sarkıtlar, tütsü kokusu ve altı ayrı sunak alanıyla devasa bir yeraltı tapınağına açılır.',
    lat: -8.7294,
    lng: 115.5877,
    mapsQuery: 'Goa Giri Putri Temple, Suana, Nusa Penida, Bali, Indonesia',
    bestTime: '08:30 – 11:30',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Girişte sarong kiralanır ve alınınıza kutsal pirinç (bija) konur; dar girişten geçerken çantanızı elinizde taşıyın.',
    localPhrase: {
      indonesian: 'Apakah di dalam gua boleh ikut prosesi doa singkat?',
      meaning: 'Mağara içindeki kısa dua ve kutsama ritüeline katılabilir miyim?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 150,
    history:
      'Nusa Penida’nın en kutsal Şiva ve Dewi Kwan Im (Çin-Bali uyumlu) ibadet merkezlerinden biri olan mağara, yüzyıllardır adalıların şifa ve koruma duası için tırmandığı bir hac noktasıdır.',
    eraOrBuilt: 'Geleneksel antik karst mağara tapınağı',
    physicalSummary:
      'Yaklaşık 80 cm genişliğinde dar bir giriş yarığından sonra 310 metre boyunca uzanan, yer yer 15 metre tavan yüksekliğine ulaşan doğal kireçtaşı mağarası.',
    dimensionsOrScale: '310 m yeraltı galerisi · 150 m rakım · 110 giriş merdiveni',
    architectureOrGeology:
      'Miyosen dönemi denizel kireçtaşının yeraltı sularıyla erimesiyle oluşmuş aktif sarkıt-dikitli karstik mağara ve içinde Bali-Budist sunakları.',
    accessDifficulty: 'Orta',
    admissionFee: 'Bağış usulü (genellikle 50.000 IDR + sarong kirası)',
    openingHours: '07:00 – 17:00',
    dressCode: 'Sarong, kuşak ve omuzları örten kıyafet zorunludur',
    highlights: [
      'Dar kaya yarığından geçip devasa yeraltı salonuna çıkma sürprizi',
      'İçerideki doğal kaynak suyuyla geleneksel arınma kutsaması',
      'Mağaranın sonundaki renkli Dewi Kwan Im sunağı ve dağ çıkışı',
    ],
  },
  {
    id: 'manta-point-penida',
    name: 'Manta Point ve Manta Bay Dalış Kayalıkları',
    indonesianName: 'Manta Point, Batukandik, Nusa Penida',
    region: 'Nusa Penida',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Kanat açıklığı 4 metreyi bulan dev resif manta vatozlarının yıl boyu temizlenme istasyonu olarak uğradığı güney falezleri.',
    description:
      'Nusa Penida’nın dik güneybatı falezlerinin hemen açıklarında, besin bakımından zengin soğuk akıntılar yıl boyunca görkemli manta vatozlarını çeker; tekneyle şnorkel veya tüplü dalış turlarıyla ziyaret edilir.',
    lat: -8.7955,
    lng: 115.5276,
    mapsQuery: 'Manta Point Nusa Penida, Bali, Indonesia',
    bestTime: '07:30 – 10:30 (deniz en sakinken)',
    durationHours: 3,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Manta vatozlarına asla dokunmayın veya yollarını kesmeyin; en az 3 metre mesafede hareketsiz süzülerek izleyin.',
    localPhrase: {
      indonesian: 'Apakah hari ini pari manta terlihat di Manta Point?',
      meaning: 'Bugün Manta Point’te manta vatozları görüldü mü?',
    },
    topographicTone: 'ocean',
    elevationMeters: 0,
  },
  {
    id: 'teletubbies-hill-penida',
    name: 'Teletubbies Tepeleri (Bukit Tanglad)',
    indonesianName: 'Bukit Teletubbies, Tanglad, Nusa Penida',
    region: 'Nusa Penida',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Doğu Nusa Penida içlerinde art arda sıralanan kubbe biçimli zümrüt karst tepeleri ve sakin ada panoraması.',
    description:
      'Diamond Plajı dönüş yolunda mola verebileceğiniz Bukit Tanglad, konik karst jeolojisinin yarattığı dalgalı yeşil tepeleri ve kıyı kalabalığından tamamen uzak dinginliğiyle adanın farklı bir yüzünü gösterir.',
    lat: -8.7798,
    lng: 115.5799,
    mapsQuery: 'Teletubbies Hill, Tanglad, Nusa Penida, Bali, Indonesia',
    bestTime: '15:30 – 17:45 (yağışlı sezon sonu en yeşil)',
    durationHours: 1,
    priceTier: 'Free',
    etiquetteTip:
      'Yağmurlu sezonun hemen ardından (Nisan–Haziran) tepeler canlı zümrüt yeşili, kuru sezon sonunda ise altın sarısı renge bürünür.',
    localPhrase: {
      indonesian: 'Boleh berhenti sebentar di bukit ini untuk melihat pemandangan?',
      meaning: 'Manzarayı izlemek için bu tepede kısa bir mola verebilir miyiz?',
    },
    topographicTone: 'jade',
    elevationMeters: 390,
  },
  {
    id: 'devils-tear-lembongan',
    name: 'Devil’s Tear ve Dream Beach (Nusa Lembongan)',
    indonesianName: 'Devil’s Tear & Pantai Dream Beach, Nusa Lembongan',
    region: 'Nusa Penida',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Okyanus dalgalarının kireçtaşı oyuklarından 15 metre gökyüzüne fışkırarak gökkuşağı oluşturduğu vahşi falez burnu.',
    description:
      'Komşu ada Nusa Lembongan’ın güneybatı ucunda yer alan Devil’s Tear, güçlü Hint Okyanusu soluğanlarının kaya kavislerine çarpmasıyla oluşan dev su püskürmeleri ve hemen yanındaki beyaz kumlu Dream Beach ile ünlüdür.',
    lat: -8.6908,
    lng: 115.4292,
    mapsQuery: "Devil's Tear, Nusa Lembongan, Klungkung, Bali, Indonesia",
    bestTime: '16:00 – 18:15 (gökkuşağı ışığı ve gün batımı)',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Güvenlik çitinin gerisinde kalın; ıslak kayalıklara yaklaşmak ani büyük dalgalar nedeniyle son derece tehlikelidir.',
    localPhrase: {
      indonesian: 'Di mana dermaga perahu kecil menuju Nusa Lembongan?',
      meaning: 'Nusa Lembongan’a giden küçük tekne iskelesi nerede?',
    },
    topographicTone: 'ocean',
    elevationMeters: 18,
  },
  {
    id: 'blue-lagoon-ceningan',
    name: 'Blue Lagoon ve Sarı Köprü (Nusa Ceningan)',
    indonesianName: 'Blue Lagoon & Jembatan Kuning, Nusa Ceningan',
    region: 'Nusa Penida',
    category: 'Beaches & Surf',
    shortDescription:
      'Nusa Lembongan ile Ceningan’ı bağlayan ikonik Sarı Asma Köprü ve elektrik mavisi rengiyle büyüleyen sarp falez lagünü.',
    description:
      'Sadece motosiklet ve yayaların geçebildiği canlı sarı renkli köprüden Nusa Ceningan’a geçip, suyun kireçtaşı taban sayesinde parlak sütlü turkuaz göründüğü Blue Lagoon kayalıklarında mola verin.',
    lat: -8.7044,
    lng: 115.4391,
    mapsQuery: 'Blue Lagoon Nusa Ceningan, Klungkung, Bali, Indonesia',
    bestTime: '10:00 – 14:30 (güneş tepedeyken su en parlak mavidir)',
    durationHours: 2,
    priceTier: 'Free',
    etiquetteTip:
      'Sarı Köprü tek şeritli gibidir; karşıdan gelen motosikletlere yol vererek yavaş geçin. Lagünde yüzülmez, sadece izlenir.',
    localPhrase: {
      indonesian: 'Apakah Jembatan Kuning bisa dilewati sepeda motor?',
      meaning: 'Sarı Köprü’den motosikletle geçilebiliyor mu?',
    },
    topographicTone: 'ocean',
    elevationMeters: 26,
  },
  {
    id: 'mangrove-forest-lembongan',
    name: 'Nusa Lembongan Mangrov Ormanı Kano Turu',
    indonesianName: 'Hutan Mangrove, Jungutbatu, Nusa Lembongan',
    region: 'Nusa Penida',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Motor sesi olmadan uzun bambu sırıkla itilen geleneksel sandallarla süzülen 230 hektarlık sakin mangrov kanalları.',
    description:
      'Lembongan’ın kuzeydoğusundaki yoğun mangrov ormanı, kıyı erozyonunu önleyen kök tünelleri, yalıçapkını kuşları ve cam gibi durgun su kanallarıyla adanın en huzurlu doğa deneyimidir.',
    lat: -8.6688,
    lng: 115.4622,
    mapsQuery: 'Mangrove Forest Nusa Lembongan, Jungutbatu, Bali, Indonesia',
    bestTime: '08:00 – 11:00 veya 15:30 – 17:30 (yüksek gelgitte)',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Sıfır gürültü için motorlu tekne yerine geleneksel sırıklı sandal veya kendi kürek çekeceğiniz kano kiralayın.',
    localPhrase: {
      indonesian: 'Saya ingin naik perahu dayung tanpa mesin ke hutan bakau.',
      meaning: 'Mangrov ormanına motorsuz kürekli tekneyle girmek istiyorum.',
    },
    topographicTone: 'jade',
    elevationMeters: 2,
  },
  {
    id: 'amok-sunset-penida',
    name: 'Amok Sunset Bambu Terası',
    indonesianName: 'Amok Sunset Bar & Restaurant, Sakti, Nusa Penida',
    region: 'Nusa Penida',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Agung Yanardağı ve Ceningan Boğazı manzaralı, devasa bambu kubbe mimarisi ve gün batımı sonsuzluk havuzu.',
    description:
      'Nusa Penida’nın en şık akşam yemeği ve gün batımı duraklarından Amok, el yapımı bambu çatısı, taze Bali deniz ürünleri ve yerel baharatlı kokteylleriyle ada keşfini taçlandırır.',
    lat: -8.7042,
    lng: 115.4754,
    mapsQuery: 'Amok Sunset, Sakti, Nusa Penida, Bali, Indonesia',
    bestTime: '16:30 – 20:30',
    durationHours: 2.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Giriş yolu biraz taşlıdır; gün batımı sonrası karanlıkta dönüş için şoförünüzle saat belirleyin.',
    localPhrase: {
      indonesian: 'Apakah ada meja di lantai atas untuk melihat matahari terbenam?',
      meaning: 'Gün batımını izlemek için üst katta boş masa var mı?',
    },
    topographicTone: 'amber',
    elevationMeters: 165,
  },

  // =========================================================================
  // 06. DOĞU BALİ: SİDEMEN, KARANGASEM VE AMED EKLEMELERİ (8 NOKTA)
  // =========================================================================
  {
    id: 'besakih-mother-temple',
    name: 'Pura Agung Besakih (Bali Ana Tapınağı)',
    indonesianName: 'Pura Agung Besakih, Rendang, Karangasem',
    region: 'East Bali',
    category: 'Temples',
    shortDescription:
      'Kutsal Agung Yanardağı’nın 1.000 metre yüksekliğindeki güney yamacına kurulu, 23 ayrı tapınaktan oluşan Bali’nin en büyük ve en kutsal kompleksi.',
    description:
      'Bin yılı aşkın süredir Bali Hinduizminin ruhani kalbi olan Pura Besakih, sisli Agung zirvesine doğru basamaklarla yükselen kara aren lifli meru kuleleri ve taş avlularıyla nefes kesicidir.',
    lat: -8.3743,
    lng: 115.4509,
    mapsQuery: 'Pura Agung Besakih, Rendang, Karangasem, Bali, Indonesia',
    bestTime: '07:30 – 10:00 (Agung zirvesi bulutlanmadan)',
    durationHours: 2.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Yeni resmi ziyaretçi merkezinden elektrikli servis ve lisanslı rehber giriş biletine dahildir; dışarıdaki kayıtsız yönlendirmelere itibar etmeyin.',
    localPhrase: {
      indonesian: 'Apakah layanan antar-jemput dan pemandu resmi sudah termasuk tiket?',
      meaning: 'Elektrikli servis ve resmi rehber giriş biletine dahil mi?',
    },
    imageUrl: '/src/assets/images/spot_besakih_mother_temple_1797505608175.jpg',
    elevationMeters: 980,
    history:
      'Kökeni megalitik teras sunaklarına ve 8. yüzyılda Java’dan gelen bilge Rsi Markandeya’ya dayanan Besakih, 15. yüzyılda Gelgel Hanedanı tarafından Bali’nin devlet tapınağı ilan edildi. 1963’teki büyük Agung Yanardağı patlamasında lav akıntıları tapınak duvarlarına metreler kala mucizevi biçimde durdu.',
    eraOrBuilt: '8.–10. yüzyıl kökenli · 15. yüzyıl genişlemesi',
    physicalSummary:
      'Agung Yanardağı yamacında 6 paralel taş teras üzerinde yükselen 23 bağımsız tapınak ve toplam 86 alt sunaktan oluşan devasa ibadet kenti.',
    dimensionsOrScale: '980 m rakım · 23 tapınak · 11 katlı merkez Meru kulesi',
    architectureOrGeology:
      'Volkanik bazalt taş duvarlar, Trimurti’yi (Brahma, Vişnu, Şiva) simgeleyen ana Pura Penataran Agung aksı ve geleneksel ijuk palmiye lifli çok katlı çatılar.',
    accessDifficulty: 'Orta',
    admissionFee: '150.000 IDR (sarong, resmi rehber ve elektrikli shuttle dahil)',
    openingHours: '08:00 – 18:00',
    dressCode: 'Sarong, bel kuşağı ve kapalı omuz zorunludur',
    highlights: [
      'Agung Yanardağı (3.031 m) fonunda yükselen 11 katlı Meru kuleleri',
      '1963 volkanik patlamasından zarar görmeden kurtulan ana taş avlular',
      'Trimurti üçlü sunak ekseni ve panoramik Doğu Bali vadi manzarası',
    ],
  },
  {
    id: 'lempuyang-temple',
    name: 'Pura Penataran Agung Lempuyang (Cennet Kapısı)',
    indonesianName: 'Pura Lempuyang Luhur, Abang, Karangasem',
    region: 'East Bali',
    category: 'Temples',
    shortDescription:
      'Lempuyang Dağı yamacında Agung Yanardağı’nı çerçeveleyen simetrik Candi Bentar bölünmüş kapısı ve yedi dağ tapınağı.',
    description:
      'Bali’nin en eski altı Sad Kahyangan tapınağından biri olan Lempuyang kompleksi, alt kattaki ünlü mermer-beyaz ejderha merdivenli kapısının yanı sıra orman içinden 1.700 basamakla çıkılan sakin üst dağ tapınaklarını barındırır.',
    lat: -8.3914,
    lng: 115.6311,
    mapsQuery: 'Pura Penataran Agung Lempuyang, Karangasem, Bali, Indonesia',
    bestTime: '06:00 – 08:00 (kuyruk ve bulutlardan önce)',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Kapı önündeki ikonik fotoğraf için numara alınır ve bekleme 1–2 saat sürebilir; zamanınız varsa ormandaki üst tapınaklara yürümek çok daha otantiktir.',
    localPhrase: {
      indonesian: 'Kira-kira berapa lama waktu tunggu untuk antrean gerbang?',
      meaning: 'Kapı sırası için yaklaşık bekleme süresi ne kadar?',
    },
    topographicTone: 'highland',
    elevationMeters: 620,
    history:
      '11. yüzyılda Kral Jayasakti döneminde Bali’nin doğu yönünün koruyucu tapınağı olarak kuruldu. Kompleks, dağın eteğinden 1.175 metre zirvedeki Pura Luhur’a uzanan yedi kutsal duraktan oluşur.',
    eraOrBuilt: '11. yüzyıl',
    physicalSummary:
      'Yedi kademeli dağ tapınağı rotası; alt avluda beyaz kireçtaşı ejderha merdivenleri ve simetrik Candi Bentar kapısı bulunur.',
    dimensionsOrScale: '620 m – 1.175 m rakım aralığı · 1.700 basamaklı üst hac patikası',
    architectureOrGeology:
      'Eski volkanik Lempuyang sırtı üzerine kurulu klasik Karangasem taş işçiliği ve kutsal kutup yönelimli eksen.',
    accessDifficulty: 'Orta',
    admissionFee: '100.000 IDR (otoparktan servis otobüsü + tapınak girişi)',
    openingHours: '06:00 – 19:00',
    dressCode: 'Sarong ve omuzları kapatan kıyafet zorunludur',
    highlights: [
      'Agung Yanardağı’nı tam ortalayan Candi Bentar bölünmüş kapısı',
      'Ejderha heykelli üçlü beyaz taş merdivenler',
      'Sisli bulut ormanı içindeki sakin üst dağ tapınakları',
    ],
  },
  {
    id: 'taman-ujung-water-palace',
    name: 'Taman Soekasada Ujung Kraliyet Su Sarayı',
    indonesianName: 'Taman Ujung, Tumbu, Karangasem',
    region: 'East Bali',
    category: 'Temples',
    shortDescription:
      'Agung Yanardağı ile Lombok Boğazı arasında uzanan, Avrupa–Bali–Çin mimarisi karışımı zarif kraliyet göletleri ve taş köprüler.',
    description:
      '1909 yılında Karangasem’in son kralı tarafından inşa ettirilen Taman Ujung, Tirta Gangga’ya göre çok daha geniş ve sakindir. Kemerli köprülerden geçip üst merdivenlerden okyanus ve dağ panoramasını izleyebilirsiniz.',
    lat: -8.4631,
    lng: 115.6305,
    mapsQuery: 'Taman Ujung Water Palace, Karangasem, Bali, Indonesia',
    bestTime: '07:30 – 10:30 veya 16:00 – 18:00',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Tepedeki eski sütunlu pavyona (Bale Kapal) mutlaka çıkın; hem tüm havuz geometrisini hem de denizi tek karede görürsünüz.',
    localPhrase: {
      indonesian: 'Di mana tangga menuju paviliun atas untuk melihat laut?',
      meaning: 'Denizi gören üst pavyona çıkan merdivenler nerede?',
    },
    topographicTone: 'mist',
    elevationMeters: 25,
    history:
      '1909’da Karangasem Kralı I Gusti Bagus Jelantik’in siparişiyle Hollandalı mimar Van Den Hentz, Çinli mimar Loto Ang ve Balili ustalar (undagi) tarafından birlikte tasarlandı. 1963 Agung patlaması ve 1979 depreminde hasar gördükten sonra özenle restore edildi.',
    eraOrBuilt: '1909–1921 (Restorasyon: 2000–2004)',
    physicalSummary:
      '10 hektarlık bahçe içinde üç büyük yansıma havuzu, merkezde yüzen Bale Gili kraliyet dinlenme köşkü ve kemerli taş köprüler.',
    dimensionsOrScale: '10 hektar kompleks · 3 ana gölet · 100’den fazla sütunlu teras',
    architectureOrGeology:
      'Bali kabartmaları, Hollanda kolonyal vitray kemerleri ve Çin bahçe köprüsü estetiğinin eşsiz sentezi.',
    accessDifficulty: 'Kolay',
    admissionFee: '75.000 IDR',
    openingHours: '07:00 – 19:00',
    dressCode: 'Rahat günlük kıyafet ve güneş şapkası',
    highlights: [
      'Göl ortasındaki yüzen Bale Gili kraliyet pavyonu',
      'Bale Kapal tepesinden 360° okyanus ve Agung Yanardağı manzarası',
      'Tirta Gangga’ya kıyasla çok daha dingin ve geniş yürüyüş parkuru',
    ],
  },
  {
    id: 'tenganan-bali-aga',
    name: 'Tenganan Pegringsingan (Bali Aga Antik Köyü)',
    indonesianName: 'Desa Adat Tenganan Pegringsingan, Karangasem',
    region: 'East Bali',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Majapahit öncesinden günümüze ulaşan duvarlı geleneksel köy ve dünyanın yalnızca üç yerinde yapılan Çift İkat (Gringsing) dokuması.',
    description:
      'Candi Dasa’nın hemen iç kesimindeki Tenganan, Bali’nin yerli "Bali Aga" topluluğunun asırlık mimari düzenini korur. Burada hem doğal boyalarla 2–5 yılda dokunan kutsal Gringsing kumaşlarını hem de lontar palmiye yaprağı oymacılığını görebilirsiniz.',
    lat: -8.4777,
    lng: 115.5656,
    mapsQuery: 'Tenganan Ancient Village, Manggis, Karangasem, Bali, Indonesia',
    bestTime: '09:00 – 13:00',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Girişte köy koruma bağışı alınır; dokumacı evlerine girdiğinizde fotoğraf çekmeden önce nazikçe izin isteyin.',
    localPhrase: {
      indonesian: 'Boleh saya melihat proses tenun kain Gringsing?',
      meaning: 'Gringsing kumaşının dokuma sürecini görebilir miyim?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 110,
  },
  {
    id: 'virgin-beach-karangasem',
    name: 'Virgin Beach (Pantai Pasir Putih Karangasem)',
    indonesianName: 'Pantai Perasi (Virgin Beach), Karangasem',
    region: 'East Bali',
    category: 'Beaches & Surf',
    shortDescription:
      'Doğu Bali’nin siyah volkanik kıyıları arasına gizlenmiş bembeyaz kumlu, berrak turkuaz yüzme koyu ve salaş balıkçı warungları.',
    description:
      'İki yeşil burun arasında korunan Pasir Putih, kalabalık güney plajlarından tamamen farklı olarak yalnızca yerel aile warungları, şezlonglar, masaj çardakları ve berrak yüzme suları sunar.',
    lat: -8.4969,
    lng: 115.6114,
    mapsQuery: 'Virgin Beach Karangasem, Perasi, Bali, Indonesia',
    bestTime: '09:00 – 15:00',
    durationHours: 3,
    priceTier: 'Budget',
    etiquetteTip:
      'Warunglardan birinde taze ızgara balık ve hindistan cevizi siparişi verirseniz şezlong kullanımı genellikle ücretsizdir.',
    localPhrase: {
      indonesian: 'Apakah kursi pantai gratis kalau kami makan siang di sini?',
      meaning: 'Burada öğle yemeği yersek şezlong ücretsiz mi?',
    },
    topographicTone: 'ocean',
    elevationMeters: 4,
  },
  {
    id: 'asri-dining-sidemen',
    name: 'Asri Dining (Samanvaya) ve Warung Ida Sidemen',
    indonesianName: 'Asri Dining by Samanvaya, Sidemen, Karangasem',
    region: 'East Bali',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Sidemen’in basamaklı pirinç teraslarına bakan bambu pavyon altında tarladan sofraya çağdaş Bali mutfağı.',
    description:
      'Sidemen vadisinin huzurlu akşamında sıcak fener ışıkları altında yerel salak meyveli soslar, taze bahçe sebzeleri ve geleneksel Bali köri tabaklarıyla hem yerel hem sofistike bir akşam yemeği deneyimi sunar.',
    lat: -8.4816,
    lng: 115.4428,
    mapsQuery: 'Asri Dining by Samanvaya, Sidemen, Karangasem, Bali, Indonesia',
    bestTime: '17:30 – 20:30',
    durationHours: 2,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Sidemen’de restoranlar erken kapanır (21:00 civarı); akşam yemeği için 18:00–19:30 arası gitmeniz idealdir.',
    localPhrase: {
      indonesian: 'Apakah ada meja di teras menghadap sawah?',
      meaning: 'Pirinç tarlasına bakan terasta boş masa var mı?',
    },
    topographicTone: 'jade',
    elevationMeters: 385,
  },
  {
    id: 'gembleng-waterfall-sidemen',
    name: 'Gembleng Şelalesi Doğal Kaya Havuzları',
    indonesianName: 'Air Terjun Gembleng, Tri Eka Buana, Sidemen',
    region: 'East Bali',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Orman tepesindeki doğal taş sonsuzluk havuzlarından Sidemen pirinç vadisini seyredebileceğiniz büyülü kademeli şelale.',
    description:
      'Sidemen’e 15 dakika uzaklıktaki Gembleng, kayaların doğal olarak oyduğu üst üste serin su havuzları ve orman manzarasına açılan berrak yüzme noktalarıyla Doğu Bali’nin gizli favorisidir.',
    lat: -8.4979,
    lng: 115.4694,
    mapsQuery: 'Gembleng Waterfall, Sidemen, Karangasem, Bali, Indonesia',
    bestTime: '07:30 – 10:00',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Giriş gönüllü köy bağışıyla çalışır; tepede küçük bir kafe ve üst değiştirme kabini mevcuttur.',
    localPhrase: {
      indonesian: 'Apakah kolam batu bagian atas bisa dipakai berenang?',
      meaning: 'Yukarıdaki doğal taş havuzda yüzülebiliyor mu?',
    },
    topographicTone: 'jade',
    elevationMeters: 320,
  },
  {
    id: 'bias-tugel-padangbai',
    name: 'Bias Tugel Saklı Beyaz Plajı (Padangbai)',
    indonesianName: 'Pantai Bias Tugel, Padangbai, Karangasem',
    region: 'East Bali',
    category: 'Beaches & Surf',
    shortDescription:
      'Padangbai limanının hemen arkasındaki volkanik burundan 10 dakikalık patikayla inilen berrak lagün ve şnorkel plajı.',
    description:
      'Gili Adaları feribotlarının kalktığı Padangbai kasabasının güneyindeki taş patikayı aştığınızda, volkanik kara kayalarla çerçevelenmiş bembeyaz kumlu küçük bir cennet koyuyla karşılaşırsınız.',
    lat: -8.5364,
    lng: 115.5094,
    mapsQuery: 'Bias Tugel Beach, Padangbai, Karangasem, Bali, Indonesia',
    bestTime: '09:00 – 14:00',
    durationHours: 2,
    priceTier: 'Free',
    etiquetteTip:
      'Sağ ve sol kayalık kenarlarda akıntı artabilir; koyun orta kısmında yüzmek ve şnorkel yapmak daha güvenlidir.',
    localPhrase: {
      indonesian: 'Apakah ombak hari ini aman untuk berenang?',
      meaning: 'Bugün dalgalar yüzmek için güvenli mi?',
    },
    topographicTone: 'ocean',
    elevationMeters: 12,
  },

  // =========================================================================
  // 07. KUZEY BALİ VE KİNTAMANİ EKLEMELERİ (8 NOKTA)
  // =========================================================================
  {
    id: 'pura-ulun-danu-batur',
    name: 'Pura Ulun Danu Batur (Kaldera Ana Tapınağı)',
    indonesianName: 'Pura Ulun Danu Batur, Kintamani, Bangli',
    region: 'North & Kintamani',
    category: 'Temples',
    shortDescription:
      'Batur Yanardağı’nın 1926 patlamasından sonra krater sırtına taşınan, 9 tapınak ve 285 sunaklı Bali’nin ikinci en büyük tapınağı.',
    description:
      'Su ve bereket tanrıçası Dewi Danu’ya adanan bu görkemli yayla tapınağı, kara volkanik taş işçiliği, 11 katlı meru kuleleri ve hemen karşısındaki dumanlı Batur Yanardağı fonuyla büyüleyicidir.',
    lat: -8.2547,
    lng: 115.3363,
    mapsQuery: 'Pura Ulun Danu Batur, Kintamani, Bangli, Bali, Indonesia',
    bestTime: '08:00 – 11:00',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Kintamani sırtı rüzgârlı ve serindir; sarong üzerine ince bir hırka almanız rahat etmenizi sağlar.',
    localPhrase: {
      indonesian: 'Dari sudut mana pemandangan Gunung Batur terlihat paling jelas?',
      meaning: 'Batur Yanardağı manzarası en net hangi açıdan görülüyor?',
    },
    topographicTone: 'highland',
    elevationMeters: 1380,
    history:
      '17. yüzyılda Batur Gölü kıyısında kurulan orijinal tapınak, 1926’daki büyük Batur Yanardağı patlamasında lavlar altında kaldı. Yalnızca en kutsal 11 katlı sunak zarar görmedi ve köylüler tarafından kraterin üst sırtına taşınıp yeniden inşa edildi.',
    eraOrBuilt: '17. yüzyıl kökenli · 1926’da kaldera sırtına taşındı',
    physicalSummary:
      'Kintamani kaldera kenarında 9 ayrı tapınak ve 285 sunaktan oluşan, tüm Bali’nin Subak tarım sulama sisteminin manevi merkezi.',
    dimensionsOrScale: '1.380 m rakım · 9 tapınak kompleksi · 11 katlı baş Meru kulesi',
    architectureOrGeology:
      'Koyu gri Kintamani volkanik andezit taşıyla örülü bölünmüş kapılar ve göl tanrıçası Dewi Danu’ya adanmış ana avlu.',
    accessDifficulty: 'Kolay',
    admissionFee: '50.000 IDR (sarong dahil)',
    openingHours: '07:00 – 17:00',
    dressCode: 'Sarong, bel kuşağı ve kapalı omuz zorunludur',
    highlights: [
      '1926 patlamasından kurtarılıp sırt hattına taşınan kutsal sunaklar',
      'UNESCO Subak sulama ağının ruhani komuta merkezi',
      'Kaldera kenarından kesintisiz Batur Yanardağı ve göl silueti',
    ],
  },
  {
    id: 'banyumala-twin-waterfalls',
    name: 'Banyumala İkiz Şelaleleri',
    indonesianName: 'Air Terjun Banyumala, Wanagiri, Buleleng',
    region: 'North & Kintamani',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Yosunlu dik kaya duvarından tül perde gibi süzülen ikiz şelaleler ve yüzmeye son derece elverişli berrak doğal gölet.',
    description:
      'Buyan Gölü’nün kuzeyindeki orman yamacından 15 dakikalık bambu korkuluklu patikayla ulaşılan Banyumala, berrak zümrüt havuzu ve sakin orman sesiyle Kuzey Bali’nin en fotojenik yüzme şelalesidir.',
    lat: -8.2173,
    lng: 115.1016,
    mapsQuery: 'Banyumala Twin Waterfalls, Wanagiri, Buleleng, Bali, Indonesia',
    bestTime: '08:00 – 10:30',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Dağ suyu oldukça serindir ama yüzmek çok ferahlatıcıdır; yanınıza havlu ve kuru tişört alın.',
    localPhrase: {
      indonesian: 'Apakah air di kolam air terjun aman untuk berenang?',
      meaning: 'Şelale havuzundaki su yüzmek için güvenli mi?',
    },
    topographicTone: 'jade',
    elevationMeters: 980,
  },
  {
    id: 'aling-aling-waterfall',
    name: 'Aling-Aling Şelalesi ve Doğal Kaya Kaydırakları',
    indonesianName: 'Air Terjun Aling-Aling, Sambangan, Buleleng',
    region: 'North & Kintamani',
    category: 'Waterfalls & Nature',
    shortDescription:
      '35 metrelik kutsal Aling-Aling şelalesi ile hemen yanındaki Kroya, Kembar ve Pucuk doğal atlama-kayma havuzları.',
    description:
      'Singaraja yakınlarındaki Sambangan köyünde yer alan bu şelale vadisi, pirinç terasları arasından geçerek dört farklı şelaleye ulaşır; yerel rehber eşliğinde 5, 10 ve 15 metrelik doğal kaya havuzlarından atlayabilirsiniz.',
    lat: -8.1743,
    lng: 115.1046,
    mapsQuery: 'Aling-Aling Waterfall, Sambangan, Buleleng, Bali, Indonesia',
    bestTime: '08:30 – 12:00',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Aling-Aling’in ana havuzu kutsal olduğundan yüzülmez; doğal kaydırak ve atlama sadece yan şelalelerde ve yerel rehber eşliğinde yapılır.',
    localPhrase: {
      indonesian: 'Kami ingin paket pemandu lokal untuk meluncur di air terjun Kroya.',
      meaning: 'Kroya şelalesinde kaymak için yerel rehberli paket istiyoruz.',
    },
    topographicTone: 'mist',
    elevationMeters: 420,
  },
  {
    id: 'lovina-beach-dolphins',
    name: 'Lovina Siyah Kum Sahili ve Gün Doğumu Yunusları',
    indonesianName: 'Pantai Lovina, Buleleng, Kuzey Bali',
    region: 'North & Kintamani',
    category: 'Beaches & Surf',
    shortDescription:
      'Bali Denizi’nin sakin kuzey kıyısında geleneksel jukung yelkenlileriyle gün doğumu tekne gezisi ve sakin resif kıyısı.',
    description:
      'Güneyin dev okyanus dalgalarının aksine Lovina kıyısı neredeyse göl gibi durgundur. Sabah 06:00’da geleneksel balıkçı tekneleriyle açık denizde dönen yunus sürülerini izlemek ve sahil warunglarında dinlenmek için sevilir.',
    lat: -8.1603,
    lng: 115.0252,
    mapsQuery: 'Lovina Beach, Buleleng, Bali, Indonesia',
    bestTime: '05:45 – 08:00 (gün doğumu denizi)',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Yunusları kovalayan kalabalık tekneler yerine mesafeye saygılı, etik küçük jukung kaptanlarını tercih edin.',
    localPhrase: {
      indonesian: 'Tolong jaga jarak yang aman dan tenang dari lumba-lumba.',
      meaning: 'Lütfen yunuslarla aramızda güvenli ve sakin bir mesafe koruyun.',
    },
    topographicTone: 'ocean',
    elevationMeters: 3,
  },
  {
    id: 'banjar-hot-springs-vihara',
    name: 'Banjar Volkanik Kaplıcası ve Brahmavihara-Arama',
    indonesianName: 'Air Panas Banjar & Brahmavihara-Arama, Buleleng',
    region: 'North & Kintamani',
    category: 'Temples',
    shortDescription:
      '8 ejderha ağızlı taş oluktan akan 38°C kükürtlü şifa kaplıcası ve 5 dakika ötede Bali’nin en büyük Budist manastırı.',
    description:
      'Yüz yılı aşkın süredir kullanılan tropikal orman içindeki Banjar kaplıca havuzlarında dinlendikten sonra, Borobudur’un minyatür bir kopyasını ve kuzey vadisi manzarasını barındıran dingin Brahmavihara-Arama manastırını gezin.',
    lat: -8.2104,
    lng: 114.9671,
    mapsQuery: 'Banjar Hot Springs, Buleleng, Bali, Indonesia',
    bestTime: '08:30 – 11:30',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Kükürtlü su açık renkli mayolarda iz bırakabilir; koyu renkli mayo getirin. Budist manastırında sessizlik kuralına uyun.',
    localPhrase: {
      indonesian: 'Suhu air di kolam belerang ini berapa derajat?',
      meaning: 'Bu kükürtlü havuzun su sıcaklığı kaç derece?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 120,
  },
  {
    id: 'gitgit-waterfall-buleleng',
    name: 'Gitgit Yağmur Ormanı Şelalesi',
    indonesianName: 'Air Terjun Gitgit, Sukasada, Buleleng',
    region: 'North & Kintamani',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Karanfil ağaçları ve kahve bahçeleri arasından kolay taş yürüyüşle ulaşılan 35 metrelik klasik Kuzey Bali şelalesi.',
    description:
      'Bedugul’dan Singaraja’ya inen dağ yolunun hemen kenarındaki Gitgit, kısa ve düzene sokulmuş taş yürüyüş yoluyla her yaştan gezginin rahatlıkla ulaşabileceği gürül gürül bir kanyon şelalesidir.',
    lat: -8.1912,
    lng: 115.1346,
    mapsQuery: 'Gitgit Waterfall, Sukasada, Buleleng, Bali, Indonesia',
    bestTime: '08:00 – 11:00',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Patika boyunca taze kurutulmuş karanfil, vanilya çubuğu ve baharat satan küçük köy tezgâhlarına göz atabilirsiniz.',
    localPhrase: {
      indonesian: 'Apakah cengkeh dan vanila ini hasil panen lokal?',
      meaning: 'Bu karanfil ve vanilya yerel hasat mı?',
    },
    topographicTone: 'jade',
    elevationMeters: 520,
  },
  {
    id: 'akasa-paperhills-kintamani',
    name: 'Kintamani Kaldera Kahvecileri (Akasa & El Lago)',
    indonesianName: 'Akasa Kintamani Coffee, Penelokan, Bangli',
    region: 'North & Kintamani',
    category: 'Warungs & Cafes',
    shortDescription:
      '1.450 metre rakımda doğrudan Batur Yanardağı’nın siyah lav yamaçlarına bakan cam teraslı tek kökenli kahve kavurucuları.',
    description:
      'Kintamani’nin Penelokan sırtı boyunca uzanan yeni nesil kahveciler, sabah Batur yürüyüşü sonrasında tam karşıdaki volkanik kalderaya bakarak bölgenin kendi narenciye aromalı Arabica kahvesini yudumlamak için mükemmeldir.',
    lat: -8.2825,
    lng: 115.3607,
    mapsQuery: 'Akasa Kintamani Coffee, Penelokan, Bangli, Bali, Indonesia',
    bestTime: '07:00 – 10:30 (bulutlar yükselmeden)',
    durationHours: 1.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Balkon masaları hafta sonu sabah 08:30’da dolar; gün doğumu sonrası erken saatte giderseniz hem serin hem berrak olur.',
    localPhrase: {
      indonesian: 'Satu kopi seduh manual Kintamani panas, ya.',
      meaning: 'Bir adet sıcak Kintamani el demlemesi kahve lütfen.',
    },
    topographicTone: 'highland',
    elevationMeters: 1450,
  },
  {
    id: 'munduk-moding-coffee-dining',
    name: 'Munduk Moding Kahve Çiftliği ve MiMPi Restoranı',
    indonesianName: 'Munduk Moding Plantation, Gobleg, Buleleng',
    region: 'North & Kintamani',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Organik kahve plantasyonu tepesinde bulutlarla birleşen sonsuzluk havuzu ve kuzey yayla mahsulleriyle hazırlanan akşam mutfağı.',
    description:
      'Gobleg yaylasında 1.000 metre yükseklikte yer alan bu eko-plantasyon, gün içinde kahve kavurma deneyimi ve yürüyüşler, akşamüstü ise bulut denizi üzerinde gün batımı yemeği sunar.',
    lat: -8.2579,
    lng: 115.0596,
    mapsQuery: 'Munduk Moding Plantation, Gobleg, Banjar, Bali, Indonesia',
    bestTime: '14:30 – 18:30',
    durationHours: 2.5,
    priceTier: 'Upscale',
    etiquetteTip:
      'Otelde konaklamayan ziyaretçiler için günlük geçiş + restoran kredisi seçenekleri mevcuttur; gitmeden rezervasyon yaptırın.',
    localPhrase: {
      indonesian: 'Apakah tersedia paket tur kebun kopi dan makan siang?',
      meaning: 'Kahve çiftliği turu ve öğle yemeği paketi mevcut mu?',
    },
    topographicTone: 'highland',
    elevationMeters: 1020,
  },

  // =========================================================================
  // 08. SANUR VE NUSA DUA (YENİ BÖLGE — 7 NOKTA)
  // =========================================================================
  {
    id: 'sanur-sunrise-boardwalk',
    name: 'Sanur Gün Doğumu Sahil Yolu ve Jukung Tekneleri',
    indonesianName: 'Pantai Sanur & Pantai Karang, Denpasar',
    region: 'Sanur & Nusa Dua',
    category: 'Beaches & Surf',
    shortDescription:
      '7 kilometrelik düz sahil bisiklet-yürüyüş yolu, geleneksel renkli jukung balıkçı tekneleri ve Agung Yanardağı arkasından doğan güneş.',
    description:
      'Bali’nin ilk tatil kasabası olan Sanur, batı kıyısının yüksek dalgalarına karşı resifle korunan sakin lagünüyle huzurlu bir ritim sunar. Sabah 06:00’da sahil boyunca bisiklet sürüp su üzerindeki geleneksel jukungları izlemek eşsizdir.',
    lat: -8.6939,
    lng: 115.2634,
    mapsQuery: 'Pantai Karang Sanur, Denpasar Selatan, Bali, Indonesia',
    bestTime: '05:45 – 08:30 gün doğumu yürüyüşü ve bisiklet',
    durationHours: 2,
    priceTier: 'Free',
    etiquetteTip:
      'Sahil yolunda birçok noktadan saatlik bisiklet kiralanabilir; yürüyen yayalarla paylaşılan yolda zili nazikçe kullanın.',
    localPhrase: {
      indonesian: 'Boleh sewa sepeda untuk dua jam di jalur pantai?',
      meaning: 'Sahil yolunda iki saatliğine bisiklet kiralayabilir miyim?',
    },
    imageUrl: '/src/assets/images/spot_sanur_sunrise_jukung_1797505606104.jpg',
    elevationMeters: 2,
    history:
      '1930’larda Belçikalı ressam Adrien-Jean Le Mayeur ve yabancı sanatçıların yerleşmesiyle Bali’nin ilk kültür ve sahil kasabası oldu. 1966’da açılan Bali Beach Hotel ile adanın modern turizm tarihini başlattı.',
    eraOrBuilt: '1930’lar sanatçı kolonisi · Geleneksel balıkçı kıyısı',
    physicalSummary:
      'Yaklaşık 7 km uzunluğunda kesintisiz taş döşeli sahil yürüyüş ve bisiklet parkuru; açıkta 400 m uzaklıktaki mercan resifi dalgaları keserek sakin yüzme lagünü oluşturur.',
    dimensionsOrScale: '7 km sahil promenadı · Sığ korunan mercan lagünü',
    architectureOrGeology:
      'Açık deniz resif bariyeriyle korunan altın-bej kumlu doğu kıyısı ve klasik Sanur ahşap bale seyir çardakları.',
    accessDifficulty: 'Kolay',
    admissionFee: 'Ücretsiz',
    openingHours: '24 saat açık',
    dressCode: 'Rahat yürüyüş veya bisiklet kıyafeti',
    highlights: [
      'Agung Yanardağı ve Nusa Penida silueti arkasından altın gün doğumu',
      'Renkli ikiz denge kollu geleneksel Bali jukung yelkenlileri',
      'Aileler ve sabah koşucuları için araçsız 7 km düz kıyı yolu',
    ],
  },
  {
    id: 'warung-mak-beng-sanur',
    name: 'Warung Mak Beng (1941 Efsanevi Balık Çorbası)',
    indonesianName: 'Warung Mak Beng, Jl. Hang Tuah, Sanur',
    region: 'Sanur & Nusa Dua',
    category: 'Warungs & Cafes',
    shortDescription:
      '1941’den beri yalnızca tek bir efsanevi menü sunan: zerdeçallı-salatalıklı balık çorbası, çıtır kızarmış balık ve ateşli sambal.',
    description:
      'TasteAtlas tarafından dünyanın en ikonik geleneksel restoranları arasında gösterilen Warung Mak Beng, Sanur Limanı’nın hemen yanında üç kuşaktır aynı reçeteyle pişirdiği taze balık çorbasıyla yerlilerin vazgeçilmezidir.',
    lat: -8.6749,
    lng: 115.2624,
    mapsQuery: 'Warung Mak Beng, Jl. Hang Tuah No.45, Sanur, Bali, Indonesia',
    bestTime: '10:30 – 12:30 (öğle kuyruğundan önce)',
    durationHours: 1,
    priceTier: 'Budget',
    etiquetteTip:
      'Sadece tek set menü (pilav + balık çorbası + çıtır balık) vardır; acıya hassassanız kırmızı sambaldan çok az alarak tadın.',
    localPhrase: {
      indonesian: 'Satu paket sup ikan dan ikan goreng, sambalnya sedikit saja.',
      meaning: 'Bir paket balık çorbası ve kızarmış balık, sambalı az olsun lütfen.',
    },
    topographicTone: 'amber',
    elevationMeters: 3,
    history:
      '1941 yılında Ni Ketut Tjuki (Mak Beng) ve eşi tarafından Sanur sahilinde kuruldu. 80 yılı aşkın süredir aynı aile tarafından işletilmekte ve tek bir imza tarifle Bali gastronomi tarihinin simgesi olmayı sürdürmektedir.',
    eraOrBuilt: '1941',
    physicalSummary:
      'Sanur sahil sokağında sade, hızlı servisli geleneksel Bali yemek salonu; büyük kazanlarda sürekli taze demlenen baharatlı balık çorbası mutfağı.',
    dimensionsOrScale: '80+ yıllık kesintisiz miras · Tek imza set menü (~55.000 IDR)',
    architectureOrGeology: 'Klasik sade Sanur mahalle warungu mimarisi.',
    accessDifficulty: 'Kolay',
    admissionFee: 'Set menü ~55.000 IDR',
    openingHours: '08:00 – 22:00',
    dressCode: 'Günlük rahat kıyafet',
    highlights: [
      '1941’den beri değişmeyen zerdeçal, limon otu ve salatalıklı balık çorbası',
      'Nusa Penida teknesine binmeden veya indikten sonra 3 dakika yürüme mesafesi',
      'Dünyanın en efsanevi geleneksel restoranları listesinde yer alan Bali klasiği',
    ],
  },
  {
    id: 'pura-blanjong-sanur',
    name: 'Pura Blanjong (MS 914 Bali’nin En Eski Yazıtı)',
    indonesianName: 'Prasasti Blanjong, Sanur Kauh, Denpasar',
    region: 'Sanur & Nusa Dua',
    category: 'Temples',
    shortDescription:
      'MS 914 yılında Kral Sri Kesari Warmadewa tarafından dikilmiş, Bali tarihinin bilinen en eski tarihli taş sütun yazıtını barındıran tapınak.',
    description:
      'Sanur’un sakin bir mahalle tapınağı içinde korunan 1,77 metrelik Blanjong Taş Sütunu, Eski Balice ve Sanskritçe dillerinde iki ayrı alfabeyle oyulmuştur ve Warmadewa Hanedanı’nın adadaki ilk yazılı kanıtıdır.',
    lat: -8.7052,
    lng: 115.2528,
    mapsQuery: 'Pura Blanjong, Jl. Danau Poso, Sanur, Bali, Indonesia',
    bestTime: '08:30 – 11:30',
    durationHours: 1,
    priceTier: 'Free',
    etiquetteTip:
      'Küçük ve sakin bir arkeolojik tapınaktır; koruyucu cam bölme içindeki taş sütunu saygılı biçimde inceleyebilir, girişe küçük bağış bırakabilirsiniz.',
    localPhrase: {
      indonesian: 'Apakah prasasti batu kuno tahun 914 ada di dalam bangunan ini?',
      meaning: '914 tarihli antik taş yazıt bu yapının içinde mi?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 5,
    history:
      'MS 914 (Saka 835) yılında Warmadewa Hanedanı’nın kurucusu Kral Sri Kesari Warmadewa tarafından dikildi. Hem Nagari (Hint) hem de Eski Bali alfabesiyle yazılmış olması, 10. yüzyıl Bali’sinin Güney Asya deniz ticaretiyle güçlü bağlarını kanıtlar.',
    eraOrBuilt: 'MS 914 (Bali’nin bilinen en eski tarihli yazıtı)',
    physicalSummary:
      '1,77 metre yüksekliğinde, 62 cm çapında silindirik mercan-kireçtaşı sütun ve etrafında geleneksel tuğla mahalle tapınağı avlusu.',
    dimensionsOrScale: '1,77 m sütun yüksekliği · 62 cm çap · 1.100+ yıllık yazıt',
    architectureOrGeology:
      'Denizel kireçtaşı sütun üzerine çift alfabeli (Kawi ve Nagari) oyulmuş epigrafik anıt.',
    accessDifficulty: 'Kolay',
    admissionFee: 'Ücretsiz / gönüllü bağış (10.000–20.000 IDR)',
    openingHours: '08:00 – 17:00',
    dressCode: 'Sarong ve saygılı kıyafet',
    highlights: [
      'Bali’de "Walidwipa" (Bali Adası) adının geçtiği en eski tarihli anıt',
      'İki farklı kadim alfabe (Kawi ve Hint Nagari) aynı sütun üzerinde',
      'Sanur’un kalabalık caddelerinden hemen içeride sessiz tarih durağı',
    ],
  },
  {
    id: 'le-mayeur-museum-sanur',
    name: 'Le Mayeur Sanat Müzesi (Sanur)',
    indonesianName: 'Museum Le Mayeur, Pantai Sanur, Denpasar',
    region: 'Sanur & Nusa Dua',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Belçikalı empresyonist ressam Adrien-Jean Le Mayeur ile Balili Legong dansçısı eşi Ni Pollok’un 1930’lar sahil evi ve 88 eseri.',
    description:
      'Sanur sahilinin hemen kenarında tropikal bahçe içine gizlenmiş geleneksel oymalı kırmızı ahşap ev, 1930’lar Bali’sinin güneş ışığını ve aşk hikayesini yansıtan 88 özgün tabloya ev sahipliği yapar.',
    lat: -8.6778,
    lng: 115.2636,
    mapsQuery: 'Museum Le Mayeur, Jl. Hang Tuah, Sanur, Bali, Indonesia',
    bestTime: '09:00 – 13:00',
    durationHours: 1,
    priceTier: 'Budget',
    etiquetteTip:
      'Odalarda flaşsız fotoğraf çekmeye özen gösterin; oyulmuş kırmızı pencere pervazlarındaki Ramayana detaylarına yakından bakın.',
    localPhrase: {
      indonesian: 'Apakah lukisan-lukisan ini semuanya karya asli Le Mayeur?',
      meaning: 'Bu tabloların hepsi Le Mayeur’ün orijinal eserleri mi?',
    },
    topographicTone: 'mist',
    elevationMeters: 3,
  },
  {
    id: 'sindhu-night-market-sanur',
    name: 'Sindhu Gece Pazarı (Pasar Sindhu)',
    indonesianName: 'Pasar Malam Sindhu, Jl. Danau Tamblingan, Sanur',
    region: 'Sanur & Nusa Dua',
    category: 'Warungs & Cafes',
    shortDescription:
      'Her akşam 18:00’den sonra kurulan otantik sokak lezzetleri pazarı: taze sate ayam, martabak, nasi goreng ve tropikal meyve suları.',
    description:
      'Sanur’un en sevilen akşam ritüeli olan Pasar Sindhu, temiz yemek arabaları, yerel aileler ve uygun fiyatlı taze Endonezya sokak mutfağıyla Bali lezzetlerini tek akşamda tatmak için birebirdir.',
    lat: -8.6865,
    lng: 115.2611,
    mapsQuery: 'Sindhu Night Market, Sanur, Denpasar, Bali, Indonesia',
    bestTime: '18:00 – 21:00',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Yanınızda 10–50 bin IDR’lik küçük nakit bulundurun; tatlı olarak çikolata-fıstıklı sıcak "martabak manis" mutlaka deneyin.',
    localPhrase: {
      indonesian: 'Satu porsi sate ayam dengan bumbu kacang, tidak terlalu pedas.',
      meaning: 'Fıstık soslu bir porsiyon tavuk şiş, çok acı olmasın lütfen.',
    },
    topographicTone: 'amber',
    elevationMeters: 4,
  },
  {
    id: 'waterblow-nusa-dua',
    name: 'Waterblow Nusa Dua ve Geger Plajı',
    indonesianName: 'Waterblow Peninsula & Pantai Geger, Nusa Dua',
    region: 'Sanur & Nusa Dua',
    category: 'Beaches & Surf',
    shortDescription:
      'Nusa Dua yarımadasının sarp kireçtaşı yarığından 20 metreye fışkıran okyanus dalgaları ve hemen güneyinde dingin beyaz kumlu Geger Plajı.',
    description:
      'Düzenli park yollarıyla çevrili Peninsula Adası’nın ucundaki Waterblow, Hint Okyanusu’nun ham gücünü güvenli taş teraslardan izleme şansı verir; ardından 5 dakika mesafedeki Geger Plajı’nda sakin berrak suda yüzebilirsiniz.',
    lat: -8.8066,
    lng: 115.2392,
    mapsQuery: 'Waterblow Nusa Dua, ITDC Peninsula Island, Bali, Indonesia',
    bestTime: 'Yüksek gelgit · 09:00 – 12:00 veya 15:30 – 17:30',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Yüksek gelgit saatinde püsküren su kameranızı ıslatabilir; Geger Plajı’nda ise deniz yosunu çiftçilerinin sakin kıyı atmosferini görebilirsiniz.',
    localPhrase: {
      indonesian: 'Jam berapa air laut pasang tertinggi untuk melihat Waterblow?',
      meaning: 'Waterblow’u görmek için en yüksek gelgit saat kaçta?',
    },
    topographicTone: 'ocean',
    elevationMeters: 12,
  },
  {
    id: 'koral-aquarium-nusa-dua',
    name: 'Koral Su Altı Restoranı ve Museum Pasifika',
    indonesianName: 'Koral Restaurant (Apurva Kempinski) & Museum Pasifika, Nusa Dua',
    region: 'Sanur & Nusa Dua',
    category: 'Fine Dining & Restaurants',
    shortDescription:
      'Bali’nin ilk su altı akvaryum gastronomi restoranı (Koral) ve Asya-Pasifik sanatının en seçkin koleksiyonu (Museum Pasifika).',
    description:
      'Nusa Dua’da kültür ve gastronomiyi birleştiren bu iki seçkin durak; tropikal balıkların yüzdüğü cam tünel altında şef tadım menüsü ve Gauguin’den Balili ustalara uzanan 600’den fazla sanat eserini sunar.',
    lat: -8.8286,
    lng: 115.2156,
    mapsQuery: 'Koral Restaurant, The Apurva Kempinski Bali, Nusa Dua, Indonesia',
    bestTime: '12:00 – 15:00 öğle tadımı veya 18:00 – 21:30 akşam',
    durationHours: 2.5,
    priceTier: 'Upscale',
    etiquetteTip:
      'Koral Restoran için haftalar öncesinden rezervasyon ve smart-elegant kıyafet kuralı geçerlidir; Museum Pasifika hafta içi çok sakindir.',
    localPhrase: {
      indonesian: 'Apakah meja di dekat terowongan akuarium masih tersedia?',
      meaning: 'Akvaryum tüneli yanındaki masalardan boş olan var mı?',
    },
    topographicTone: 'ocean',
    elevationMeters: 15,
  },

  // =========================================================================
  // 09. BATI BALİ VE TABANAN (YENİ BÖLGE — 8 NOKTA)
  // =========================================================================
  {
    id: 'jatiluwih-rice-terraces',
    name: 'Jatiluwih UNESCO Pirinç Terasları',
    indonesianName: 'Terasering Sawah Jatiluwih, Penebel, Tabanan',
    region: 'West Bali & Tabanan',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Batukaru Yanardağı eteklerinde 600 hektardan fazla alana yayılan, UNESCO Dünya Mirası tescilli Bali’nin en görkemli ve sakin Subak pirinç terasları.',
    description:
      'Turistik salıncak kalabalığından tamamen uzak olan Jatiluwih ("Gerçekten Harika"), 9. yüzyıldan beri çalışan demokratik Subak sulama kanalları, kırmızı pirinç tarlaları ve 1 ila 5 kilometrelik yürüyüş-bisiklet rotaları sunar.',
    lat: -8.3688,
    lng: 115.1312,
    mapsQuery: 'Jatiluwih Rice Terraces, Penebel, Tabanan, Bali, Indonesia',
    bestTime: '07:00 – 10:30 (Batukaru zirvesi açıkken)',
    durationHours: 3,
    priceTier: 'Budget',
    etiquetteTip:
      'Kırmızı, mavi veya beyaz işaretli yürüyüş parkurlarından birini seçin; dönüşte köydeki warunglarda bölgenin meşhur kırmızı pirinç çayını (teh beras merah) tadın.',
    localPhrase: {
      indonesian: 'Boleh saya coba teh beras merah khas Jatiluwih?',
      meaning: 'Jatiluwih’e özgü kırmızı pirinç çayından deneyebilir miyim?',
    },
    imageUrl: '/src/assets/images/spot_jatiluwih_west_bali_1797505607249.jpg',
    elevationMeters: 700,
    history:
      'Subak kooperatif sulama sistemi 9. yüzyıldan bu yana Bali’nin Tri Hita Karana felsefesine (insan, doğa ve ruh uyumu) göre tapınaklar aracılığıyla suyu adil biçimde paylaştırır. Jatiluwih, 2012 yılında UNESCO Dünya Kültür Mirası ilan edildi.',
    eraOrBuilt: '9. yüzyıl Subak mirası · UNESCO tescili: 2012',
    physicalSummary:
      'Batukaru Dağı (2.276 m) güney yamacında 700 metre rakımda 600 hektarı aşan kesintisiz basamaklı pirinç amfitiyatrosu.',
    dimensionsOrScale: '600+ hektar · 700 m rakım · 5 işaretli yürüyüş parkuru (1,5–5,5 km)',
    architectureOrGeology:
      'Volkanik bereketli topraklarda yerçekimiyle çalışan doğal kanal, bent ve küçük su tapınağı (Pura Ulun Carik) ağı.',
    accessDifficulty: 'Kolay',
    admissionFee: '50.000 IDR (bölge koruma bileti)',
    openingHours: '07:00 – 18:00',
    dressCode: 'Rahat yürüyüş ayakkabısı ve şapka',
    highlights: [
      'Tegallalang’a göre çok daha geniş, el değmemiş UNESCO Dünya Mirası teraslar',
      'Nadir organik Bali kırmızı pirinci (beras merah) hasadı ve çayı',
      '1,5 km’den 5,5 km’ye uzanan huzurlu yürüyüş ve elektrikli bisiklet rotaları',
    ],
  },
  {
    id: 'pura-luhur-batukaru',
    name: 'Pura Luhur Batukaru Orman Tapınağı',
    indonesianName: 'Pura Luhur Batukaru, Wongaya Gede, Tabanan',
    region: 'West Bali & Tabanan',
    category: 'Temples',
    shortDescription:
      'Batukaru Yanardağı’nın sisli yağmur ormanlarına gömülü, 11. yüzyıldan kalma Bali’nin en sakin ve mistik dağ tapınağı.',
    description:
      'Bali’nin altı ana koruyucu tapınağından biri olan Pura Luhur Batukaru, neredeyse hiç turistik gürültü olmadan eğrelti otları, yosunlu taş duvarlar, nilüfer göletindeki ada sunağı ve 7 katlı meru kulesiyle büyüler.',
    lat: -8.3717,
    lng: 115.1024,
    mapsQuery: 'Pura Luhur Batukaru, Wongaya Gede, Tabanan, Bali, Indonesia',
    bestTime: '08:00 – 11:00',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Yağmur ormanı içinde olduğundan yanınızda ince yağmurluk bulundurun; sessiz ve son derece kutsal bir ibadet alanıdır.',
    localPhrase: {
      indonesian: 'Suasana pura di tengah hutan ini sangat tenang dan damai.',
      meaning: 'Ormanın ortasındaki bu tapınağın atmosferi çok dingin ve huzurlu.',
    },
    topographicTone: 'jade',
    elevationMeters: 815,
    history:
      '11. yüzyılda Tabanan krallığının atalarına adanarak kuruldu. 1604 yılında tahrip edilen tapınak 1959’da titizlikle yeniden inşa edildi ve bugün Batı Bali’nin en yüksek manevi merkezi konumundadır.',
    eraOrBuilt: '11. yüzyıl kökenli · 1959 yeniden inşası',
    physicalSummary:
      'Sık tropikal yağmur ormanı içinde, doğusunda kutsal pınar ve nilüfer göleti ortasında ada sunağı bulunan yedi katlı Meru kompleksi.',
    dimensionsOrScale: '815 m rakım · 7 katlı Maha Dewa Meru kulesi',
    architectureOrGeology:
      'Doğal dağ sisiyle yosun tutmuş volkanik taş avlular ve geleneksel Tabanan orman tapınağı planı.',
    accessDifficulty: 'Kolay',
    admissionFee: '40.000 IDR (sarong dahil)',
    openingHours: '08:00 – 17:00',
    dressCode: 'Sarong, kuşak ve kapalı omuz zorunludur',
    highlights: [
      'Sisli yağmur ormanı içinde neredeyse tamamen kalabalıksız manevi ortam',
      'Nilüfer göletinin ortasındaki zarif ada sunağı',
      'Jatiluwih Pirinç Terasları’na sadece 20 dakika mesafede ideal ikili rota',
    ],
  },
  {
    id: 'menjangan-island-west-bali',
    name: 'Menjangan Adası ve Batı Bali Milli Parkı',
    indonesianName: 'Pulau Menjangan & Taman Nasional Bali Barat, Buleleng',
    region: 'West Bali & Tabanan',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Bali’nin en berrak mercan duvarı şnorkel-dalış cenneti ve sahilde özgürce dolaşan yabani Javanese Rusa geyikleri.',
    description:
      'Adını Endonezce "geyik" kelimesinden alan ıssız Menjangan Adası, Batı Bali Milli Parkı koruması altındadır. 30–60 metre dikey mercan duvarları, 30 metreye varan su altı görüşü ve turkuaz kumsallarıyla adanın en iyi dalış noktasıdır.',
    lat: -8.0968,
    lng: 114.5186,
    mapsQuery: 'Menjangan Island, West Bali National Park, Indonesia',
    bestTime: '08:00 – 13:00 (Labuhan Lalang tekne çıkışları)',
    durationHours: 4.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Milli Park tekne izni ve lisanslı rehber Labuhan Lalang iskelesinden veya Pemuteran dalış merkezlerinden düzenlenir; resif dostu güneş kremi kullanın.',
    localPhrase: {
      indonesian: 'Jam berapa perahu ke Pulau Menjangan berangkat pagi ini?',
      meaning: 'Menjangan Adası’na giden tekne bu sabah saat kaçta kalkıyor?',
    },
    topographicTone: 'ocean',
    elevationMeters: 5,
    history:
      '1941’de koruma altına alınan Batı Bali Milli Parkı’nın deniz rezervi parçası olan ada, nesli tükenme tehlikesindeki Bali Sığırcığı (Jalak Bali) ve kutsal deniz kaplumbağaları için kritik bir sığınaktır.',
    eraOrBuilt: 'Milli Park koruması: 1941 / 1984',
    physicalSummary:
      '175 hektarlık ıssız kireçtaşı adası; çevresi 60 metre derinliğe inen dikey mercan duvarları ve berrak sığ resif bahçeleriyle çevrilidir.',
    dimensionsOrScale: '175 hektar ada · 19.000 hektar Milli Park · 20–30 m su altı görüşü',
    architectureOrGeology:
      'Denizel kireçtaşı ada kütlesi, dikey gorgonia mercan duvarları ve kıyıdaki kutsal Pura Taman Gili Benculuk Ganeşa heykeli.',
    accessDifficulty: 'Orta',
    admissionFee: '200.000–300.000 IDR Milli Park bileti + tekne/rehber paylaşımı',
    openingHours: '08:00 – 16:00',
    dressCode: 'Mayo, UV koruyucu tişört ve resif dostu krem',
    highlights: [
      'Bali’nin en zengin dikey mercan duvarı (Coral Garden ve POS 2)',
      'Beyaz kumsalda ve ormanda yaşayan yabani Menjangan geyikleri',
      'Kıyıdaki devasa beyaz Ganeşa tapınağı manzarası',
    ],
  },
  {
    id: 'pemuteran-biorock-bay',
    name: 'Pemuteran Koyu ve Biorock Mercan Resifi',
    indonesianName: 'Pantai Pemuteran & Biorock Coral Project, Buleleng',
    region: 'West Bali & Tabanan',
    category: 'Beaches & Surf',
    shortDescription:
      'Dünyanın en büyük topluluk temelli mercan restorasyon projesi, sakin siyah kumlu koy ve su altı heykel bahçesi.',
    description:
      'Kuzeybatı dağlarının gölgesindeki dingin Pemuteran köyü, düşük voltajlı mineral akreksiyon teknolojisiyle (Biorock) yeniden canlandırılan 100’den fazla su altı mercan yapısına doğrudan plajdan yüzerek ulaşma imkânı verir.',
    lat: -8.1419,
    lng: 114.6512,
    mapsQuery: 'Pemuteran Beach Biorock, Gerokgak, Buleleng, Bali, Indonesia',
    bestTime: '08:00 – 11:30 şnorkel · 17:30 – 18:30 gün batımı',
    durationHours: 3,
    priceTier: 'Budget',
    etiquetteTip:
      'Mercan yapılara paletlerinizle dokunmadan süzülün; sahildeki küçük Biorock merkezinde projenin bilimsel hikayesini öğrenebilirsiniz.',
    localPhrase: {
      indonesian: 'Di mana titik masuk terbaik untuk melihat terumbu Biorock?',
      meaning: 'Biorock mercan resiflerini görmek için suya en iyi giriş noktası neresi?',
    },
    topographicTone: 'ocean',
    elevationMeters: 4,
  },
  {
    id: 'medewi-surf-point',
    name: 'Medewi Plajı (Bali’nin En Uzun Sol Dalgası)',
    indonesianName: 'Pantai Medewi, Pekutatan, Jembrana',
    region: 'West Bali & Tabanan',
    category: 'Beaches & Surf',
    shortDescription:
      'Batı Bali’nin sakin hindistan cevizi kıyısında tek dalgada yüzlerce metre kayılabilen efsanevi uzun sol sörf noktası.',
    description:
      'Canggu’nun kalabalığından 2 saat batıda yer alan Medewi, yuvarlak siyah çakıl taşlı kıyısı, yumuşak ve son derece uzun sol dalgaları, mandalina-hindistan cevizi bahçeleriyle huzurlu bir sörf kasabasıdır.',
    lat: -8.4192,
    lng: 114.8051,
    mapsQuery: 'Medewi Beach, Pekutatan, Jembrana, Bali, Indonesia',
    bestTime: '06:30 – 09:30 (rüzgâr başlamadan)',
    durationHours: 3,
    priceTier: 'Free',
    etiquetteTip:
      'Giriş kayalık ve çakıllıdır; resif patiği (reef booties) giymeniz ayak sağlığınız için çok faydalıdır.',
    localPhrase: {
      indonesian: 'Bagaimana kondisi ombak kiri di Medewi pagi ini?',
      meaning: 'Bu sabah Medewi’de sol dalga koşulları nasıl?',
    },
    topographicTone: 'ocean',
    elevationMeters: 4,
  },
  {
    id: 'pura-rambut-siwi',
    name: 'Pura Luhur Rambut Siwi Falez Tapınağı',
    indonesianName: 'Pura Rambut Siwi, Mendoyo, Jembrana',
    region: 'West Bali & Tabanan',
    category: 'Temples',
    shortDescription:
      '16. yüzyılda rahip Dang Hyang Nirartha tarafından kurulan, Batı Bali’nin sonsuz siyah kumlu okyanus kıyısına hakim kutsal falez tapınağı.',
    description:
      'Jembrana kıyısının yüksek bir burnunda yer alan Rambut Siwi, hem yukarıdaki ana tapınak avlusu hem de merdivenle inilen sahil kenarındaki kutsal deniz mağarası tapınaklarıyla güneydeki Uluwatu’nun çok daha dingin bir kardeşidir.',
    lat: -8.4041,
    lng: 114.7623,
    mapsQuery: 'Pura Rambut Siwi, Yeh Embang Kangin, Jembrana, Bali, Indonesia',
    bestTime: '16:00 – 18:15 gün batımı',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Üst avlunun ardından aşağıdaki plaj kenarı mağara sunaklarına (Pura Goa) inen taş merdivenleri mutlaka görün.',
    localPhrase: {
      indonesian: 'Apakah tangga menuju pura gua di bawah pantai dibuka?',
      meaning: 'Plajın altındaki mağara tapınağına inen merdivenler açık mı?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 45,
  },
  {
    id: 'balian-beach-village',
    name: 'Balian Plajı ve Nehir Ağzı Sörf Köyü',
    indonesianName: 'Pantai Balian, Lalanglinggah, Tabanan',
    region: 'West Bali & Tabanan',
    category: 'Beaches & Surf',
    shortDescription:
      'Balian Nehri’nin Hint Okyanusu’yla buluştuğu bohem sörf köyü, siyah kumlu geniş sahil ve falez üstü sakin kafeler.',
    description:
      'Tabanan’ın yemyeşil pirinç tarlaları ardına gizlenen Balian, nehir ağzındaki tutarlı dalgaları, yoga pavyonları ve salaş akşam yemeği mekanlarıyla "20 yıl önceki Canggu" ruhunu yaşatır.',
    lat: -8.4981,
    lng: 114.9665,
    mapsQuery: 'Balian Beach, Selemadeg Barat, Tabanan, Bali, Indonesia',
    bestTime: '07:00 – 10:30 veya 16:30 – 18:30',
    durationHours: 2.5,
    priceTier: 'Free',
    etiquetteTip:
      'Balian nehir ağzında özellikle alacakaranlıkta sörf yaparken yerel uyarıları dikkate alın; falez üstündeki kafelerden gün batımı harikadır.',
    localPhrase: {
      indonesian: 'Warung mana yang paling enak untuk makan malam di Balian?',
      meaning: 'Balian’da akşam yemeği için en lezzetli warung hangisi?',
    },
    topographicTone: 'amber',
    elevationMeters: 8,
  },
  {
    id: 'taman-ayun-mengwi',
    name: 'Pura Taman Ayun (Mengwi UNESCO Kraliyet Tapınağı)',
    indonesianName: 'Pura Taman Ayun, Mengwi, Badung–Tabanan Sınırı',
    region: 'West Bali & Tabanan',
    category: 'Temples',
    shortDescription:
      'Geniş lotus hendekleriyle çevrili 1634 yapımı Mengwi Krallığı su bahçesi tapınağı ve yan yana dizili ikonik Meru kuleleri.',
    description:
      '2012’de UNESCO Dünya Mirası kapsamına alınan Pura Taman Ayun ("Güzel Bahçe"), kusursuz simetrisi, su kanallarıyla çevrili bahçeleri ve kutsal Meru Dağı’nı simgeleyen çok katlı kule dizisiyle klasik Bali mimarisinin başyapıtıdır.',
    lat: -8.5416,
    lng: 115.1726,
    mapsQuery: 'Pura Taman Ayun, Mengwi, Badung, Bali, Indonesia',
    bestTime: '08:30 – 11:00 veya 15:30 – 17:30',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'İç kutsal avluya girilmez ama alçak taş duvarın çevresindeki yürüyüş yolundan tüm Meru kulelerini her açıdan net görebilirsiniz.',
    localPhrase: {
      indonesian: 'Ada berapa menara meru di dalam halaman utama?',
      meaning: 'Ana avlunun içinde kaç adet Meru kulesi bulunuyor?',
    },
    topographicTone: 'jade',
    elevationMeters: 115,
    history:
      '1634 yılında Mengwi Krallığı’nın kurucusu Kral I Gusti Agung Putu tarafından kraliyet aile tapınağı olarak yaptırıldı. 2012’de Bali’nin Subak Kültür Peyzajı kapsamında UNESCO Dünya Mirası listesine alındı.',
    eraOrBuilt: '1634 (Mengwi Krallığı)',
    physicalSummary:
      'Geniş dikdörtgen lotus hendeğiyle anakaradan ayrılan dört kademeli avlu ve iç avluda 3 ila 11 katlı çok sayıda Meru kulesi.',
    dimensionsOrScale: '4 hektar su bahçesi · 10+ anıtsal Meru kulesi',
    architectureOrGeology:
      'Kozmik okyanusu simgeleyen geniş su hendeği, kırmızı tuğla-kumtaşı oymalar ve kusursuz eksenel Bali kraliyet şehirciliği.',
    accessDifficulty: 'Kolay',
    admissionFee: '30.000 IDR',
    openingHours: '08:00 – 18:15',
    dressCode: 'Saygılı kıyafet (omuz ve dizleri örten giysi)',
    highlights: [
      'UNESCO Dünya Mirası tescilli 1634 yapımı kraliyet su tapınağı',
      'Simetrik dizilmiş çok katlı Meru kuleleri silueti',
      'Batı Bali / Jatiluwih / Tanah Lot güzergâhında ideal kültür durağı',
    ],
  },
];
