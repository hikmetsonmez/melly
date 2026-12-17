import { parseJsonResponse } from './safeJson';

export type SpeechSpeed = 'normal' | 'slow';

const LANG_TO_SPEECH_LOCALE: Record<string, string> = {
  en: 'en-US',
  id: 'id-ID',
  ban: 'id-ID',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE',
  ja: 'ja-JP',
  ko: 'ko-KR',
  tr: 'tr-TR',
  zh: 'zh-CN',
};

let activeAudioElement: HTMLAudioElement | null = null;

export function stopSpeaking(): void {
  if (activeAudioElement) {
    activeAudioElement.pause();
    activeAudioElement.currentTime = 0;
    activeAudioElement = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function pickBestSpeechVoice(locale: string): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const lowerLocale = locale.toLowerCase();
  const baseLang = lowerLocale.split('-')[0];

  // Prefer native high-quality locale voice (e.g. Google Bahasa Indonesia / Damayanti)
  const exactMatch =
    voices.find((v) => v.lang.toLowerCase() === lowerLocale && /google|natural|enhanced|damayanti/i.test(v.name)) ||
    voices.find((v) => v.lang.toLowerCase() === lowerLocale) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(`${baseLang}-`) || v.lang.toLowerCase() === baseLang);

  return exactMatch ?? null;
}

/**
 * Formats text for extra-clear pronounced reading in slow mode by adding
 * gentle pauses between clauses and words so learners hear every syllable cleanly.
 */
function preparePronouncedText(text: string, speed: SpeechSpeed): string {
  const cleaned = text.trim();
  if (speed !== 'slow') return cleaned;
  // Insert subtle pauses after punctuation and between longer phrases
  return cleaned
    .replace(/([,;:])\s+/g, '$1 ... ')
    .replace(/\s+/g, ' ');
}

export function speakOffline(
  text: string,
  lang = 'id',
  speed: SpeechSpeed = 'normal',
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      reject(new Error('Browser speech synthesis is unavailable on this device.'));
      return;
    }
    stopSpeaking();

    const locale = LANG_TO_SPEECH_LOCALE[lang] ?? 'id-ID';
    const utterance = new SpeechSynthesisUtterance(preparePronouncedText(text, speed));
    utterance.lang = locale;
    utterance.rate = speed === 'slow' ? 0.68 : 0.94;
    utterance.pitch = 1.0;

    const preferredVoice = pickBestSpeechVoice(locale);
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();
    window.speechSynthesis.speak(utterance);
  });
}

export async function speakWithGeminiOrFallback(
  text: string,
  lang = 'id',
  preferOffline = false,
  speed: SpeechSpeed = 'normal',
): Promise<'gemini' | 'offline'> {
  stopSpeaking();

  if (preferOffline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
    await speakOffline(text, lang, speed);
    return 'offline';
  }

  try {
    const res = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, lang, speed }),
    });

    const parsed = await parseJsonResponse<{ audioBase64?: string; mimeType?: string }>(res);
    if (!parsed.ok || !parsed.data?.audioBase64) {
      await speakOffline(text, lang, speed);
      return 'offline';
    }
    const data = parsed.data;

    const mime = data.mimeType || 'audio/wav';
    const audio = new Audio(`data:${mime};base64,${data.audioBase64}`);
    audio.playbackRate = speed === 'slow' ? 0.8 : 1.0;
    activeAudioElement = audio;

    await new Promise<void>((resolve) => {
      audio.onended = () => resolve();
      audio.onerror = () => resolve();
      void audio.play().catch(() => {
        void speakOffline(text, lang, speed).finally(resolve);
      });
    });
    return 'gemini';
  } catch {
    await speakOffline(text, lang, speed);
    return 'offline';
  }
}
