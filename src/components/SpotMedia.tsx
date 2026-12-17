import { useEffect, useState } from 'react';
import { resolveSpotImage } from '../data/spotImages';
import { useLanguage } from '../i18n/LanguageContext';
import { formatCoords, getRegionLabel } from '../i18n/translations';
import type { BaliSpot } from '../types/bali';

interface SpotMediaProps {
  spot: BaliSpot;
  aspectClass?: string;
  compact?: boolean;
}

export function SpotMedia({
  spot,
  aspectClass = 'aspect-[4/3]',
  compact = false,
}: SpotMediaProps) {
  const { lang } = useLanguage();
  const { primaryUrl, fallbackUrl } = resolveSpotImage(spot);
  const [src, setSrc] = useState(primaryUrl);

  useEffect(() => {
    setSrc(primaryUrl);
  }, [primaryUrl]);

  const elevSuffix = lang === 'tr' ? 'm rakım' : lang === 'de' ? 'm Höhe' : 'm elev.';
  const coordsText = formatCoords(spot.lat, spot.lng, lang);

  return (
    <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#0A1612]`}>
      <img
        src={src}
        alt={`${spot.name}, ${getRegionLabel(spot.region, lang)}, Bali`}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => {
          if (src !== fallbackUrl) {
            setSrc(fallbackUrl);
          }
        }}
        className="h-full w-full object-cover transition-transform duration-500 ease-settle group-hover:scale-[1.04]"
      />
      {!compact && (
        <>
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
        </>
      )}
    </div>
  );
}

interface SpotThumbProps {
  spot: BaliSpot;
  className?: string;
}

export function SpotThumb({ spot, className = 'h-12 w-16 rounded-lg' }: SpotThumbProps) {
  const { lang } = useLanguage();
  const { primaryUrl, fallbackUrl } = resolveSpotImage(spot);
  const [src, setSrc] = useState(primaryUrl);

  useEffect(() => {
    setSrc(primaryUrl);
  }, [primaryUrl]);

  return (
    <img
      src={src}
      alt={`${spot.name}, ${getRegionLabel(spot.region, lang)}, Bali`}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => {
        if (src !== fallbackUrl) {
          setSrc(fallbackUrl);
        }
      }}
      className={`${className} object-cover bg-[#0A1612] border border-[#244236] shrink-0`}
    />
  );
}
