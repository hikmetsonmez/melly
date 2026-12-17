import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  Maximize2,
  Phone,
  Search,
  ShieldAlert,
  Volume2,
  X,
} from 'lucide-react';
import {
  getLocalizedEmergencyContacts,
  getLocalizedEmergencyPhrases,
} from '../data/localizedData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  getContactCategoryLabel,
  getEmergencyCategoryLabel,
} from '../i18n/translations';
import type { EmergencyCategory, EmergencyContact, EmergencyPhrase } from '../types/bali';
import { speakOffline } from '../utils/speech';

const PHRASE_CATEGORIES: Array<'All' | EmergencyCategory> = [
  'All',
  'Urgent & Safety',
  'Medical & Symptoms',
  'Allergies & Pharmacy',
  'Police & Lost Items',
  'Everyday & Transport',
];

const CONTACT_FILTERS: Array<'All' | EmergencyContact['category']> = [
  'All',
  'Emergency Line',
  '24/7 Hospital',
  'Tourist Support',
];

export function EmergencySection() {
  const { lang, t } = useLanguage();
  const [contactFilter, setContactFilter] =
    useState<'All' | EmergencyContact['category']>('All');
  const [phraseCategory, setPhraseCategory] = useState<'All' | EmergencyCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [flashcardPhrase, setFlashcardPhrase] = useState<EmergencyPhrase | null>(null);

  const localeCode = lang === 'tr' ? 'tr' : lang === 'de' ? 'de' : 'en';
  const contacts = useMemo(() => getLocalizedEmergencyContacts(lang), [lang]);
  const phrases = useMemo(() => getLocalizedEmergencyPhrases(lang), [lang]);

  useEffect(() => {
    if (!flashcardPhrase) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setFlashcardPhrase(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [flashcardPhrase]);

  const filteredContacts = useMemo(() => {
    if (contactFilter === 'All') return contacts;
    return contacts.filter((c) => c.category === contactFilter);
  }, [contactFilter, contacts]);

  const filteredPhrases = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase(localeCode);
    return phrases.filter((phrase) => {
      if (phraseCategory !== 'All' && phrase.category !== phraseCategory) return false;
      if (!q) return true;
      return (
        phrase.english.toLocaleLowerCase(localeCode).includes(q) ||
        phrase.indonesian.toLocaleLowerCase(localeCode).includes(q) ||
        (phrase.balinese?.toLocaleLowerCase(localeCode).includes(q) ?? false) ||
        phrase.phonetic.toLocaleLowerCase(localeCode).includes(q) ||
        getEmergencyCategoryLabel(phrase.category, lang)
          .toLocaleLowerCase(localeCode)
          .includes(q)
      );
    });
  }, [phraseCategory, searchQuery, phrases, lang, localeCode]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard failures gracefully
    }
  };

  const handleSpeakOffline = async (phrase: EmergencyPhrase) => {
    setSpeakingId(phrase.id);
    try {
      await speakOffline(phrase.indonesian, 'id');
    } catch {
      // Device does not support speechSynthesis
    } finally {
      setSpeakingId(null);
    }
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-semibold text-[#FCA5A5]">{t.emergency.kicker}</p>
          <h1 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F3F5F2]">
            {t.emergency.heading}
          </h1>
          <p className="mt-1.5 text-sm text-[#A8BEB4] max-w-2xl">{t.emergency.subtitle}</p>
        </div>

        <a
          href="tel:112"
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>{t.emergency.call112Btn}</span>
        </a>
      </div>

      {/* Emergency Contacts & Hospitals */}
      <section aria-labelledby="contacts-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2
              id="contacts-heading"
              className="font-display text-2xl font-bold text-[#F3F5F2]"
            >
              {t.emergency.contactsHeading}
            </h2>
            <p className="text-xs text-[#8BA398] mt-0.5">{t.emergency.contactsSubtitle}</p>
          </div>

          <div className="inline-flex p-1 bg-[#0D1C17] border border-[#1E372D] rounded-lg self-start sm:self-auto overflow-x-auto">
            {CONTACT_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setContactFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  contactFilter === cat
                    ? 'bg-[#E5A93B] text-[#07110E] font-semibold'
                    : 'text-[#A8BEB4] hover:text-[#F3F5F2]'
                }`}
              >
                {cat === 'All' ? t.common.all : getContactCategoryLabel(cat, lang)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredContacts.map((contact) => {
            const isPrimaryHotline = contact.category === 'Emergency Line';
            const mapsUrl = contact.mapsQuery
              ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapsQuery)}`
              : null;

            return (
              <article
                key={contact.id}
                className="flex flex-col justify-between rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#8BA398]">
                    <span>{getContactCategoryLabel(contact.category, lang)}</span>
                    <span>{contact.hours}</span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold text-[#F3F5F2]">
                    {contact.name}
                  </h3>
                  <p className="text-xs text-[#7F968B]">{contact.indonesianName}</p>

                  <p
                    className={`mt-3 font-mono text-2xl font-semibold tracking-tight tabular-nums ${
                      isPrimaryHotline ? 'text-[#FCA5A5]' : 'text-[#E5A93B]'
                    }`}
                  >
                    {contact.number}
                  </p>

                  <p className="mt-2 text-xs text-[#A8BEB4] leading-relaxed">
                    {contact.description}
                  </p>
                  <p className="mt-1.5 text-[11px] text-[#7F968B]">
                    {t.emergency.regionPrefix} {contact.region}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-[#1A3128] flex flex-wrap items-center gap-2">
                  <a
                    href={`tel:${contact.dialNumber}`}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      isPrimaryHotline
                        ? 'text-white bg-[#DC2626] hover:bg-[#B91C1C]'
                        : 'text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57]'
                    }`}
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.emergency.callBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => void handleCopy(contact.id, contact.number)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F3F5F2] bg-[#13261F] border border-[#244236] hover:bg-[#1A342A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedId === contact.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#6EE7B7]" aria-hidden="true" />
                        <span>{t.common.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.common.copy}</span>
                      </>
                    )}
                  </button>

                  {mapsUrl && (
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-[#E5A93B] hover:text-[#F2BC57] hover:underline whitespace-nowrap shrink-0 ml-auto"
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.common.map}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Offline Phrasebook */}
      <section aria-labelledby="phrasebook-heading" className="space-y-5">
        <div>
          <h2
            id="phrasebook-heading"
            className="font-display text-2xl font-bold text-[#F3F5F2]"
          >
            {t.emergency.phrasebookHeading}
          </h2>
          <p className="mt-0.5 text-xs text-[#8BA398]">{t.emergency.phrasebookSubtitle}</p>
        </div>

        <div className="space-y-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7F968B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.emergency.searchPlaceholder}
              aria-label={t.emergency.searchAria}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#0D1C17] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#637C71] focus:border-[#E5A93B] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {PHRASE_CATEGORIES.map((cat) => {
              const active = phraseCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setPhraseCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#E5A93B] text-[#07110E] font-semibold'
                      : 'bg-[#0D1C17] border border-[#1E372D] text-[#A8BEB4] hover:border-[#2E5445] hover:text-[#F3F5F2]'
                  }`}
                >
                  {cat === 'All' ? t.common.all : getEmergencyCategoryLabel(cat, lang)}
                </button>
              );
            })}
          </div>
        </div>

        {filteredPhrases.length === 0 ? (
          <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-10 text-center">
            <p className="font-display text-base font-semibold text-[#F3F5F2]">
              {t.emergency.noPhraseMatch}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setPhraseCategory('All');
              }}
              className="mt-3 px-4 py-2 text-xs font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg cursor-pointer"
            >
              {t.emergency.showAllPhrasesBtn}
            </button>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] divide-y divide-[#1A3128]">
            {filteredPhrases.map((phrase) => (
              <div
                key={phrase.id}
                className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#10231C] transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#8BA398]">
                    <span>{getEmergencyCategoryLabel(phrase.category, lang)}</span>
                    {phrase.urgent && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#FCA5A5]">
                          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.emergency.urgentTag}</span>
                        </span>
                      </>
                    )}
                  </div>

                  <p className="mt-1 text-sm font-medium text-[#A8BEB4]">{phrase.english}</p>
                  <p className="mt-1 font-display text-lg font-bold text-[#F3F5F2] leading-snug">
                    {phrase.indonesian}
                  </p>
                  {phrase.balinese && (
                    <p className="mt-0.5 text-xs text-[#A8BEB4]">
                      {t.emergency.balineseLabel}{' '}
                      <span className="font-medium text-[#E5A93B]">{phrase.balinese}</span>
                    </p>
                  )}
                  <p className="mt-1 font-mono text-xs text-[#6EE7B7]">{phrase.phonetic}</p>
                  {phrase.note && <p className="mt-1.5 text-xs text-[#7F968B]">{phrase.note}</p>}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleSpeakOffline(phrase)}
                    disabled={speakingId === phrase.id}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F3F5F2] bg-[#13261F] border border-[#244236] hover:bg-[#1A342A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                    <span>{speakingId === phrase.id ? t.common.speaking : t.common.listen}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleCopy(phrase.id, phrase.indonesian)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#D6E1DB] bg-[#0A1712] border border-[#244236] hover:border-[#E5A93B]/60 hover:text-[#F3F5F2] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedId === phrase.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#6EE7B7]" aria-hidden="true" />
                        <span>{t.common.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.common.copy}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setFlashcardPhrase(phrase)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.emergency.showCardBtn}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* High-Contrast Show Local Emergency Flashcard Modal */}
      {flashcardPhrase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.emergency.flashcardAria}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040B09] p-6 text-[#F3F5F2]"
          onClick={() => setFlashcardPhrase(null)}
        >
          <button
            type="button"
            onClick={() => setFlashcardPhrase(null)}
            aria-label={t.emergency.closeFlashcardAria}
            className="absolute top-6 right-6 h-11 w-11 rounded-full bg-[#13261F] border border-[#244236] hover:bg-[#1C382D] flex items-center justify-center cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="max-w-3xl text-center space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm font-medium text-[#E5A93B]">
              {getEmergencyCategoryLabel(flashcardPhrase.category, lang)}
            </p>
            <p className="font-display text-4xl sm:text-6xl font-bold leading-tight text-balance">
              {flashcardPhrase.indonesian}
            </p>
            <p className="font-mono text-base sm:text-lg text-[#6EE7B7]">
              {flashcardPhrase.phonetic}
            </p>
            <p className="text-base text-[#A8BEB4] pt-5 border-t border-[#1E372D]">
              {flashcardPhrase.english}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => void handleSpeakOffline(flashcardPhrase)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors cursor-pointer"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span>{t.emergency.playPronunciation}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
