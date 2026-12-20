export interface AirportPoint {
  iata: string;
  city: string;
  name: string;
  country: string;
  terminal?: string;
  timeZone: string;
  tzLabel: string;
  lat: number;
  lng: number;
}

export interface FlightPassengerTicket {
  name: string;
  cabinClass: string;
  eTicketNo?: string;
  pnr: string;
}

export interface FlightBaggageInfo {
  personalItem: string;
  carryOn: string;
  checked: string;
  combinedCabinLimit?: string;
  checkedThrough?: boolean;
}

export type FlightSegmentGroup = 'outbound' | 'domestic' | 'return';

export interface TripFlightLeg {
  id: string;
  sequence: number;
  group: FlightSegmentGroup;
  flightCode: string; // IATA e.g. GA254
  icaoCallsigns: string[]; // ADS-B ICAO callsign variants e.g. ['GIA254']
  airline: string;
  airlineNote?: string;
  aircraftTypical: string;
  bookingNo?: string;
  primaryPnr: string;
  departure: AirportPoint;
  arrival: AirportPoint;
  departureIso: string; // ISO-8601 with exact timezone offset
  arrivalIso: string; // ISO-8601 with exact timezone offset
  departureDisplay: string;
  arrivalDisplay: string;
  departureDateDisplay: string;
  arrivalDateDisplay: string;
  durationMinutes: number;
  passengers: FlightPassengerTicket[];
  baggage: FlightBaggageInfo;
  checkInAdvice: string;
  onlineCheckInOpensIso?: string;
  onlineCheckInLabel?: string;
  layoverAfter?: {
    city: string;
    airport: string;
    durationLabel: string;
    baggageCheckedThrough: boolean;
    transferWarning?: string;
  };
  priceSummary?: string;
  documentUrl?: string;
  documentLabel?: string;
  receiptUrl?: string;
}

export const TRIP_FLIGHTS: TripFlightLeg[] = [
  {
    id: 'cz8066',
    sequence: 1,
    group: 'outbound',
    flightCode: 'CZ8066',
    icaoCallsigns: ['CSN8066'],
    airline: 'China Southern Airlines',
    aircraftTypical: 'Boeing 787-9 / Airbus A350',
    bookingNo: '1638325666137289',
    primaryPnr: 'NVTBTM',
    departure: {
      iata: 'IST',
      city: 'İstanbul',
      name: 'İstanbul Havalimanı',
      country: 'Türkiye',
      terminal: 'Dış Hatlar',
      timeZone: 'Europe/Istanbul',
      tzLabel: 'UTC+3',
      lat: 41.2753,
      lng: 28.7519,
    },
    arrival: {
      iata: 'CAN',
      city: 'Guangzhou',
      name: 'Guangzhou Baiyun Uluslararası Havalimanı',
      country: 'Çin',
      terminal: 'T2',
      timeZone: 'Asia/Shanghai',
      tzLabel: 'UTC+8',
      lat: 23.3924,
      lng: 113.2988,
    },
    departureIso: '2026-12-18T14:25:00+03:00',
    arrivalIso: '2026-12-19T05:25:00+08:00',
    departureDisplay: '14:25',
    arrivalDisplay: '05:25 (+1)',
    departureDateDisplay: '18 Aralık 2026',
    arrivalDateDisplay: '19 Aralık 2026',
    durationMinutes: 600,
    passengers: [
      { name: 'HIKMET SONMEZ', cabinClass: 'Ekonomi', eTicketNo: '784-6706803985', pnr: 'NVTBTM' },
      { name: 'MELIKE APTOURACHMAN', cabinClass: 'Ekonomi', eTicketNo: '784-6706803984', pnr: 'NVTBTM' },
    ],
    baggage: {
      personalItem: '1 parça (koltuk altı)',
      carryOn: '1 parça · 8 kg (max 55×40×20 cm)',
      checked: '1 parça · 23 kg (max 158 cm)',
      checkedThrough: true,
    },
    checkInAdvice: 'Kalkıştan en az 3 saat önce İstanbul Havalimanı’nda olun.',
    layoverAfter: {
      city: 'Guangzhou',
      airport: 'Baiyun Havalimanı T2',
      durationLabel: '2 sa 40 dk',
      baggageCheckedThrough: true,
    },
    priceSummary: '66.785,44 TL (IST–CGK–IST 4 uçuş · 2 kişi toplam)',
    documentUrl: 'https://www.csair.com/en/tourguide/checkin/',
    documentLabel: 'China Southern Online Check-in',
  },
  {
    id: 'cz3037',
    sequence: 2,
    group: 'outbound',
    flightCode: 'CZ3037',
    icaoCallsigns: ['CSN3037'],
    airline: 'China Southern Airlines',
    aircraftTypical: 'Airbus A321neo / Boeing 737 MAX',
    bookingNo: '1638325666137289',
    primaryPnr: 'NVTBTM',
    departure: {
      iata: 'CAN',
      city: 'Guangzhou',
      name: 'Guangzhou Baiyun Uluslararası Havalimanı',
      country: 'Çin',
      terminal: 'T2',
      timeZone: 'Asia/Shanghai',
      tzLabel: 'UTC+8',
      lat: 23.3924,
      lng: 113.2988,
    },
    arrival: {
      iata: 'CGK',
      city: 'Cakarta',
      name: 'Soekarno–Hatta Uluslararası Havalimanı',
      country: 'Endonezya',
      terminal: 'T3',
      timeZone: 'Asia/Jakarta',
      tzLabel: 'UTC+7',
      lat: -6.1256,
      lng: 106.6559,
    },
    departureIso: '2026-12-19T08:05:00+08:00',
    arrivalIso: '2026-12-19T12:10:00+07:00',
    departureDisplay: '08:05',
    arrivalDisplay: '12:10',
    departureDateDisplay: '19 Aralık 2026',
    arrivalDateDisplay: '19 Aralık 2026',
    durationMinutes: 305,
    passengers: [
      { name: 'HIKMET SONMEZ', cabinClass: 'Ekonomi', eTicketNo: '784-6706803985', pnr: 'NVTBTM' },
      { name: 'MELIKE APTOURACHMAN', cabinClass: 'Ekonomi', eTicketNo: '784-6706803984', pnr: 'NVTBTM' },
    ],
    baggage: {
      personalItem: '1 parça (koltuk altı)',
      carryOn: '1 parça · 8 kg (max 55×40×20 cm)',
      checked: '1 parça · 23 kg (max 158 cm)',
      checkedThrough: true,
    },
    checkInAdvice: 'Guangzhou T2 aktarmasında bagajlarınız Cakarta’ya otomatik bağlanır.',
    documentUrl: 'https://www.csair.com/en/tourguide/checkin/',
    documentLabel: 'China Southern Online Check-in',
  },
  {
    id: 'ga254',
    sequence: 3,
    group: 'domestic',
    flightCode: 'GA254',
    icaoCallsigns: ['GIA254'],
    airline: 'Garuda Indonesia',
    aircraftTypical: 'Boeing 737-800',
    bookingNo: '1321666808237412',
    primaryPnr: '59U5T7',
    departure: {
      iata: 'YIA',
      city: 'Yogyakarta',
      name: 'Yogyakarta Uluslararası Havalimanı',
      country: 'Endonezya',
      terminal: 'İç Hatlar',
      timeZone: 'Asia/Jakarta',
      tzLabel: 'WIB · UTC+7',
      lat: -7.9056,
      lng: 110.0544,
    },
    arrival: {
      iata: 'DPS',
      city: 'Bali (Denpasar)',
      name: 'Ngurah Rai Uluslararası Havalimanı',
      country: 'Endonezya',
      terminal: 'Terminal D',
      timeZone: 'Asia/Makassar',
      tzLabel: 'WITA · UTC+8',
      lat: -8.7482,
      lng: 115.1672,
    },
    departureIso: '2026-12-23T12:05:00+07:00',
    arrivalIso: '2026-12-23T14:40:00+08:00',
    departureDisplay: '12:05',
    arrivalDisplay: '14:40',
    departureDateDisplay: '23 Aralık 2026',
    arrivalDateDisplay: '23 Aralık 2026',
    durationMinutes: 95,
    passengers: [
      { name: 'HIKMET SONMEZ', cabinClass: 'Ekonomi', eTicketNo: '126-2149978994', pnr: '59U5T7' },
      { name: 'MELIKE APTOURACHMAN', cabinClass: 'Ekonomi', eTicketNo: '126-2149978993', pnr: '59U5T7' },
    ],
    baggage: {
      personalItem: '1 parça (koltuk altı)',
      carryOn: '1 parça (max 56×36×23 cm)',
      checked: '1 parça · 23 kg (max 158 cm)',
      combinedCabinLimit: 'Kişisel eşya + kabin toplam max 7 kg',
    },
    checkInAdvice: 'Kalkıştan en az 2 saat önce Yogyakarta Havalimanı’nda olun (+1 saat Bali saat farkı).',
    priceSummary: '€168,14 (Bilet €116,34 + Vergi €51,80 · 2 kişi)',
    documentUrl: 'https://www.garuda-indonesia.com/other-countries/en/garuda-indonesia-experience/on-ground/check-in',
    documentLabel: 'Garuda Indonesia Check-in',
  },
  {
    id: 'jt035',
    sequence: 4,
    group: 'domestic',
    flightCode: 'JT035',
    icaoCallsigns: ['LNI035', 'LNI35'],
    airline: 'Lion Air',
    airlineNote: 'Kod paylaşımı · Varış: Terminal 1B (Kedatangan DI Terminal 1B)',
    aircraftTypical: 'Boeing 737-900ER / 737-800',
    bookingNo: '1321666809362468',
    primaryPnr: 'DSIAWO / GDOTAS',
    departure: {
      iata: 'DPS',
      city: 'Bali (Denpasar)',
      name: 'Ngurah Rai Uluslararası Havalimanı',
      country: 'Endonezya',
      terminal: 'Terminal D',
      timeZone: 'Asia/Makassar',
      tzLabel: 'WITA · UTC+8',
      lat: -8.7482,
      lng: 115.1672,
    },
    arrival: {
      iata: 'CGK',
      city: 'Cakarta',
      name: 'Soekarno–Hatta Uluslararası Havalimanı',
      country: 'Endonezya',
      terminal: 'T1B',
      timeZone: 'Asia/Jakarta',
      tzLabel: 'WIB · UTC+7',
      lat: -6.1256,
      lng: 106.6559,
    },
    departureIso: '2027-01-02T13:15:00+08:00',
    arrivalIso: '2027-01-02T14:10:00+07:00',
    departureDisplay: '13:15',
    arrivalDisplay: '14:10',
    departureDateDisplay: '2 Ocak 2027',
    arrivalDateDisplay: '2 Ocak 2027',
    durationMinutes: 115,
    passengers: [
      { name: 'HIKMET SONMEZ', cabinClass: 'Ekonomi', eTicketNo: '938-2117766714', pnr: 'DSIAWO' },
      { name: 'MELIKE APTOURACHMAN', cabinClass: 'Ekonomi', eTicketNo: '938-2117766439', pnr: 'GDOTAS' },
    ],
    baggage: {
      personalItem: '1 parça (koltuk altı)',
      carryOn: '1 parça (max 40×30×20 cm)',
      checked: '20 kg / kişi (max 165×70×67 cm)',
      combinedCabinLimit: 'Kişisel eşya + kabin toplam max 7 kg',
    },
    checkInAdvice: 'Kalkıştan en az 2 saat önce Denpasar Terminal D’de olun. İki yolcunun PNR kodu farklıdır.',
    priceSummary: '€224,60 (Bilet €196,76 + Vergi €27,84 · 2 kişi)',
    documentUrl: 'https://www.lionair.co.id/en/manage-booking/web-check-in',
    documentLabel: 'Lion Air Online Check-in',
  },
  {
    id: 'qr957',
    sequence: 5,
    group: 'return',
    flightCode: 'QR957',
    icaoCallsigns: ['QTR957'],
    airline: 'Qatar Airways',
    aircraftTypical: 'Airbus A350-900 / Boeing 787',
    bookingNo: '1638325666137289',
    primaryPnr: '57NAX5',
    departure: {
      iata: 'CGK',
      city: 'Cakarta',
      name: 'Soekarno–Hatta Uluslararası Havalimanı',
      country: 'Endonezya',
      terminal: 'T3',
      timeZone: 'Asia/Jakarta',
      tzLabel: 'WIB · UTC+7',
      lat: -6.1256,
      lng: 106.6559,
    },
    arrival: {
      iata: 'DOH',
      city: 'Doha',
      name: 'Hamad Uluslararası Havalimanı',
      country: 'Katar',
      terminal: 'Ana Terminal',
      timeZone: 'Asia/Qatar',
      tzLabel: 'UTC+3',
      lat: 25.2731,
      lng: 51.6081,
    },
    departureIso: '2027-01-03T18:10:00+07:00',
    arrivalIso: '2027-01-03T22:50:00+03:00',
    departureDisplay: '18:10',
    arrivalDisplay: '22:50',
    departureDateDisplay: '3 Ocak 2027',
    arrivalDateDisplay: '3 Ocak 2027',
    durationMinutes: 520,
    passengers: [
      { name: 'HIKMET SONMEZ', cabinClass: 'Ekonomi', eTicketNo: '157-5864276595', pnr: '57NAX5' },
      { name: 'MELIKE APTOURACHMAN', cabinClass: 'Ekonomi', eTicketNo: '157-5864276594', pnr: '57NAX5' },
    ],
    baggage: {
      personalItem: '1 parça (koltuk altı)',
      carryOn: '1 parça (max 50×37×25 cm)',
      checked: '25 kg / kişi (max 300 cm)',
      combinedCabinLimit: 'Kişisel eşya + kabin toplam max 7 kg',
      checkedThrough: true,
    },
    checkInAdvice: 'Kalkıştan en az 3 saat önce Soekarno–Hatta Terminal 3’te olun.',
    layoverAfter: {
      city: 'Doha',
      airport: 'Hamad Uluslararası Havalimanı',
      durationLabel: '8 sa 45 dk',
      baggageCheckedThrough: true,
    },
    documentUrl: 'https://www.qatarairways.com/en/services-checking-in.html',
    documentLabel: 'Qatar Airways Check-in / Rezervasyon',
  },
  {
    id: 'qr239',
    sequence: 6,
    group: 'return',
    flightCode: 'QR239',
    icaoCallsigns: ['QTR239'],
    airline: 'Qatar Airways',
    aircraftTypical: 'Airbus A320 / A321 / A330',
    bookingNo: '1638325666137289',
    primaryPnr: '57NAX5',
    departure: {
      iata: 'DOH',
      city: 'Doha',
      name: 'Hamad Uluslararası Havalimanı',
      country: 'Katar',
      terminal: 'Ana Terminal',
      timeZone: 'Asia/Qatar',
      tzLabel: 'UTC+3',
      lat: 25.2731,
      lng: 51.6081,
    },
    arrival: {
      iata: 'IST',
      city: 'İstanbul',
      name: 'İstanbul Havalimanı',
      country: 'Türkiye',
      terminal: 'Dış Hatlar',
      timeZone: 'Europe/Istanbul',
      tzLabel: 'UTC+3',
      lat: 41.2753,
      lng: 28.7519,
    },
    departureIso: '2027-01-04T07:35:00+03:00',
    arrivalIso: '2027-01-04T12:20:00+03:00',
    departureDisplay: '07:35',
    arrivalDisplay: '12:20',
    departureDateDisplay: '4 Ocak 2027',
    arrivalDateDisplay: '4 Ocak 2027',
    durationMinutes: 285,
    passengers: [
      { name: 'HIKMET SONMEZ', cabinClass: 'Ekonomi', eTicketNo: '157-5864276595', pnr: '57NAX5' },
      { name: 'MELIKE APTOURACHMAN', cabinClass: 'Ekonomi', eTicketNo: '157-5864276594', pnr: '57NAX5' },
    ],
    baggage: {
      personalItem: '1 parça (koltuk altı)',
      carryOn: '1 parça (max 50×37×25 cm)',
      checked: '25 kg / kişi (max 300 cm)',
      combinedCabinLimit: 'Kişisel eşya + kabin toplam max 7 kg',
      checkedThrough: true,
    },
    checkInAdvice: 'Bagajlar Doha aktarmasında İstanbul Havalimanı’na (IST) kadar otomatik aktarılır.',
    layoverAfter: {
      city: 'İstanbul (IST → SAW)',
      airport: 'Havalimanı Değişimi · Sabiha Gökçen',
      durationLabel: '5 sa 30 dk',
      baggageCheckedThrough: false,
      transferWarning:
        'Dikkat: QR239 İstanbul Havalimanı’na (IST) 12:20’de iner; Melike’nin PC1015 Köln uçuşu Sabiha Gökçen’den (SAW) 17:50’dedir. Bagaj alımı + İstanbul trafik geçişi için vakit kaybetmeden yola çıkın.',
    },
    documentUrl: 'https://www.qatarairways.com/en/services-checking-in.html',
    documentLabel: 'Qatar Airways Check-in / Rezervasyon',
  },
  {
    id: 'pc1015',
    sequence: 7,
    group: 'return',
    flightCode: 'PC1015',
    icaoCallsigns: ['PGT1015'],
    airline: 'Pegasus Airlines',
    aircraftTypical: 'Airbus A320neo / A321neo',
    primaryPnr: '2MYNDN',
    departure: {
      iata: 'SAW',
      city: 'İstanbul (Sabiha Gökçen)',
      name: 'İstanbul Sabiha Gökçen Havalimanı',
      country: 'Türkiye',
      terminal: 'Ana Terminal',
      timeZone: 'Europe/Istanbul',
      tzLabel: 'UTC+3',
      lat: 40.8986,
      lng: 29.3092,
    },
    arrival: {
      iata: 'CGN',
      city: 'Köln',
      name: 'Köln/Bonn Havalimanı',
      country: 'Almanya',
      terminal: 'Terminal 2',
      timeZone: 'Europe/Berlin',
      tzLabel: 'CET · UTC+1',
      lat: 50.8659,
      lng: 7.1427,
    },
    departureIso: '2027-01-04T17:50:00+03:00',
    arrivalIso: '2027-01-04T19:15:00+01:00',
    departureDisplay: '17:50',
    arrivalDisplay: '19:15',
    departureDateDisplay: '4 Ocak 2027',
    arrivalDateDisplay: '4 Ocak 2027',
    durationMinutes: 205,
    passengers: [{ name: 'MELIKE APTOURACHMAN', cabinClass: 'Ekonomi', pnr: '2MYNDN' }],
    baggage: {
      personalItem: 'Pegasus paketine göre kabin/koltuk altı bagaj',
      carryOn: 'Bilet paketine göre kontrol edin (Pegasus uygulaması)',
      checked: 'Pegasus rezervasyon yönetiminden bagaj hakkını doğrulayın',
    },
    checkInAdvice: 'Online check-in 28 Aralık 2026 saat 17:50’de açılır. Dış hatlar için en az 2.5 saat önce SAW’da olun.',
    onlineCheckInOpensIso: '2026-12-28T17:50:00+03:00',
    onlineCheckInLabel: '28 Aralık 2026 · 17:50',
    documentUrl: 'https://www.flypgs.com/online-check-in',
    documentLabel: 'Pegasus Online Check-in (PNR: 2MYNDN)',
  },
];

export function calculateFlightDistanceKm(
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
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

/**
 * Great-circle spherical interpolation between two lat/lng coordinates.
 * Returns intermediate geographic points for smooth curved radar flight arcs.
 */
export function buildGreatCirclePoints(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
  segments = 36,
): Array<{ lat: number; lng: number }> {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const toDeg = (r: number) => (r * 180) / Math.PI;

  const φ1 = toRad(lat1);
  const λ1 = toRad(lng1);
  const φ2 = toRad(lat2);
  const λ2 = toRad(lng2);

  const sinΔφ = Math.sin((φ2 - φ1) / 2);
  const sinΔλ = Math.sin((λ2 - λ1) / 2);
  const a = sinΔφ * sinΔφ + Math.cos(φ1) * Math.cos(φ2) * sinΔλ * sinΔλ;
  const δ = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  if (δ < 1e-6) return [{ lat: lat1, lng: lng1 }, { lat: lat2, lng: lng2 }];

  const pts: Array<{ lat: number; lng: number }> = [];
  for (let i = 0; i <= segments; i++) {
    const f = i / segments;
    const A = Math.sin((1 - f) * δ) / Math.sin(δ);
    const B = Math.sin(f * δ) / Math.sin(δ);
    const x = A * Math.cos(φ1) * Math.cos(λ1) + B * Math.cos(φ2) * Math.cos(λ2);
    const y = A * Math.cos(φ1) * Math.sin(λ1) + B * Math.cos(φ2) * Math.sin(λ2);
    const z = A * Math.sin(φ1) + B * Math.sin(φ2);
    const φ = Math.atan2(z, Math.sqrt(x * x + y * y));
    const λ = Math.atan2(y, x);
    pts.push({ lat: toDeg(φ), lng: toDeg(λ) });
  }
  return pts;
}

export function getFlightRadar24Url(flightCode: string): string {
  return `https://www.flightradar24.com/data/flights/${encodeURIComponent(flightCode.toLowerCase())}`;
}

export function getFlightAwareUrl(icaoCallsign: string): string {
  return `https://www.flightaware.com/live/flight/${encodeURIComponent(icaoCallsign.toUpperCase())}`;
}
