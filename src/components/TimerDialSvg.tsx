import { useId } from 'react';
import { DialStyleId } from './focusDemoTypes';

interface TimerDialSvgProps {
  dialStyle: DialStyleId;
  progressRatio: number;
  accent: string;
  ringTo: string;
}

export function TimerDialSvg({
  dialStyle,
  progressRatio,
  accent,
  ringTo,
}: TimerDialSvgProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `dialGrad-${uid}`;
  const clampedRatio = Math.max(0.03, Math.min(1, progressRatio));
  const r = 58;
  const circumference = 2 * Math.PI * r;
  const strokeDashoffset = circumference * (1 - clampedRatio);

  // Orbit dot angle in SVG coordinates (rotated -90deg visually so 0 starts at 12 o'clock)
  const angleRad = clampedRatio * Math.PI * 2;
  const markerX = 66 + r * Math.cos(angleRad);
  const markerY = 66 + r * Math.sin(angleRad);

  return (
    <svg className="h-full w-full -rotate-90" viewBox="0 0 132 132" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={ringTo} />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>
      </defs>

      {dialStyle === 'classic-ring' && (
        <>
          <circle cx="66" cy="66" r={r} fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="10" />
          <circle
            cx="66"
            cy="66"
            r={r}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-[stroke-dashoffset] duration-300 ease-out"
          />
        </>
      )}

      {dialStyle === 'chrono-ticks' && (
        <>
          {/* Outer 36 precision tick marks */}
          {Array.from({ length: 36 }).map((_, i) => {
            const tickRatio = (i + 1) / 36;
            const active = tickRatio <= clampedRatio;
            const theta = (i / 36) * Math.PI * 2;
            const isMajor = i % 3 === 0;
            const innerR = isMajor ? 51 : 54;
            const outerR = 62;
            return (
              <line
                key={i}
                x1={66 + innerR * Math.cos(theta)}
                y1={66 + innerR * Math.sin(theta)}
                x2={66 + outerR * Math.cos(theta)}
                y2={66 + outerR * Math.sin(theta)}
                stroke={active ? ringTo : 'rgba(255,255,255,0.12)'}
                strokeWidth={isMajor ? 2.4 : 1.5}
                strokeLinecap="round"
              />
            );
          })}
          <circle
            cx="66"
            cy="66"
            r="46"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="3"
            strokeDasharray={2 * Math.PI * 46}
            strokeDashoffset={2 * Math.PI * 46 * (1 - clampedRatio)}
            strokeLinecap="round"
            className="transition-[stroke-dashoffset] duration-300 ease-out"
          />
        </>
      )}

      {dialStyle === 'minimal-orbit' && (
        <>
          <circle cx="66" cy="66" r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2.5" />
          <circle
            cx="66"
            cy="66"
            r="48"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <circle
            cx="66"
            cy="66"
            r={r}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-[stroke-dashoffset] duration-300 ease-out"
          />
          <circle cx={markerX} cy={markerY} r="5.5" fill={ringTo} stroke="#080a10" strokeWidth="2" />
        </>
      )}

      {dialStyle === 'split-arc' && (
        <>
          <circle
            cx="66"
            cy="66"
            r="59"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="6"
            strokeDasharray="16 6"
          />
          <circle
            cx="66"
            cy="66"
            r="59"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 59}
            strokeDashoffset={2 * Math.PI * 59 * (1 - clampedRatio)}
            className="transition-[stroke-dashoffset] duration-300 ease-out"
          />
          <circle
            cx="66"
            cy="66"
            r="49"
            fill="none"
            stroke={accent}
            strokeOpacity="0.35"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />
        </>
      )}
    </svg>
  );
}
