import { parseJsonResponse } from './safeJson';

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

export function speakOffline(text: string, lang = 'id'): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      reject(new Error('Browser speech synthesis is unavailable on this device.'));
      return;
    }
    stopSpeaking();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = LANG_TO_SPEECH_LOCALE[lang] ?? 'id-ID';
    utterance.rate = 0.92;
    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();
    window.speechSynthesis.speak(utterance);
  });
}

export async function speakWithGeminiOrFallback(
  text: string,
  lang = 'id',
  preferOffline = false,
): Promise<'gemini' | 'offline'> {
  stopSpeaking();

  if (preferOffline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
    await speakOffline(text, lang);
    return 'offline';
  }

  try {
    const res = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, lang }),
    });

    const parsed = await parseJsonResponse<{ audioBase64?: string; mimeType?: string }>(res);
    if (!parsed.ok || !parsed.data?.audioBase64) {
      await speakOffline(text, lang);
      return 'offline';
    }
    const data = parsed.data;

    const mime = data.mimeType || 'audio/wav';
    const audio = new Audio(`data:${mime};base64,${data.audioBase64}`);
    activeAudioElement = audio;
    await audio.play();
    return 'gemini';
  } catch {
    await speakOffline(text, lang);
    return 'offline';
  }
}
