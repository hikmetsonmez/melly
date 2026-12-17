import type { BaliRegion, BaliSpot, SpotArchivalDetails, SpotCategory } from '../types/bali';

// Öne çıkan 42 klasik Bali mekanı için derinlemesine tarihçe ve fiziksel arşiv kayıtları
const ARCHIVAL_DETAILS_BY_ID: Record<string, SpotArchivalDetails> = {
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
      '70 metrelik okyanus falezinin ucunda gün batımı silueti',
      'Açık hava amfitiyatrosunda 70 kişilik koro eşliğinde Kecak ateş dansı',
      'Kireçtaşı kayalık boyunca uzanan kuzey ve güney panoramik sur patikaları',
    ],
  },
  'suluban-beach': {
    history:
      '1970’lerde Avustralyalı öncü sörfçülerin "Morning of the Earth" belgeseliyle dünyaya tanıttığı Suluban, adını Balice "mesulub" (altından eğilerek geçmek) kelimesinden alır; çünkü kumsala ulaşmak için doğal kireçtaşı mağara tavanının altından geçilir.',
    eraOrBuilt: 'Doğal kıyı karst mağarası · Sörf mirası: 1971',
    physicalSummary:
      'Falez merdivenlerinden inilen 20 metrelik kireçtaşı geçit, alçak gelgitte açılan dar beyaz kumsal ve açıkta 5 ayrı bölüme ayrılan dünya çapında sol resif dalgası.',
    dimensionsOrScale: '30–40 m falez inişi · 5 ayrı resif sörf bölümü (Peak → Temples)',
    architectureOrGeology:
      'Hint Okyanusu erozyonunun milyonlarca yılda Bukit kireçtaşında oyduğu deniz mağarası kemerleri ve sığ mercan resifi.',
    accessDifficulty: 'Orta',
    admissionFee: 'Ücretsiz (otopark 5.000–15.000 IDR)',
    openingHours: 'Gün boyu açık (alçak gelgit erişim için kritiktir)',
    dressCode: 'Kaymaz sandalet ve plaj kıyafeti',
    highlights: [
      'Doğal kireçtaşı deniz mağarası kemerinden okyanusa çıkış',
      'Dünyaca ünlü Uluwatu sol resif dalgalarını yakından izleme',
      'Alçak gelgitte ortaya çıkan berrak gelgit kaya havuzları',
    ],
  },
  'tegallalang-rice-terraces': {
    history:
      '8. yüzyılda Rsi Markandeya’nın Bali’ye getirdiği ortaklaşa tarım ve sulama örgütlenmesi "Subak" geleneğinin en ikonik vadi örneklerinden biridir. Çiftçiler suyu tapınaklar merkezinde topluluk kararıyla paylaşır.',
    eraOrBuilt: '8.–9. yüzyıl Subak tarım mirası',
    physicalSummary:
      'Derin bir nehir vadisinin karşılıklı dik yamaçlarına basamak basamak oyulmuş onlarca dar pirinç seti, doğal sulama kanalları ve gölgelik hindistan cevizi koruları.',
    dimensionsOrScale: '620 m rakım · ~40 m dikey vadi derinliği',
    architectureOrGeology:
      'Bereketli volkanik alüvyon toprak üzerinde yerçekimiyle çalışan doğal bambu savaklar ve çamur bentler.',
    accessDifficulty: 'Orta',
    admissionFee: '25.000–50.000 IDR ana giriş (bazı alt çiftçi patikaları küçük bağış ister)',
    openingHours: '06:30 – 18:00',
    dressCode: 'Toprak setlerde kaymayan yürüyüş ayakkabısı',
    highlights: [
      'Sabah 07:00’de palmiyeler arasından süzülen altın ışık hüzmeleri',
      'Geleneksel Subak su kanalları boyunca vadi geçişi',
      'Yamaçtaki kafe teraslarından katmanlı zümrüt panorama',
    ],
  },
  'tirta-empul': {
    history:
      'MS 926 yılında Warmadewa Hanedanı döneminde doğal yeraltı pınarı etrafında kuruldu. Bali efsanesine göre Tanrı İndra, zalim Kral Mayadenawa’nın zehirlediği ordusunu diriltmek için toprağa asasını vurmuş ve bu kutsal ölümsüzlük suyu (Amerta) fışkırmıştır.',
    eraOrBuilt: 'MS 926 (Warmadewa Hanedanı)',
    physicalSummary:
      'Üç avlulu geleneksel tapınak planı (Jaba, Jaba Tengah, Jeroan); orta avluda sürekli kaynayan kum tabanlı ana kaynak havuzu ve 30 taş çeşmeli arınma havuzları bulunur.',
    dimensionsOrScale: '540 m rakım · 2 ana arınma havuzu · 30 oymalı taş su oluğu',
    architectureOrGeology:
      'Doğal volkanik yeraltı su gözesi, yosunlu padas taş oyma olukları ve üst tepede 1954 yapımı eski Devlet Başkanlığı Tampaksiring Sarayı.',
    accessDifficulty: 'Kolay',
    admissionFee: '50.000 IDR (su arınması için yeşil sarong + dolap ~25.000 IDR)',
    openingHours: '08:00 – 18:00',
    dressCode: 'Girişte sarong zorunludur; suya girerken özel kiralık melukat sarongu takılır',
    highlights: [
      '1.100 yıldır kesintisiz kaynayan kristal berraklığında doğal pınar havuzu',
      'Geleneksel Melukat arınma ritüeli ve 30 taş çeşme',
      'İç avludaki dev koi balığı havuzu ve huzurlu Bali tapınak mimarisi',
    ],
  },
  'tanah-lot-temple': {
    history:
      '16. yüzyılda Bali’nin güney kıyısı boyunca yürüyen bilge rahip Dang Hyang Nirartha’nın bu kaya adacığının ruhani enerjisini hissedip geceyi burada geçirmesinin ardından yerel balıkçılara deniz tanrısı Baruna için inşa ettirdiği kutsal tapınaktır.',
    eraOrBuilt: '16. yüzyıl',
    physicalSummary:
      'Kıyıdan yaklaşık 50 metre açıkta yükselen koyu bazalt deniz kayası; yüksek gelgitte tamamen adaya dönüşür, alçak gelgitte siyah kumlu geçitle ulaşılabilir.',
    dimensionsOrScale: '12–15 m kaya yüksekliği · 20 m genişliğinde doğal deniz mağarası',
    architectureOrGeology:
      'Dalga aşındırmasına karşı 1980’lerde Japon işbirliğiyle kısmen güçlendirilmiş koyu volkanik bazalt formasyonu; kaya dibinde tuzlu denize rağmen tatlı su veren kutsal pınar bulunur.',
    accessDifficulty: 'Kolay',
    admissionFee: '75.000 IDR',
    openingHours: '07:00 – 19:00',
    dressCode: 'Günlük kıyafet (alçak gelgitte ıslanmaya uygun sandalet)',
    highlights: [
      'Alçak gelgitte okyanus ortasındaki tatlı su pınarında geleneksel kutsama',
      'Kuzeydeki Batu Bolong doğal kaya kemeri manzarası',
      'Hint Okyanusu üzerinde Bali’nin en ikonik gün batımı silueti',
    ],
  },
  'kelingking-beach': {
    history:
      'Adı Endonezce "serçe parmak" anlamına gelen Kelingking, yerel halk arasında "Karang Dawa" (Uzun Falez) olarak bilinir. 2016 sonrası havadan çekilen T-Rex silueti fotoğraflarıyla dünyanın en tanınan kıyı burunlarından biri oldu.',
    eraOrBuilt: 'Doğal Miyosen karst oluşumu',
    physicalSummary:
      'Okyanusa uzanan dar yeşil kireçtaşı sırtı, yaklaşık 185 metre dikey yükseklikten aşağı inen dik bambu korkuluklu patika ve el değmemiş geniş beyaz kumsal.',
    dimensionsOrScale: '185 m falez yüksekliği · ~450 dik basamaklı 45 dk iniş',
    architectureOrGeology:
      'Nusa Penida’nın sert denizel kireçtaşı karst blokları; kıyıdaki dik derinlik nedeniyle güçlü kırılan dalgalar ve manta vatozlarının sık görüldüğü berrak mavi su.',
    accessDifficulty: 'Zorlu',
    admissionFee: '10.000 IDR bölge girişi + küçük otopark ücreti',
    openingHours: 'Gün boyu açık (gün batımı öncesi çıkmak önerilir)',
    dressCode: 'Plaja inecekseniz mutlaka spor ayakkabı',
    highlights: [
      'Dünyaca ünlü T-Rex formundaki kireçtaşı burnu panoraması',
      'Üst sırt noktasından su yüzeyinde süzülen manta vatozlarını görme şansı',
      'Falez dibindeki bembeyaz pudra kumsal ve dev turkuaz dalgalar',
    ],
  },
  'diamond-beach-penida': {
    history:
      '2018 yılına kadar yalnızca yukarıdaki sarp kayalıktan izlenebilen bu bakir koy, yerel ada topluluğunun beyaz kireçtaşı duvarına elle oyduğu merdiven sayesinde erişilebilir hale geldi.',
    eraOrBuilt: 'Doğal koy · Kaya merdiveni: 2018',
    physicalSummary:
      'Deniz ortasında yükselen elmas biçimli sivri karst kaya piramitleri, dik beyaz falez duvarına oyulmuş taş merdiven ve geniş pudra kumlu doğu koyu.',
    dimensionsOrScale: '140 m falez · ~15–20 dakikalık oyma taş merdiven inişi',
    architectureOrGeology:
      'Parlak beyaz kireçtaşı yamaçları ve doğu kıyısına vuran berrak turkuaz okyanus akıntıları.',
    accessDifficulty: 'Orta',
    admissionFee: '35.000 IDR (Atuh + Diamond ortak bölge bileti)',
    openingHours: '06:00 – 18:00',
    dressCode: 'Sağlam sandalet veya spor ayakkabı (sırt çantası önerilir)',
    highlights: [
      'Beyaz kireçtaşı yamacına elle oyulmuş ikonik merdiven inişi',
      'Koyun ortasındaki elmas şekilli karst deniz kayalıkları',
      'Hemen arka sırtta sakin yüzme imkânı sunan Atuh Plajı',
    ],
  },
  'sekumpul-waterfall': {
    history:
      'Endonezce "bir araya toplanmış" anlamına gelen Sekumpul, Kuzey Bali’nin Lemukih ve Sekumpul köylerinin tarım sularını besleyen yedi ayrı orman şelalesinin aynı derin kanyonda buluşmasıyla adlandırılmıştır.',
    eraOrBuilt: 'Doğal volkanik kanyon şelalesi',
    physicalSummary:
      'Yaklaşık 80 metre yükseklikten gürül gürül dökülen dev ikiz ana şelale ve kanyonun derinliklerinde yer alan Fiji (Üçlü) şelalesiyle toplam 7 akıntı.',
    dimensionsOrScale: '80 m düşüş yüksekliği · ~350 basamak ve sığ dere geçişi',
    architectureOrGeology:
      'Kuzey Bali’nin yoğun bulut ormanlarıyla kaplı bazaltik volkanik kanyon duvarları.',
    accessDifficulty: 'Zorlu',
    admissionFee: '125.000–200.000 IDR (yerel köy rehberi + şelale girişi paketleri)',
    openingHours: '08:00 – 17:00',
    dressCode: 'Suya dayanıklı yürüyüş sandaleti ve hızlı kuruyan kıyafet',
    highlights: [
      '80 metreden dökülen görkemli ikiz şelale buharı ve gökkuşağı',
      'Karanfil, kakao ve rambutan ağaçları arasından vadi yürüyüşü',
      'Hemen yakınındaki üç kollu Fiji Şelalesi ile birleştirilebilir rota',
    ],
  },
  'mount-batur-sunrise': {
    history:
      'UNESCO Küresel Jeoparkı ilan edilen Batur Kalderası, 29.300 yıl önceki devasa volkanik patlamayla oluştu. İçindeki aktif Batur konisi son 200 yılda 20’den fazla kez patlayarak batı yamacında dramatik siyah lav alanları bıraktı.',
    eraOrBuilt: 'UNESCO Küresel Jeoparkı: 2012 · Kaldera yaşı: ~29.300 yıl',
    physicalSummary:
      '1.717 metre zirve yüksekliğine sahip aktif stratovolkan; doğusunda Bali’nin en büyük krater gölü olan hilal biçimli Batur Gölü uzanır.',
    dimensionsOrScale: '1.717 m zirve · 13,8 × 10 km iç içe çifte kaldera · ~2 saat tırmanış',
    architectureOrGeology:
      'Siyah bazaltik cüruf yamaçları, zirvede sıcak buhar çıkaran aktif fümeroller ve doğuda Agung ile Lombok’taki Rinjani silueti.',
    accessDifficulty: 'Zorlu',
    admissionFee: '350.000–550.000 IDR (zorunlu yerel rehber + kafa feneri + kahvaltı)',
    openingHours: 'Gün doğumu tırmanışı 03:30 başlar',
    dressCode: 'Katmanlı sıcak ceket, yürüyüş botu ve uzun pantolon',
    highlights: [
      '1.717 metre zirvede bulut denizi üstünde gün doğumu',
      'Volkanik buhar çatlaklarında pişirilen geleneksel sıcak kahvaltı',
      'İniş sonrası Batur Gölü kıyısındaki doğal volkanik kaplıcalar',
    ],
  },
  'ulun-danu-beratan': {
    history:
      '1633 yılında Mengwi Kralı I Gusti Agung Putu tarafından su, göl ve bereket tanrıçası Dewi Danu onuruna kuruldu. Hem Bali Hinduizmi hem de Budizm’e ait antik stupa kalıntılarını aynı göl kıyısında barındırır; 50.000 Endonezya Rupisi banknotunun yüzünde yer alır.',
    eraOrBuilt: '1633 (Mengwi Krallığı)',
    physicalSummary:
      '1.239 metre rakımlı serin Beratan Krater Gölü’nün yükselen suları içinde süzülüyormuş gibi görünen 11 katlı ve 3 katlı iki ikonik ada Meru kulesi.',
    dimensionsOrScale: '1.239 m rakım · 11 katlı ana Meru · 3,8 km² krater gölü',
    architectureOrGeology:
      'Göl suyunun yükselmesiyle adacığa dönüşen volkanik taş temel üzerinde kara aren palmiyesi lifli geleneksel Bali çatıları.',
    accessDifficulty: 'Kolay',
    admissionFee: '75.000 IDR',
    openingHours: '07:00 – 19:00',
    dressCode: 'Serin yayla havası için hırka ve rahat kıyafet',
    highlights: [
      '50.000 IDR banknotuna ilham veren göl üstündeki 11 katlı Meru',
      'Sabah sisinin dağ gölü üzerinde yarattığı ayna yansıması',
      'Tapınak bahçesindeki antik Budist stupa ve serin yayla çiçekleri',
    ],
  },
  'tirta-gangga-water-palace': {
    history:
      '1946 yılında Karangasem’in son kralı Anak Agung Anglurah Ketut Karangasem tarafından kutsal Ganj Nehri onuruna inşa edildi. 1963 Agung patlamasında ağır hasar gördükten sonra orijinal kraliyet planına sadık kalınarak restore edildi.',
    eraOrBuilt: '1946–1948 (Restorasyon: 1970’ler sonrası)',
    physicalSummary:
      '1,2 hektarlık teraslı su bahçesi; 11 katlı Nawa Sanga çeşme kulesi, su üstünde yürümeyi sağlayan sekizgen taş basamaklar ve kaynak suyuyla dolu serin yüzme havuzu.',
    dimensionsOrScale: '1,2 hektar bahçe · 11 katlı çeşme · Doğal soğuk dağ pınarı',
    architectureOrGeology:
      'Bali kabartma heykelleri, Çin esintili ejderha süslemeleri ve Avrupa bahçe geometrisinin uyumlu birleşimi.',
    accessDifficulty: 'Kolay',
    admissionFee: '70.000 IDR (doğal kaynak havuzunda yüzmek için ek ~10.000 IDR)',
    openingHours: '07:00 – 18:00',
    dressCode: 'Günlük rahat kıyafet',
    highlights: [
      'Dev turuncu koi balıklarının arasından geçilen su üstü taş basamakları',
      '11 katlı geleneksel taş çeşme kulesi',
      'Berrak soğuk dağ kaynağıyla dolan kraliyet yüzme havuzu',
    ],
  },
  'usat-liberty-tulamben': {
    history:
      '1918’de inşa edilen 120 metrelik ABD yük gemisi USAT Liberty, 1942’de II. Dünya Savaşı sırasında Lombok Boğazı’nda Japon denizaltısı tarafından torpillenip Tulamben kumsalına çekildi. 1963 Agung Yanardağı patlamasının sarsıntısıyla kumsaldan kayarak kıyıdan yalnızca 30 metre ötede sulara gömüldü.',
    eraOrBuilt: 'Gemi yapımı: 1918 · Batış: 1942 / 1963 Agung sarsıntısı',
    physicalSummary:
      'Kıyıdan sadece 30 metre açıkta, 5 metre ile 30 metre derinlik arasında yan yatmış, tamamen yumuşak ve sert mercanlarla kaplı 120 metrelik dev batık.',
    dimensionsOrScale: '120 m gemi uzunluğu · 5–30 m derinlik · 400+ resif balığı türü',
    architectureOrGeology:
      'Siyah volkanik çakıl taban üzerinde yapay resife dönüşmüş çelik gövde; şnorkelciler üst güverteyi yüzeyden net görebilir.',
    accessDifficulty: 'Kolay',
    admissionFee: 'Kıyı girişi ~30.000 IDR · Şnorkel/dalış ekipmanı ve rehber ayrı',
    openingHours: '06:30 – 17:00 (07:00 öncesi en berrak ve sakin)',
    dressCode: 'Çakıl sahil için resif patiği zorunlu öneri',
    highlights: [
      'Dünyanın kıyıdan yüzerek ulaşılabilen en ünlü II. Dünya Savaşı batığı',
      'Sabah erken saatlerde batık etrafında dolaşan dev papağan balığı sürüleri',
      'Hem şnorkelciler (5 m üst güverte) hem tüplü dalgıçlar için eşsiz görüş',
    ],
  },
  'sacred-monkey-forest': {
    history:
      '14. yüzyılda Pejeng Krallığı döneminde kurulan Mandala Suci Wenara Wana, Bali’nin Tri Hita Karana felsefesini (insan, doğa ve ruh uyumu) yaşatmak üzere 3 kadim tapınağı ve kutsal banyan ormanını korur.',
    eraOrBuilt: '14. yüzyıl (Pejeng Hanedanı)',
    physicalSummary:
      '12,5 hektarlık sık tropikal yağmur ormanı içinde 186 ağaç türü, 1.200’den fazla uzun kuyruklu Bali makak maymunu, derin dere kanyonu ve 3 antik tapınak.',
    dimensionsOrScale: '12,5 hektar kutsal orman · 3 adet 14. yüzyıl tapınağı',
    architectureOrGeology:
      'Yosun tutmuş volkanik padas taşından ejderha köprüsü, Pura Dalem Agung ölüler tapınağı ve kutsal kaynak havuzu.',
    accessDifficulty: 'Kolay',
    admissionFee: '100.000 IDR (hafta içi) · 120.000 IDR (hafta sonu)',
    openingHours: '09:00 – 18:00',
    dressCode: 'Rahat kıyafet; parlak takı ve açık poşet taşımayın',
    highlights: [
      'Dev banyan kökleriyle sarılmış 14. yüzyıl ejderha taş köprüsü',
      'Ubud merkezinin ortasında 12,5 hektarlık serin yağmur ormanı',
      'Pura Dalem Agung ve kutsal arınma havuzu kanyonu',
    ],
  },
  'seminyak-beach-desa': {
    history:
      '2010’da el yapımı 6.000’den fazla geri dönüştürülmüş Endonezya ahşap panjuruyla açılan Potato Head, 2020’de OMA (Rem Koolhaas) tasarımı sıfır atık kültür köyü Desa Potato Head ile çağdaş Bali mimarisinin simgesine dönüştü.',
    eraOrBuilt: '2010 (Plaj Kulübü) · 2020 (OMA Kültür Köyü)',
    physicalSummary:
      '1,8 milyon el basımı yerel kırmızı tuğla, geri kazanılmış plastik mobilyalar, okyanusa bakan amfitiyatro ve sıfır atık geri dönüşüm laboratuvarı.',
    dimensionsOrScale: 'Sahil cephesinde 226 süitli kültür köyü · 500+ kişilik gün batımı alanı',
    architectureOrGeology:
      'Geleneksel Bali tapınak avlu planının (Tri Mandala) çağdaş brütalist tuğla ve geri dönüştürülmüş ahşapla yeniden yorumu.',
    accessDifficulty: 'Kolay',
    admissionFee: 'Avlu ve sergi alanı ücretsiz · Günlük şezlong minimum harcamalı',
    openingHours: '09:00 – 00:00',
    dressCode: 'Rahat şık sahil giyimi',
    highlights: [
      '6.000’den fazla antika Endonezya panjuruyla örülü ikonik cephe',
      'Kaum restoranında unutulmuş takımada mutfağı deneyimi',
      'Ücretsiz sıfır atık tasarım atölyesi ve plak dinleme salonu',
    ],
  },
  'petitenget-temple': {
    history:
      '16. yüzyılda rahip Dang Hyang Nirartha’nın kutsal eşya sandığını ("peti tenget" = büyülü sandık) bir koruyucu ruha emanet ederek kurduğu tapınak, bugün tüm Seminyak’ın en önemli kıyı koruyucusu kabul edilir.',
    eraOrBuilt: '16. yüzyıl',
    physicalSummary:
      'Seminyak sahilinin hemen arkasında yükselen kırmızı tuğla merdivenler, oymalı kapı ve 10’dan fazla geleneksel bale pavyonu.',
    dimensionsOrScale: 'Geleneksel 3 avlulu kıyı tapınağı · 210 günlük Pawukon tören döngüsü',
    architectureOrGeology:
      'Klasik Güney Bali kırmızı tuğla ve kumtaşı kabartma işçiliği.',
    accessDifficulty: 'Kolay',
    admissionFee: '50.000 IDR (sarong dahil)',
    openingHours: '08:00 – 18:00',
    dressCode: 'Sarong ve kapalı omuz zorunludur',
    highlights: [
      'Modern Seminyak’ın ortasında 500 yıllık canlı manevi miras',
      '210 günde bir düzenlenen görkemli Odalan törenleri',
      'Gün batımında sahil kenarı günlük canang sari adak ritüeli',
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

function getCategoryFallbackSpecs(
  spot: BaliSpot,
): Omit<SpotArchivalDetails, 'history'> {
  const elevText =
    spot.elevationMeters !== undefined
      ? `Deniz seviyesinden ${spot.elevationMeters} m rakım`
      : 'Tropikal ada topoğrafyası';
  const durationText = `Ortalama ${spot.durationHours} saat keşif süresi`;

  const feeByTier: Record<NonNullable<BaliSpot['priceTier']>, string> = {
    Free: 'Ücretsiz giriş (otopark 5.000–10.000 IDR olabilir)',
    Budget: 'Yaklaşık 20.000 – 75.000 IDR',
    'Mid-Range': 'Yaklaşık 100.000 – 300.000 IDR',
    Upscale: 'Yaklaşık 350.000 – 900.000 IDR / minimum harcama',
  };
  const admissionFee = spot.priceTier
    ? feeByTier[spot.priceTier]
    : 'Yerel giriş veya tüketim bazlı';

  const byCategory: Record<SpotCategory, Omit<SpotArchivalDetails, 'history'>> = {
    Temples: {
      eraOrBuilt: 'Geleneksel Bali Hindu mirası (Pura)',
      physicalSummary: `${elevText}; Tri Mandala adı verilen üç kademeli kutsal avlu düzeniyle (dış, orta ve iç sunak avlusu) yapılandırılmıştır.`,
      dimensionsOrScale: `${elevText} · ${durationText}`,
      architectureOrGeology:
        'Volkanik padas taşı, kırmızı tuğla kabartmalar, Candi Bentar bölünmüş kapısı ve geleneksel Bali tapınak ekseni.',
      accessDifficulty: 'Kolay',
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
      accessDifficulty: (spot.elevationMeters ?? 0) > 60 ? 'Orta' : 'Kolay',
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
      accessDifficulty: 'Kolay',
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
      accessDifficulty: (spot.elevationMeters ?? 0) > 400 ? 'Orta' : 'Kolay',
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
      accessDifficulty: 'Kolay',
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
      accessDifficulty: 'Kolay',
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
      accessDifficulty: 'Kolay',
      admissionFee,
      openingHours: '07:00 – 19:00 (sabah pazarları 06:00’da açılır)',
      dressCode: 'Rahat yürüyüş ayakkabısı ve küçük banknot nakit',
      highlights: [
        spot.shortDescription,
        `Keşif için ideal pencere: ${spot.bestTime}`,
        spot.etiquetteTip,
      ],
    },
  };

  return byCategory[spot.category];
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
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export interface NearbySpotEntry {
  spot: BaliSpot;
  distanceKm: number;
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
