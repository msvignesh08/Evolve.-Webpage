import { useId } from 'react';

interface AppGlyphProps {
  name: string;
  color: string;
  size?: number;
}

export function AndroidAppIcon({ name, color, size = 40 }: AppGlyphProps) {
  const uid = useId().replace(/:/g, '');
  const key = name.trim().toLowerCase();

  if (key === 'calendar') {
    return (
      <span
        className="grid shrink-0 place-items-center overflow-hidden rounded-[11px] bg-white shadow-sm ring-1 ring-black/10"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-[82%] w-[82%]">
          <rect x="3" y="3" width="30" height="30" rx="5" fill="#ffffff" />
          <path d="M3 8a5 5 0 0 1 5-5h17v8H3V8Z" fill="#2563eb" />
          <path d="M25 3h3a5 5 0 0 1 5 5v3h-8V3Z" fill="#1d4ed8" />
          <path d="M25 11h8v14h-8V11Z" fill="#f59e0b" />
          <path d="M25 25h8l-8 8v-8Z" fill="#16a34a" />
          <path d="M3 25h22v8H8a5 5 0 0 1-5-5v-3Z" fill="#22c55e" />
          <path d="M3 11h8v14H3V11Z" fill="#3b82f6" />
          <rect x="9" y="9" width="18" height="18" rx="2" fill="#ffffff" />
          <text
            x="18"
            y="22.5"
            textAnchor="middle"
            fill="#1d4ed8"
            fontSize="13.5"
            fontWeight="800"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            31
          </text>
        </svg>
      </span>
    );
  }

  if (key === 'camera') {
    const ringId = `camRing-${uid}`;
    const glassId = `camGlass-${uid}`;
    return (
      <span
        className="grid shrink-0 place-items-center rounded-[11px] bg-[#0c1220] shadow-sm ring-1 ring-white/20"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-full w-full">
          <defs>
            <radialGradient id={ringId} cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#93c5fd" />
              <stop offset="55%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </radialGradient>
            <radialGradient id={glassId} cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#020617" />
            </radialGradient>
          </defs>
          <circle cx="18" cy="18" r="14" fill={`url(#${ringId})`} />
          <circle cx="18" cy="18" r="9.5" fill="#090d16" />
          <circle cx="18" cy="18" r="6.8" fill={`url(#${glassId})`} />
          <circle cx="15.3" cy="15.1" r="1.8" fill="rgba(255,255,255,0.68)" />
        </svg>
      </span>
    );
  }

  if (key === 'chrome') {
    return (
      <span
        className="grid shrink-0 place-items-center rounded-[11px] bg-white shadow-sm ring-1 ring-black/10"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-[88%] w-[88%]">
          <path d="M18 3a15 15 0 0 1 13.06 7.62H18a7.4 7.4 0 0 0-6.53 3.92L6.86 6.56A14.95 14.95 0 0 1 18 3Z" fill="#ef4444" />
          <path d="M31.06 10.62A15 15 0 0 1 19.6 32.91l5.97-10.34a7.4 7.4 0 0 0-.23-8.04L31.06 10.62Z" fill="#facc15" />
          <path d="M19.6 32.91A15 15 0 0 1 6.86 6.56l4.61 7.98a7.4 7.4 0 0 0 6.53 10.86c.73 0 1.43-.1 2.1-.3l-.5 7.81Z" fill="#22c55e" />
          <circle cx="18" cy="18" r="7.4" fill="#ffffff" />
          <circle cx="18" cy="18" r="5.6" fill="#2563eb" />
        </svg>
      </span>
    );
  }

  if (key === 'clock') {
    return (
      <span
        className="grid shrink-0 place-items-center rounded-[11px] bg-[#1e293b] shadow-sm ring-1 ring-white/15"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-[88%] w-[88%]">
          <circle cx="18" cy="18" r="14" fill="#3b82f6" />
          <circle cx="18" cy="18" r="11" fill="#dbeafe" />
          <line x1="18" y1="18" x2="18" y2="10.5" stroke="#1e3a8a" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="18" y1="18" x2="23.5" y2="21.5" stroke="#1e3a8a" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="18" cy="18" r="1.8" fill="#1d4ed8" />
        </svg>
      </span>
    );
  }

  if (key === 'contacts') {
    return (
      <span
        className="grid shrink-0 place-items-center rounded-[11px] bg-[#2563eb] shadow-sm ring-1 ring-white/20"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-[74%] w-[74%]">
          <circle cx="18" cy="12.5" r="5.6" fill="#eff6ff" />
          <path d="M7.5 29c0-5.4 4.7-9 10.5-9s10.5 3.6 10.5 9a1.8 1.8 0 0 1-1.8 1.8H9.3A1.8 1.8 0 0 1 7.5 29Z" fill="#eff6ff" />
        </svg>
      </span>
    );
  }

  return (
    <span
      className="grid shrink-0 place-items-center rounded-[11px] text-xs font-bold text-white shadow-sm ring-1 ring-white/15"
      style={{ width: size, height: size, backgroundColor: color }}
      aria-hidden="true"
    >
      {name.slice(0, 2).toUpperCase()}
    </span>
  );
}
