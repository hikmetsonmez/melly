import type { AppLanguage as AppLang } from '../i18n/types';
import type { TranslationResult } from '../types/bali';
import { parseJsonResponse } from './safeJson';

interface CuratedPhraseEntry {
  keys: string[];
  id: {
    translatedText: string;
    phonetic: string;
    literalMeaning: Record<AppLang, string>;
    balineseAlternative: string;
    culturalTip: Record<AppLang, string>;
  };
  ban: {
    translatedText: string;
    phonetic: string;
    literalMeaning: Record<AppLang, string>;
    balineseAlternative: string;
    culturalTip: Record<AppLang, string>;
  };
}

const CURATED_PHRASEBOOK: CuratedPhraseEntry[] = [
  {
    keys: ['hello', 'hi', 'merhaba', 'selam', 'hallo'],
    id: {
      translatedText: 'Halo, apa kabar?',
      phonetic: 'HA-lo, A-pa KA-bar?',
      literalMeaning: {
        en: 'Hello, what is the news (how are you)?',
        de: 'Hallo, wie geht es dir?',
        tr: 'Merhaba, nasılsınız?',
      },
      balineseAlternative: 'Om Swastiastu',
      culturalTip: {
        en: 'Adding a warm smile and "Selamat pagi/siang/sore" makes greetings extra polite across Bali.',
        de: 'Ein warmes Lächeln zusammen mit „Selamat pagi/siang/sore“ wirkt auf Bali besonders höflich.',
        tr: 'Bali’de sıcak bir gülümsemeyle selam vermek ve günün saatine göre selamlaşmak çok hoş karşılanır.',
      },
    },
    ban: {
      translatedText: 'Om Swastiastu',
      phonetic: 'Ohm swas-tee-AHS-too',
      literalMeaning: {
        en: 'May peace and blessings be upon you',
        de: 'Möge Frieden und Segen mit dir sein',
        tr: 'Huzur ve esenlik sizinle olsun',
      },
      balineseAlternative: 'Rahajeng semeng / rahajeng siang',
      culturalTip: {
        en: 'Place your palms together at chest height (anjali mudra) when greeting locals or temple staff.',
        de: 'Lege die Handflächen vor der Brust zusammen (Anjali Mudra) – Einheimische freuen sich sehr darüber.',
        tr: 'Avuç içlerini göğüs hizasında birleştirerek söylemek yerel halk tarafından çok saygılı karşılanır.',
      },
    },
  },
  {
    keys: ['thank you', 'thanks', 'teşekkürler', 'teşekkür ederim', 'danke', 'vielen dank'],
    id: {
      translatedText: 'Terima kasih banyak',
      phonetic: 'te-REE-ma KA-sih BAN-yak',
      literalMeaning: {
        en: 'Receive much love (thank you very much)',
        de: 'Vielen herzlichen Dank',
        tr: 'Çok teşekkür ederim',
      },
      balineseAlternative: 'Matur suksma',
      culturalTip: {
        en: 'Locals love when visitors say "Terima kasih" or Balinese "Suksma" at warungs and temples.',
        de: 'Einheimische freuen sich besonders über „Terima kasih“ oder balinesisches „Suksma“.',
        tr: 'Warung ve tapınaklarda "Terima kasih" ya da Balice "Suksma" demek çok sıcak bir etki bırakır.',
      },
    },
    ban: {
      translatedText: 'Matur suksma',
      phonetic: 'MA-toor SOOKS-ma',
      literalMeaning: {
        en: 'Heartfelt gratitude (thank you)',
        de: 'Herzlichen Dank',
        tr: 'Yürekten teşekkürler',
      },
      balineseAlternative: 'Suksma mewali (you are welcome)',
      culturalTip: {
        en: '"Matur suksma" is polite High Balinese suitable for elders, drivers, and temple hosts.',
        de: '„Matur suksma“ ist höfliches Hoch-Balinesisch und passt für Fahrer, Gastgeber und Tempel.',
        tr: '"Matur suksma" kibar Balicedir; şoförler, işletmeciler ve tapınak görevlileri için idealdir.',
      },
    },
  },
  {
    keys: ['how much', 'how much is this', 'ne kadar', 'bu ne kadar', 'fiyatı nedir', 'wie viel kostet das', 'was kostet das'],
    id: {
      translatedText: 'Permisi, ini harganya berapa?',
      phonetic: 'per-MEE-see, EE-nee har-GAN-ya be-RA-pa?',
      literalMeaning: {
        en: 'Excuse me, how much is the price of this?',
        de: 'Entschuldigung, wie viel kostet das?',
        tr: 'Afedersiniz, bunun fiyatı ne kadar?',
      },
      balineseAlternative: 'Kuda aji niki?',
      culturalTip: {
        en: 'Always open with "Permisi" (excuse me) and keep bargaining light and friendly at art markets.',
        de: 'Beginne immer freundlich mit „Permisi“ und verhandle auf Märkten entspannt mit einem Lächeln.',
        tr: 'Pazarlarda her zaman "Permisi" (afedersiniz) ile başlamak ve güler yüzlü pazarlık yapmak nezaket göstergesidir.',
      },
    },
    ban: {
      translatedText: 'Kuda aji niki?',
      phonetic: 'KOO-da A-jee NEE-kee?',
      literalMeaning: {
        en: 'How much is this worth?',
        de: 'Wie viel kostet dieses Stück?',
        tr: 'Bunun fiyatı ne kadar?',
      },
      balineseAlternative: 'Dados kirangin malih? (Can you lower it a bit?)',
      culturalTip: {
        en: 'Using Balinese at traditional markets in Ubud or Sukawati almost always brings a warm smile.',
        de: 'Ein paar Worte Balinesisch auf den Märkten in Ubud oder Sukawati zaubern sofort ein Lächeln hervor.',
        tr: 'Ubud veya Sukawati pazarlarında Balice fiyat sormak neredeyse her zaman samimi bir gülümseme getirir.',
      },
    },
  },
  {
    keys: ['no spicy', 'not spicy', 'acısız olsun', 'acı olmasın', 'nicht scharf', 'bitte nicht scharf'],
    id: {
      translatedText: 'Tolong tidak pedas ya',
      phonetic: 'TO-long TEE-dak pe-DAS ya',
      literalMeaning: {
        en: 'Please not spicy',
        de: 'Bitte nicht scharf',
        tr: 'Lütfen acısız olsun',
      },
      balineseAlternative: 'Sampunang lalah nggih',
      culturalTip: {
        en: 'Adding "ya" at the end softens requests in Indonesian and sounds warm and natural.',
        de: 'Ein angehängtes „ya“ macht Bitten im Indonesischen weicher und freundlicher.',
        tr: 'Cümlenin sonuna "ya" eklemek Endonezcede ricayı yumuşatır ve çok doğal duyulur.',
      },
    },
    ban: {
      translatedText: 'Sampunang lalah nggih',
      phonetic: 'sam-POO-nang LA-lah ngee',
      literalMeaning: {
        en: 'Please do not make it spicy',
        de: 'Bitte nicht scharf zubereiten',
        tr: 'Lütfen acı olmasın',
      },
      balineseAlternative: 'Tolong tidak pedas ya',
      culturalTip: {
        en: 'Balinese sambal matah can be fiery; ask for sambal on the side ("sambal pisah").',
        de: 'Balinesisches Sambal Matah kann sehr scharf sein – bestelle es bei Bedarf separat („sambal pisah“).',
        tr: 'Bali sambal sosları oldukça acı olabilir; isterseniz "sambal pisah" diyerek sosu ayrı isteyebilirsiniz.',
      },
    },
  },
  {
    keys: ['bill please', 'check please', 'hesap lütfen', 'die rechnung bitte', 'zahlen bitte'],
    id: {
      translatedText: 'Permisi, boleh minta bonnya?',
      phonetic: 'per-MEE-see, BO-leh MIN-ta BON-nya?',
      literalMeaning: {
        en: 'Excuse me, may I ask for the bill?',
        de: 'Entschuldigung, darf ich um die Rechnung bitten?',
        tr: 'Afedersiniz, hesabı alabilir miyim?',
      },
      balineseAlternative: 'Boleh minta bill-nya ya',
      culturalTip: {
        en: 'At small family warungs you often walk up to the counter to pay in cash (IDR).',
        de: 'In kleinen Familien-Warungs bezahlt man oft direkt an der Theke in bar (IDR).',
        tr: 'Küçük aile warunglarında genelde kasaya gidip nakit (IDR) ödeme yapılır.',
      },
    },
    ban: {
      translatedText: 'Tiang jagi naur nggih',
      phonetic: 'tee-ANG JA-gee NA-oor ngee',
      literalMeaning: {
        en: 'I would like to pay, please',
        de: 'Ich möchte bitte bezahlen',
        tr: 'Ödeme yapmak istiyorum, lütfen',
      },
      balineseAlternative: 'Permisi, boleh minta bonnya?',
      culturalTip: {
        en: 'Hand over banknotes with your right hand as a sign of respect.',
        de: 'Überreiche Geldscheine aus Höflichkeit immer mit der rechten Hand.',
        tr: 'Ödeme yaparken parayı sağ elinizle uzatmak Bali’de saygı göstergesidir.',
      },
    },
  },
  {
    keys: [
      'excuse me, may i have nasi campur with no peanuts and a fresh young coconut?',
      'entschuldigung, kann ich nasi campur ohne erdnüsse und eine frische kokosnuss bekommen?',
      'afedersiniz, fıstıksız nasi campur ve taze genç hindistan cevizi alabilir miyim?',
    ],
    id: {
      translatedText: 'Permisi, boleh pesan Nasi Campur tanpa kacang dan satu kelapa muda segar?',
      phonetic: 'per-MEE-see, BO-leh pe-SAN NA-see CHAM-poor TAN-pa KA-chang dan SA-too ke-LA-pa MOO-da se-GAR?',
      literalMeaning: {
        en: 'Excuse me, may I order Nasi Campur without peanuts and one fresh young coconut?',
        de: 'Entschuldigung, darf ich Nasi Campur ohne Erdnüsse und eine frische junge Kokosnuss bestellen?',
        tr: 'Afedersiniz, fıstıksız Nasi Campur ve bir taze genç hindistan cevizi sipariş edebilir miyim?',
      },
      balineseAlternative: 'Nunas Nasi Campur ten nganggen kacang lan kuud asiki',
      culturalTip: {
        en: 'If you have a peanut allergy, also add "Saya alergi kacang" so the kitchen skips peanut sauce.',
        de: 'Bei Erdnussallergie ergänze sicherheitshalber „Saya alergi kacang“.',
        tr: 'Fıstık alerjiniz varsa mutfağın soslara dikkat etmesi için "Saya alergi kacang" diye ekleyin.',
      },
    },
    ban: {
      translatedText: 'Ampura, tiang nunas Nasi Campur ten nganggen kacang lan kuud asiki nggih',
      phonetic: 'am-POO-ra, tee-ANG NOO-nas NA-see CHAM-poor ten NGANG-gen KA-chang lan KOO-ood a-SEE-kee ngee',
      literalMeaning: {
        en: 'Excuse me, I would like Nasi Campur without peanuts and one young coconut, please',
        de: 'Entschuldigung, ich hätte gern Nasi Campur ohne Erdnüsse und eine junge Kokosnuss',
        tr: 'Afedersiniz, fıstıksız Nasi Campur ve bir genç hindistan cevizi rica ediyorum',
      },
      balineseAlternative: 'Permisi, Nasi Campur tanpa kacang dan kelapa muda satu',
      culturalTip: {
        en: '"Kuud" is the Balinese word for fresh young coconut, prized across island warungs.',
        de: '„Kuud“ ist das balinesische Wort für frische junge Kokosnuss.',
        tr: '"Kuud", Bali genelinde warunglarda çok sevilen taze genç hindistan cevizinin Balice adıdır.',
      },
    },
  },
  {
    keys: [
      'hello, on the way back to ubud could we stop at a local coffee garden?',
      'hallo, können wir auf dem rückweg nach ubud kurz an einem kaffeegarten anhalten?',
      'merhaba, ubud’a dönerken yol üzerindeki yerel bir kahve bahçesinde durabilir miyiz?',
      'merhaba, ubud\'a dönerken yol üzerindeki yerel bir kahve bahçesinde durabilir miyiz?',
    ],
    id: {
      translatedText: 'Halo, dalam perjalanan kembali ke Ubud, boleh kita mampir sebentar di kebun kopi lokal?',
      phonetic: 'HA-lo, DA-lam per-ja-LA-nan kem-BA-lee ke OO-bood, BO-leh KEE-ta MAM-pir se-ben-TAR dee ke-BOON KO-pee LO-kal?',
      literalMeaning: {
        en: 'Hello, on the trip back to Ubud, may we stop briefly at a local coffee garden?',
        de: 'Hallo, können wir auf dem Rückweg nach Ubud kurz bei einem lokalen Kaffeegarten anhalten?',
        tr: 'Merhaba, Ubud’a dönüş yolunda yerel bir kahve bahçesine kısaca uğrayabilir miyiz?',
      },
      balineseAlternative: 'Swastiastu, raris simpang ring kebun kopi dumun nggih',
      culturalTip: {
        en: 'Private Bali drivers happily make scenic detours—mention it before setting off so they can plan around traffic.',
        de: 'Private Fahrer auf Bali machen gern Zwischenstopps – kündige es am besten vor der Abfahrt an.',
        tr: 'Bali’deki özel şoförler yol üstü duraklamaları memnuniyetle yapar; yola çıkmadan söylemeniz trafiği planlamalarını kolaylaştırır.',
      },
    },
    ban: {
      translatedText: 'Om Swastiastu, mawali ka Ubud dados simpang ring kebun kopi lokal dumun nggih?',
      phonetic: 'Ohm swas-tee-AHS-too, ma-WA-lee ka OO-bood DA-dos SIM-pang ring ke-BOON KO-pee LO-kal DOO-moon ngee?',
      literalMeaning: {
        en: 'Hello, returning to Ubud may we stop by a local coffee garden first?',
        de: 'Hallo, dürfen wir auf dem Rückweg nach Ubud zuerst bei einem Kaffeegarten vorbeischauen?',
        tr: 'Merhaba, Ubud’a dönerken önce yerel bir kahve bahçesine uğrayabilir miyiz?',
      },
      balineseAlternative: 'Dalam perjalanan ke Ubud, boleh mampir ke kebun kopi?',
      culturalTip: {
        en: 'Ask for traditional Bali Arabica (Kopi Bali) from Kintamani for an authentic volcanic highland roast.',
        de: 'Probiere unbedingt traditionellen Kintamani-Arabica (Kopi Bali) aus dem Vulkanhochland.',
        tr: 'Volkanik yayla kavrumu için geleneksel Kintamani Arabica kahvesini (Kopi Bali) mutlaka deneyin.',
      },
    },
  },
  {
    keys: [
      'good morning! is it respectful to take photos from outside this courtyard?',
      'guten morgen! ist es respektvoll, von außerhalb dieses hofes fotos zu machen?',
      'günaydın! bu avlunun dışından fotoğraf çekmem saygılı olur mu?',
    ],
    id: {
      translatedText: 'Selamat pagi! Apakah sopan jika saya mengambil foto dari luar halaman ini?',
      phonetic: 'se-LA-mat PA-gee! A-pa-kah SO-pan JEE-ka SA-ya meng-AM-bil FO-to DA-ree LOO-ar ha-LA-man EE-nee?',
      literalMeaning: {
        en: 'Good morning! Is it polite if I take photos from outside this courtyard?',
        de: 'Guten Morgen! Ist es höflich, wenn ich von außerhalb dieses Hofes Fotos mache?',
        tr: 'Günaydın! Bu avlunun dışından fotoğraf çekmem saygılı olur mu?',
      },
      balineseAlternative: 'Rahajeng semeng! Dados tiang ngambil foto saking jaba niki?',
      culturalTip: {
        en: 'Never step in front of people praying, keep your head lower than seated priests, and turn flash off.',
        de: 'Tritt nie vor Betende, schalte den Blitz aus und halte dich nicht höher als sitzende Priester.',
        tr: 'İbadet edenlerin önüne geçmeyin, flaşı kapatın ve tapınak içinde her zaman sarong ile şal takın.',
      },
    },
    ban: {
      translatedText: 'Rahajeng semeng! Dados tiang ngambil foto saking jaba niki nggih?',
      phonetic: 'ra-HA-jeng se-MENG! DA-dos tee-ANG NGAM-bil FO-to SA-king JA-ba NEE-kee ngee?',
      literalMeaning: {
        en: 'Good morning! May I take photos from the outer courtyard here?',
        de: 'Guten Morgen! Darf ich von diesem äußeren Hof aus Fotos machen?',
        tr: 'Günaydın! Bu dış avludan fotoğraf çekebilir miyim?',
      },
      balineseAlternative: 'Selamat pagi, boleh foto dari luar sini?',
      culturalTip: {
        en: 'Asking permission at active temples like Besakih or Tirta Empul is deeply appreciated by temple guardians.',
        de: 'An aktiven Tempeln wie Besakih oder Tirta Empul wird das höfliche Nachfragen sehr geschätzt.',
        tr: 'Besakih veya Tirta Empul gibi aktif tapınaklarda izin istemek görevliler tarafından çok takdir edilir.',
      },
    },
  },
  {
    keys: [
      'this handwoven sarong is lovely. what is your best price if i take two?',
      'dieser handgewebte sarong ist wunderschön. was ist ihr bester preis für zwei?',
      'bu el dokuması sarong çok güzel. i̇ki tane alırsam son fiyatınız ne olur?',
      'bu el dokuması sarong çok güzel. iki tane alırsam son fiyatınız ne olur?',
    ],
    id: {
      translatedText: 'Sarong tenun ini bagus sekali. Berapa harga terbaiknya kalau saya ambil dua?',
      phonetic: 'SA-rong te-NOON EE-nee BA-goos se-KA-lee. Be-RA-pa HAR-ga ter-BA-ik-nya KA-lau SA-ya AM-bil DOO-a?',
      literalMeaning: {
        en: 'This woven sarong is very lovely. What is the best price if I take two?',
        de: 'Dieser gewebte Sarong ist wunderschön. Was ist der beste Preis, wenn ich zwei nehme?',
        tr: 'Bu dokuma sarong çok güzel. İki tane alırsam en iyi fiyatınız ne olur?',
      },
      balineseAlternative: 'Kamen tenun niki becik pisan. Kuda aji becik yening tiang numbas kalih?',
      culturalTip: {
        en: 'Genuine handwoven Balinese ikat or songket takes weeks to craft—negotiate respectfully.',
        de: 'Echtes handgewebtes Ikat oder Songket braucht Wochen an Handarbeit – bitte fair verhandeln.',
        tr: 'Gerçek el dokuması ikat veya songket kumaşların yapımı haftalar sürer; nazik ve adil pazarlık yapın.',
      },
    },
    ban: {
      translatedText: 'Kamen tenun niki becik pisan. Kuda ajinipun yening tiang numbas kalih?',
      phonetic: 'KA-men te-NOON NEE-kee be-CHEEK PEE-san. KOO-da a-jee-NEE-poon ye-NING tee-ANG NOOM-bas KA-lih?',
      literalMeaning: {
        en: 'This woven sarong is very beautiful. What is the price if I buy two?',
        de: 'Dieser gewebte Sarong ist sehr schön. Was kostet es, wenn ich zwei kaufe?',
        tr: 'Bu dokuma sarong çok güzel. İki tane alırsam fiyatı ne olur?',
      },
      balineseAlternative: 'Sarong ini bagus sekali, boleh kurang kalau ambil dua?',
      culturalTip: {
        en: 'In Balinese, a traditional temple wrap sarong is called a "kamen".',
        de: 'Auf Balinesisch heißt der traditionelle Tempel-Sarong „Kamen“.',
        tr: 'Balicede geleneksel tapınak saronguna "kamen" adı verilir.',
      },
    },
  },
];

function normalizePhraseKey(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/['’`]/g, "'")
    .replace(/\s+/g, ' ');
}

function findCuratedPhrase(
  text: string,
  targetLang: string,
  uiLang: AppLang,
): TranslationResult | null {
  if (targetLang !== 'id' && targetLang !== 'ban') return null;
  const normalized = normalizePhraseKey(text);
  const entry = CURATED_PHRASEBOOK.find((item) => item.keys.includes(normalized));
  if (!entry) return null;

  const variant = targetLang === 'ban' ? entry.ban : entry.id;
  const politenessLabel =
    uiLang === 'tr' ? 'Kibar ve günlük' : uiLang === 'de' ? 'Höflich & alltäglich' : 'Polite everyday';
  return {
    translatedText: variant.translatedText,
    phoneticGuide: variant.phonetic,
    literalMeaning: variant.literalMeaning[uiLang],
    politenessLevel: politenessLabel,
    localAlternate: variant.balineseAlternative,
    culturalTip: variant.culturalTip[uiLang],
  };
}

function syllabifyWord(word: string): string[] {
  const clean = word.toLowerCase();
  if (clean.length <= 3) return [clean];
  // Match Indonesian/Balinese CV / CVC / V syllable patterns
  const matches = clean.match(/[^aeiou]*(?:ng|ny|sy|kh)?[aeiou]+(?:(?:ng|ny|sy|kh)(?![aeiou])|[^aeiou](?![aeiou]))?/gi);
  if (!matches || matches.length === 0) return [clean];
  return matches.filter(Boolean);
}

function transcribeSyllableForReader(syllable: string, readerLang: AppLang): string {
  let s = syllable.toLowerCase();
  // Indonesian & Balinese phonetic rules:
  // 'c' is always pronounced 'ch' (TR: 'ç', DE: 'tsch', EN: 'ch')
  // 'j' is pronounced like English 'j' (TR: 'c', DE: 'dsch', EN: 'j')
  // 'sy' is 'sh' (TR: 'ş', DE: 'sch', EN: 'sh')
  // 'ny' is palatal 'ny'
  // 'u' is 'oo' in EN, 'u' in TR/DE
  // 'i' is 'ee' in EN, 'i' in TR/DE
  if (readerLang === 'tr') {
    s = s
      .replace(/sy/g, 'ş')
      .replace(/c/g, 'ç')
      .replace(/j/g, 'c')
      .replace(/w/g, 'v');
    return s;
  }
  if (readerLang === 'de') {
    s = s
      .replace(/sy/g, 'sch')
      .replace(/c/g, 'tsch')
      .replace(/j/g, 'dsch')
      .replace(/y/g, 'j');
    return s;
  }
  // English phonetic approximation
  s = s
    .replace(/sy/g, 'sh')
    .replace(/c/g, 'ch')
    .replace(/ai/g, 'eye')
    .replace(/au/g, 'ow')
    .replace(/u/g, 'oo')
    .replace(/i/g, 'ee');
  return s;
}

/**
 * Generates an easy-to-read syllable-by-syllable pronunciation guide for
 * Indonesian / Balinese (or any Latin-script translation) tailored to how
 * English, German, or Turkish speakers read letters.
 */
export function buildPhoneticGuide(
  translatedText: string,
  targetLang: string,
  readerLang: AppLang,
): string {
  const cleaned = translatedText.trim();
  if (!cleaned) return '';

  // For non-Latin scripts (ja/ko/zh), only return when non-empty Latin text exists
  if (['ja', 'ko', 'zh'].includes(targetLang) && !/[a-zA-Z]/.test(cleaned)) {
    return '';
  }

  const tokens = cleaned.split(/\s+/);
  const formatted = tokens.map((token) => {
    const match = token.match(/^([^a-zA-ZÀ-ÿ]*)([a-zA-ZÀ-ÿ'-]+)([^a-zA-ZÀ-ÿ]*)$/);
    if (!match) return token;
    const [, lead, core, trail] = match;
    if (core.length <= 2) {
      return `${lead}${transcribeSyllableForReader(core, readerLang)}${trail}`;
    }
    const rawSyllables = syllabifyWord(core);
    const stressIdx = rawSyllables.length >= 2 ? rawSyllables.length - 2 : 0;
    const rendered = rawSyllables.map((syl, idx) => {
      const mapped = transcribeSyllableForReader(syl, readerLang);
      return idx === stressIdx && rawSyllables.length >= 2
        ? mapped.toLocaleUpperCase(readerLang === 'tr' ? 'tr' : readerLang === 'de' ? 'de' : 'en')
        : mapped;
    });
    return `${lead}${rendered.join('-')}${trail}`;
  });

  return formatted.join(' ');
}

function mapToMyMemoryCode(code: string): string {
  switch (code) {
    case 'ban':
      return 'id';
    case 'zh':
      return 'zh-CN';
    default:
      return code;
  }
}

function buildFallbackNote(targetLang: string, uiLang: AppLang): string {
  if (targetLang === 'ban') {
    if (uiLang === 'tr') {
      return 'Endonezce (Bahasa Indonesia) Bali’nin her yerinde akıcı olarak anlaşılır; yerel selamlamalarda "Om Swastiastu" ve "Suksma" ekleyebilirsiniz.';
    }
    if (uiLang === 'de') {
      return 'Indonesisch (Bahasa Indonesia) wird überall auf Bali verstanden – ergänze gern balinesische Grüße wie „Om Swastiastu“ oder „Suksma“.';
    }
    return 'Indonesian (Bahasa Indonesia) is understood everywhere in Bali—pair it with Balinese greetings like "Om Swastiastu" or "Suksma".';
  }
  if (uiLang === 'tr') {
    return 'Bali’de cümlelere "Permisi" (afedersiniz) ile başlamak ve "Terima kasih" ile bitirmek çok nazik karşılanır.';
  }
  if (uiLang === 'de') {
    return 'Beginne Anfragen auf Bali gern mit „Permisi“ (Entschuldigung) und beende sie mit „Terima kasih“ (Danke).';
  }
  return 'Opening with "Permisi" (excuse me) and closing with "Terima kasih" (thank you) is always warmly received across Bali.';
}

async function fetchPublicTranslationFallback(
  text: string,
  sourceLang: string,
  targetLang: string,
  uiLang: AppLang,
  signal: AbortSignal,
): Promise<TranslationResult> {
  const srcCode = mapToMyMemoryCode(sourceLang);
  const tgtCode = mapToMyMemoryCode(targetLang);

  const politenessLabel =
    uiLang === 'tr' ? 'Kibar ve günlük' : uiLang === 'de' ? 'Höflich & alltäglich' : 'Polite everyday';

  if (srcCode === tgtCode) {
    return {
      translatedText: text,
      phoneticGuide: buildPhoneticGuide(text, targetLang, uiLang),
      literalMeaning: '',
      politenessLevel: politenessLabel,
      localAlternate: '',
      culturalTip: buildFallbackNote(targetLang, uiLang),
    };
  }

  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(
    `${srcCode}|${tgtCode}`,
  )}`;
  const res = await fetch(url, { signal });
  const parsed = await parseJsonResponse<{
    responseStatus?: number;
    responseData?: { translatedText?: string };
  }>(res);

  const translated = parsed.data?.responseData?.translatedText?.trim();
  if (!parsed.ok || !translated) {
    throw new Error('Translation upstream unavailable');
  }

  return {
    translatedText: translated,
    phoneticGuide: buildPhoneticGuide(translated, targetLang, uiLang),
    literalMeaning: '',
    politenessLevel: politenessLabel,
    localAlternate: targetLang === 'ban' ? 'Om Swastiastu / Matur suksma' : '',
    culturalTip: buildFallbackNote(targetLang, uiLang),
  };
}

export interface TranslateBaliParams {
  text: string;
  sourceLang: string;
  targetLang: string;
  uiLang: AppLang;
  tone?: 'polite' | 'casual' | 'formal';
  signal: AbortSignal;
  fallbackErrorMessage: string;
}

/**
 * Translates via /api/translate first using safe JSON parsing; if the backend
 * returns a non-JSON page (e.g. "The page could not be found") or is temporarily
 * unavailable, seamlessly falls back to the offline Bali phrasebook and
 * CORS-enabled public translation so users never see raw JSON syntax errors.
 */
export async function translateBaliResilient({
  text,
  sourceLang,
  targetLang,
  uiLang,
  tone = 'polite',
  signal,
  fallbackErrorMessage,
}: TranslateBaliParams): Promise<TranslationResult> {
  const cleaned = text.trim();

  try {
    const res = await fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: cleaned,
        sourceLang,
        targetLang,
        uiLang,
        tone,
      }),
      signal,
    });

    const parsed = await parseJsonResponse<TranslationResult & { error?: string }>(res);
    if (parsed.ok && parsed.isJson && parsed.data?.translatedText) {
      return {
        ...parsed.data,
        phoneticGuide:
          parsed.data.phoneticGuide?.trim() ||
          buildPhoneticGuide(parsed.data.translatedText, targetLang, uiLang),
      };
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    // Fall through to curated phrasebook / public translation fallback.
  }

  const curated = findCuratedPhrase(cleaned, targetLang, uiLang);
  if (curated) {
    return {
      ...curated,
      phoneticGuide:
        curated.phoneticGuide?.trim() ||
        buildPhoneticGuide(curated.translatedText, targetLang, uiLang),
    };
  }

  try {
    return await fetchPublicTranslationFallback(cleaned, sourceLang, targetLang, uiLang, signal);
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    throw new Error(fallbackErrorMessage);
  }
}
