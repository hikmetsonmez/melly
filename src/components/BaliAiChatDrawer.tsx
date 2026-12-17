import { useEffect, useRef, useState } from 'react';
import {
  Compass,
  Loader2,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getCategoryLabel, getRegionLabel } from '../i18n/translations';
import type { BaliSpot, ChatMessage, ChatModelMode } from '../types/bali';
import { parseJsonResponse } from '../utils/safeJson';

interface BaliAiChatDrawerProps {
  activeSpot: BaliSpot | null;
}

export function BaliAiChatDrawer({ activeSpot }: BaliAiChatDrawerProps) {
  const { lang, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<ChatModelMode>('balanced');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-bali-guide',
      role: 'assistant',
      text: t.chat.welcome,
      createdAt: new Date().toISOString(),
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  // Keep the untouched welcome message synchronized when switching languages
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome-bali-guide') {
        return [{ ...prev[0], text: t.chat.welcome }];
      }
      return prev;
    });
  }, [t.chat.welcome]);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, isOpen]);

  const suggestedPrompts = activeSpot
    ? t.chat.spotPrompts(activeSpot.name, getRegionLabel(activeSpot.region, lang))
    : t.chat.defaultPrompts;

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      createdAt: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          mode,
          lang,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
          spotContext: activeSpot
            ? {
                name: activeSpot.name,
                region: getRegionLabel(activeSpot.region, lang),
                category: getCategoryLabel(activeSpot.category, lang),
              }
            : null,
        }),
      });

      const parsed = await parseJsonResponse<{
        reply?: string;
        modelUsed?: string;
        error?: string;
      }>(res);
      const data = parsed.data;
      if (!parsed.ok || !parsed.isJson || !data?.reply) {
        throw new Error(data?.reply || data?.error || t.chat.unreachableError);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: data.reply!,
          createdAt: new Date().toISOString(),
          modelUsed: data.modelUsed,
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.chat.unreachableError);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setError(null);
    setMessages([
      {
        id: 'welcome-bali-guide',
        role: 'assistant',
        text: activeSpot ? t.chat.resetWithSpot(activeSpot.name) : t.chat.resetDefault,
        createdAt: new Date().toISOString(),
      },
    ]);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <section
          aria-label={t.chat.title}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[410px] h-[560px] max-h-[78vh] rounded-2xl border border-[#2B4E40] bg-[#0B1914] shadow-2xl shadow-black/60 flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3.5 border-b border-[#1A3128] bg-[#091511] flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#E5A93B] shrink-0" aria-hidden="true" />
                <h2 className="font-display text-sm font-bold text-[#F3F5F2] truncate">
                  {t.chat.title}
                </h2>
              </div>
              <p className="text-[11px] text-[#8BA398] truncate">
                {activeSpot
                  ? `${t.chat.contextPrefix} ${activeSpot.name}`
                  : t.chat.subtitleDefault}
              </p>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                aria-label={t.chat.resetAria}
                title={t.chat.resetAria}
                className="p-1.5 rounded-lg text-[#8BA398] hover:text-[#F3F5F2] hover:bg-[#13261F] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t.chat.closeAria}
                className="p-1.5 rounded-lg text-[#8BA398] hover:text-[#F3F5F2] hover:bg-[#13261F] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Model Mode Bar */}
          <div className="px-3.5 py-2 border-b border-[#182E25] bg-[#08120E] flex items-center justify-between gap-2">
            <span className="text-[11px] text-[#7F968B]">{t.chat.responseModeLabel}</span>
            <div className="inline-flex p-0.5 bg-[#0D1C17] border border-[#1E372D] rounded-lg">
              {t.chat.modes.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  title={m.hint}
                  onClick={() => setMode(m.id)}
                  className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer ${
                    mode === m.id
                      ? 'bg-[#E5A93B] text-[#07110E]'
                      : 'text-[#8BA398] hover:text-[#F3F5F2]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scrollable Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-[#E5A93B] text-[#07110E] font-medium rounded-br-sm'
                        : 'bg-[#12251E] border border-[#1F3A2F] text-[#E8EDE9] rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm bg-[#12251E] border border-[#1F3A2F] px-3.5 py-2.5 text-xs text-[#A8BEB4]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#E5A93B]" aria-hidden="true" />
                  <span>{t.chat.typing}</span>
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-[#7F1D1D] bg-[#2A1215] px-3 py-2 text-xs text-[#FCA5A5]">
                {error}
              </div>
            )}

            {messages.length <= 2 && !loading && (
              <div className="pt-2 space-y-1.5">
                <p className="text-[11px] font-medium text-[#7F968B]">
                  {t.chat.quickQuestionsLabel}
                </p>
                {suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="w-full text-left px-3 py-2 text-xs text-[#C8D6CF] bg-[#0F201A] hover:bg-[#163026] border border-[#1E372D] rounded-xl transition-colors cursor-pointer flex items-start gap-2"
                  >
                    <Compass className="h-3.5 w-3.5 text-[#E5A93B] shrink-0 mt-0.5" />
                    <span>{prompt}</span>
                  </button>
                ))}
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-[#1A3128] bg-[#091511] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.chat.inputPlaceholder}
              aria-label={t.chat.inputAria}
              className="flex-1 min-w-0 px-3.5 py-2.5 text-xs sm:text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] placeholder:text-[#668075] focus:border-[#E5A93B] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label={t.chat.sendAria}
              className="h-10 w-10 rounded-xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] flex items-center justify-center shrink-0 transition-colors disabled:opacity-45 cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={t.chat.openAria}
        className="inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] font-semibold text-sm shadow-xl shadow-black/50 border border-[#F5CA6D] transition-colors cursor-pointer"
      >
        {isOpen ? (
          <>
            <X className="h-4 w-4" aria-hidden="true" />
            <span>{t.chat.closeLabel}</span>
          </>
        ) : (
          <>
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{t.chat.launcherLabel}</span>
          </>
        )}
      </button>
    </div>
  );
}
