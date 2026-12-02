import { useId } from 'react';

interface FocusLogoProps {
  className?: string;
}

export function FocusLogo({ className = 'h-9 w-9' }: FocusLogoProps) {
  const uid = useId().replace(/:/g, '');
  const titleId = `evolve-mark-${uid}`;

  const r = 9.6;
  const circumference = 2 * Math.PI * r;
  const arcLength = circumference * 0.75; // 270deg open ring from 12 o'clock to 9 o'clock

  return (
    <span
      className={`inline-grid shrink-0 place-items-center overflow-hidden rounded-[26%] border border-[var(--site-control-border)] bg-[#11141a] ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 36 36" fill="none" className="h-full w-full" aria-labelledby={titleId}>
        <title id={titleId}>Evolve mark</title>
        <rect width="36" height="36" fill="#11141a" />
        {/* Subtle track ring */}
        <circle
          cx="18"
          cy="18"
          r={r}
          stroke="rgba(255, 255, 255, 0.16)"
          strokeWidth="3.2"
        />
        {/* 270-degree progress arc */}
        <circle
          cx="18"
          cy="18"
          r={r}
          stroke="var(--site-logo-ring, #60a5fa)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeDasharray={`${arcLength} ${circumference}`}
          transform="rotate(-90 18 18)"
        />
        {/* Crisp center focus point */}
        <circle cx="18" cy="18" r="2.8" fill="#f1f5f9" />
      </svg>
    </span>
  );
}
