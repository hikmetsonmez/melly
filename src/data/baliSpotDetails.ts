import type { BaliRegion, BaliSpot, SpotArchivalDetails } from '../types/bali';

export interface NearbySpotEntry {
  spot: BaliSpot;
  distanceKm: number;
}

export const ARCHIVAL_DETAILS_BY_ID: Record<string, SpotArchivalDetails> = {
  'uluwatu-temple': {
    history:
      'İlk temelleri 11. yüzyılda Cava’dan gelen bilge Mpu Kuturan tarafından atılan Pura Luhur Uluwatu, 16. yüzyılda büyük reformcu rahip Dang Hyang Nirartha’nın eklediği Padmasana sunağıyla bugünkü kutsal formuna kavuştu. Bali’nin ruhani yön eksenindeki altı ana koruyucu tapınaktan (Sad Kahyangan) güneybatı koruyucusudur.',
    eraOrBuilt: '11. yüzyıl (16. yüzyılda genişletildi)',
    physicalSummary:
      'Hint Okyanusu dalgalarının 70 metre yukarısındaki dik beyaz mercan-kireçtaşı burnunun tam ucuna oturur; iki yanda falez kenarı boyunca yürüyüş surları uzanır.',
    dimensionsOrScale: '70 m dikey falez yüksekliği · ~450 m kıyı sur yürüyüşü',
    architectureOrGeology:
      'Bukit Yarımadası’nın Miyosen denizel kireçtaşı (mercan taşı) bloklarıyla örülmüş benzersiz kanatlı Candi Bentar kapısı ve oymalı Ganesa koruyucu heykelleri.',
    accessDifficulty: 'Kolay',
    admissionFee: '50.000 IDR tapınak girişi · Kecak dansı ~150.000 IDR',
    openingHours: '07:00 – 19:00 (Kecak gösterisi 18:00)',
    dressCode: 'Sarong ve bel kuşağı zorunludur (girişte ücretsiz verilir)',
    highlights: [
      '70 metrelik okyanus falezinin ucundaki 11. yüzyıl koruyucu deniz tapınağı',
      'Gün batımında açık hava amfitiyatrosunda sahnelenen geleneksel Kecak ateş dansı',
      'Kuzey ve güney falez patikalarından kesintisiz Hint Okyanusu panoraması',
    ],
  },
  'tegallalang-rice-terraces': {
    history:
      'Kökeni 9. yüzyılda rahip Rsi Markandeya’ya dayandırılan geleneksel Subak kooperatif sulama sistemiyle şekillenmiş Tegallalang vadisi, Bali’nin UNESCO Dünya Mirası kapsamındaki tarımsal kültür peyzajının en ünlü örneklerindendir.',
    eraOrBuilt: '9. yüzyıl Subak su paylaşım mirası',
    physicalSummary:
      'Ubud kuzeyindeki dar nehir vadisinin her iki yamacına amfitiyatro biçiminde basamaklanan zümrüt yeşili pirinç tarlaları ve palmiye hatları.',
    dimensionsOrScale: '~600 m rakım · Çok katmanlı vadi terasları',
    architectureOrGeology:
      'Volkanik alüvyal toprak üzerine yerçekimi kanalları ve köy tapınakları (Pura Ulun Carik) koordinasyonuyla işleyen sürdürülebilir teras mühendisliği.',
    accessDifficulty: 'Orta',
    admissionFee: '25.000 – 50.000 IDR (yerel vadi patika bağışı)',
    openingHours: '06:30 – 18:00',
    dressCode: 'Kaymayan rahat ayakkabı, hafif giysi ve güneş koruması',
    highlights: [
      'Sabah 07:00–08:30 arasında palmiyeler arasından süzülen altın ışık hüzmeleri',
      'Bin yıllık Subak sulama kanallarının vadi tabanından yakından izlenmesi',
      'Teraslara bakan sakin kahve ve organik kahvaltı noktaları',
    ],
  },
  'tirta-empul': {
    history:
      'MS 962 yılında Warmadewa Hanedanı döneminde inşa edilen Pura Tirta Empul, kutsal Petanu kaynağının etrafında şekillenmiş ve bin yılı aşkın süredir Bali Hinduları tarafından Melukat arınma ritüeli için ziyaret edilmektedir.',
    eraOrBuilt: 'MS 962 (Warmadewa Hanedanı)',
    physicalSummary:
      'Doğal yeraltı kaynağının fışkırdığı berrak ana havuz, 30’a yakın oymalı taş çeşmenin sıralandığı iki kutsal arınma havuzu ve geleneksel Tri Mandala avluları.',
    dimensionsOrScale: '~540 m rakım · 3 kutsal avlu ve 2 ana arınma havuzu',
    architectureOrGeology:
      'Volkanik padas taşı kabartmalar, yosunlu su kanalları ve tapınak arkasındaki tepede yer alan eski Başkanlık Köşkü (Istana Tampaksiring).',
    accessDifficulty: 'Kolay',
    admissionFee: '50.000 – 75.000 IDR (Melukat sarong & dolap küçük ek ücret)',
    openingHours: '08:00 – 18:00',
    dressCode: 'Avlularda sarong zorunlu; arınma havuzuna girerken yeşil ritüel sarongu giyilir',
    highlights: [
      'Doğal kabarcıklı kutsal su kaynağının kristal berraklığındaki havuzu',
      'Geleneksel Melukat arınma sırasına saygıyla katılım veya gözlem',
      'Tampaksiring vadisinin mistik sabah serinliği ve tütsü atmosferi',
    ],
  },
  'tanah-lot-temple': {
    history:
      '16. yüzyılda Bali kıyılarını dolaşan bilge Dang Hyang Nirartha tarafından kutsal ilan edilen Pura Tanah Lot, deniz tanrısı Dewa Baruna’ya adanmış Bali’nin yedi efsanevi deniz tapınağının en ikonik olanıdır.',
    eraOrBuilt: '16. yüzyıl (Dang Hyang Nirartha dönemi)',
    physicalSummary:
      'Gelgit yükseldiğinde tamamen okyanus dalgalarıyla çevrelenerek adacığa dönüşen koyu volkanik kaya kütlesi üzerindeki çok katlı Meru çatılı kutsal yapı.',
    dimensionsOrScale: 'Kıyıdan ~60 m açıkta bazalt kaya adacığı',
    architectureOrGeology:
      'Okyanus erozyonuyla oyulmuş siyah volkanik bazalt kaya formasyonu ve tabanındaki tatlı su kutsal kaynağı (Tirta Pabersihan).',
    accessDifficulty: 'Kolay',
    admissionFee: '75.000 IDR yetişkin girişi',
    openingHours: '07:00 – 19:00',
    dressCode: 'Tapınak alanına saygılı giyim; kaya tabanında ıslanmaya uygun sandalet',
    highlights: [
      'Alçak gelgitte kaya tabanına yürüyerek tatlı su kutsamasına tanık olma',
      'Kuzeydeki Batu Bolong doğal kaya kemeri ve gün batımı silueti',
      'Okyanus dalgalarının bazalt kayalara çarptığı dramatik akşam ışığı',
    ],
  },
  'kelingking-beach': {
    history:
      'Nusa Penida’nın batı kıyısındaki bu ikonik karstik burun, doğal şekli nedeniyle dünya çapında “T-Rex Falezi” olarak anılır; yerel halk içinse kutsal Pura Paluang (Araba Tapınağı) komşuluğuyla manevi öneme sahiptir.',
    eraOrBuilt: 'Doğal karstik kireçtaşı oluşumu',
    physicalSummary:
      'Yaklaşık 185 metre yükseklikten turkuaz koya doğru uzanan keskin kireçtaşı sırtı ve bambu korkuluklu dik iniş patikası.',
    dimensionsOrScale: '~185 m dikey falez · 40–50 dk dik iniş patikası',
    architectureOrGeology:
      'Tersiyer dönemi mercan kireçtaşı falezleri, yoğun hint okyanusu kıyı akıntıları ve pudra beyazı kapalı kumsal.',
    accessDifficulty: 'Zorlu',
    admissionFee: '10.000 – 25.000 IDR bölge girişi & otopark',
    openingHours: 'Gün doğumu – gün batımı',
    dressCode: 'Koya inilecekse mutlaka kapalı/kaymayan spor ayakkabı; güçlü dalgalarda yüzülmez',
    highlights: [
      'Endonezya’nın en çarpıcı karstik falez ve turkuaz okyanus manzarası',
      'Sırt noktasından sabah saatlerinde okyanusta süzülen manta vatozlarını görme şansı',
      'Gün batımında batı ufkunun falez duvarlarını altın tonlara boyaması',
    ],
  },
  'diamond-beach-penida': {
    history:
      'Nusa Penida’nın doğu ucundaki el değmemiş bu koya, 2018’de yerel topluluk tarafından doğrudan beyaz kireçtaşı falezine oyulan basamaklarla güvenli erişim sağlanmıştır.',
    eraOrBuilt: 'Doğal kıyı oluşumu · Falez merdiveni 2018',
    physicalSummary:
      'Sivri elmas biçimli deniz kayaları, palmiye korusu ve dik kireçtaşı duvarına oyulmuş ikonik merdivenle ulaşılan beyaz kumlu koy.',
    dimensionsOrScale: '~130 m falez yüksekliği · ~15 dk kaya merdiveni inişi',
    architectureOrGeology:
      'Kireçtaşı deniz sütunları (sea stacks), berrak doğu boğazı suları ve falez kenarı el oyması basamaklar.',
    accessDifficulty: 'Orta',
    admissionFee: '35.000 IDR bölge ve merdiven giriş bileti',
    openingHours: '06:00 – 18:00',
    dressCode: 'Kaymayan sandalet veya ayakkabı; yüksek dalga saatlerinde kıyıdan uzaklaşmayın',
    highlights: [
      'Beyaz kireçtaşı duvarına oyulmuş panoramik falez merdiveni',
      'Gün doğumunda Atuh ve Diamond koylarının üst sırtından çift koy manzarası',
      'Palmiyeler altında gölgeli beyaz kum şeridi',
    ],
  },
  'besakih-temple': {
    history:
      'Bali’nin en büyük ve en kutsal tapınak kompleksi olan Pura Agung Besakih (“Ana Tapınak”), 3.031 metrelik kutsal Agung Yanardağı’nın güneybatı yamacında yer alır ve kökeni tarih öncesi megalitik sunaklara uzanır.',
    eraOrBuilt: '8.–10. yüzyıl (1963 patlamasından mucizevi biçimde korundu)',
    physicalSummary:
      'Yaklaşık 950 metre rakımda teraslar halinde yükselen 23 ayrı tapınak ve 80’den fazla kutsal yapıdan oluşan görkemli kompleks.',
    dimensionsOrScale: '950 m rakım · 23 tapınak · 6 kademeli dağ terası',
    architectureOrGeology:
      'Siyah volkanik bazalt taşından yükselen 11 katlı Meru kuleleri ve Agung zirvesine eksenlenen kutsal merdiven yolu.',
    accessDifficulty: 'Orta',
    admissionFee: '150.000 IDR (resmi giriş, shuttle ve yerel rehber dahil)',
    openingHours: '08:00 – 17:00',
    dressCode: 'Sarong, bel kuşağı ve kapalı omuzlar zorunludur',
    highlights: [
      'Açık sabahlarda 11 katlı Meru kulelerinin arkasında yükselen Agung Yanardağı',
      'Merkezdeki Pura Penataran Agung’un görkemli taş kapıları',
      'Doğu Bali’nin serin dağ havası ve kesintisiz vadi manzarası',
    ],
  },
  'sekumpul-waterfall': {
    history:
      'Kuzey Bali’nin Singaraja yaylalarında, yemyeşil kahve ve karanfil bahçelerinin derin vadisinde saklı Sekumpul, yan yana dökülen yedi ayrı dağ çağlayanıyla adanın en görkemli şelale sistemi kabul edilir.',
    eraOrBuilt: 'Doğal volkanik kanyon şelale sistemi',
    physicalSummary:
      'Yaklaşık 80 metre yükseklikten bazalt kayalıkların üzerinden sis bulutu oluşturarak dökülen ikiz ve çoklu yağmur ormanı şelaleleri.',
    dimensionsOrScale: '~80 m şelale yüksekliği · 350+ merdiven & dere geçişi',
    architectureOrGeology:
      'Yoğun eğrelti otlarıyla kaplı dik volkanik bazalt kanyon duvarları ve serin dağ kaynak akarsuları.',
    accessDifficulty: 'Zorlu',
    admissionFee: '125.000 – 250.000 IDR (resmi topluluk bileti & yerel rehber)',
    openingHours: '07:00 – 17:00',
    dressCode: 'Islanmaya uygun kaymayan yürüyüş sandaleti ve su geçirmez telefon kılıfı',
    highlights: [
      'Üst seyir terasından yağmur ormanı içine dökülen ikiz 80 metrelik çağlayanlar',
      'Taban havuzunda serin sis ve gökkuşağı ışıkları',
      'Yol üzerindeki yerel Bali kahve ve kakao bahçeleri',
    ],
  },
};

function getRegionHistoricalContext(region: BaliRegion): string {
  switch (region) {
    case 'Uluwatu':
      return 'Bukit Yarımadası, milyonlarca yıl önce okyanus tabanından yükselmiş antik mercan-kireçtaşı platosu üzerinde yer alır. 11. yüzyıldan bu yana deniz tapınaklarıyla korunan yarımada, 1970’lerde sörf öncülerinin keşfiyle dünya çapında bir kıyı kültürü merkezine dönüştü.';
    case 'Ubud':
      return 'Adını Balice şifa bitkileri anlamına gelen "ubad" kelimesinden alan Ubud, 8. yüzyıldan beri kutsal nehir kavşakları, kraliyet sanat himayesi ve UNESCO tescilli Subak tarım kültürüyle Bali’nin ruhani ve sanatsal kalbidir.';
    case 'Canggu':
      return 'Yakın zamana kadar geniş kıyı pirinç tarlaları ve sakin balıkçı köylerinden oluşan Canggu ve Pererenan hattı, volkanik siyah kumlu sörf dalgaları sayesinde geleneksel Bali köy yaşamıyla çağdaş tasarım kültürünü harmanlar.';
    case 'Seminyak':
      return '16. yüzyıl deniz tapınağı Pura Petitenget’in manevi gölgesinde gelişen Seminyak, 1990’lardan itibaren Endonezya’nın çağdaş mimari, tasarım ve yüksek gastronomi vitrini haline gelmiştir.';
    case 'Nusa Penida':
      return 'Badung Boğazı’nın ötesindeki Nusa Penida, Lembongan ve Ceningan adaları tarih boyunca Bali krallıklarının mistik koruma adaları olarak anılmıştır. Karstik kireçtaşı falezleri anakara Bali’den bambaşka, ham bir coğrafya sunar.';
    case 'East Bali':
      return 'Kutsal Agung Yanardağı’nın (3.031 m) eteklerinde şekillenen Karangasem ve Sidemen bölgesi, kadim Karangasem Krallığı’nın su saraylarını, Bali Aga köylerini ve siyah volkanik resif kıyılarını barındırır.';
    case 'North & Kintamani':
      return 'Eski Buleleng krallığı ile aktif Batur Kalderası’nı kapsayan Kuzey Bali, tarih boyunca adanın baharat ticareti kapısı olmuş; serin krater gölleri, kahve yaylaları ve görkemli yağmur ormanı şelaleleriyle özgün kalmıştır.';
    case 'Sanur & Nusa Dua':
      return '10. yüzyıl Blanjong Yazıtı’na ev sahipliği yapan Sanur, 1930’larda sanatçıların yerleşmesiyle Bali’nin ilk kültür kıyısı oldu; güneydeki Nusa Dua ise korunan mercan lagünleriyle sakin doğu kıyısını tamamlar.';
    case 'West Bali & Tabanan':
      return 'Bali’nin "pirinç ambarı" olarak bilinen Tabanan ve el değmemiş Batı Bali Milli Parkı; 9. yüzyıl Subak mirası Jatiluwih’ten Menjangan Adası’nın berrak mercan duvarlarına kadar adanın en bakir coğrafyasını korur.';
  }
}

function getCategoryFallbackSpecs(spot: BaliSpot): Omit<SpotArchivalDetails, 'history'> {
  const elevText =
    spot.elevationMeters !== undefined
      ? `Deniz seviyesinden ${spot.elevationMeters} m rakım`
      : 'Tropikal ada topoğrafyası';
  const durationText = `Ortalama ${spot.durationHours} saat keşif süresi`;
  const admissionFee = spot.priceTier
    ? {
        Free: 'Ücretsiz giriş (otopark 5.000–10.000 IDR olabilir)',
        Budget: 'Yaklaşık 20.000 – 75.000 IDR',
        'Mid-Range': 'Yaklaşık 100.000 – 300.000 IDR',
        Upscale: 'Yaklaşık 350.000 – 900.000 IDR / minimum harcama',
      }[spot.priceTier]
    : 'Yerel giriş veya tüketim bazlı';

  return {
    Temples: {
      eraOrBuilt: 'Geleneksel Bali Hindu mirası (Pura)',
      physicalSummary: `${elevText}; Tri Mandala adı verilen üç kademeli kutsal avlu düzeniyle (dış, orta ve iç sunak avlusu) yapılandırılmıştır.`,
      dimensionsOrScale: `${elevText} · ${durationText}`,
      architectureOrGeology:
        'Volkanik padas taşı, kırmızı tuğla kabartmalar, Candi Bentar bölünmüş kapısı ve geleneksel Bali tapınak ekseni.',
      accessDifficulty: 'Kolay' as const,
      admissionFee,
      openingHours: '07:00 – 18:00 (tören günlerinde esnek)',
      dressCode: 'Sarong, bel kuşağı (selendang) ve omuzları örten giysi zorunludur',
      highlights: [
        spot.shortDescription,
        `İdeal ziyaret penceresi: ${spot.bestTime}`,
        spot.etiquetteTip,
      ],
    },
    'Beaches & Surf': {
      eraOrBuilt: 'Doğal Hint Okyanusu / Bali Denizi kıyı oluşumu',
      physicalSummary: `${elevText}; gelgit döngüsüne göre genişliği değişen sahil şeridi, açık resif yapısı ve kıyı meltemi karakteriyle şekillenir.`,
      dimensionsOrScale: `${elevText} · ${durationText}`,
      architectureOrGeology:
        'Kıyı bölgesine bağlı olarak denizel beyaz mercan kumu veya volkanik siyah mineral kum ve kıyı resif tabanı.',
      accessDifficulty: ((spot.elevationMeters ?? 0) > 60
        ? 'Orta'
        : 'Kolay') as SpotArchivalDetails['accessDifficulty'],
      admissionFee,
      openingHours: 'Gün doğumu – gün batımı (24 saat erişilebilir)',
      dressCode: 'Plaj kıyafeti, UV koruması ve kayalık girişlerde deniz patiği',
      highlights: [
        spot.shortDescription,
        `En iyi gelgit ve ışık saati: ${spot.bestTime}`,
        spot.etiquetteTip,
      ],
    },
    'Beach Clubs': {
      eraOrBuilt: 'Çağdaş Bali sahil mimarisi',
      physicalSummary: `${elevText}; okyanus ufkuna açılan açık hava havuz terasları, doğal ahşap/bambu gölgelikler ve akustik ses düzeni sunar.`,
      dimensionsOrScale: `${elevText} · ${durationText}`,
      architectureOrGeology:
        'Yerel kireçtaşı, tik ağacı, bambu dokuma veya geri dönüştürülmüş yapı malzemeleriyle tropikal açık hava tasarımı.',
      accessDifficulty: 'Kolay' as const,
      admissionFee,
      openingHours: '10:00 – 22:00',
      dressCode: 'Şık sahil giyimi (havuz kenarı mayo serbest, akşam restoranlarda smart casual)',
      highlights: [
        spot.shortDescription,
        `Önerilen zaman dilimi: ${spot.bestTime}`,
        spot.etiquetteTip,
      ],
    },
    'Waterfalls & Nature': {
      eraOrBuilt: 'Doğal volkanik yayla ve tropikal ekosistem',
      physicalSummary: `${elevText}; yoğun tropikal bitki örtüsü, doğal akarsu vadisi ve kaygan taş/bambu yürüyüş parkuruyla çevrilidir.`,
      dimensionsOrScale: `${elevText} · ${durationText}`,
      architectureOrGeology:
        'Volkanik bazalt kanyonlar, nemli tropikal yağmur ormanı florası ve doğal dağ kaynak suları.',
      accessDifficulty: ((spot.elevationMeters ?? 0) > 400
        ? 'Orta'
        : 'Kolay') as SpotArchivalDetails['accessDifficulty'],
      admissionFee,
      openingHours: '07:00 – 17:30',
      dressCode: 'Kaymayan spor ayakkabı veya yürüyüş sandaleti, yedek kıyafet',
      highlights: [
        spot.shortDescription,
        `Işık ve serinlik için en iyi saat: ${spot.bestTime}`,
        spot.etiquetteTip,
      ],
    },
    'Fine Dining & Restaurants': {
      eraOrBuilt: 'Modern Bali gastronomi sahnesi',
      physicalSummary: `${elevText}; açık mutfak, yerel zanaat seramikleri ve tropikal bahçe veya teras oturma düzeniyle tasarlanmıştır.`,
      dimensionsOrScale: `${durationText} · Ön rezervasyon önerilir`,
      architectureOrGeology:
        'Doğal çapraz havalandırmalı çağdaş Bali mimarisi, odun ateşli mutfak ve yerel zanaatkâr detayları.',
      accessDifficulty: 'Kolay' as const,
      admissionFee,
      openingHours: '12:00 – 22:30 (akşam servisi 18:00 sonrası)',
      dressCode: 'Smart casual (plaj terliği ve ıslak mayo uygun değildir)',
      highlights: [
        spot.shortDescription,
        `İdeal rezervasyon saati: ${spot.bestTime}`,
        spot.etiquetteTip,
      ],
    },
    'Warungs & Cafes': {
      eraOrBuilt: 'Yerel Bali aile mutfağı ve kahve kültürü',
      physicalSummary: `${elevText}; günlük taze pişen yerel lezzetler veya Bali Arabica kahvelerinin sunulduğu samimi mahalle mekânı.`,
      dimensionsOrScale: `${durationText} · Hızlı ve taze servis`,
      architectureOrGeology:
        'Geleneksel ahşap joglo çatı, açık vitrin tezgâhı veya tropikal avlu kafe tasarımı.',
      accessDifficulty: 'Kolay' as const,
      admissionFee,
      openingHours: '07:30 – 20:30 (warunglarda öğle vitrini en tazedir)',
      dressCode: 'Günlük rahat kıyafet',
      highlights: [
        spot.shortDescription,
        `En taze saatler: ${spot.bestTime}`,
        spot.etiquetteTip,
      ],
    },
    'Markets & Hidden Gems': {
      eraOrBuilt: 'Yaşayan Bali zanaat ve mahalle kültürü',
      physicalSummary: `${elevText}; yürüyerek keşfedilen zanaat atölyeleri, sanat galerileri, doğal sırt yolları veya yerel pazar tezgâhlarından oluşur.`,
      dimensionsOrScale: `${elevText} · ${durationText}`,
      architectureOrGeology:
        'Geleneksel Bali köy dokusu (banjar), el işçiliği bambu çardaklar ve taş yaya geçitleri.',
      accessDifficulty: 'Kolay' as const,
      admissionFee,
      openingHours: '07:00 – 19:00 (sabah pazarları 06:00’da açılır)',
      dressCode: 'Rahat yürüyüş ayakkabısı ve küçük banknot nakit',
      highlights: [
        spot.shortDescription,
        `Keşif için ideal pencere: ${spot.bestTime}`,
        spot.etiquetteTip,
      ],
    },
  }[spot.category];
}

export function getSpotArchivalDetails(spot: BaliSpot): SpotArchivalDetails {
  const fromDictionary = ARCHIVAL_DETAILS_BY_ID[spot.id];
  const fallback = getCategoryFallbackSpecs(spot);
  return {
    history:
      spot.history ??
      fromDictionary?.history ??
      `${spot.description} ${getRegionHistoricalContext(spot.region)}`,
    eraOrBuilt: spot.eraOrBuilt ?? fromDictionary?.eraOrBuilt ?? fallback.eraOrBuilt,
    physicalSummary:
      spot.physicalSummary ?? fromDictionary?.physicalSummary ?? fallback.physicalSummary,
    dimensionsOrScale:
      spot.dimensionsOrScale ?? fromDictionary?.dimensionsOrScale ?? fallback.dimensionsOrScale,
    architectureOrGeology:
      spot.architectureOrGeology ??
      fromDictionary?.architectureOrGeology ??
      fallback.architectureOrGeology,
    accessDifficulty:
      spot.accessDifficulty ?? fromDictionary?.accessDifficulty ?? fallback.accessDifficulty,
    admissionFee: spot.admissionFee ?? fromDictionary?.admissionFee ?? fallback.admissionFee,
    openingHours: spot.openingHours ?? fromDictionary?.openingHours ?? fallback.openingHours,
    dressCode: spot.dressCode ?? fromDictionary?.dressCode ?? fallback.dressCode,
    highlights: spot.highlights ?? fromDictionary?.highlights ?? fallback.highlights,
  };
}

export function calculateDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export function getNearbySpots(
  target: BaliSpot,
  allSpots: BaliSpot[],
  limit = 6,
): NearbySpotEntry[] {
  return allSpots
    .filter((candidate) => candidate.id !== target.id)
    .map((candidate) => ({
      spot: candidate,
      distanceKm: calculateDistanceKm(target.lat, target.lng, candidate.lat, candidate.lng),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, limit);
}
