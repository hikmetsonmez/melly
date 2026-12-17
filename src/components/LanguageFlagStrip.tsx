import { useRef } from 'react';
import { APP_LANGUAGES } from '../i18n/types';
import type { AppLanguage } from '../i18n/types';

interface LanguageFlagStripProps {
  lang: AppLanguage;
  onChange: (next: AppLanguage) => void;
}

function FlagSvg({ code }: { code: AppLanguage }) {
  if (code === 'en') {
    // Crisp Union Jack (UK/English)
    return (
      <svg
        viewBox="0 0 24 16"
        className="h-3.5 w-5 rounded-[2px] shrink-0 overflow-hidden"
        aria-hidden="true"
      >
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#C8102E" strokeWidth="1.5" />
        <path d="M12 0 V16 M0 8 H24" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M12 0 V16 M0 8 H24" stroke="#C8102E" strokeWidth="2.8" />
      </svg>
    );
  }

  if (code === 'de') {
    // Crisp German Tricolour
    return (
      <svg
        viewBox="0 0 24 16"
        className="h-3.5 w-5 rounded-[2px] shrink-0 overflow-hidden"
        aria-hidden="true"
      >
        <rect width="24" height="5.34" y="0" fill="#111111" />
        <rect width="24" height="5.34" y="5.33" fill="#DD0000" />
        <rect width="24" height="5.34" y="10.66" fill="#FFCE00" />
      </svg>
    );
  }

  // Crisp Turkish Flag
  return (
    <svg
      viewBox="0 0 24 16"
      className="h-3.5 w-5 rounded-[2px] shrink-0 overflow-hidden"
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#E30A17" />
      <circle cx="9.6" cy="8" r="4.1" fill="#FFFFFF" />
      <circle cx="10.7" cy="8" r="3.25" fill="#E30A17" />
      <polygon
        points="14.2,8 15.8,8.52 14.8,7.15 14.8,8.85 15.8,7.48"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function LanguageFlagStrip({ lang, onChange }: LanguageFlagStripProps) {
  const dragStartXRef = useRef<number | null>(null);
  const activeIndex = Math.max(
    0,
    APP_LANGUAGES.findIndex((item) => item.code === lang),
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(deltaX) < 18) return;
    const direction = deltaX > 0 ? 1 : -1;
    const nextIdx = Math.max(0, Math.min(APP_LANGUAGES.length - 1, activeIndex + direction));
    if (nextIdx !== activeIndex) {
      onChange(APP_LANGUAGES[nextIdx].code);
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Language selector"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        dragStartXRef.current = null;
      }}
      className="relative inline-grid grid-cols-3 items-center p-0.5 rounded-lg bg-[#0D1C17] border border-[#223E33] select-none touch-pan-y shrink-0"
    >
      {/* Smooth Sliding Active Highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-md bg-[#1C382D] border border-[#E5A93B]/60 transition-transform duration-200 ease-settle"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />

      {APP_LANGUAGES.map((item) => {
        const active = item.code === lang;
        return (
          <button
            key={item.code}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={item.ariaLabel}
            title={item.nativeName}
            onClick={() => onChange(item.code)}
            className={`relative z-10 inline-flex items-center justify-center gap-1 px-2 py-1.5 text-[11px] font-mono font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              active ? 'text-[#F3F5F2]' : 'text-[#8BA398] hover:text-[#D5E0DA]'
            }`}
          >
            <FlagSvg code={item.code} />
            <span className="hidden sm:inline">{item.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
}
