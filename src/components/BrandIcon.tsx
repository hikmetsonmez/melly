import { useId } from 'react';

interface BrandIconProps {
  className?: string;
}

export function BrandIcon({ className = 'h-7 w-7' }: BrandIconProps) {
  const uid = useId();
  const glowId = `${uid}-glow`;
  const petalId = `${uid}-petal`;
  const coreId = `${uid}-core`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#A855F7" stopOpacity="0.32" />
          <stop offset="65%" stopColor="#581C87" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#120D1B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={petalId} x1="32" y1="10" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9333EA" />
          <stop offset="55%" stopColor="#A855F7" />
          <stop offset="88%" stopColor="#D8B4FE" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <radialGradient id={coreId} cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#E9D5FF" />
        </radialGradient>
      </defs>

      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        fill="#120D1B"
        stroke="#C084FC"
        strokeOpacity="0.5"
        strokeWidth="2"
      />
      <circle cx="32" cy="32" r="24" fill={`url(#${glowId})`} />

      <g stroke="#120D1B" strokeWidth="1.2" strokeLinejoin="round">
        {[0, 72, 144, 216, 288].map((angle) => (
          <path
            key={angle}
            d="M 32 32 C 38.2 27.6 42.2 20.2 38.8 13.8 C 36.2 9.1 30.2 9.0 27.1 13.4 C 24.0 17.8 25.6 25.6 32 32 Z"
            fill={`url(#${petalId})`}
            transform={`rotate(${angle} 32 32)`}
          />
        ))}
      </g>

      <circle
        cx="32"
        cy="32"
        r="4.8"
        fill={`url(#${coreId})`}
        stroke="#6B21A8"
        strokeOpacity="0.55"
        strokeWidth="0.9"
      />
      <circle cx="31.2" cy="31.2" r="1.8" fill="#FFFFFF" />
    </svg>
  );
}
