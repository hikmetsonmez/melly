import type { BaliSpot, RegionChapterMeta } from '../types/bali';
import { EXPANDED_BALI_SPOTS } from './baliExpandedSpots';

export const HERO_IMAGE_URL = '/src/assets/images/bali_dusk_hero_jungle_1797499778298.jpg';

export const REGION_CHAPTERS: RegionChapterMeta[] = [
  {
    id: 'Uluwatu',
    slug: 'region-uluwatu',
    chapterNumber: '01',
    title: 'Uluwatu ve Bukit Yarımadası',
    subtitle: 'Semenanjung Bukit · Güney Kireçtaşı Falezleri',
    tagline: '70 metrelik deniz falezleri, dünya çapında resif dalgaları, mağara koyları ve fener ışıklı gün batımları',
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
    subtitle: 'Gianyar & Bangli · Kutsal Ormanlar ve Subak Vadileri',
    tagline: 'Sisli zümrüt pirinç terasları, mağara şelaleleri, arınma pınarları ve organik ahşap kafeler',
    overview:
      'Bali’nin ruhani ve sanatsal kalbi, nehir kanyonları ve yemyeşil yamaçlar arasına kuruludur. Ana caddelerden iki sokak içeri girdiğinizde sakin Subak patikaları, aile warungları ve asırlık nehir tapınaklarıyla karşılaşırsınız.',
    transportTip:
      'Ubud merkez trafiğine kalmamak ve sabah sisini yakalamak için şelale ve pirinç terası turlarına 07:30’dan önce başlayın.',
    bestWindow: 'Işık ve sabah sisi için 06:30–10:30',
    coordinatesLabel: '8.507°G, 115.262°D',
    leadSpotId: 'tegallalang-rice-terraces',
  },
  {
    id: 'Canggu',
    slug: 'region-canggu',
    chapterNumber: '03',
    title: 'Canggu, Pererenan ve Batı Kıyısı',
    subtitle: 'Badung Barat & Tabanan · Siyah Kum Sörfü ve Yerel Warunglar',
    tagline: 'Uzun longboard dalgaları, bambu tasarım pazarları, okyanus tapınağı ve ev yapımı yerel mutfaklar',
    overview:
      'Batu Bolong’dan kuzeye, daha sakin Pererenan’a ve Tabanan’ın volkanik deniz tapınağına uzanan batı kıyısı; canlı sörf kültürünü otantik mahalle pazarları ve yerel warteglerle buluşturur.',
    transportTip:
      'Tanah Lot yönüne giderken Jalan Pantai Batu Bolong trafiğinden kaçınmak için Pererenan arka yollarını kullanın.',
    bestWindow: '07:00–10:00 sörf · 17:00–18:45 gün batımı',
    coordinatesLabel: '8.659°G, 115.130°D',
    leadSpotId: 'tanah-lot-temple',
  },
  {
    id: 'Seminyak',
    slug: 'region-seminyak',
    chapterNumber: '04',
    title: 'Seminyak ve Petitenget',
    subtitle: 'Pantai Seminyak · Kıyı Mimarisi ve Gastronomi Hattı',
    tagline: 'Geniş gün batımı sahilleri, çağdaş Bali mimarisi, kadim kıyı tapınağı ve gizli bahçe sokakları',
    overview:
      'Yürüyüşe elverişli geniş altın kumlu sahil şeridi; özgün Endonezya mimarisi, saygı gören deniz tapınakları ve sakin ara sokaklara gizlenmiş nitelikli restoranlarla yerel nasi campur tezgâhlarını bir araya getirir.',
    transportTip:
      'Double Six’ten Petitenget’e sahil boyunca yürümek çok keyiflidir; kısa iç mesafeler için Gojek/Grab motosiklet taksi idealdir.',
    bestWindow: '15:30–21:00 sahil yürüyüşü ve akşam yemeği',
    coordinatesLabel: '8.680°G, 115.150°D',
    leadSpotId: 'seminyak-beach-desa',
  },
  {
    id: 'Nusa Penida',
    slug: 'region-nusa-penida',
    chapterNumber: '05',
    title: 'Nusa Penida, Lembongan ve Ceningan',
    subtitle: 'Klungkung Adaları · Sarp Karst Falezleri, Mağara Tapınakları ve Turkuaz Koylar',
    tagline: 'Dev kıyı burunları, kayaya oyulmuş merdivenler, manta dalış noktaları ve Sarı Köprü lagünleri',
    overview:
      'Sanur Limanı’ndan hızlı tekneyle yalnızca 45 dakika uzaklıktaki Nusa üçlüsü ham ve etkileyici bir ada doğası sunar. Penida’nın karst falezlerini, Goa Giri Putri yeraltı tapınağını, Lembongan mangrovlarını ve Ceningan Blue Lagoon’u keşfedin.',
    transportTip:
      'Yollar dik ve dardır; çok deneyimli motosiklet sürücüsü değilseniz yerel bir ada şoförü kiralamanız çok daha güvenlidir.',
    bestWindow: '2 gün / 1 gece · Sabah 07:00 erken çıkış',
    coordinatesLabel: '8.751°G, 115.474°D',
    leadSpotId: 'kelingking-beach',
  },
  {
    id: 'East Bali',
    slug: 'region-east-bali',
    chapterNumber: '06',
    title: 'Doğu Bali: Sidemen ve Amed',
    subtitle: 'Karangasem · Volkanik Kıyı ve Sakin Dağ Vadileri',
    tagline: 'Agung Yanardağı eteklerinde pirinç vadileri, el tezgâhı Endek dokumacıları ve kıyıdan şnorkel resifleri',
    overview:
      'Güneyin trafiğinden çok uzakta, Doğu Bali dingin bir ritimle akar: Sidemen’de Agung Yanardağı manzaralı zümrüt teraslar, kraliyet su bahçeleri ve Amed’in siyah kumlu kıyısından birkaç kulaç ötedeki mercan resifleri.',
    transportTip:
      'Özel araçla Sidemen (1–2 gece) ve Amed (1–2 gece) duraklarını birleştiren keyifli bir kıyı-yayla rotası oluşturabilirsiniz.',
    bestWindow: 'Agung Yanardağı gün doğumu (06:00–08:30)',
    coordinatesLabel: '8.485°G, 115.445°D',
    leadSpotId: 'sidemen-rice-valley',
  },
  {
    id: 'North & Kintamani',
    slug: 'region-north-kintamani',
    chapterNumber: '07',
    title: 'Kuzey Bali ve Kintamani',
    subtitle: 'Bedugul, Munduk & Bangli · Krater Gölleri ve Bulut Ormanları',
    tagline: 'Serin dağ sisi, göl üstündeki tapınak, aktif volkanik kaldera ve görkemli yağmur ormanı şelaleleri',
    overview:
      'Bali’nin serin kuzey yaylaları karanfil bahçeleri ve krater göllerini aşarak 1.700 metrelik volkanik sırtlara yükselir. Ferah dağ havası, dev şelale kanyonları ve organik Arabica kahve çiftlikleri sizi bekler.',
    transportTip:
      'Yanınıza ince bir ceket ve yağmurluk alın; yayla sıcaklığı güney sahillerine göre 8–10°C daha serindir.',
    bestWindow: '03:30 Batur gün doğumu · 07:30–11:30 şelaleler',
    coordinatesLabel: '8.242°G, 115.187°D',
    leadSpotId: 'sekumpul-waterfall',
  },
  {
    id: 'Sanur & Nusa Dua',
    slug: 'region-sanur-nusa-dua',
    chapterNumber: '08',
    title: 'Sanur ve Nusa Dua Doğu Kıyısı',
    subtitle: 'Denpasar Selatan & Badung · Gün Doğumu Kıyısı, 10. Yüzyıl Yazıtı ve Korunaklı Lagünler',
    tagline: '7 km’lik sahil bisiklet yolu, jukung balıkçı tekneleri, 1941’den beri efsanevi balık çorbası ve su altı gastronomisi',
    overview:
      'Bali’nin huzurlu doğu kıyısı; Sanur’un resifle korunan sakin sularını, 1930’lar sanatçı mirasını, MS 914 tarihli Blanjong taş sütununu ve Nusa Dua’nın beyaz kumlu lagünlerini buluşturur.',
    transportTip:
      'Sanur sahil şeridi yürüyüş ve bisiklet için tamamen düzdür; Nusa Penida ve Lembongan hızlı tekneleri de Sanur Limanı’ndan kalkar.',
    bestWindow: '05:45–08:30 gün doğumu · 18:00 sonrası Sindhu Gece Pazarı',
    coordinatesLabel: '8.694°G, 115.263°D',
    leadSpotId: 'sanur-sunrise-boardwalk',
  },
  {
    id: 'West Bali & Tabanan',
    slug: 'region-west-bali-tabanan',
    chapterNumber: '09',
    title: 'Batı Bali ve Tabanan',
    subtitle: 'Tabanan, Jembrana & Bali Barat · UNESCO Subak Terasları ve Bakir Milli Park',
    tagline: '600 hektarlık Jatiluwih pirinç amfitiyatrosu, sisli orman tapınağı, Menjangan mercan duvarları ve en uzun sol sörf dalgası',
    overview:
      'Güney Bali’nin yoğunluğundan tamamen uzaklaşan Batı Bali; UNESCO Dünya Mirası Jatiluwih terasları, Mengwi Kraliyet Tapınağı, uzun sörf dalgalı Medewi kıyısı ve Menjangan Adası’nın kristal mercan duvarlarıyla adanın en bakir yüzüdür.',
    transportTip:
      'Jatiluwih ve Batukaru Ubud/Canggu’dan günübirlik gezilebilir; Pemuteran ve Menjangan Adası için 1–2 gece konaklama önerilir.',
    bestWindow: '07:00–10:30 Jatiluwih · 08:00–13:00 Menjangan şnorkel',
    coordinatesLabel: '8.369°G, 115.131°D',
    leadSpotId: 'jatiluwih-rice-terraces',
  },
];

export const CURATED_BALI_SPOTS: BaliSpot[] = [
  // =========================================================================
  // 01. ULUWATU VE BUKIT YARIMADASI (10 NOKTA)
  // =========================================================================
  {
    id: 'uluwatu-temple',
    name: 'Pura Luhur Uluwatu Falez Tapınağı',
    indonesianName: 'Pura Luhur Uluwatu, Pecatu',
    region: 'Uluwatu',
    category: 'Temples',
    shortDescription:
      'Hint Okyanusu’nun 70 metre üzerinde konumlanan 11. yüzyıl deniz tapınağı ve gün batımında açık hava Kecak ateş dansı.',
    description:
      'Bali’nin altı kutsal Sad Kahyangan koruyucu tapınağından biri olan Pura Luhur Uluwatu, Bukit Yarımadası’nın sarp güneybatı kireçtaşı falezine tutunur. Gün batımından önce falez duvarları boyunca yürüyüp kızıl ufuk önünde ritmik Kecak ateş dansını izleyebilirsiniz.',
    lat: -8.8291,
    lng: 115.0849,
    mapsQuery: 'Pura Luhur Uluwatu, Pecatu, Badung, Bali, Indonesia',
    bestTime: '16:30 – 19:00',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Girişte sarong ve kuşak verilir. Falezdeki makak maymunlarına karşı güneş gözlüğü, küpe ve telefonu güvende tutun.',
    localPhrase: {
      indonesian: 'Jam berapa pertunjukan tari Kecak mulai?',
      meaning: 'Kecak dans gösterisi saat kaçta başlıyor?',
    },
    imageUrl: '/src/assets/images/spot_uluwatu_cliff_1797463900708.jpg',
    elevationMeters: 70,
  },
  {
    id: 'suluban-beach',
    name: 'Suluban Plajı ve Blue Point Mağarası',
    indonesianName: 'Pantai Suluban, Uluwatu',
    region: 'Uluwatu',
    category: 'Beaches & Surf',
    shortDescription:
      'Uluwatu’nun efsanevi sol resif dalgalarına (The Peak, Racetrack, Outside Corner) açılan doğal kireçtaşı deniz mağarası.',
    description:
      'Sörf kulübelerinin arasından basamaklı falez geçitleriyle inip doğal kaya yarığından beyaz kumlara çıkın. Alçak gelgitte gizli gelgit havuzlarını keşfedin ve deneyimli sörfçülerin mağara kanalından okyanusa açılışını izleyin.',
    lat: -8.8149,
    lng: 115.0884,
    mapsQuery: 'Suluban Beach Blue Point, Pecatu, Uluwatu, Bali, Indonesia',
    bestTime: 'Alçak gelgit · 07:30 – 10:30 veya 16:30 – 18:15',
    durationHours: 2,
    priceTier: 'Free',
    etiquetteTip:
      'İnmeden önce gelgit saatlerini kontrol edin; yüksek gelgit mağara kumunu tamamen kaplar. Resif dalgaları ileri seviye içindir.',
    localPhrase: {
      indonesian: 'Apakah air laut sedang surut di pantai?',
      meaning: 'Plajda deniz şu an çekilmiş (alçak gelgit) durumda mı?',
    },
    imageUrl: '/src/assets/images/spot_suluban_uluwatu_1797499776975.jpg',
    elevationMeters: 8,
  },
  {
    id: 'padang-padang-beach',
    name: 'Padang Padang Plajı',
    indonesianName: 'Pantai Labuan Sait, Pecatu',
    region: 'Uluwatu',
    category: 'Beaches & Surf',
    shortDescription:
      'Dev kireçtaşı kayalarının arasından oyulmuş dar taş merdivenle ulaşılan korunaklı beyaz kumlu koy.',
    description:
      'Sarkık kayalıklar ve resif içindeki sakin turkuaz sularla çevrili Padang Padang, Uluwatu’nun en sevilen yüzme koyudur. Dış kısımda ünlü "Bali Pipeline" dalgası, iç kısımda ise orta seviye için Baby Padang kırılır.',
    lat: -8.8112,
    lng: 115.1038,
    mapsQuery: 'Padang Padang Beach, Pecatu, Badung, Bali, Indonesia',
    bestTime: '07:00 – 10:00 (öğleden önce en sakin)',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Falez giriş gişesi için yanınızda nakit IDR bulundurun (yaklaşık 15 bin IDR). Sabah ışığında su rengi en berraktır.',
    localPhrase: {
      indonesian: 'Boleh sewa payung pantai untuk dua jam?',
      meaning: 'İki saatliğine plaj şemsiyesi kiralayabilir miyim?',
    },
    topographicTone: 'ocean',
    elevationMeters: 5,
  },
  {
    id: 'bingin-beach',
    name: 'Bingin Plajı ve Impossibles Resifi',
    indonesianName: 'Pantai Bingin, Pecatu',
    region: 'Uluwatu',
    category: 'Beaches & Surf',
    shortDescription:
      'Basamaklı falez evleri, hızlı tüp dalgaları ve gün batımında kumsalda ızgara deniz ürünleri sunan rahat sörf koyu.',
    description:
      'Kıvrımlı taş merdivenlerden sörf pansiyonlarının arasından inerek sığ mercan resifi üzerinde kırılan temiz turkuaz dalgalara ulaşın. Gün batımında kumsalda sambal matah soslu taze ızgara mercan balığının tadını çıkarın.',
    lat: -8.8056,
    lng: 115.1131,
    mapsQuery: 'Bingin Beach, Pecatu, Badung, Bali, Indonesia',
    bestTime: 'Orta gelgit sörf · 17:00 – 20:00 gün batımı yemeği',
    durationHours: 3,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Dik falez merdivenleri için rahat sandalet giyin; alçak gelgitte sörf yapacaksanız resif patiği kullanın.',
    localPhrase: {
      indonesian: 'Ikan bakar dengan sambal matah, satu porsi.',
      meaning: 'Sambal matah soslu bir porsiyon ızgara balık lütfen.',
    },
    topographicTone: 'amber',
    elevationMeters: 14,
  },
  {
    id: 'melasti-beach',
    name: 'Melasti Plajı Kireçtaşı Geçidi',
    indonesianName: 'Pantai Melasti, Ungasan',
    region: 'Uluwatu',
    category: 'Beaches & Surf',
    shortDescription:
      'Dik kireçtaşı duvarlarının arasından açılmış görkemli kıvrımlı yolla ulaşılan geniş ve berrak beyaz kumlu sahil.',
    description:
      'Uluwatu’nun dar merdivenli koylarından farklı olarak Melasti, Bali’nin en güney ucunda cam gibi turkuaz sığ sular, oyulmuş dev kaya kanyonları ve yüzmeye uygun geniş koylarla açılır.',
    lat: -8.8482,
    lng: 115.1607,
    mapsQuery: 'Melasti Beach, Ungasan, Badung, Bali, Indonesia',
    bestTime: '08:30 – 11:30 veya 16:00 – 18:15',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Kanyon inişinde fotoğraf için yalnızca işaretli manzara ceplerinde durun. Sahilde yerel işletmelerden şezlong kiralanabilir.',
    localPhrase: {
      indonesian: 'Apakah aman untuk berenang di sebelah sini?',
      meaning: 'Bu tarafta yüzmek güvenli mi?',
    },
    topographicTone: 'ocean',
    elevationMeters: 6,
  },
  {
    id: 'nyang-nyang-beach',
    name: 'Nyang Nyang Bakir Beyaz Sahil',
    indonesianName: 'Pantai Nyang Nyang, Pecatu',
    region: 'Uluwatu',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Yemyeşil falezlerin ve yamaç paraşütü rüzgârlarının altında uzanan kilometrelerce uzunlukta el değmemiş kumsal.',
    description:
      'Uluwatu Tapınağı’nın hemen doğusunda dik bir patikayla inilen bu sahil, Güney Bali’nin en geniş ve en sakin kıyılarından biridir. Çıplak ayak uzun yürüyüşler ve kalabalıktan uzak altın saat huzuru için idealdir.',
    lat: -8.8398,
    lng: 115.0933,
    mapsQuery: 'Nyang Nyang Beach, Pecatu, Badung, Bali, Indonesia',
    bestTime: '08:00 – 11:00 veya 16:00 – 18:00',
    durationHours: 2.5,
    priceTier: 'Free',
    etiquetteTip:
      'Yanınıza içme suyu ve güneş kremi alın; yukarı yürümek istemezseniz yerel motosiklet (ojek) servisleri bulunur.',
    localPhrase: {
      indonesian: 'Berapa biaya ojek untuk naik ke atas?',
      meaning: 'Yukarı tepeye çıkmak için motosiklet ücreti ne kadar?',
    },
    topographicTone: 'jade',
    elevationMeters: 95,
  },
  {
    id: 'single-fin-uluwatu',
    name: 'Single Fin Falez Terası',
    indonesianName: 'Single Fin Bali, Pantai Suluban',
    region: 'Uluwatu',
    category: 'Beach Clubs',
    shortDescription:
      'Uluwatu sörf kırılmasının tam üzerinde yer alan çok katlı ikonik teras ve efsanevi Pazar gün batımı buluşmaları.',
    description:
      'Bukit Yarımadası’nın simgesi haline gelen bu falez terası, okyanus dalgalarına ön sıradan bakan balkonlar sunar. Sabahları kahve ve poke bowl eşliğinde sakin, pazar akşamları ise canlı akustik ve DJ performanslarıyla enerjiktir.',
    lat: -8.8147,
    lng: 115.0887,
    mapsQuery: 'Single Fin Bali, Jl. Labuansait, Pecatu, Uluwatu, Bali, Indonesia',
    bestTime: '16:00 – 20:30 (özellikle Pazar günleri)',
    durationHours: 2.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Pazar gün batımı için 2–3 gün önceden balkon masası ayırtın; hafta içi öğleden sonraları rezervasyonsuz yer bulmak kolaydır.',
    localPhrase: {
      indonesian: 'Apakah ada meja di balkon menghadap laut?',
      meaning: 'Denize bakan balkonda boş masa var mı?',
    },
    topographicTone: 'amber',
    elevationMeters: 42,
  },
  {
    id: 'savaya-el-kabron',
    name: 'Savaya ve El Kabron Falez Kulüpleri',
    indonesianName: 'Savaya Ungasan & El Kabron Pecatu',
    region: 'Uluwatu',
    category: 'Beach Clubs',
    shortDescription:
      'Okyanusun 100 metre üzerinde cam ve kireçtaşı mimarili sonsuzluk havuzları, uluslararası DJ’ler ve panoramik gün batımı.',
    description:
      'Bukit’te iddialı bir gün batımı deneyimi için Ungasan falezlerinden taşan kristal küp mimarisiyle Savaya’yı veya Akdeniz tarzı dairesel sonsuzluk havuzu ve İspanyol tapaslarıyla El Kabron’u tercih edebilirsiniz.',
    lat: -8.8427,
    lng: 115.1342,
    mapsQuery: 'Savaya Bali, Jl. Belimbing Sari, Pecatu, Bali, Indonesia',
    bestTime: '15:30 – 21:00',
    durationHours: 3.5,
    priceTier: 'Upscale',
    etiquetteTip:
      'Gitmeden önce kıyafet kurallarını ve şezlong alt harcama limitlerini kontrol edin; geç saatler için dönüş aracını önceden ayarlayın.',
    localPhrase: {
      indonesian: 'Saya sudah punya reservasi atas nama saya.',
      meaning: 'Adıma kayıtlı bir rezervasyonum var.',
    },
    topographicTone: 'volcanic',
    elevationMeters: 105,
  },
  {
    id: 'sundays-beach-club',
    name: 'Sundays Beach Club Lagünü',
    indonesianName: 'Sundays Beach Club, Ungasan',
    region: 'Uluwatu',
    category: 'Beach Clubs',
    shortDescription:
      'Falez asansörüyle inilen özel beyaz kumlu lagün, sakin şnorkel suları, kano ve gün batımında sahil ateşi.',
    description:
      'Manzaralı falez füniküleriyle yüksek kireçtaşı duvarlarla korunan turkuaz bir koya inin. Gündüz berrak mercan sığlıklarında kürek sörfü yapın, gün batımından sonra sahilde yakılan ateşin başında dinlenin.',
    lat: -8.8442,
    lng: 115.1494,
    mapsQuery: 'Sundays Beach Club, Jl. Pantai Selatan Gau, Ungasan, Bali, Indonesia',
    bestTime: '10:00 – 19:30',
    durationHours: 4,
    priceTier: 'Upscale',
    etiquetteTip:
      'Günlük giriş bileti su sporları ekipmanı ile yiyecek-içecek kredisi içerir; ön sıra minderler için öğleden önce gidin.',
    localPhrase: {
      indonesian: 'Di mana tempat meminjam alat snorkeling?',
      meaning: 'Şnorkel ekipmanını nereden ödünç alabilirim?',
    },
    topographicTone: 'ocean',
    elevationMeters: 3,
  },
  {
    id: 'suka-espresso-uluwatu',
    name: 'Suka Espresso ve Labuan Sait Warungları',
    indonesianName: 'Jl. Labuansait Kahve ve Warung Hattı',
    region: 'Uluwatu',
    category: 'Warungs & Cafes',
    shortDescription:
      'Suka ve BGS’de kavrulmuş Endonezya kahveleri ile doyurucu yerel aile warunglarını buluşturan Bukit lezzet hattı.',
    description:
      'Padang Padang’a giden canlı Labuan Sait caddesinde güne Suka Espresso veya BGS’de tek kökenli Kintamani espressosuyla başlayın; öğlen ise ara sokaklardaki yerel warunglarda mis kokulu nasi goreng ve taze misket limonu suyu tadın.',
    lat: -8.8141,
    lng: 115.1098,
    mapsQuery: 'Suka Espresso Uluwatu, Jl. Labuansait, Pecatu, Bali, Indonesia',
    bestTime: '07:30 – 11:30 kahvaltı · 12:30 – 14:30 warung öğle yemeği',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Küçük aile warungları nakit (IDR) tercih ederken nitelikli kahvecilerde kart ve QRIS geçerlidir.',
    localPhrase: {
      indonesian: 'Satu es kopi susu dan nasi campur tidak pedas.',
      meaning: 'Bir buzlu sütlü kahve ve acısız nasi campur lütfen.',
    },
    topographicTone: 'amber',
    elevationMeters: 52,
  },

  // =========================================================================
  // 02. UBUD VE MERKEZ YAYLALAR (9 NOKTA)
  // =========================================================================
  {
    id: 'tegallalang-rice-terraces',
    name: 'Tegallalang Pirinç Terasları',
    indonesianName: 'Terasering Sawah Tegallalang',
    region: 'Ubud',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Bin yıllık Subak ortak sulama mirasıyla şekillenen ikonik zümrüt yeşili vadi pirinç terasları.',
    description:
      'Ubud’un kuzeyindeki yamaçlara oyulmuş Tegallalang, Bali’nin UNESCO tescilli Subak tarım geleneğini sergiler. Hindistan cevizi palmiyeleri arasından sabah sisinin yükseldiği erken saatlerde alt setlerde yürümek büyüleyicidir.',
    lat: -8.4312,
    lng: 115.2793,
    mapsQuery: 'Tegallalang Rice Terrace, Gianyar, Bali, Indonesia',
    bestTime: '06:30 – 09:00',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Çiftçi patikalarındaki küçük geçiş bağışları için yanınızda 10–20 bin IDR banknot bulundurun ve ekili alanlara basmayın.',
    localPhrase: {
      indonesian: 'Permisi, boleh saya lewat jalur ini?',
      meaning: 'Affedersiniz, bu patikadan geçebilir miyim?',
    },
    imageUrl: '/src/assets/images/bali_hero_terraces_1797463899540.jpg',
    elevationMeters: 620,
  },
  {
    id: 'tirta-empul',
    name: 'Tirta Empul Kutsal Su Tapınağı',
    indonesianName: 'Pura Tirta Empul, Tampaksiring',
    region: 'Ubud',
    category: 'Temples',
    shortDescription:
      'MS 926’dan kalma doğal dağ pınarı etrafına kurulmuş, yosunlu taş oluklarıyla ünlü melukat arınma tapınağı.',
    description:
      'Berrak doğal kaynak suyunun kaynadığı havuz etrafında yükselen Tirta Empul, Bali’nin en kutsal ibadet alanlarından biridir. Ziyaretçiler saygılı biçimde gözlem yapabilir veya soldan sağa ilerleyen melukat su arınma ritüeline katılabilir.',
    lat: -8.4157,
    lng: 115.3153,
    mapsQuery: 'Pura Tirta Empul, Tampaksiring, Gianyar, Bali, Indonesia',
    bestTime: '07:30 – 09:30',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Arınma havuzuna girmeden önce içeriden yeşil su sarongu kiralayın; dua edenlerin yakınında sesinizi alçak tutun.',
    localPhrase: {
      indonesian: 'Di mana saya bisa menyewa kain sarung untuk melukat?',
      meaning: 'Su arınma ritüeli için sarongu nereden kiralayabilirim?',
    },
    imageUrl: '/src/assets/images/spot_tirta_empul_1797463903468.jpg',
    elevationMeters: 540,
  },
  {
    id: 'leke-leke-waterfall',
    name: 'Leke Leke Orman Kanyonu Şelalesi',
    indonesianName: 'Air Terjun Leke-Leke, Mekarsari',
    region: 'Ubud',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Bambu köprülerden geçilerek ulaşılan, eğrelti otlarıyla kaplı sakin kanyon içine dökülen ince şelale.',
    description:
      'Ubud’un kuzeyindeki yemyeşil bir dağ vadisine gizlenen Leke Leke, tur otobüsü kalabalığından uzakta bambu köprüler ve yabani zencefil bitkileri arasından 15 dakikalık huzurlu bir yürüyüşle serin zümrüt havuza açılır.',
    lat: -8.3627,
    lng: 115.1749,
    mapsQuery: 'Leke-Leke Waterfall, Mekarsari, Baturiti, Bali, Indonesia',
    bestTime: '07:30 – 10:00',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Tropikal yağmurlardan sonra patika taşları kayganlaşır; tabanı iyi tutan sandalet veya deniz ayakkabısı giyin.',
    localPhrase: {
      indonesian: 'Berapa menit jalan kaki ke air terjun?',
      meaning: 'Şelaleye yürüyüş kaç dakika sürüyor?',
    },
    topographicTone: 'jade',
    elevationMeters: 780,
  },
  {
    id: 'tukad-cepung-waterfall',
    name: 'Tukad Cepung Mağara Şelalesi',
    indonesianName: 'Air Terjun Tukad Cepung, Bangli',
    region: 'Ubud',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Sabah güneş ışınlarının parlayan hüzmeler halinde süzüldüğü dairesel kumtaşı mağara içindeki gizli şelale.',
    description:
      'Yosunlu dar bir dere kanyonundan bilek boyu suda yürüyerek katedrali andıran taş mağaraya girin. Açık sabahlarda 09:30–11:30 arasında orman örtüsünden sızan güneş ışınları şelale buharını altın renge boyar.',
    lat: -8.4408,
    lng: 115.3867,
    mapsQuery: 'Tukad Cepung Waterfall, Tembuku, Bangli, Bali, Indonesia',
    bestTime: '09:00 – 11:30 (güneş hüzmesi saati)',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Kanyon taşları üzerinde diz altına kadar suya gireceksiniz; telefonunuz için su geçirmez kılıf bulundurun.',
    localPhrase: {
      indonesian: 'Apakah air sungai cukup tenang hari ini?',
      meaning: 'Dere suyu bugün yeterince sakin mi?',
    },
    topographicTone: 'mist',
    elevationMeters: 460,
  },
  {
    id: 'taman-beji-griya',
    name: 'Taman Beji Griya Kutsal Şelalesi',
    indonesianName: 'Air Terjun Taman Beji Griya, Punggul',
    region: 'Ubud',
    category: 'Temples',
    shortDescription:
      'Oyulmuş kaya mağaraları arasında otantik Bali Melukat arınma törenlerine adanmış gizli tapınak şelalesi.',
    description:
      'Ticari su parklarından çok daha sakin olan bu kutsal tapınak kompleksi, yerel rehberler eşliğinde yosunlu mağaralar ve ikiz kanyon şelaleleri altında geleneksel Bali arınma ritüelini deneyimleme fırsatı verir.',
    lat: -8.5236,
    lng: 115.2073,
    mapsQuery: 'Taman Beji Griya Waterfall, Punggul, Abiansemal, Bali, Indonesia',
    bestTime: '08:00 – 11:00',
    durationHours: 2.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Tapınak sarongu altına sade mayo giyilmesi gerekir; adak sepetleri (canang sari) ve sarong girişte sağlanır.',
    localPhrase: {
      indonesian: 'Terima kasih banyak atas bimbingannya.',
      meaning: 'Rehberliğiniz için çok teşekkür ederim.',
    },
    topographicTone: 'jade',
    elevationMeters: 210,
  },
  {
    id: 'pura-gunung-lebah',
    name: 'Pura Gunung Lebah ve Campuhan Sırt Yürüyüşü',
    indonesianName: 'Pura Gunung Lebah & Bukit Campuhan',
    region: 'Ubud',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'İki nehrin birleştiği 8. yüzyıl tapınağından başlayıp Ubud’un iki kilometrelik huzurlu yeşil sırtına uzanan yürüyüş yolu.',
    description:
      'İki kutsal nehrin kavşağındaki yosunlu Pura Gunung Lebah avlusundan başlayıp dalgalanan alang-alang otları arasında taş döşeli Campuhan Sırtı boyunca Bangkiang Sidem’deki sanatçı atölyelerine yürüyün.',
    lat: -8.5037,
    lng: 115.2548,
    mapsQuery: 'Campuhan Ridge Walk, Ubud, Gianyar, Bali, Indonesia',
    bestTime: '06:00 – 08:00 veya 16:45 – 18:15',
    durationHours: 1.5,
    priceTier: 'Free',
    etiquetteTip:
      'Tepe yolu güneşlidir ve gölge azdır; sabah erken yürüyüp sırt kafelerinden birinde soğuk taze hindistan cevizi için.',
    localPhrase: {
      indonesian: 'Boleh pesan kelapa muda dingin satu?',
      meaning: 'Bir adet soğuk taze hindistan cevizi alabilir miyim?',
    },
    topographicTone: 'mist',
    elevationMeters: 240,
  },
  {
    id: 'sacred-monkey-forest',
    name: 'Kutsal Maymun Ormanı Koruma Alanı',
    indonesianName: 'Mandala Suci Wenara Wana, Ubud',
    region: 'Ubud',
    category: 'Temples',
    shortDescription:
      '14. yüzyıldan kalma yosunlu taş köprüler, dev banyan kökleri ve uzun kuyruklu makaklara ev sahipliği yapan kutsal orman.',
    description:
      'İnsan, doğa ve ruh arasındaki uyumu anlatan Bali Tri Hita Karana felsefesine dayanan Wenara Wana; dev banyan gölgeleri, kutsal tapınaklar ve serin vadi yürüyüş yollarıyla Ubud’un ortasında büyülü bir sığınaktır.',
    lat: -8.5194,
    lng: 115.2606,
    mapsQuery: 'Sacred Monkey Forest Sanctuary, Ubud, Bali, Indonesia',
    bestTime: '08:30 – 10:30',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Atıştırmalık ve plastik poşet getirmeyin, çanta fermuarlarını kapalı tutun ve maymunlarla göz teması kurup dokunmayın.',
    localPhrase: {
      indonesian: 'Di mana arah pintu keluar utama?',
      meaning: 'Ana çıkış ne tarafta?',
    },
    topographicTone: 'jade',
    elevationMeters: 215,
  },
  {
    id: 'sari-organik-ubud',
    name: 'Sari Organik ve Subak Joglo Kafeleri',
    indonesianName: 'Warung Bodag Maliah, Subak Sok Wayah',
    region: 'Ubud',
    category: 'Warungs & Cafes',
    shortDescription:
      'Ubud’un yukarısında yalnızca pirinç tarlası sulama patikalarından yürüyerek ulaşılan ahşap joglo çiftlik mutfağı.',
    description:
      'Ubud merkezinin motosiklet uğultusundan uzaklaşıp ördek göletleri, pirinç tarlaları ve küçük resim atölyeleri arasından 20 dakikalık keyifli bir yürüyüşle tarladan sofraya salatalar ve kavrulmuş Bali kahvesine ulaşın.',
    lat: -8.4979,
    lng: 115.2591,
    mapsQuery: 'Sari Organik, Subak Sok Wayah, Ubud, Bali, Indonesia',
    bestTime: '08:30 – 11:30 veya 15:30 – 17:30',
    durationHours: 2,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Patika sadece yaya ve dar motosiklet geçişine uygundur; Jalan Raya Ubud’dan yürüyerek girip geçen çiftçilere yol verin.',
    localPhrase: {
      indonesian: 'Makanannya segar sekali, terima kasih.',
      meaning: 'Yemekler çok taze, teşekkür ederim.',
    },
    topographicTone: 'amber',
    elevationMeters: 265,
  },
  {
    id: 'kajeng-rice-field-market',
    name: 'Kajeng Pirinç Tarlası Yürüyüşü ve Penestanan',
    indonesianName: 'Jalan Kajeng & Desa Penestanan, Ubud',
    region: 'Ubud',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Aile ahşap oymacıları, organik tezgâhlar ve kuşaklardır süren Bali warunglarıyla dolu sakin arka sokak patikası.',
    description:
      'Kalabalık hediyelik eşya çarşısı yerine Jalan Kajeng’den kuzeye doğru yürüyüp aile evlerinin önünde el oyması eserler sunan yerel sanatçıları gezin; ardından komşu Penestanan köyünde sate lilit ve nasi campur tadın.',
    lat: -8.5021,
    lng: 115.2614,
    mapsQuery: 'Kajeng Rice Field Walk, Ubud, Gianyar, Bali, Indonesia',
    bestTime: '07:30 – 11:00',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Bağımsız köy zanaatkârları ve mahalle warunglarından alışveriş için yanınızda küçük banknotlar bulundurun.',
    localPhrase: {
      indonesian: 'Apakah ini buatan tangan sendiri?',
      meaning: 'Bu tamamen kendi el emeğiniz mi?',
    },
    topographicTone: 'jade',
    elevationMeters: 235,
  },

  // =========================================================================
  // 03. CANGGU, PERERENAN VE BATI KIYISI (5 NOKTA)
  // =========================================================================
  {
    id: 'tanah-lot-temple',
    name: 'Tanah Lot Volkanik Deniz Tapınağı',
    indonesianName: 'Pura Tanah Lot, Tabanan',
    region: 'Canggu',
    category: 'Temples',
    shortDescription:
      'Yüksek gelgitte dalgalarla çevrelenen, alçak gelgitte yürüyerek ulaşılabilen koyu volkanik kaya üzerindeki ikonik deniz tapınağı.',
    description:
      'Canggu’nun 25 dakika kuzeybatısında, kıyı pirinç tarlalarının ötesindeki bazalt adacık üzerinde yükselen Tanah Lot, Bali deniz tanrılarına adanmıştır. Alçak gelgitte siyah kumdan yürüyüp kaya dibindeki kutsal tatlı su pınarını görebilirsiniz.',
    lat: -8.6212,
    lng: 115.0868,
    mapsQuery: 'Tanah Lot Temple, Beraban, Tabanan, Bali, Indonesia',
    bestTime: '16:45 – 18:45 gün batımı',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Üst tapınak basamaklarına yalnızca ibadet edenler çıkabilir; kaya tabanına yürümek için gelgit saatlerini kontrol edin.',
    localPhrase: {
      indonesian: 'Jam berapa matahari terbenam hari ini?',
      meaning: 'Bugün güneş saat kaçta batıyor?',
    },
    imageUrl: '/src/assets/images/spot_tanah_lot_1797463900983.jpg',
    elevationMeters: 12,
  },
  {
    id: 'batu-bolong-canggu',
    name: 'Batu Bolong ve Echo Beach Sörf Hattı',
    indonesianName: 'Pantai Batu Bolong & Pantai Echo, Canggu',
    region: 'Canggu',
    category: 'Beaches & Surf',
    shortDescription:
      'Yumuşak longboard dalgalarını sahil kenarı közlenmiş mısır tezgâhları ve kızıl gün batımlarıyla buluşturan siyah kumlu kıyı.',
    description:
      'Canggu’nun kıyı hattı, Batu Bolong’daki başlangıç dostu Old Man’s dalgalarını kuzeydeki daha güçlü Echo Beach resif kırılmalarıyla birleştirir. Sabah sörf dersleri ve akşamüstü okyanus manzarası için vazgeçilmezdir.',
    lat: -8.6594,
    lng: 115.1301,
    mapsQuery: 'Pantai Batu Bolong, Canggu, Badung, Bali, Indonesia',
    bestTime: '06:30 – 09:30 sörf · 17:15 – 18:45 gün batımı',
    durationHours: 3,
    priceTier: 'Free',
    etiquetteTip:
      'Öğleden sonra Jalan Pantai Batu Bolong trafiği çok sıkışır; Batu Bolong ile Echo Beach arasını sahilden yürüyün.',
    localPhrase: {
      indonesian: 'Berapa sewa papan longboard untuk dua jam?',
      meaning: 'İki saatlik longboard kirası ne kadar?',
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
      'Turistik fiyatlardan uzak, bol porsiyonlu ve gerçek ev yapımı Nasi Campur sunan sevilen mahalle mutfağı.',
    description:
      'Canggu–Pererenan sınırının sakin tarafında yer alan Warung Mendez; taze tempeh orek, baharatlı didiklenmiş tavuk, sebzeli lawar ve çıtır sambalıyla hem yerlilerin hem uzun süreli gezginlerin gözdesidir.',
    lat: -8.6418,
    lng: 115.1255,
    mapsQuery: 'Warung Mendez, Pererenan, Mengwi, Badung, Bali, Indonesia',
    bestTime: '11:30 – 14:30 (en taze vitrin saati)',
    durationHours: 1,
    priceTier: 'Budget',
    etiquetteTip:
      'Cam tezgâhın arkasından istediğiniz yemekleri işaret ederek seçin; tüm çeşitler tam öğle saatinde en tazedir.',
    localPhrase: {
      indonesian: 'Saya mau nasi campur dengan tempe dan ayam suwir.',
      meaning: 'Tempeh ve didiklenmiş tavuklu nasi campur istiyorum.',
    },
    topographicTone: 'amber',
    elevationMeters: 18,
  },
  {
    id: 'love-anchor-canggu',
    name: 'Love Anchor Bambu Pazarı',
    indonesianName: 'Pasar Kreatif Love Anchor, Batu Bolong',
    region: 'Canggu',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Bağımsız Bali takı tasarımcıları, keten giyim, deri işçiliği ve seramikleri buluşturan görkemli açık hava bambu çarşısı.',
    description:
      'Batu Bolong’un kalbinde örgü bambu mimarisiyle dikkat çeken bu yaratıcı pazar, hava karardığında sıcak ışıklarla parlar ve onlarca yerel zanaatkârı tek çatı altında toplar.',
    lat: -8.6542,
    lng: 115.1342,
    mapsQuery: 'Love Anchor Canggu, Jl. Pantai Batu Bolong No.56, Bali, Indonesia',
    bestTime: '16:00 – 21:00 (özellikle hafta sonu pazarları)',
    durationHours: 1.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Bağımsız tezgâhlarda kibar pazarlık normaldir; her zaman güler yüzlü ve saygılı bir üslup kullanın.',
    localPhrase: {
      indonesian: 'Boleh kurang sedikit kalau saya beli dua?',
      meaning: 'İki tane alırsam biraz indirim yapabilir misiniz?',
    },
    topographicTone: 'amber',
    elevationMeters: 10,
  },
  {
    id: 'biliq-munggu-canggu',
    name: 'Biliq Bahçe Kafe ve Munggu Sabah Pazarı',
    indonesianName: 'Biliq Canggu & Pasar Pagi Munggu',
    region: 'Canggu',
    category: 'Warungs & Cafes',
    shortDescription:
      'Turistik olmayan otantik Bali sabah pazarı atmosferi ile sakin tropikal bahçe çalışma kafesinin harika ikilisi.',
    description:
      'Güne Pererenan’ın batısındaki geleneksel Munggu sabah pazarında taze rambutan ve pandanlı jajan pasar tatlılarıyla başlayın; ardından Biliq’in havuz başındaki huzurlu bahçesinde nitelikli kahve eşliğinde dinlenin.',
    lat: -8.6347,
    lng: 115.1181,
    mapsQuery: 'Pasar Munggu, Mengwi, Badung, Bali, Indonesia',
    bestTime: '06:00 – 08:00 pazar · 09:00 – 13:00 kafe',
    durationHours: 2.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Geleneksel sabah pazarları 08:30’da hızla toplanır; yanınızda 5 bin ve 10 bin IDR’lik küçük banknotlar taşıyın.',
    localPhrase: {
      indonesian: 'Jajan pasar ini rasanya manis atau gurih?',
      meaning: 'Bu geleneksel pazar atıştırmalığı tatlı mı tuzlu mu?',
    },
    topographicTone: 'jade',
    elevationMeters: 15,
  },

  // =========================================================================
  // 04. SEMINYAK VE PETITENGET (4 NOKTA)
  // =========================================================================
  {
    id: 'seminyak-beach-desa',
    name: 'Desa Potato Head ve Seminyak Plajı',
    indonesianName: 'Desa Potato Head, Pantai Petitenget',
    region: 'Seminyak',
    category: 'Beach Clubs',
    shortDescription:
      'Geri dönüştürülmüş tuğla ve ahşap panjur cepheli sıfır atık kültür köyü ile Seminyak’ın geniş gün batımı kumsalı.',
    description:
      'Sıradan bir plaj kulübünden fazlası olan Desa Potato Head; el yapımı tuğla mimarisi, Kaum’da otantik Endonezya mutfağı, plak dinleme barları ve okyanusa bakan amfitiyatrosunu Seminyak ufkuyla buluşturur.',
    lat: -8.6797,
    lng: 115.1502,
    mapsQuery: 'Desa Potato Head, Jl. Petitenget No.51B, Seminyak, Bali, Indonesia',
    bestTime: '15:30 – 21:00',
    durationHours: 3,
    priceTier: 'Upscale',
    etiquetteTip:
      'Gün batımı şezlongu veya Kaum akşam yemeği için 1–2 gün önceden rezervasyon yapın; avlu alanı yürüyerek gelenlere açıktır.',
    localPhrase: {
      indonesian: 'Apakah ada meja kosong untuk makan malam?',
      meaning: 'Akşam yemeği için boş masanız var mı?',
    },
    topographicTone: 'amber',
    elevationMeters: 5,
  },
  {
    id: 'petitenget-temple',
    name: 'Pura Petitenget Deniz Tapınağı',
    indonesianName: 'Pura Masceti Petitenget, Seminyak',
    region: 'Seminyak',
    category: 'Temples',
    shortDescription:
      'Modern sahil mekânlarının ortasında dinginlikle duran asırlık kırmızı tuğla Bali kıyı tapınağı.',
    description:
      '16. yüzyılda kıyı şeridini korumak için saygıdeğer rahip Dang Hyang Nirartha tarafından kurulan Pura Petitenget, Seminyak’ı canlı manevi mirasa bağlar. Özellikle renkli Odalan törenleri ve akşam adakları sırasında etkileyicidir.',
    lat: -8.6799,
    lng: 115.1492,
    mapsQuery: 'Pura Petitenget, Kerobokan Kelod, Kuta Utara, Bali, Indonesia',
    bestTime: '08:00 – 10:30 veya 16:30 – 18:00',
    durationHours: 1,
    priceTier: 'Budget',
    etiquetteTip:
      'Sarong giyin ve omuzlarınızı örtün (girişte temin edilebilir). Yerel dini törenler sırasında saygılı mesafe koruyun.',
    localPhrase: {
      indonesian: 'Apakah hari ini ada upacara di pura?',
      meaning: 'Bugün tapınakta bir tören var mı?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 6,
  },
  {
    id: 'warung-local-seminyak',
    name: 'Warung Local Bali Warteg Mutfağı',
    indonesianName: 'Warung Local, Seminyak',
    region: 'Seminyak',
    category: 'Warungs & Cafes',
    shortDescription:
      'Klasik Endonezya vitrin usulü warteg deneyiminin tertemiz ve modern yorumu: dana rendang, ayam sisit ve taze sambal.',
    description:
      'Pahalı sahil restoranlarına harika bir yerel alternatif sunan Warung Local’da ağır ateşte pişmiş rendang, sarı pilav, çıtır tempeh ve ev yapımı sambal matah ile kendi tabağınızı uygun fiyata hazırlatabilirsiniz.',
    lat: -8.6854,
    lng: 115.1614,
    mapsQuery: 'Warung Local, Seminyak, Bali, Indonesia',
    bestTime: '12:00 – 14:30 veya 18:00 – 20:30',
    durationHours: 1,
    priceTier: 'Budget',
    etiquetteTip:
      'Acı düzeyini kendiniz ayarlamak isterseniz acı sosu ayrı isteyin ("sambal dipisah").',
    localPhrase: {
      indonesian: 'Tolong sambalnya dipisah, ya.',
      meaning: 'Lütfen acı sambal sosunu ayrı koyar mısınız?',
    },
    topographicTone: 'amber',
    elevationMeters: 9,
  },
  {
    id: 'kayu-aya-garden-lanes',
    name: 'Kayu Aya Ara Sokakları ve Bahçe Kafeler',
    indonesianName: 'Gang Jalan Kayu Aya (Oberoi), Seminyak',
    region: 'Seminyak',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Ana caddeden ayrılan gölgeli ara sokaklara gizlenmiş tropikal kahve kavurucuları, tasarım butikleri ve kitapçılar.',
    description:
      'Hareketli Jalan Kayu Aya’dan yeşil bahçeli ara geçitlere saparak bağımsız Endonezyalı tekstil tasarımcılarını, soğuk demleme kahve barlarını ve öğle sıcağından kaçabileceğiniz sakin avluları keşfedin.',
    lat: -8.6845,
    lng: 115.1563,
    mapsQuery: 'Jalan Kayu Aya, Seminyak, Kuta, Bali, Indonesia',
    bestTime: '09:30 – 13:00',
    durationHours: 2,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Yürüyerek gezmek en iyisidir; sokaklar dardır ve park stresi olmadan keşfetmek çok keyiflidir.',
    localPhrase: {
      indonesian: 'Kopi lokal Bali apa yang paling direkomendasikan?',
      meaning: 'En çok hangi yerel Bali kahvesini önerirsiniz?',
    },
    topographicTone: 'jade',
    elevationMeters: 8,
  },

  // =========================================================================
  // 05. NUSA PENIDA (4 NOKTA)
  // =========================================================================
  {
    id: 'kelingking-beach',
    name: 'Kelingking Plajı Burnu',
    indonesianName: 'Pantai Kelingking, Nusa Penida',
    region: 'Nusa Penida',
    category: 'Beaches & Surf',
    shortDescription:
      'Elektrik turkuaz sulara ve beyaz kumsala dik olarak inen, T-Rex siluetiyle dünyaca ünlü kireçtaşı burnu.',
    description:
      'Nusa Penida’nın simgesi olan bu yemyeşil kıyı burnu derin safir dalgaların içine uzanır. Üst sırttan manta vatozlarını gözlemleyebilir veya bambu korkuluklu dik patikadan aşağıdaki koya inebilirsiniz.',
    lat: -8.7511,
    lng: 115.4737,
    mapsQuery: 'Kelingking Beach, Bunga Mekar, Nusa Penida, Bali, Indonesia',
    bestTime: '07:30 – 10:30 (günübirlik tekne kalabalığından önce)',
    durationHours: 3,
    priceTier: 'Budget',
    etiquetteTip:
      'Aşağı inecekseniz kapalı ve kaymaz ayakkabı giyin (iniş-çıkış yaklaşık 45’er dk). Güçlü akıntılar nedeniyle yüzmek tehlikelidir.',
    localPhrase: {
      indonesian: 'Berapa lama perjalanan kembali ke pelabuhan?',
      meaning: 'Tekne limanına dönüş yolculuğu ne kadar sürer?',
    },
    imageUrl: '/src/assets/images/spot_kelingking_penida_1797463901687.jpg',
    elevationMeters: 185,
  },
  {
    id: 'diamond-beach-penida',
    name: 'Diamond Plajı ve Atuh Falez Merdiveni',
    indonesianName: 'Pantai Diamond & Pantai Atuh, Nusa Penida',
    region: 'Nusa Penida',
    category: 'Beaches & Surf',
    shortDescription:
      'Doğu Penida’nın dik beyaz kayalarına elle oyulmuş merdivenle inilen elmas şekilli deniz kayalıkları ve pudra kum.',
    description:
      'Nusa Penida’nın vahşi doğu kıyısında kayaya oyulu ikonik merdivenden bembeyaz kumsala inin; hemen yan sırtta ise yüzmeye daha elverişli sakin Atuh Plajı bulunur.',
    lat: -8.7764,
    lng: 115.6209,
    mapsQuery: 'Diamond Beach, Pejukutan, Nusa Penida, Bali, Indonesia',
    bestTime: '07:00 – 10:30 (sabah güneşi koyu aydınlatır)',
    durationHours: 3,
    priceTier: 'Budget',
    etiquetteTip:
      'Alt basamaklarda güvenlik halatı kullanılır; acele etmeyin ve ellerinizi serbest tutmak için sırt çantası tercih edin.',
    localPhrase: {
      indonesian: 'Apakah tangga ke bawah dibuka hari ini?',
      meaning: 'Aşağı plaja inen merdivenler bugün açık mı?',
    },
    imageUrl: '/src/assets/images/spot_diamond_beach_1797499779636.jpg',
    elevationMeters: 140,
  },
  {
    id: 'broken-beach-billabong',
    name: 'Broken Beach Kemeri ve Angel’s Billabong',
    indonesianName: 'Pasih Uug & Angel’s Billabong, Nusa Penida',
    region: 'Nusa Penida',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Okyanusa açılan doğal taş kemerli dairesel falez koyu ve hemen yanında zümrüt renkli doğal kaya sonsuzluk havuzu.',
    description:
      'Turkuaz dalgaların dev kireçtaşı kemerden süzüldüğü Pasih Uug çevresinde tam tur yürüyün; beş dakika ilerideki Angel’s Billabong’da ise kristal gelgit havuzunun kaya dokusunu izleyin.',
    lat: -8.7332,
    lng: 115.4511,
    mapsQuery: 'Broken Beach Pasih Uug, Bunga Mekar, Nusa Penida, Bali, Indonesia',
    bestTime: 'Alçak gelgit · 08:00 – 11:00',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Orta ve yüksek gelgitte Angel’s Billabong kenarına kesinlikle yaklaşmayın; beklenmedik büyük okyanus dalgaları gelebilir.',
    localPhrase: {
      indonesian: 'Apakah ombak sedang besar sekarang?',
      meaning: 'Dalgalar şu an büyük mü?',
    },
    topographicTone: 'ocean',
    elevationMeters: 55,
  },
  {
    id: 'rumah-pohon-molenteng',
    name: 'Rumah Pohon ve Bin Ada Seyir Noktası',
    indonesianName: 'Rumah Pohon Molenteng & Raja Lima',
    region: 'Nusa Penida',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Sivri kıyı adacıkları, turkuaz koylar ve Doğu Penida gün doğumuna bakan falez tepesindeki ahşap ağaç ev.',
    description:
      'Diamond Plajı’na birkaç dakika mesafedeki Molenteng sırtına kurulmuş Bin Ada (Raja Lima) seyir noktası, erken gelen gezginlere okyanus sisi üstünde yükselen kaya adacıklarının panoramik manzarasını sunar.',
    lat: -8.7793,
    lng: 115.6197,
    mapsQuery: 'Rumah Pohon Treehouse, Pejukutan, Nusa Penida, Bali, Indonesia',
    bestTime: '06:00 – 08:30 gün doğumu',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Fotoğraf kuyruğuna kalmadan berrak sabah manzarasını görmek için erken gidin; yerel giriş ücreti için küçük nakit taşıyın.',
    localPhrase: {
      indonesian: 'Pemandangan dari sini luar biasa indah.',
      meaning: 'Buradan manzara olağanüstü güzel.',
    },
    topographicTone: 'highland',
    elevationMeters: 210,
  },

  // =========================================================================
  // 06. DOĞU BALİ: SİDEMEN VE AMED (5 NOKTA)
  // =========================================================================
  {
    id: 'sidemen-rice-valley',
    name: 'Sidemen Pirinç Vadisi ve Agung Yanardağı',
    indonesianName: 'Lembah Sawah Sidemen, Karangasem',
    region: 'East Bali',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Kutsal Agung Yanardağı siluetinin eteklerinde huzurla uzanan zümrüt pirinç vadileri ve geleneksel Bali köyleri.',
    description:
      'Bali’nin on yıllar önceki sakin ruhunu yaşatan Sidemen; katmanlı yeşil yamaçları, bambu asma köprüleri ve sabah sisinin ardından kehribar ışığıyla beliren Agung Yanardağı manzarasıyla büyüleyicidir.',
    lat: -8.4852,
    lng: 115.4451,
    mapsQuery: 'Sidemen Rice Terrace, Karangasem, Bali, Indonesia',
    bestTime: '06:00 – 09:00 veya 16:30 – 18:15',
    durationHours: 3,
    priceTier: 'Free',
    etiquetteTip:
      'Sulama patikaları, baharat bahçeleri ve nehir geçişlerini kapsayan 2 saatlik vadi yürüyüşü için yerel köy rehberi tutabilirsiniz.',
    localPhrase: {
      indonesian: 'Apakah Gunung Agung terlihat jelas pagi ini?',
      meaning: 'Agung Yanardağı bu sabah net görünüyor mu?',
    },
    imageUrl: '/src/assets/images/spot_sidemen_agung_1797499778031.jpg',
    elevationMeters: 420,
  },
  {
    id: 'usat-liberty-tulamben',
    name: 'USAT Liberty Batık Gemi Resifi',
    indonesianName: 'Bangkai Kapal USAT Liberty, Tulamben',
    region: 'East Bali',
    category: 'Beaches & Surf',
    shortDescription:
      'Sakin volkanik çakıl kıyıdan yalnızca 30 metre açıkta yatan, mercan ve resif balıklarıyla dolu 120 metrelik 2. Dünya Savaşı batığı.',
    description:
      'Tulamben’in siyah çakıllı sahilinden doğrudan yüzerek ulaşılabilen mercan kaplı gemi gövdesi 5 metre derinlikte başlar; hem şnorkelciler hem tüplü dalgıçlar için eşsiz bir su altı ekosistemidir.',
    lat: -8.2741,
    lng: 115.5931,
    mapsQuery: 'USAT Liberty Shipwreck, Tulamben, Karangasem, Bali, Indonesia',
    bestTime: '06:30 – 09:30 (cam gibi su ve sabah ışığı)',
    durationHours: 3,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Sıcak volkanik çakıl taşları için deniz ayakkabısı veya dalış patiği giyin ve mercanlara kesinlikle dokunmayın.',
    localPhrase: {
      indonesian: 'Di mana tempat sewa masker dan kaki katak?',
      meaning: 'Şnorkel maskesi ve palet nereden kiralayabilirim?',
    },
    topographicTone: 'ocean',
    elevationMeters: 2,
  },
  {
    id: 'jemeluk-bay-amed',
    name: 'Jemeluk Koyu Mercan Bahçesi ve Gün Batımı',
    indonesianName: 'Teluk Jemeluk, Amed',
    region: 'East Bali',
    category: 'Beaches & Surf',
    shortDescription:
      'Geleneksel jukung balıkçı tekneleri, kıyıdan girilebilen mercan resifleri ve Agung Yanardağı gün batımıyla sakin koy.',
    description:
      'Amed’in korunaklı siyah kumlu koyundan doğrudan yüzerek canlı sert mercan bahçelerini ve su altı tapınak heykellerini görün; ardından beş dakikalık çıkışla Jemeluk Seyir Noktası’ndan Agung üzerindeki kızıl gün batımını izleyin.',
    lat: -8.3356,
    lng: 115.6594,
    mapsQuery: 'Jemeluk Bay, Amed, Karangasem, Bali, Indonesia',
    bestTime: '08:00 – 11:00 şnorkel · 17:15 – 18:30 seyir noktası',
    durationHours: 3.5,
    priceTier: 'Free',
    etiquetteTip:
      'Amed’in sığ canlı mercan bahçelerini korumak için resif dostu mineral güneş kremi kullanın.',
    localPhrase: {
      indonesian: 'Boleh saya pesan ikan segar bakar hari ini?',
      meaning: 'Bugünün taze ızgara balığından sipariş verebilir miyim?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 15,
  },
  {
    id: 'tirta-gangga-water-palace',
    name: 'Tirta Gangga Kraliyet Su Sarayı',
    indonesianName: 'Taman Air Tirta Gangga, Karangasem',
    region: 'East Bali',
    category: 'Temples',
    shortDescription:
      'Oyma koruyucu heykeller, katmanlı taş çeşmeler ve koi balıklı basamak taşlarıyla ünlü Karangasem kraliyet su bahçeleri.',
    description:
      '1946’da kutsal dağ pınarları üzerine inşa edilen Tirta Gangga; parlayan altın koi balıkları üzerindeki sekizgen taş adımlar, nilüfer havuzları ve palmiye gölgeli serin kaynak havuzlarıyla huzurlu bir duraktır.',
    lat: -8.4123,
    lng: 115.5873,
    mapsQuery: 'Tirta Gangga Water Palace, Ababi, Karangasem, Bali, Indonesia',
    bestTime: '07:00 – 09:00',
    durationHours: 1.5,
    priceTier: 'Budget',
    etiquetteTip:
      'Öğle saatlerindeki Doğu Bali tur otobüsleri gelmeden dingin yansıma fotoğrafları için açılış saatine yakın gidin.',
    localPhrase: {
      indonesian: 'Apakah kolam renang mata air boleh dipakai?',
      meaning: 'Doğal kaynak suyu yüzme havuzu ziyaretçilere açık mı?',
    },
    topographicTone: 'jade',
    elevationMeters: 310,
  },
  {
    id: 'sidemen-endek-weaving',
    name: 'Sidemen Endek ve Songket Dokuma Köyleri',
    indonesianName: 'Sentra Tenun Ikat Endek Sidemen',
    region: 'East Bali',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'Asırlık Bali çift ikat Endek ve törenlik altın iplikli Songket kumaşlarını yaşatan aile dokuma atölyeleri.',
    description:
      'Sidemen’in sakin avlulu dokuma atölyelerinde usta zanaatkârların pamuk ve ipek iplikleri doğal kök boyalarla boyayıp ahşap el tezgâhlarında haftalar süren emekle dokuduğu geleneksel kumaşları yakından görün.',
    lat: -8.4776,
    lng: 115.4472,
    mapsQuery: 'Pelangi Traditional Weaving, Sidemen, Karangasem, Bali, Indonesia',
    bestTime: '09:00 – 15:00',
    durationHours: 1.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Dokumacıları yakından fotoğraflamadan önce nazikçe izin isteyin; doğrudan atölyeden alışveriş yerel zanaatı destekler.',
    localPhrase: {
      indonesian: 'Berapa lama waktu untuk menenun kain ini?',
      meaning: 'Bu kumaşı dokumak ne kadar zaman alıyor?',
    },
    topographicTone: 'amber',
    elevationMeters: 440,
  },

  // =========================================================================
  // 07. KUZEY BALİ VE KİNTAMANİ (5 NOKTA)
  // =========================================================================
  {
    id: 'sekumpul-waterfall',
    name: 'Sekumpul İkiz Kanyon Şelaleleri',
    indonesianName: 'Air Terjun Sekumpul, Buleleng',
    region: 'North & Kintamani',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Sisli kuzey vadisinde yosun ve eğrelti kaplı bazalt kayalardan dökülen 80 metrelik görkemli ikiz yağmur ormanı şelalesi.',
    description:
      'Bali’nin en heybetli şelale amfitiyatrosu olarak anılan Sekumpul, Buleleng’in yemyeşil tepelerinin derinliklerinde yer alır. Gölgeli orman merdivenlerinden inip sığ dağ deresini geçerek yedi şelalenin serin buharını hissedin.',
    lat: -8.1704,
    lng: 115.1869,
    mapsQuery: 'Sekumpul Waterfall, Sawan, Buleleng, Bali, Indonesia',
    bestTime: '08:00 – 11:30',
    durationHours: 3,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Lisanslı yerel rehber için yalnızca resmi köy bilet gişesinden kayıt yaptırın ve dere geçişi için su ayakkabısı giyin.',
    localPhrase: {
      indonesian: 'Apakah jalur turun ke air terjun licin hari ini?',
      meaning: 'Şelaleye inen patika bugün kaygan mı?',
    },
    imageUrl: '/src/assets/images/spot_sekumpul_waterfall_1797463903511.jpg',
    elevationMeters: 480,
  },
  {
    id: 'ulun-danu-beratan',
    name: 'Pura Ulun Danu Beratan Göl Tapınağı',
    indonesianName: 'Pura Ulun Danu Beratan, Bedugul',
    region: 'North & Kintamani',
    category: 'Temples',
    shortDescription:
      'Serin Beratan Krater Gölü sularında süzülüyormuş gibi görünen on bir katlı ikonik su tapınağı.',
    description:
      'Göllerin ve bereketli suların tanrıçası Dewi Danu’ya adanan bu 17. yüzyıl tapınağı, 1.239 metre yükseklikte Bedugul’un ferah dağ sisleri içinde yer alır. Yakındaki Bali Botanik Bahçesi ile harika bir gün oluşturur.',
    lat: -8.2752,
    lng: 115.1668,
    mapsQuery: 'Ulun Danu Beratan Temple, Bedugul, Tabanan, Bali, Indonesia',
    bestTime: '07:00 – 09:30 (cam gibi göl yansıması)',
    durationHours: 2,
    priceTier: 'Budget',
    etiquetteTip:
      'Dağ sisi ve kısa öğleden sonra yağmurları hızla gelir; yanınızda ince bir kazak ve küçük şemsiye bulundurun.',
    localPhrase: {
      indonesian: 'Udara pegunungan di sini sejuk sekali.',
      meaning: 'Buradaki dağ havası harika derecede serin.',
    },
    topographicTone: 'highland',
    elevationMeters: 1239,
  },
  {
    id: 'mount-batur-ridge',
    name: 'Batur Yanardağı Gün Doğumu Kalderası',
    indonesianName: 'Gunung Batur & Danau Batur, Kintamani',
    region: 'North & Kintamani',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Batur Gölü’ne ve kızıl Agung şafağına bakan 1.717 metrelik aktif volkanik zirve ve siyah lav kalderası.',
    description:
      'Yerel Kintamani rehberi eşliğinde kafa lambasıyla gün ağarmadan krater sırtına tırmanın ya da kaldera kenarındaki kafelerde sıcak Kintamani Arabica kahvesi yudumlayarak bulut denizini ve lav alanlarını izleyin.',
    lat: -8.2421,
    lng: 115.3752,
    mapsQuery: 'Mount Batur, Kintamani, Bangli, Bali, Indonesia',
    bestTime: '03:30 – 08:30 gün doğumu',
    durationHours: 4.5,
    priceTier: 'Mid-Range',
    etiquetteTip:
      'Şafak öncesi zirve sıcaklığı 13–15°C’ye düşer; rüzgârlık, kaymaz yürüyüş ayakkabısı ve kafa feneri alın.',
    localPhrase: {
      indonesian: 'Berapa lama lagi sampai ke puncak?',
      meaning: 'Zirveye ulaşmamıza ne kadar kaldı?',
    },
    topographicTone: 'volcanic',
    elevationMeters: 1717,
  },
  {
    id: 'munduk-melanting-waterfalls',
    name: 'Munduk ve Melanting Yayla Şelaleleri',
    indonesianName: 'Air Terjun Munduk & Melanting, Buleleng',
    region: 'North & Kintamani',
    category: 'Waterfalls & Nature',
    shortDescription:
      'Mis kokulu karanfil bahçeleri ve organik Arabica kahve çiftliklerinden geçen sakin bulut ormanı şelale parkuru.',
    description:
      'Kuzey Bali kıyılarının yükseklerinde uzanan Munduk şelale rotası; Red Coral, Melanting ve Labuhan Kebo şelalelerini sisli kuzey sırtlarına bakan aile kahve kavurma kulübeleri eşliğinde birbirine bağlar.',
    lat: -8.2602,
    lng: 115.0717,
    mapsQuery: 'Munduk Waterfall, Banjar, Buleleng, Bali, Indonesia',
    bestTime: '08:00 – 12:00',
    durationHours: 3,
    priceTier: 'Budget',
    etiquetteTip:
      'Yol üstündeki küçük bir warungda taze kavrulmuş Munduk Arabica kahvesi ve kızarmış muz (pisang goreng) mutlaka deneyin.',
    localPhrase: {
      indonesian: 'Boleh saya coba kopi Arabika lokal Munduk?',
      meaning: 'Yerel Munduk Arabica kahvesinden deneyebilir miyim?',
    },
    topographicTone: 'jade',
    elevationMeters: 860,
  },
  {
    id: 'twin-lakes-wanagiri',
    name: 'İkiz Göller Seyir Noktası (Buyan ve Tamblingan)',
    indonesianName: 'Pemandangan Danau Kembar Buyan & Tamblingan',
    region: 'North & Kintamani',
    category: 'Markets & Hidden Gems',
    shortDescription:
      'El değmemiş yağmur ormanıyla ayrılan iki volkanik krater gölüne tepeden bakan bulut ormanı sırtı.',
    description:
      'Bedugul ile Munduk arasındaki kıvrımlı dağ yolunda zümrüt Buyan Gölü ve kutsal Tamblingan Gölü’nü yan yana izleyin ya da Tamblingan kıyısına inip ahşap kanoları ve yosunlu göl tapınağını görün.',
    lat: -8.2485,
    lng: 115.1074,
    mapsQuery: 'Twin Lake Viewpoint Buyan Tamblingan, Wanagiri, Bali, Indonesia',
    bestTime: '07:00 – 10:00 (öğlen bulutları inmeden)',
    durationHours: 1.5,
    priceTier: 'Free',
    etiquetteTip:
      'Öğleden sonra sırt genellikle sisle kaplanır; iki krater gölünü de net görmek için sabah saatlerinde uğrayın.',
    localPhrase: {
      indonesian: 'Apakah kabut biasanya turun siang hari?',
      meaning: 'Sis genellikle öğleden sonra mı iner?',
    },
    topographicTone: 'highland',
    elevationMeters: 1290,
  },
  ...EXPANDED_BALI_SPOTS,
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
