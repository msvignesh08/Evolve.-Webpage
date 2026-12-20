import { useId } from 'react';
import { DialStyleId } from './focusDemoTypes';

interface TimerDialSvgProps {
  dialStyle: DialStyleId;
  progressRatio: number;
  accent: string;
  ringTo: string;
}

const CLOCK_NUMBERS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

export function TimerDialSvg({
  dialStyle,
  progressRatio,
  accent,
  ringTo,
}: TimerDialSvgProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `dialGrad-${uid}`;
  const bezelGradId = `dialBezel-${uid}`;
  const innerFaceGradId = `dialFace-${uid}`;
  const clampedRatio = Math.max(0.03, Math.min(1, progressRatio));
  const r = 58;
  const circumference = 2 * Math.PI * r;
  const strokeDashoffset = circumference * (1 - clampedRatio);

  const angleRad = clampedRatio * Math.PI * 2;
  const markerX = 66 + r * Math.cos(angleRad);
  const markerY = 66 + r * Math.sin(angleRad);

  if (dialStyle === 'classic-clock') {
    const outerR = 57.5;
    const outerCirc = 2 * Math.PI * outerR;
    const outerDashOffset = outerCirc * (1 - clampedRatio);

    return (
      <svg className="h-full w-full" viewBox="0 0 132 132" aria-hidden="true">
        <defs>
          <linearGradient id={bezelGradId} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor={ringTo} />
            <stop offset="55%" stopColor={accent} />
            <stop offset="100%" stopColor={accent} />
          </linearGradient>
          <radialGradient id={innerFaceGradId} cx="50%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#121a2d" />
            <stop offset="68%" stopColor="#070a12" />
            <stop offset="100%" stopColor="#03050a" />
          </radialGradient>
        </defs>

        {/* Outer specular rim halo */}
        <circle
          cx="66"
          cy="66"
          r="64"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="0.75"
        />

        {/* Deep blue bezel track */}
        <circle
          cx="66"
          cy="66"
          r={outerR}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="12.5"
        />

        {/* Active luminous progress ring */}
        <circle
          cx="66"
          cy="66"
          r={outerR}
          fill="none"
          stroke={`url(#${bezelGradId})`}
          strokeWidth="12.5"
          strokeDasharray={outerCirc}
          strokeDashoffset={outerDashOffset}
          transform="rotate(-90 66 66)"
          className="transition-[stroke-dashoffset] duration-300 ease-out"
        />

        {/* Glossy dark inner clock face */}
        <circle cx="66" cy="66" r="51" fill={`url(#${innerFaceGradId})`} />

        {/* Subtle inner specular edge rim */}
        <circle
          cx="66"
          cy="66"
          r="51"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="0.75"
        />

        {/* 12 Clock numbers seated cleanly around the outer bezel */}
        {CLOCK_NUMBERS.map((num, idx) => {
          const theta = (idx / 12) * Math.PI * 2 - Math.PI / 2;
          const numR = 57.5;
          const x = 66 + numR * Math.cos(theta);
          const y = 66 + numR * Math.sin(theta);
          return (
            <text
              key={num}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#f8fbff"
              fontSize="7.4"
              fontWeight="700"
              style={{
                fontFamily: 'var(--font-sans)',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {num}
            </text>
          );
        })}

        {/* 60 crisp inner white minute ticks */}
        {Array.from({ length: 60 }).map((_, i) => {
          const theta = (i / 60) * Math.PI * 2 - Math.PI / 2;
          const isMajor = i % 5 === 0;
          const innerR = isMajor ? 43.2 : 45.6;
          const tickOuterR = 49.4;
          return (
            <line
              key={i}
              x1={66 + innerR * Math.cos(theta)}
              y1={66 + innerR * Math.sin(theta)}
              x2={66 + tickOuterR * Math.cos(theta)}
              y2={66 + tickOuterR * Math.sin(theta)}
              stroke={isMajor ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.34)'}
              strokeWidth={isMajor ? 1.55 : 0.7}
              strokeLinecap="round"
            />
          );
        })}

        {/* Top-left subtle glass dome reflection arc */}
        <path
          d="M 27 48 A 42 42 0 0 1 78 24"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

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
