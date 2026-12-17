import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Bookmark,
  Check,
  Copy,
  Maximize2,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppLanguage } from '../i18n/types';
import type { SavedTranslation, TranslationResult } from '../types/bali';
import { translateBaliResilient } from '../utils/baliTranslate';
import { speakWithGeminiOrFallback, type SpeechSpeed } from '../utils/speech';

interface TranslatorSectionProps {
  savedTranslations: SavedTranslation[];
  onSaveTranslation: (item: SavedTranslation) => void;
  onDeleteSavedTranslation: (id: string) => void;
}

const LANGUAGE_LABELS: Record<AppLanguage, Array<{ code: string; label: string }>> = {
  en: [
    { code: 'en', label: 'English' },
    { code: 'id', label: 'Indonesian (Bahasa Indonesia)' },
    { code: 'ban', label: 'Balinese (Basa Bali)' },
    { code: 'de', label: 'German' },
    { code: 'tr', label: 'Turkish' },
    { code: 'fr', label: 'French' },
    { code: 'es', label: 'Spanish' },
    { code: 'ja', label: 'Japanese' },
    { code: 'ko', label: 'Korean' },
    { code: 'zh', label: 'Chinese (Mandarin)' },
  ],
  de: [
    { code: 'de', label: 'Deutsch' },
    { code: 'id', label: 'Indonesisch (Bahasa Indonesia)' },
    { code: 'ban', label: 'Balinesisch (Basa Bali)' },
    { code: 'en', label: 'Englisch' },
    { code: 'tr', label: 'Türkisch' },
    { code: 'fr', label: 'Französisch' },
    { code: 'es', label: 'Spanisch' },
    { code: 'ja', label: 'Japanisch' },
    { code: 'ko', label: 'Koreanisch' },
    { code: 'zh', label: 'Chinesisch (Mandarin)' },
  ],
  tr: [
    { code: 'tr', label: 'Türkçe' },
    { code: 'id', label: 'Endonezce (Bahasa Indonesia)' },
    { code: 'ban', label: 'Balice (Basa Bali)' },
    { code: 'en', label: 'İngilizce' },
    { code: 'de', label: 'Almanca' },
    { code: 'fr', label: 'Fransızca' },
    { code: 'es', label: 'İspanyolca' },
    { code: 'ja', label: 'Japonca' },
    { code: 'ko', label: 'Korece' },
    { code: 'zh', label: 'Çince (Mandarin)' },
  ],
};

export function TranslatorSection({
  savedTranslations,
  onSaveTranslation,
  onDeleteSavedTranslation,
}: TranslatorSectionProps) {
  const { lang, t } = useLanguage();
  const [sourceLang, setSourceLang] = useState<string>(lang);
  const [targetLang, setTargetLang] = useState<string>('id');
  const [tone, setTone] = useState<'polite' | 'casual' | 'formal'>('polite');
  const [inputText, setInputText] = useState('');
  const [liveMode, setLiveMode] = useState(true);

  const [result, setResult] = useState<TranslationResult | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showLargeCard, setShowLargeCard] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);
  const languages = useMemo(() => LANGUAGE_LABELS[lang], [lang]);

  // Sync source language when user switches UI language (EN / DE / TR)
  useEffect(() => {
    setSourceLang((prev) => {
      if (prev === 'en' || prev === 'de' || prev === 'tr') {
        return lang;
      }
      return prev;
    });
  }, [lang]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!showLargeCard) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowLargeCard(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showLargeCard]);

  const runTranslation = useCallback(
    async (
      textToTranslate: string,
      src: string,
      tgt: string,
      reg: 'polite' | 'casual' | 'formal',
    ) => {
      const cleaned = textToTranslate.trim();
      if (!cleaned) {
        setResult(null);
        setErrorMessage(null);
        setIsTranslating(false);
        return;
      }

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsTranslating(true);
      setErrorMessage(null);

      try {
        const data = await translateBaliResilient({
          text: cleaned,
          sourceLang: src,
          targetLang: tgt,
          uiLang: lang,
          tone: reg,
          signal: controller.signal,
          fallbackErrorMessage: t.translator.errorFallback,
        });
        if (abortControllerRef.current === controller) {
          setResult(data);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        if (abortControllerRef.current === controller) {
          setErrorMessage(t.translator.errorFallback);
        }
      } finally {
        if (abortControllerRef.current === controller) {
          setIsTranslating(false);
        }
      }
    },
    [lang, t.translator.errorFallback],
  );

  useEffect(() => {
    if (!liveMode) return;
    if (!inputText.trim()) {
      setResult(null);
      setErrorMessage(null);
      return;
    }
    const timer = window.setTimeout(() => {
      void runTranslation(inputText, sourceLang, targetLang, tone);
    }, 550);

    return () => window.clearTimeout(timer);
  }, [inputText, sourceLang, targetLang, tone, liveMode, runTranslation]);

  const handleSwapLanguages = () => {
    const prevSource = sourceLang;
    const prevTarget = targetLang;
    setSourceLang(prevTarget);
    setTargetLang(prevSource);
    if (result?.translatedText) {
      setInputText(result.translatedText);
    }
  };

  const handleSpeak = async (text: string, langCode: string, speed: SpeechSpeed = 'normal') => {
    setIsSpeaking(true);
    try {
      await speakWithGeminiOrFallback(text, langCode, false, speed);
    } finally {
      setIsSpeaking(false);
    }
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleSaveCurrent = () => {
    if (!result || !inputText.trim()) return;
    onSaveTranslation({
      id: `tr-${Date.now()}`,
      sourceLang,
      targetLang,
      sourceText: inputText.trim(),
      result,
      createdAt: new Date().toISOString(),
    });
  };

  const isAlreadySaved = Boolean(
    result &&
      savedTranslations.some(
        (s) =>
          s.sourceText.toLowerCase() === inputText.trim().toLowerCase() &&
          s.targetLang === targetLang,
      ),
  );

  const getLanguageLabel = (code: string) =>
    languages.find((l) => l.code === code)?.label ?? code;

  const toneOptions: Array<{ value: 'polite' | 'casual' | 'formal'; label: string }> = [
    { value: 'polite', label: t.translator.tonePolite },
    { value: 'casual', label: t.translator.toneCasual },
    { value: 'formal', label: t.translator.toneFormal },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#E5A93B]">{t.translator.kicker}</p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F3F5F2]">
            {t.translator.heading}
          </h1>
          <p className="mt-1.5 text-sm text-[#A8BEB4]">{t.translator.subtitle}</p>
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto">
          <div
            className="inline-flex p-1 bg-[#0D1C17] border border-[#1E372D] rounded-lg"
            role="group"
            aria-label={t.translator.toneLabel}
          >
            {toneOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setTone(opt.value)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tone === opt.value
                    ? 'bg-[#E5A93B] text-[#07110E] font-semibold'
                    : 'text-[#A8BEB4] hover:text-[#F3F5F2]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Translation Workspace */}
      <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 border-b border-[#1A3128] bg-[#0A1712]">
          <div className="flex items-center gap-2 flex-1">
            <select
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
              aria-label={t.translator.sourceLabel}
              className="flex-1 sm:max-w-[240px] px-3 py-2 text-sm font-medium bg-[#13261F] border border-[#244236] rounded-lg text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none cursor-pointer"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleSwapLanguages}
              aria-label={t.translator.swapAria}
              className="h-9 w-9 rounded-lg border border-[#244236] bg-[#13261F] hover:bg-[#1A342A] hover:border-[#E5A93B]/60 flex items-center justify-center text-[#F3F5F2] shrink-0 transition-colors cursor-pointer"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>

            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              aria-label={t.translator.targetLabel}
              className="flex-1 sm:max-w-[240px] px-3 py-2 text-sm font-medium bg-[#13261F] border border-[#244236] rounded-lg text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none cursor-pointer"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-[#A8BEB4] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={liveMode}
              onChange={(e) => setLiveMode(e.target.checked)}
              className="h-4 w-4 accent-[#E5A93B] rounded"
            />
            <span>{t.translator.liveMode}</span>
          </label>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#1A3128]">
          {/* Source Pane */}
          <div className="p-5 sm:p-6 flex flex-col min-h-[260px]">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              maxLength={1500}
              placeholder={t.translator.inputPlaceholder}
              aria-label={t.translator.sourceLabel}
              className="flex-1 w-full text-lg leading-relaxed text-[#F3F5F2] placeholder:text-[#637C71] bg-transparent resize-none focus:outline-none min-h-[150px]"
            />

            <div className="mt-4 pt-3 border-t border-[#1A3128] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {inputText && (
                  <button
                    type="button"
                    onClick={() => {
                      setInputText('');
                      setResult(null);
                      setErrorMessage(null);
                    }}
                    className="px-2.5 py-2 text-xs font-medium text-[#8BA398] hover:text-[#F3F5F2] cursor-pointer"
                  >
                    {t.translator.clearAria}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-[#7F968B] tabular-nums">
                  {t.translator.charsCount(inputText.length)}
                </span>
                <button
                  type="button"
                  onClick={() => void runTranslation(inputText, sourceLang, targetLang, tone)}
                  disabled={!inputText.trim() || isTranslating}
                  className="px-4 py-2 text-xs font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-45 cursor-pointer"
                >
                  {isTranslating ? t.translator.translating : t.translator.translateNow}
                </button>
              </div>
            </div>
          </div>

          {/* Output Pane */}
          <div className="p-5 sm:p-6 bg-[#0A1712] flex flex-col min-h-[260px]">
            {errorMessage ? (
              <div className="rounded-xl border border-[#7F1D1D] bg-[#2A1215] p-4 text-sm text-[#FCA5A5]">
                <p className="font-semibold text-[#FECACA]">{t.translator.errorFallback}</p>
                <p className="mt-1 text-xs leading-relaxed">{errorMessage}</p>
              </div>
            ) : isTranslating && !result ? (
              <div className="space-y-3 animate-pulse py-2">
                <div className="h-6 w-3/4 rounded bg-[#162C24]" />
                <div className="h-4 w-1/2 rounded bg-[#162C24]" />
                <div className="h-16 w-full rounded bg-[#11241D] mt-6" />
              </div>
            ) : result ? (
              <div className="flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#8BA398]">
                    <span>
                      {getLanguageLabel(targetLang)} · {result.politenessLevel}
                    </span>
                    {isTranslating && (
                      <span className="text-[#E5A93B] font-medium">
                        {t.translator.translating}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 font-display text-2xl font-bold text-[#F3F5F2] leading-snug">
                    {result.translatedText}
                  </p>

                  {result.phoneticGuide && (
                    <p className="mt-2 font-mono text-xs text-[#6EE7B7] leading-relaxed">
                      {result.phoneticGuide}
                    </p>
                  )}

                  <div className="mt-5 pt-4 border-t border-[#1A3128] space-y-2.5 text-xs text-[#A8BEB4]">
                    {result.literalMeaning && (
                      <p>
                        <span className="font-semibold text-[#F3F5F2]">
                          {t.translator.literalLabel}:
                        </span>{' '}
                        {result.literalMeaning}
                      </p>
                    )}
                    {result.localAlternate && (
                      <p>
                        <span className="font-semibold text-[#E5A93B]">
                          {t.translator.localAltLabel}:
                        </span>{' '}
                        {result.localAlternate}
                      </p>
                    )}
                    {result.culturalTip && (
                      <p>
                        <span className="font-semibold text-[#F3F5F2]">
                          {t.translator.culturalTipLabel}:
                        </span>{' '}
                        {result.culturalTip}
                      </p>
                    )}
                  </div>
                </div>

                {/* Output Controls (TTS pronunciation preserved, no microphone) */}
                <div className="pt-3 border-t border-[#1A3128] flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleSpeak(result.translatedText, targetLang, 'normal')}
                    disabled={isSpeaking}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isSpeaking ? t.common.speaking : t.commandDeck.speakNormal}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleSpeak(result.translatedText, targetLang, 'slow')}
                    disabled={isSpeaking}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#6EE7B7] bg-[#0B1C16] border border-[#224638] hover:bg-[#132B22] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.commandDeck.speakSlow}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleCopy(result.translatedText)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F3F5F2] bg-[#13261F] border border-[#244236] hover:bg-[#1A342A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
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
                    onClick={() => setShowLargeCard(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F3F5F2] bg-[#13261F] border border-[#244236] hover:bg-[#1A342A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.translator.showLargeCard}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveCurrent}
                    disabled={isAlreadySaved}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#6EE7B7] bg-[#102920] border border-[#1E4A3A] hover:bg-[#153529] rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-60 cursor-pointer"
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${isAlreadySaved ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{isAlreadySaved ? t.common.saved : t.translator.savePhrase}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-start justify-center text-left py-4">
                <p className="text-sm text-[#8BA398] max-w-sm leading-relaxed">
                  {t.translator.resultPlaceholder}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Bali Scenarios */}
      <section aria-labelledby="quick-prompts-heading" className="space-y-3">
        <h2
          id="quick-prompts-heading"
          className="font-display text-lg font-bold text-[#F3F5F2]"
        >
          {t.translator.quickPromptsTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {t.translator.quickPrompts.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                setSourceLang(lang);
                const nextTarget = targetLang === lang ? 'id' : targetLang;
                if (targetLang === lang) setTargetLang('id');
                setInputText(item.text);
                if (!liveMode) {
                  void runTranslation(item.text, lang, nextTarget, tone);
                }
              }}
              className="text-left rounded-xl border border-[#1E372D] bg-[#0D1C17] hover:border-[#E5A93B]/60 hover:bg-[#12241E] p-4 transition-colors cursor-pointer"
            >
              <p className="text-xs font-semibold text-[#E5A93B]">{item.label}</p>
              <p className="mt-1.5 text-sm text-[#D6E1DB] leading-snug line-clamp-2">
                {item.text}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Saved Phrasebook History */}
      <section aria-labelledby="saved-translations-heading" className="space-y-3">
        <div>
          <h2
            id="saved-translations-heading"
            className="font-display text-lg font-bold text-[#F3F5F2]"
          >
            {t.translator.savedPhrasesHeading} ({savedTranslations.length})
          </h2>
          <p className="text-xs text-[#8BA398] mt-0.5">{t.translator.savedPhrasesSubtitle}</p>
        </div>

        {savedTranslations.length === 0 ? (
          <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-8 text-center">
            <p className="font-display text-base font-semibold text-[#F3F5F2]">
              {t.translator.noSavedTitle}
            </p>
            <p className="mt-1 text-xs text-[#8BA398]">{t.translator.noSavedSubtitle}</p>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] divide-y divide-[#1A3128]">
            {savedTranslations.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#10231C] transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-xs text-[#7F968B]">
                    {getLanguageLabel(item.sourceLang)} → {getLanguageLabel(item.targetLang)}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-[#F3F5F2]">
                    {item.result.translatedText}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A8BEB4]">{item.sourceText}</p>
                  {item.result.phoneticGuide && (
                    <p className="mt-1 font-mono text-[11px] text-[#6EE7B7]">
                      {item.result.phoneticGuide}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleSpeak(item.result.translatedText, item.targetLang)}
                    aria-label={t.common.listen}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F3F5F2] bg-[#13261F] border border-[#244236] hover:bg-[#1A342A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                    <span>{t.common.listen}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteSavedTranslation(item.id)}
                    aria-label={t.translator.deleteSavedAria}
                    className="p-2 text-[#7F968B] hover:text-[#FCA5A5] hover:bg-[#2A1215] rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Fullscreen Show Local Modal */}
      {showLargeCard && result && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.translator.largeCardAria}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040B09] p-6 text-[#F3F5F2]"
          onClick={() => setShowLargeCard(false)}
        >
          <button
            type="button"
            onClick={() => setShowLargeCard(false)}
            aria-label={t.translator.closeLargeCardAria}
            className="absolute top-6 right-6 h-11 w-11 rounded-full bg-[#13261F] border border-[#244236] hover:bg-[#1C382D] flex items-center justify-center cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="max-w-3xl text-center space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm text-[#E5A93B]">{getLanguageLabel(targetLang)}</p>
            <p className="font-display text-4xl sm:text-6xl font-bold leading-tight text-balance">
              {result.translatedText}
            </p>
            {result.phoneticGuide && (
              <p className="font-mono text-base sm:text-lg text-[#6EE7B7]">
                {result.phoneticGuide}
              </p>
            )}
            <p className="text-sm text-[#A8BEB4] pt-4 border-t border-[#1E372D]">
              {inputText}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => void handleSpeak(result.translatedText, targetLang)}
                disabled={isSpeaking}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors cursor-pointer disabled:opacity-50"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span>{t.translator.playPronunciation}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
