import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Bookmark,
  Check,
  Copy,
  Maximize2,
  Mic,
  Square,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import type { SavedTranslation, TranslationResult } from '../types/bali';
import { speakWithGeminiOrFallback } from '../utils/speech';

interface TranslatorSectionProps {
  savedTranslations: SavedTranslation[];
  onSaveTranslation: (item: SavedTranslation) => void;
  onDeleteSavedTranslation: (id: string) => void;
}

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'id', label: 'Indonesian (Bahasa Indonesia)' },
  { code: 'ban', label: 'Balinese (Basa Bali)' },
  { code: 'es', label: 'Spanish' },
  { code: 'fr', label: 'French' },
  { code: 'de', label: 'German' },
  { code: 'ja', label: 'Japanese' },
  { code: 'ko', label: 'Korean' },
  { code: 'tr', label: 'Turkish' },
  { code: 'zh', label: 'Mandarin Chinese' },
];

const QUICK_PROMPTS = [
  {
    label: 'Warung ordering',
    text: 'Excuse me, could I order Nasi Campur without peanuts and a fresh young coconut?',
  },
  {
    label: 'Driver pickup',
    text: 'Hello, can we stop at a local coffee farm on the way back to Ubud?',
  },
  {
    label: 'Temple etiquette',
    text: 'Good morning! Is it respectful to take photos from outside this courtyard?',
  },
  {
    label: 'Market bargaining',
    text: 'This handwoven sarong is beautiful. What is your best price if I buy two?',
  },
];

export function TranslatorSection({
  savedTranslations,
  onSaveTranslation,
  onDeleteSavedTranslation,
}: TranslatorSectionProps) {
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('id');
  const [tone, setTone] = useState<'polite' | 'casual' | 'formal'>('polite');
  const [inputText, setInputText] = useState('');
  const [liveMode, setLiveMode] = useState(true);

  const [result, setResult] = useState<TranslationResult | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showLargeCard, setShowLargeCard] = useState(false);

  // Voice recording state
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const abortControllerRef = useRef<AbortController | null>(null);

  const runTranslation = useCallback(
    async (textToTranslate: string, src: string, tgt: string, reg: 'polite' | 'casual' | 'formal') => {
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
        const res = await fetch('/api/translate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: cleaned,
            sourceLang: src,
            targetLang: tgt,
            tone: reg,
          }),
          signal: controller.signal,
        });

        const data = (await res.json()) as TranslationResult & { error?: string };
        if (!res.ok) {
          throw new Error(data.error || 'Translation service returned an error.');
        }

        setResult(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'Unable to translate right now. Check your connection and try again.',
        );
      } finally {
        if (abortControllerRef.current === controller) {
          setIsTranslating(false);
        }
      }
    },
    [],
  );

  // Real-time debounced auto-translation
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

  const handleSpeak = async (text: string, langCode: string) => {
    setIsSpeaking(true);
    try {
      await speakWithGeminiOrFallback(text, langCode);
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

  const handleToggleRecording = async () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      return;
    }

    setErrorMessage(null);
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setErrorMessage('Microphone recording is not supported in this browser.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferredMime = MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : MediaRecorder.isTypeSupported('audio/mp4')
          ? 'audio/mp4'
          : '';
      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      audioChunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        const mimeType = recorder.mimeType || 'audio/webm';
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        if (blob.size === 0) return;

        setIsTranscribing(true);
        try {
          const base64 = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
              const str = typeof reader.result === 'string' ? reader.result : '';
              const payload = str.includes(',') ? str.split(',')[1] : str;
              resolve(payload);
            };
            reader.onerror = () => reject(new Error('Failed to read audio recording.'));
            reader.readAsDataURL(blob);
          });

          const res = await fetch('/api/transcribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              audioBase64: base64,
              mimeType,
              sourceLang,
            }),
          });
          const data = (await res.json()) as { text?: string; error?: string };
          if (!res.ok) {
            throw new Error(data.error || 'Voice transcription failed.');
          }
          if (data.text) {
            setInputText(data.text);
            if (!liveMode) {
              void runTranslation(data.text, sourceLang, targetLang, tone);
            }
          }
        } catch (err) {
          setErrorMessage(
            err instanceof Error ? err.message : 'Unable to transcribe audio clip.',
          );
        } finally {
          setIsTranscribing(false);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setErrorMessage('Microphone access was denied. Enable microphone permission to use voice input.');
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
    LANGUAGES.find((l) => l.code === code)?.label ?? code;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#E5A93B]">
            Voice + Phonetic Studio · Bahasa Indonesia &amp; Basa Bali
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F3F5F2]">
            Real-Time Bali Translator
          </h1>
          <p className="mt-1.5 text-sm text-[#A8BEB4]">
            Speak or type for instant Indonesian and Balinese translations with phonetic pronunciation and cultural context.
          </p>
        </div>

        {/* Register / Tone Segmented Control */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          <div
            className="inline-flex p-1 bg-[#0D1C17] border border-[#1E372D] rounded-lg"
            role="group"
            aria-label="Translation tone"
          >
            {(['polite', 'casual', 'formal'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTone(t)}
                className={`px-3 py-1.5 text-xs font-medium capitalize rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tone === t
                    ? 'bg-[#E5A93B] text-[#07110E] font-semibold'
                    : 'text-[#A8BEB4] hover:text-[#F3F5F2]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Translation Workspace */}
      <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] overflow-hidden">
        {/* Language Selector Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 border-b border-[#1A3128] bg-[#0A1712]">
          <div className="flex items-center gap-2 flex-1">
            <select
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
              aria-label="Source language"
              className="flex-1 sm:max-w-[240px] px-3 py-2 text-sm font-medium bg-[#13261F] border border-[#244236] rounded-lg text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none cursor-pointer"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleSwapLanguages}
              aria-label="Swap languages"
              className="h-9 w-9 rounded-lg border border-[#244236] bg-[#13261F] hover:bg-[#1A342A] hover:border-[#E5A93B]/60 flex items-center justify-center text-[#F3F5F2] shrink-0 transition-colors cursor-pointer"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>

            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              aria-label="Target language"
              className="flex-1 sm:max-w-[240px] px-3 py-2 text-sm font-medium bg-[#13261F] border border-[#244236] rounded-lg text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none cursor-pointer"
            >
              {LANGUAGES.map((l) => (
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
            <span>Auto-translate as you type</span>
          </label>
        </div>

        {/* Dual Pane: Source & Translation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#1A3128]">
          {/* Source Pane */}
          <div className="p-5 sm:p-6 flex flex-col min-h-[260px]">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              maxLength={1500}
              placeholder="Type a question, menu item, or direction for Bali..."
              aria-label="Text to translate"
              className="flex-1 w-full text-lg leading-relaxed text-[#F3F5F2] placeholder:text-[#637C71] bg-transparent resize-none focus:outline-none min-h-[150px]"
            />

            <div className="mt-4 pt-3 border-t border-[#1A3128] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleRecording}
                  disabled={isTranscribing}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 ${
                    isRecording
                      ? 'bg-[#DC2626] text-white hover:bg-[#B91C1C]'
                      : 'bg-[#13261F] text-[#F3F5F2] border border-[#244236] hover:bg-[#1A342A]'
                  }`}
                >
                  {isRecording ? (
                    <>
                      <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Stop Recording</span>
                    </>
                  ) : (
                    <>
                      <Mic className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                      <span>{isTranscribing ? 'Transcribing...' : 'Voice Input'}</span>
                    </>
                  )}
                </button>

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
                    Clear
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-[#7F968B] tabular-nums">
                  {inputText.length}/1500
                </span>
                <button
                  type="button"
                  onClick={() => void runTranslation(inputText, sourceLang, targetLang, tone)}
                  disabled={!inputText.trim() || isTranslating}
                  className="px-4 py-2 text-xs font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-45 cursor-pointer"
                >
                  {isTranslating ? 'Translating...' : 'Translate'}
                </button>
              </div>
            </div>
          </div>

          {/* Output Pane */}
          <div className="p-5 sm:p-6 bg-[#0A1712] flex flex-col min-h-[260px]">
            {errorMessage ? (
              <div className="rounded-xl border border-[#7F1D1D] bg-[#2A1215] p-4 text-sm text-[#FCA5A5]">
                <p className="font-semibold text-[#FECACA]">Translation unavailable</p>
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
                      <span className="text-[#E5A93B] font-medium">Updating...</span>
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
                        <span className="font-semibold text-[#F3F5F2]">Literal:</span>{' '}
                        {result.literalMeaning}
                      </p>
                    )}
                    {result.localAlternate && (
                      <p>
                        <span className="font-semibold text-[#E5A93B]">
                          {targetLang === 'ban' ? 'Indonesian:' : 'Balinese (Basa Bali):'}
                        </span>{' '}
                        {result.localAlternate}
                      </p>
                    )}
                    {result.culturalTip && (
                      <p>
                        <span className="font-semibold text-[#F3F5F2]">Bali Note:</span>{' '}
                        {result.culturalTip}
                      </p>
                    )}
                  </div>
                </div>

                {/* Output Controls */}
                <div className="pt-3 border-t border-[#1A3128] flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleSpeak(result.translatedText, targetLang)}
                    disabled={isSpeaking}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isSpeaking ? 'Playing...' : 'Listen'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleCopy(result.translatedText)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F3F5F2] bg-[#13261F] border border-[#244236] hover:bg-[#1A342A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#6EE7B7]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowLargeCard(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F3F5F2] bg-[#13261F] border border-[#244236] hover:bg-[#1A342A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Show Fullscreen</span>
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
                    <span>{isAlreadySaved ? 'Saved' : 'Save Phrase'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-start justify-center text-left py-4">
                <p className="font-display text-lg font-semibold text-[#F3F5F2]">
                  Ready for live translation
                </p>
                <p className="mt-1 text-sm text-[#8BA398] max-w-sm">
                  Start typing on the left, record with your microphone, or try one of the common Bali travel prompts below.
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
          Quick Bali Situations
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {QUICK_PROMPTS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                setSourceLang('en');
                if (targetLang === 'en') setTargetLang('id');
                setInputText(item.text);
                if (!liveMode) {
                  void runTranslation(
                    item.text,
                    'en',
                    targetLang === 'en' ? 'id' : targetLang,
                    tone,
                  );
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
      {savedTranslations.length > 0 && (
        <section aria-labelledby="saved-translations-heading" className="space-y-3">
          <h2
            id="saved-translations-heading"
            className="font-display text-lg font-bold text-[#F3F5F2]"
          >
            Saved Translations ({savedTranslations.length})
          </h2>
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
                    aria-label="Play saved translation"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F3F5F2] bg-[#13261F] border border-[#244236] hover:bg-[#1A342A] rounded-lg transition-colors cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                    <span>Listen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteSavedTranslation(item.id)}
                    aria-label="Delete saved translation"
                    className="p-2 text-[#7F968B] hover:text-[#FCA5A5] hover:bg-[#2A1215] rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Show Local Modal */}
      {showLargeCard && result && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen translation card"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040B09] p-6 text-[#F3F5F2]"
          onClick={() => setShowLargeCard(false)}
        >
          <button
            type="button"
            onClick={() => setShowLargeCard(false)}
            aria-label="Close fullscreen card"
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
          </div>
        </div>
      )}
    </div>
  );
}
