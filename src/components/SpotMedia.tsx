import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { formatCoords, getCategoryLabel, getRegionLabel } from '../i18n/translations';
import type { BaliSpot } from '../types/bali';

interface SpotMediaProps {
  spot: BaliSpot;
  aspectClass?: string;
}

const TONE_PALETTES: Record<
  NonNullable<BaliSpot['topographicTone']>,
  { bg: string; stroke: string; accent: string; text: string; muted: string }
> = {
  jade: {
    bg: 'bg-gradient-to-br from-[#0B1D16] via-[#0F271E] to-[#081410]',
    stroke: '#245845',
    accent: '#34D399',
    text: 'text-[#F3F5F2]',
    muted: 'text-[#89A89B]',
  },
  ocean: {
    bg: 'bg-gradient-to-br from-[#091A22] via-[#0E2631] to-[#071217]',
    stroke: '#235166',
    accent: '#56B9D0',
    text: 'text-[#EFF6FA]',
    muted: 'text-[#89AEBE]',
  },
  volcanic: {
    bg: 'bg-gradient-to-br from-[#141917] via-[#1C2320] to-[#0B0F0D]',
    stroke: '#3D4C45',
    accent: '#E5A93B',
    text: 'text-[#F3F5F2]',
    muted: 'text-[#9BA9A1]',
  },
  mist: {
    bg: 'bg-gradient-to-br from-[#0D1E1B] via-[#152E29] to-[#081412]',
    stroke: '#2B5B52',
    accent: '#6EE7B7',
    text: 'text-[#F2F7F6]',
    muted: 'text-[#8FB0A8]',
  },
  amber: {
    bg: 'bg-gradient-to-br from-[#1A160D] via-[#261F11] to-[#0F0E0A]',
    stroke: '#6B5326',
    accent: '#E5A93B',
    text: 'text-[#FBF6EA]',
    muted: 'text-[#C2B08A]',
  },
  highland: {
    bg: 'bg-gradient-to-br from-[#0B1B20] via-[#132930] to-[#081317]',
    stroke: '#2B5561',
    accent: '#7DD3C7',
    text: 'text-[#EFF5F8]',
    muted: 'text-[#8BAAB5]',
  },
};

export function SpotMedia({ spot, aspectClass = 'aspect-[4/3]' }: SpotMediaProps) {
  const { lang } = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [spot.imageUrl]);

  const elevSuffix = lang === 'tr' ? 'm rakım' : lang === 'de' ? 'm Höhe' : 'm elev.';
  const coordsText = formatCoords(spot.lat, spot.lng, lang);

  if (spot.imageUrl && !imgFailed) {
    return (
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#0A1612]`}>
        <img
          src={spot.imageUrl}
          alt={`${spot.name}, ${getRegionLabel(spot.region, lang)}, Bali`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-settle group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07110E]/85 via-[#07110E]/30 to-transparent"
        />
        <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-mono tabular-nums text-[#E8EDE9]">
          <span>{coordsText}</span>
          {spot.elevationMeters !== undefined && (
            <span className="text-[#F2BC57]">
              {spot.elevationMeters}
              {elevSuffix}
            </span>
          )}
        </div>
      </div>
    );
  }

  const palette = TONE_PALETTES[spot.topographicTone ?? 'jade'];

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden ${palette.bg} flex flex-col justify-between p-4 select-none`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
      >
        <g fill="none" stroke={palette.stroke} strokeWidth="1.1">
          <path d="M-20 245 C 80 185, 140 275, 240 205 C 310 155, 360 195, 430 145" />
          <path d="M-20 210 C 75 150, 145 240, 245 170 C 315 120, 365 160, 430 110" />
          <path d="M-20 175 C 70 115, 150 205, 250 135 C 320 85, 370 125, 430 75" />
          <path d="M-20 140 C 65 80, 155 170, 255 100 C 325 50, 375 90, 430 40" />
          <path d="M-20 105 C 60 45, 160 135, 260 65 C 330 15, 380 55, 430 5" />
          <circle cx="295" cy="112" r="48" strokeDasharray="3 4" />
          <circle cx="295" cy="112" r="22" stroke={palette.accent} strokeOpacity="0.6" />
          <circle cx="295" cy="112" r="3" fill={palette.accent} stroke="none" />
          <line x1="295" y1="54" x2="295" y2="170" strokeWidth="0.7" />
          <line x1="237" y1="112" x2="353" y2="112" strokeWidth="0.7" />
        </g>
      </svg>

      <div
        className={`relative z-10 flex items-center justify-between text-[11px] font-mono tabular-nums ${palette.muted}`}
      >
        <span>{getRegionLabel(spot.region, lang)}</span>
        <span>{getCategoryLabel(spot.category, lang)}</span>
      </div>

      <div className="relative z-10 mt-auto">
        <p className={`font-display text-lg font-semibold leading-snug tracking-tight ${palette.text}`}>
          {spot.indonesianName}
        </p>
        <div
          className={`mt-1.5 flex items-center justify-between text-[11px] font-mono tabular-nums ${palette.muted}`}
        >
          <span>{coordsText}</span>
          {spot.elevationMeters !== undefined && (
            <span className="text-[#E5A93B]">
              {spot.elevationMeters}
              {elevSuffix}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
