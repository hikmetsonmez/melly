import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Compass,
  Loader2,
  MessageCircle,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getCategoryLabel, getRegionLabel } from '../i18n/translations';
import type { BaliSpot, ChatMessage, ChatModelMode } from '../types/bali';
import {
  answerWithLocalBaliGuide,
  buildCuratedContextForApi,
  extractRecommendedSpotIdsFromReply,
  matchCuratedSpotsForQuery,
} from '../utils/baliLocalGuide';
import { parseJsonResponse } from '../utils/safeJson';
import { SpotThumb } from './SpotMedia';

interface BaliAiChatDrawerProps {
  spots: BaliSpot[];
  activeSpot: BaliSpot | null;
  onOpenSpotDetail: (spotId: string) => void;
}

export function BaliAiChatDrawer({
  spots,
  activeSpot,
  onOpenSpotDetail,
}: BaliAiChatDrawerProps) {
  const { lang, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<ChatModelMode>('balanced');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiStatusNotice, setAiStatusNotice] = useState<string | null>(null);
  const [lastUserPrompt, setLastUserPrompt] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-bali-guide',
      role: 'assistant',
      text: t.chat.welcome,
      createdAt: new Date().toISOString(),
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  const spotsById = useMemo(() => {
    const map = new Map<string, BaliSpot>();
    for (const s of spots) {
      map.set(s.id, s);
    }
    return map;
  }, [spots]);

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

  // Close drawer on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const suggestedPrompts = activeSpot
    ? t.chat.spotPrompts(activeSpot.name, getRegionLabel(activeSpot.region, lang))
    : t.chat.defaultPrompts;

  const sendMessage = async (
    rawText: string,
    overrideMode?: ChatModelMode,
    skipAppendUser = false,
  ) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const effectiveMode = overrideMode ?? mode;
    setLastUserPrompt(trimmed);

    const priorHistory = messages
      .filter((m) => m.id !== 'welcome-bali-guide')
      .map((m) => ({ role: m.role, text: m.text }));

    if (!skipAppendUser) {
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: trimmed,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
    }

    // Instant 114-spot Local Guide mode
    if (effectiveMode === 'local') {
      const localAnswer = answerWithLocalBaliGuide({
        query: trimmed,
        spots,
        lang,
        activeSpot,
      });
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-local-${Date.now()}`,
          role: 'assistant',
          text: localAnswer.text,
          createdAt: new Date().toISOString(),
          source: 'local',
          recommendedSpotIds: localAnswer.recommendedSpotIds,
        },
      ]);
      return;
    }

    setLoading(true);
    const matchedSpots = matchCuratedSpotsForQuery(trimmed, spots, lang, activeSpot, 6);
    const curatedContext = buildCuratedContextForApi(trimmed, spots, lang, activeSpot);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          mode: effectiveMode,
          lang,
          history: priorHistory,
          curatedContext,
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
        errorCode?: string;
      }>(res);
      const data = parsed.data;

      if (!parsed.ok || !parsed.isJson || !data?.reply) {
        const honestReason = data?.error || t.chat.unreachableError;
        setAiStatusNotice(honestReason);

        // Transparently assist with our 114-spot Local Bali Guide so the traveler is never stuck
        const localAnswer = answerWithLocalBaliGuide({
          query: trimmed,
          spots,
          lang,
          activeSpot,
        });
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-local-${Date.now()}`,
            role: 'assistant',
            text: localAnswer.text,
            createdAt: new Date().toISOString(),
            source: 'local',
            recommendedSpotIds: localAnswer.recommendedSpotIds,
          },
        ]);
        return;
      }

      setAiStatusNotice(null);
      const recommendedSpotIds = extractRecommendedSpotIdsFromReply(
        data.reply,
        spots,
        matchedSpots,
        4,
      );

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-ai-${Date.now()}`,
          role: 'assistant',
          text: data.reply!,
          createdAt: new Date().toISOString(),
          modelUsed: data.modelUsed,
          source: 'ai',
          recommendedSpotIds,
        },
      ]);
    } catch (err) {
      const honestReason = err instanceof Error ? err.message : t.chat.unreachableError;
      setAiStatusNotice(honestReason);

      const localAnswer = answerWithLocalBaliGuide({
        query: trimmed,
        spots,
        lang,
        activeSpot,
      });
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-local-${Date.now()}`,
          role: 'assistant',
          text: localAnswer.text,
          createdAt: new Date().toISOString(),
          source: 'local',
          recommendedSpotIds: localAnswer.recommendedSpotIds,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setAiStatusNotice(null);
    setLastUserPrompt('');
    setMessages([
      {
        id: 'welcome-bali-guide',
        role: 'assistant',
        text: activeSpot ? t.chat.resetWithSpot(activeSpot.name) : t.chat.resetDefault,
        createdAt: new Date().toISOString(),
      },
    ]);
  };

  const handleOpenRecommendedSpot = (spotId: string) => {
    setIsOpen(false);
    onOpenSpotDetail(spotId);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <section
          aria-label={t.chat.title}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[430px] h-[590px] max-h-[80vh] rounded-2xl border border-[#2B4E40] bg-[#0B1914] shadow-2xl shadow-black/60 flex flex-col overflow-hidden"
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

          {/* 3-Mode Selector Bar (Fast AI · Balanced AI · 114-Spot Local Guide) */}
          <div className="px-3.5 py-2 border-b border-[#182E25] bg-[#08120E] flex items-center justify-between gap-2">
            <span className="text-[11px] text-[#7F968B] whitespace-nowrap">
              {t.chat.responseModeLabel}
            </span>
            <div className="inline-flex p-0.5 bg-[#0D1C17] border border-[#1E372D] rounded-lg">
              {t.chat.modes.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  title={m.hint}
                  onClick={() => {
                    setMode(m.id);
                    if (m.id === 'local') {
                      setAiStatusNotice(null);
                    }
                  }}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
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

          {/* Transparent Live AI Status Notice (Never Silently Masks Errors) */}
          {aiStatusNotice && (
            <div className="px-3.5 py-2.5 border-b border-[#453314] bg-[#21180B] text-[11px] text-[#F8D482] flex items-start justify-between gap-2">
              <div className="flex items-start gap-2 min-w-0">
                <AlertTriangle className="h-3.5 w-3.5 text-[#E5A93B] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-0.5 min-w-0">
                  <p className="font-semibold text-[#FDE68A]">{t.chat.aiNoticePrefix}</p>
                  <p className="text-[#E5C98E] leading-snug">{aiStatusNotice}</p>
                </div>
              </div>
              {lastUserPrompt && !loading && (
                <button
                  type="button"
                  onClick={() => {
                    const retryMode = mode === 'local' ? 'balanced' : mode;
                    setMode(retryMode);
                    void sendMessage(lastUserPrompt, retryMode, true);
                  }}
                  className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                  <span>{t.chat.retryLiveAi}</span>
                </button>
              )}
            </div>
          )}

          {/* Scrollable Messages */}
          <div aria-live="polite" className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              const recommendedSpots = (msg.recommendedSpotIds ?? [])
                .map((id) => spotsById.get(id))
                .filter((s): s is BaliSpot => Boolean(s));

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  {!isUser && msg.source && (
                    <span
                      className={`mb-1 text-[10px] font-mono tracking-wide ${
                        msg.source === 'ai' ? 'text-[#E5A93B]' : 'text-[#6EE7B7]'
                      }`}
                    >
                      {msg.source === 'ai' ? t.chat.sourceAiLabel : t.chat.sourceLocalLabel}
                    </span>
                  )}

                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-[#E5A93B] text-[#07110E] font-medium rounded-br-sm'
                        : 'bg-[#12251E] border border-[#1F3A2F] text-[#E8EDE9] rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Clickable Recommended Bali Spot Cards */}
                  {!isUser && recommendedSpots.length > 0 && (
                    <div className="mt-2 w-[92%] space-y-1.5">
                      <p className="text-[10px] font-medium text-[#7F968B]">
                        {t.chat.recommendedPlacesLabel}
                      </p>
                      {recommendedSpots.map((spot) => (
                        <button
                          key={spot.id}
                          type="button"
                          onClick={() => handleOpenRecommendedSpot(spot.id)}
                          aria-label={`${spot.name} — ${t.chat.openSpotHint}`}
                          className="group w-full text-left p-2 rounded-xl bg-[#0D1C17] hover:bg-[#142921] border border-[#1E372D] hover:border-[#E5A93B]/60 transition-colors flex items-center gap-2.5 cursor-pointer"
                        >
                          <SpotThumb spot={spot} className="h-11 w-14 rounded-lg" />
                          <div className="flex-1 min-w-0">
                            <p className="font-display text-xs font-bold text-[#F3F5F2] group-hover:text-[#F8D482] truncate transition-colors">
                              {spot.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#8BA398] truncate">
                              {getRegionLabel(spot.region, lang)} ·{' '}
                              {getCategoryLabel(spot.category, lang)}
                            </p>
                          </div>
                          <ArrowUpRight
                            className="h-4 w-4 text-[#7F968B] group-hover:text-[#E5A93B] shrink-0 transition-colors"
                            aria-hidden="true"
                          />
                        </button>
                      ))}
                    </div>
                  )}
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
        className="inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#E5A93B] hover:bg-[#F2BC57] text-[#07110E] font-semibold text-sm shadow-xl shadow-black/50 border border-[#F5CA6D] transition-colors whitespace-nowrap cursor-pointer"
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
