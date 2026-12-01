import { useId } from 'react';
import { BuddyId, BuddyStyleId } from './focusDemoTypes';

interface FocusBuddy3DProps {
  buddyId: BuddyId;
  buddyStyle?: BuddyStyleId;
  accent?: string;
  ringTo?: string;
  state?: 'ready' | 'running' | 'paused';
  size?: number;
  className?: string;
}

interface AnimalPalette {
  light: string;
  base: string;
  dark: string;
  shadowPlane: string;
  muzzle: string;
  muzzleShade: string;
  innerEar: string;
  nose: string;
  detail: string;
  cheek: string;
}

const ANIMAL_PALETTES: Record<BuddyId, AnimalPalette> = {
  cat: {
    light: '#FDE0B6',
    base: '#F3A867',
    dark: '#B85D28',
    shadowPlane: '#D98443',
    muzzle: '#FFF5E8',
    muzzleShade: '#EAD7C1',
    innerEar: '#FDA4AF',
    nose: '#FB7185',
    detail: '#9A4A1C',
    cheek: 'rgba(251, 113, 133, 0.34)',
  },
  dog: {
    light: '#FBE3A4',
    base: '#E2AC57',
    dark: '#9E6822',
    shadowPlane: '#C48A37',
    muzzle: '#FFF6DE',
    muzzleShade: '#E6D6B3',
    innerEar: '#8A561B',
    nose: '#1E293B',
    detail: '#7C4D17',
    cheek: 'rgba(248, 113, 113, 0.28)',
  },
  panda: {
    light: '#FFFFFF',
    base: '#F1F5F9',
    dark: '#94A3B8',
    shadowPlane: '#CBD5E1',
    muzzle: '#FFFFFF',
    muzzleShade: '#E2E8F0',
    innerEar: '#334155',
    nose: '#1E2430',
    detail: '#1E2430',
    cheek: 'rgba(251, 113, 133, 0.32)',
  },
  rabbit: {
    light: '#FFFFFF',
    base: '#E8EEF5',
    dark: '#94A3B8',
    shadowPlane: '#CBD5E1',
    muzzle: '#FFFFFF',
    muzzleShade: '#DCE4EE',
    innerEar: '#FDA4AF',
    nose: '#FB7185',
    detail: '#64748B',
    cheek: 'rgba(251, 113, 133, 0.34)',
  },
  fox: {
    light: '#FDBA74',
    base: '#F97316',
    dark: '#9A3412',
    shadowPlane: '#D95314',
    muzzle: '#FFFBEB',
    muzzleShade: '#FDE68A',
    innerEar: '#FFF7ED',
    nose: '#1E293B',
    detail: '#1E293B',
    cheek: 'rgba(255, 255, 255, 0.25)',
  },
};

export function FocusBuddy3D({
  buddyId,
  buddyStyle = '3d',
  accent = '#2f7cf6',
  ringTo = '#60a5fa',
  state = 'ready',
  size = 56,
  className = '',
}: FocusBuddy3DProps) {
  const uid = useId().replace(/:/g, '');
  const isRunning = state === 'running';
  const isPaused = state === 'paused';
  const pal = ANIMAL_PALETTES[buddyId];

  const is2D = buddyStyle === '2d';
  const is3DFlat = buddyStyle === '3d-flat';
  const is3D = buddyStyle === '3d';

  const glowColor = isRunning ? '#34d399' : isPaused ? '#fbbf24' : ringTo;
  const gradBodyId = `bBody-${uid}`;
  const gradEarId = `bEar-${uid}`;
  const gradMuzzleId = `bMuz-${uid}`;
  const gradRimId = `bRim-${uid}`;
  const headClipId = `bClip-${uid}`;

  const mainFill = is3D ? `url(#${gradBodyId})` : pal.base;
  const earBackFill = is3D ? `url(#${gradEarId})` : pal.base;
  const muzzleFill = is3D ? `url(#${gradMuzzleId})` : pal.muzzle;
  const outlineStroke = is2D
    ? '#0f172a'
    : is3DFlat
      ? 'rgba(255,255,255,0.22)'
      : `url(#${gradRimId})`;
  const outlineWidth = is2D ? 2.1 : is3DFlat ? 1.1 : 1.35;

  const renderEyes = (
    leftX: number,
    rightX: number,
    eyeY: number,
    eyeRadius = 3.2,
    onDarkPatch = false,
  ) => {
    if (isPaused) {
      const strokeColor = onDarkPatch ? '#e2e8f0' : '#1e293b';
      return (
        <g>
          <path
            d={`M${leftX - 3.3} ${eyeY} Q${leftX} ${eyeY + 2} ${leftX + 3.3} ${eyeY}`}
            stroke={strokeColor}
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M${rightX - 3.3} ${eyeY} Q${rightX} ${eyeY + 2} ${rightX + 3.3} ${eyeY}`}
            stroke={strokeColor}
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      );
    }

    const r = isRunning ? eyeRadius + 0.35 : eyeRadius;
    const pupilColor = onDarkPatch ? '#f8fafc' : '#0f172a';
    const innerColor = onDarkPatch ? '#0f172a' : '#ffffff';

    return (
      <g>
        <circle cx={leftX} cy={eyeY} r={r} fill={pupilColor} />
        <circle cx={rightX} cy={eyeY} r={r} fill={pupilColor} />
        {onDarkPatch && (
          <>
            <circle cx={leftX} cy={eyeY} r={r * 0.52} fill={innerColor} />
            <circle cx={rightX} cy={eyeY} r={r * 0.52} fill={innerColor} />
          </>
        )}
        {!is2D && (
          <>
            <circle
              cx={leftX - r * 0.34}
              cy={eyeY - r * 0.34}
              r={is3D ? r * 0.36 : r * 0.25}
              fill="#ffffff"
              opacity={is3D ? 0.95 : 0.7}
            />
            <circle
              cx={rightX - r * 0.34}
              cy={eyeY - r * 0.34}
              r={is3D ? r * 0.36 : r * 0.25}
              fill="#ffffff"
              opacity={is3D ? 0.95 : 0.7}
            />
            {is3D && (
              <>
                <circle cx={leftX + r * 0.28} cy={eyeY + r * 0.32} r={r * 0.16} fill="#ffffff" opacity="0.55" />
                <circle cx={rightX + r * 0.28} cy={eyeY + r * 0.32} r={r * 0.16} fill="#ffffff" opacity="0.55" />
              </>
            )}
          </>
        )}
        {is2D && !onDarkPatch && (
          <>
            <circle cx={leftX - r * 0.28} cy={eyeY - r * 0.28} r={r * 0.24} fill="#ffffff" />
            <circle cx={rightX - r * 0.28} cy={eyeY - r * 0.28} r={r * 0.24} fill="#ffffff" />
          </>
        )}
      </g>
    );
  };

  const renderMouth = (cx: number, y: number) => (
    <path
      d={
        isRunning
          ? `M${cx - 4.2} ${y} Q${cx - 2} ${y + 3.2} ${cx} ${y + 0.6} Q${cx + 2} ${y + 3.2} ${cx + 4.2} ${y}`
          : `M${cx - 3.6} ${y} Q${cx} ${y + 2.4} ${cx + 3.6} ${y}`
      }
      stroke="#1e293b"
      strokeWidth={is2D ? 1.7 : 1.45}
      strokeLinecap="round"
      fill="none"
    />
  );

  const renderCollarBadge = (y = 66) => (
    <g>
      <rect
        x="27"
        y={y - 2}
        width="26"
        height="6.5"
        rx={is3DFlat ? 2 : 3.2}
        fill={accent}
        stroke={is2D ? '#0f172a' : 'rgba(255,255,255,0.28)'}
        strokeWidth={is2D ? 1.6 : 0.9}
      />
      <circle
        cx="40"
        cy={y + 2.2}
        r="3.2"
        fill={glowColor}
        stroke={is2D ? '#0f172a' : 'rgba(255,255,255,0.5)'}
        strokeWidth={is2D ? 1.4 : 0.8}
      />
    </g>
  );

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* Grounded contact shadow only for 3D */}
      {is3D && (
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 h-2 w-3/4 -translate-x-1/2 rounded-full blur-[5px] transition-opacity duration-300"
          style={{
            background: glowColor,
            opacity: isRunning ? 0.48 : 0.24,
          }}
        />
      )}

      <svg
        viewBox="0 0 80 80"
        className={`h-full w-full overflow-visible transition-transform duration-300 ${
          isRunning && !is2D ? '-translate-y-0.5 scale-[1.03]' : ''
        }`}
      >
        <defs>
          <radialGradient id={gradBodyId} cx="32%" cy="24%" r="76%">
            <stop offset="0%" stopColor={pal.light} />
            <stop offset="56%" stopColor={pal.base} />
            <stop offset="100%" stopColor={pal.dark} />
          </radialGradient>
          <linearGradient id={gradEarId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={pal.light} />
            <stop offset="55%" stopColor={pal.base} />
            <stop offset="100%" stopColor={pal.dark} />
          </linearGradient>
          <radialGradient id={gradMuzzleId} cx="38%" cy="30%" r="70%">
            <stop offset="0%" stopColor={pal.muzzle} />
            <stop offset="100%" stopColor={pal.muzzleShade} />
          </radialGradient>
          <linearGradient id={gradRimId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.68)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.14)" />
            <stop offset="100%" stopColor="rgba(15,23,42,0.35)" />
          </linearGradient>

          {buddyId === 'cat' && (
            <clipPath id={headClipId}>
              <rect x="14" y="21" width="52" height="44" rx="22" />
            </clipPath>
          )}
          {buddyId === 'dog' && (
            <clipPath id={headClipId}>
              <rect x="16" y="20" width="48" height="45" rx="21" />
            </clipPath>
          )}
          {buddyId === 'panda' && (
            <clipPath id={headClipId}>
              <rect x="14" y="21" width="52" height="44" rx="22" />
            </clipPath>
          )}
          {buddyId === 'rabbit' && (
            <clipPath id={headClipId}>
              <rect x="16" y="29" width="48" height="37" rx="18.5" />
            </clipPath>
          )}
          {buddyId === 'fox' && (
            <clipPath id={headClipId}>
              <path d="M14 40 C14 25 26 20 40 20 C54 20 66 25 66 40 C66 54 53 64 40 64 C27 64 14 54 14 40 Z" />
            </clipPath>
          )}
        </defs>

        {/* ===================== CAT ===================== */}
        {buddyId === 'cat' && (
          <g>
            {is3DFlat && (
              <g transform="translate(2.6, 3.2)" opacity="0.38">
                <polygon points="17,33 19,10 35,23" fill="#090d16" />
                <polygon points="63,33 61,10 45,23" fill="#090d16" />
                <rect x="14" y="21" width="52" height="44" rx="22" fill="#090d16" />
              </g>
            )}

            {/* Ears */}
            <polygon
              points="17,34 19,10 35,23"
              fill={earBackFill}
              stroke={outlineStroke}
              strokeWidth={outlineWidth}
              strokeLinejoin="round"
            />
            <polygon
              points="63,34 61,10 45,23"
              fill={is3DFlat ? pal.shadowPlane : earBackFill}
              stroke={outlineStroke}
              strokeWidth={outlineWidth}
              strokeLinejoin="round"
            />
            <polygon points="20.5,29 21.5,15.5 31,23.5" fill={pal.innerEar} />
            <polygon points="59.5,29 58.5,15.5 49,23.5" fill={pal.innerEar} />

            {/* Head */}
            <rect
              x="14"
              y="21"
              width="52"
              height="44"
              rx="22"
              fill={mainFill}
              stroke={outlineStroke}
              strokeWidth={outlineWidth}
            />

            {/* 3D Flat directional plane */}
            {is3DFlat && (
              <g clipPath={`url(#${headClipId})`}>
                <rect x="40" y="20" width="28" height="48" fill={pal.shadowPlane} opacity="0.6" />
              </g>
            )}

            {/* 3D Soft specular */}
            {is3D && (
              <ellipse cx="30" cy="28.5" rx="9" ry="3.5" fill="rgba(255,255,255,0.28)" transform="rotate(-14 30 28.5)" />
            )}

            {/* Forehead tabby stripes */}
            <path d="M40 22 V28 M35.5 23 L36.5 27.5 M44.5 23 L43.5 27.5" stroke={pal.detail} strokeWidth="1.9" strokeLinecap="round" />

            {/* Muzzle pad */}
            <ellipse cx="40" cy="49.5" rx="11.5" ry="7.8" fill={muzzleFill} />

            {/* Cheeks */}
            <ellipse cx="23.5" cy="47.5" rx="3.8" ry="2.2" fill={pal.cheek} />
            <ellipse cx="56.5" cy="47.5" rx="3.8" ry="2.2" fill={pal.cheek} />

            {/* Whiskers */}
            <g stroke={pal.detail} strokeWidth="1.35" strokeLinecap="round" opacity="0.78">
              <line x1="11" y1="44.5" x2="20" y2="46" />
              <line x1="11" y1="49.5" x2="20" y2="49.5" />
              <line x1="69" y1="44.5" x2="60" y2="46" />
              <line x1="69" y1="49.5" x2="60" y2="49.5" />
            </g>

            {renderEyes(30, 50, 40.5, 3.2)}
            <polygon points="37.4,46.2 42.6,46.2 40,49.4" fill={pal.nose} />
            {renderMouth(40, 50.6)}
            {renderCollarBadge(65)}
          </g>
        )}

        {/* ===================== DOG ===================== */}
        {buddyId === 'dog' && (
          <g>
            {is3DFlat && (
              <g transform="translate(2.6, 3.2)" opacity="0.38">
                <rect x="9" y="25" width="14" height="27" rx="7" transform="rotate(11 16 38)" fill="#090d16" />
                <rect x="57" y="25" width="14" height="27" rx="7" transform="rotate(-11 64 38)" fill="#090d16" />
                <rect x="16" y="20" width="48" height="45" rx="21" fill="#090d16" />
              </g>
            )}

            {/* Floppy ears */}
            <rect
              x="9"
              y="24"
              width="14"
              height="27"
              rx="7"
              transform="rotate(11 16 37)"
              fill={is3D ? pal.dark : pal.innerEar}
              stroke={outlineStroke}
              strokeWidth={outlineWidth}
            />
            <rect
              x="57"
              y="24"
              width="14"
              height="27"
              rx="7"
              transform="rotate(-11 64 37)"
              fill={is3DFlat ? '#734412' : is3D ? pal.dark : pal.innerEar}
              stroke={outlineStroke}
              strokeWidth={outlineWidth}
            />

            {/* Head */}
            <rect
              x="16"
              y="20"
              width="48"
              height="45"
              rx="21"
              fill={mainFill}
              stroke={outlineStroke}
              strokeWidth={outlineWidth}
            />

            {is3DFlat && (
              <g clipPath={`url(#${headClipId})`}>
                <rect x="40" y="19" width="26" height="48" fill={pal.shadowPlane} opacity="0.58" />
              </g>
            )}

            {is3D && (
              <ellipse cx="30" cy="27.5" rx="8.5" ry="3.4" fill="rgba(255,255,255,0.3)" transform="rotate(-14 30 27.5)" />
            )}

            {/* Brows */}
            <ellipse cx="30.5" cy="32.5" rx="3.5" ry="1.6" fill={pal.light} opacity="0.85" />
            <ellipse cx="49.5" cy="32.5" rx="3.5" ry="1.6" fill={pal.light} opacity="0.85" />

            {/* Snout */}
            <ellipse cx="40" cy="49" rx="13.5" ry="10.2" fill={muzzleFill} />

            {/* Cute happy tongue when running */}
            {isRunning && (
              <path d="M37.5 52.5 H42.5 V55.5 A2.5 2.5 0 0 1 37.5 55.5 Z" fill="#FB7185" />
            )}

            {renderEyes(30.5, 49.5, 39, 3.2)}
            <ellipse cx="40" cy="45.8" rx="4.2" ry="3" fill={pal.nose} />
            {is3D && <ellipse cx="38.8" cy="44.8" rx="1.2" ry="0.6" fill="rgba(255,255,255,0.5)" />}
            {renderMouth(40, 50)}
            {renderCollarBadge(65)}
          </g>
        )}

        {/* ===================== PANDA ===================== */}
        {buddyId === 'panda' && (
          <g>
            {is3DFlat && (
              <g transform="translate(2.6, 3.2)" opacity="0.38">
                <circle cx="20" cy="22" r="9.5" fill="#090d16" />
                <circle cx="60" cy="22" r="9.5" fill="#090d16" />
                <rect x="14" y="21" width="52" height="44" rx="22" fill="#090d16" />
              </g>
            )}

            {/* Round black panda ears */}
            <circle
              cx="20"
              cy="22"
              r="9.2"
              fill={pal.detail}
              stroke={outlineStroke}
              strokeWidth={outlineWidth}
            />
            <circle
              cx="60"
              cy="22"
              r="9.2"
              fill={pal.detail}
              stroke={outlineStroke}
              strokeWidth={outlineWidth}
            />

            {/* White head */}
            <rect
              x="14"
              y="21"
              width="52"
              height="44"
              rx="22"
              fill={mainFill}
              stroke={outlineStroke}
              strokeWidth={outlineWidth}
            />

            {is3DFlat && (
              <g clipPath={`url(#${headClipId})`}>
                <rect x="40" y="20" width="28" height="48" fill={pal.shadowPlane} opacity="0.52" />
              </g>
            )}

            {is3D && (
              <ellipse cx="30" cy="27.5" rx="9" ry="3.4" fill="rgba(255,255,255,0.65)" transform="rotate(-14 30 27.5)" />
            )}

            {/* Iconic dark eye patches */}
            <ellipse
              cx="29"
              cy="40.5"
              rx="7.2"
              ry="8.8"
              transform="rotate(-18 29 40.5)"
              fill={pal.detail}
            />
            <ellipse
              cx="51"
              cy="40.5"
              rx="7.2"
              ry="8.8"
              transform="rotate(18 51 40.5)"
              fill={pal.detail}
            />

            {/* Rosy cheeks */}
            <ellipse cx="22.5" cy="50" rx="3.8" ry="2.1" fill={pal.cheek} />
            <ellipse cx="57.5" cy="50" rx="3.8" ry="2.1" fill={pal.cheek} />

            {renderEyes(29.5, 50.5, 40, 3.1, true)}

            {/* Nose & smile */}
            <ellipse cx="40" cy="48.5" rx="3.6" ry="2.4" fill={pal.nose} />
            {renderMouth(40, 52)}
            {renderCollarBadge(65)}
          </g>
        )}

        {/* ===================== RABBIT ===================== */}
        {buddyId === 'rabbit' && (
          <g>
            {is3DFlat && (
              <g transform="translate(2.5, 3)" opacity="0.38">
                <rect x="23" y="6" width="12" height="29" rx="6" transform="rotate(-8 29 20)" fill="#090d16" />
                <rect x="45" y="6" width="12" height="29" rx="6" transform="rotate(8 51 20)" fill="#090d16" />
                <rect x="16" y="29" width="48" height="37" rx="18.5" fill="#090d16" />
              </g>
            )}

            {/* Tall upright rabbit ears */}
            <g transform="rotate(-8 29 20)">
              <rect
                x="23"
                y="6"
                width="12"
                height="29"
                rx="6"
                fill={earBackFill}
                stroke={outlineStroke}
                strokeWidth={outlineWidth}
              />
              <rect x="26" y="10.5" width="6" height="19" rx="3" fill={pal.innerEar} />
            </g>
            <g transform="rotate(8 51 20)">
              <rect
                x="45"
                y="6"
                width="12"
                height="29"
                rx="6"
                fill={is3DFlat ? pal.shadowPlane : earBackFill}
                stroke={outlineStroke}
                strokeWidth={outlineWidth}
              />
              <rect x="48" y="10.5" width="6" height="19" rx="3" fill={pal.innerEar} />
            </g>

            {/* Fluffy rounded head */}
            <rect
              x="16"
              y="29"
              width="48"
              height="37"
              rx="18.5"
              fill={mainFill}
              stroke={outlineStroke}
              strokeWidth={outlineWidth}
            />

            {is3DFlat && (
              <g clipPath={`url(#${headClipId})`}>
                <rect x="40" y="28" width="26" height="40" fill={pal.shadowPlane} opacity="0.52" />
              </g>
            )}

            {is3D && (
              <ellipse cx="30" cy="35" rx="8" ry="2.8" fill="rgba(255,255,255,0.6)" transform="rotate(-10 30 35)" />
            )}

            <ellipse cx="24" cy="50.5" rx="3.9" ry="2.3" fill={pal.cheek} />
            <ellipse cx="56" cy="50.5" rx="3.9" ry="2.3" fill={pal.cheek} />

            {renderEyes(30.5, 49.5, 44.5, 3.1)}
            <ellipse cx="40" cy="50" rx="3.2" ry="2.2" fill={pal.nose} />
            {renderMouth(40, 53.2)}
            {renderCollarBadge(66)}
          </g>
        )}

        {/* ===================== FOX ===================== */}
        {buddyId === 'fox' && (
          <g>
            {is3DFlat && (
              <g transform="translate(2.6, 3.2)" opacity="0.38">
                <polygon points="15,35 16,10 35,24" fill="#090d16" />
                <polygon points="65,35 64,10 45,24" fill="#090d16" />
                <path
                  d="M14 40 C14 25 26 20 40 20 C54 20 66 25 66 40 C66 54 53 64 40 64 C27 64 14 54 14 40 Z"
                  fill="#090d16"
                />
              </g>
            )}

            {/* Sharp fox ears with dark outer tips */}
            <polygon
              points="15,35 16,10 35,24"
              fill={earBackFill}
              stroke={outlineStroke}
              strokeWidth={outlineWidth}
              strokeLinejoin="round"
            />
            <polygon points="15.7,21 16,10 25,16.6" fill={pal.detail} />
            <polygon points="20,30 20.5,18 30.5,24.5" fill={pal.innerEar} />

            <polygon
              points="65,35 64,10 45,24"
              fill={is3DFlat ? pal.shadowPlane : earBackFill}
              stroke={outlineStroke}
              strokeWidth={outlineWidth}
              strokeLinejoin="round"
            />
            <polygon points="64.3,21 64,10 55,16.6" fill={pal.detail} />
            <polygon points="60,30 59.5,18 49.5,24.5" fill={pal.innerEar} />

            {/* Fox face */}
            <path
              d="M14 40 C14 25 26 20 40 20 C54 20 66 25 66 40 C66 54 53 64 40 64 C27 64 14 54 14 40 Z"
              fill={mainFill}
              stroke={outlineStroke}
              strokeWidth={outlineWidth}
            />

            {/* Cream cheek & chin ruff */}
            <g clipPath={`url(#${headClipId})`}>
              {is3DFlat && (
                <rect x="40" y="19" width="28" height="48" fill={pal.shadowPlane} opacity="0.52" />
              )}
              <path
                d="M14 44 Q28 43 40 53 Q52 43 66 44 L66 66 L14 66 Z"
                fill={muzzleFill}
              />
              {is3DFlat && (
                <rect x="40" y="43" width="28" height="23" fill={pal.muzzleShade} opacity="0.55" />
              )}
            </g>

            {is3D && (
              <ellipse cx="31" cy="27" rx="8.5" ry="3.2" fill="rgba(255,255,255,0.28)" transform="rotate(-14 31 27)" />
            )}

            {renderEyes(30, 50, 40, 3.1)}
            <polygon points="36.8,49.5 43.2,49.5 40,53.4" fill={pal.nose} />
            {renderMouth(40, 54.4)}
            {renderCollarBadge(65)}
          </g>
        )}
      </svg>
    </div>
  );
}
