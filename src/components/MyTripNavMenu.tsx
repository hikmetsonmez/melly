import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronDown, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { NavSection } from '../types/bali';

interface SlideableTripTrackProps {
  activeSection: NavSection;
  visitedCount: number;
  onSelect: (section: 'visited' | 'emergency') => void;
  compact?: boolean;
}

/**
 * Interactive horizontal slideable switcher between Visited Places and Emergency Guide.
 * Supports direct tap/click as well as horizontal pointer/touch swipe gestures.
 */
export function SlideableTripTrack({
  activeSection,
  visitedCount,
  onSelect,
  compact = false,
}: SlideableTripTrackProps) {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const pointerActiveRef = useRef(false);
  const draggedRef = useRef(false);

  const initialIdx = activeSection === 'emergency' ? 1 : 0;
  const [previewIdx, setPreviewIdx] = useState<0 | 1>(initialIdx);

  useEffect(() => {
    setPreviewIdx(activeSection === 'emergency' ? 1 : 0);
  }, [activeSection]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartXRef.current = e.clientX;
    pointerActiveRef.current = true;
    draggedRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerActiveRef.current || pointerStartXRef.current === null || !trackRef.current) return;
    const dx = e.clientX - pointerStartXRef.current;
    if (Math.abs(dx) > 10) {
      draggedRef.current = true;
    }
    const rect = trackRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    setPreviewIdx(relX >= rect.width / 2 ? 1 : 0);
  };

  const finishPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerActiveRef.current || pointerStartXRef.current === null) return;
    const dx = e.clientX - pointerStartXRef.current;
    pointerActiveRef.current = false;
    pointerStartXRef.current = null;

    if (draggedRef.current) {
      if (dx > 18) {
        setPreviewIdx(1);
        onSelect('emergency');
      } else if (dx < -18) {
        setPreviewIdx(0);
        onSelect('visited');
      } else {
        onSelect(previewIdx === 1 ? 'emergency' : 'visited');
      }
      window.setTimeout(() => {
        draggedRef.current = false;
      }, 60);
    }
  };

  const handleTap = (section: 'visited' | 'emergency') => {
    if (draggedRef.current) return;
    setPreviewIdx(section === 'emergency' ? 1 : 0);
    onSelect(section);
  };

  return (
    <div className="space-y-2">
      <div
        ref={trackRef}
        role="group"
        aria-label={t.nav.myTrip}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointer}
        onPointerCancel={() => {
          pointerActiveRef.current = false;
          pointerStartXRef.current = null;
          draggedRef.current = false;
        }}
        className={`relative grid grid-cols-2 rounded-xl border border-[#244236] bg-[#08130F] p-1 select-none touch-pan-y cursor-grab active:cursor-grabbing ${
          compact ? 'w-full' : 'w-[300px]'
        }`}
      >
        {/* Sliding active indicator */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg border transition-transform duration-200 ease-out ${
            previewIdx === 1
              ? 'bg-[#2C1518] border-[#991B1B]/70'
              : 'bg-[#173228] border-[#E5A93B]/60'
          }`}
          style={{
            transform: `translateX(${previewIdx * 100}%)`,
          }}
        />

        <button
          type="button"
          onClick={() => handleTap('visited')}
          className={`relative z-10 flex items-center gap-2 rounded-lg text-left transition-colors cursor-pointer ${
            compact ? 'px-3 py-2' : 'px-3 py-2.5'
          } ${
            previewIdx === 0 ? 'text-[#F3F5F2]' : 'text-[#8BA398] hover:text-[#F3F5F2]'
          }`}
        >
          <CheckCircle2
            className={`h-4 w-4 shrink-0 ${
              previewIdx === 0 ? 'text-[#E5A93B]' : 'text-[#6D857A]'
            }`}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap">
              <span>{t.nav.visited}</span>
              <span className="font-mono text-[10px] text-[#6EE7B7] tabular-nums">
                ({visitedCount})
              </span>
            </div>
            {!compact && (
              <p className="text-[10px] text-[#7F968B] truncate">{t.nav.visitedSub}</p>
            )}
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleTap('emergency')}
          className={`relative z-10 flex items-center gap-2 rounded-lg text-left transition-colors cursor-pointer ${
            compact ? 'px-3 py-2' : 'px-3 py-2.5'
          } ${
            previewIdx === 1 ? 'text-[#FECACA]' : 'text-[#8BA398] hover:text-[#FCA5A5]'
          }`}
        >
          <ShieldAlert
            className={`h-4 w-4 shrink-0 ${
              previewIdx === 1 ? 'text-[#FCA5A5]' : 'text-[#9B5E62]'
            }`}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap">
              <span>{t.nav.emergency}</span>
              <span className="font-mono text-[10px] text-[#FCA5A5] tabular-nums">112</span>
            </div>
            {!compact && (
              <p className="text-[10px] text-[#8F7678] truncate">{t.nav.emergencySub}</p>
            )}
          </div>
        </button>
      </div>

      <p className="text-center text-[10px] font-mono text-[#6D857A] select-none">
        ← {t.nav.swipeHint} →
      </p>
    </div>
  );
}

interface DesktopMyTripMenuProps {
  activeSection: NavSection;
  visitedCount: number;
  onNavigate: (section: 'visited' | 'emergency') => void;
}

export function DesktopMyTripMenu({
  activeSection,
  visitedCount,
  onNavigate,
}: DesktopMyTripMenuProps) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const isTripActive = activeSection === 'visited' || activeSection === 'emergency';

  useEffect(() => {
    if (!open) return;
    const onPointerDownOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDownOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDownOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-current={isTripActive ? 'page' : undefined}
        className={`inline-flex items-center gap-1.5 py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
          isTripActive || open
            ? 'text-[#F3F5F2] border-[#E5A93B]'
            : 'text-[#8BA398] border-transparent hover:text-[#F3F5F2] hover:border-[#2A493D]'
        }`}
      >
        <span>{t.nav.myTrip}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-150 ${
            open ? 'rotate-180 text-[#E5A93B]' : 'text-[#8BA398]'
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={t.nav.myTrip}
          className="absolute right-0 top-[calc(100%+14px)] z-50 rounded-2xl border border-[#244236] bg-[#0B1914]/98 backdrop-blur-md p-3 shadow-2xl shadow-black/60"
        >
          <SlideableTripTrack
            activeSection={activeSection}
            visitedCount={visitedCount}
            onSelect={(section) => {
              onNavigate(section);
              setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
