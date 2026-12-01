import { useMemo } from 'react';

interface QrMatrixSvgProps {
  value: string;
  accent?: string;
  size?: number;
  className?: string;
}

/**
 * Deterministic 21x21 QR-style matrix graphic with authentic finder patterns,
 * timing tracks, and payload-seeded data modules for UI previewing.
 */
export function QrMatrixSvg({
  value,
  accent = '#60a5fa',
  size = 112,
  className = '',
}: QrMatrixSvgProps) {
  const modules = useMemo(() => {
    const gridSize = 21;
    let seed = 2166136261;
    for (let i = 0; i < value.length; i += 1) {
      seed ^= value.charCodeAt(i);
      seed = Math.imul(seed, 16777619);
    }

    const inFinder = (r: number, c: number) => {
      const topLeft = r < 7 && c < 7;
      const topRight = r < 7 && c >= gridSize - 7;
      const bottomLeft = r >= gridSize - 7 && c < 7;
      return topLeft || topRight || bottomLeft;
    };

    const isFinderSeparator = (r: number, c: number) =>
      (r === 7 && c <= 7) ||
      (c === 7 && r <= 7) ||
      (r === 7 && c >= gridSize - 8) ||
      (c === gridSize - 8 && r <= 7) ||
      (r === gridSize - 8 && c <= 7) ||
      (c === 7 && r >= gridSize - 8);

    const cells: { r: number; c: number; isFinderCore: boolean }[] = [];

    const drawFinder = (startR: number, startC: number) => {
      for (let r = 0; r < 7; r += 1) {
        for (let c = 0; c < 7; c += 1) {
          const isOuter = r === 0 || r === 6 || c === 0 || c === 6;
          const isInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          if (isOuter || isInner) {
            cells.push({ r: startR + r, c: startC + c, isFinderCore: isInner });
          }
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, gridSize - 7);
    drawFinder(gridSize - 7, 0);

    for (let r = 0; r < gridSize; r += 1) {
      for (let c = 0; c < gridSize; c += 1) {
        if (inFinder(r, c) || isFinderSeparator(r, c)) continue;
        if (r === 6 || c === 6) {
          if ((r + c) % 2 === 0) {
            cells.push({ r, c, isFinderCore: false });
          }
          continue;
        }
        seed ^= (r * 31 + c * 17 + 7) >>> 0;
        seed = Math.imul(seed, 1664525) + 1013904223;
        if (((seed >>> 16) & 1) === 1 || (r >= 9 && r <= 11 && c >= 9 && c <= 11 && (r + c) % 2 === 0)) {
          cells.push({ r, c, isFinderCore: false });
        }
      }
    }

    return cells;
  }, [value]);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 21 21"
      className={`rounded-xl bg-white p-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.4)] ${className}`}
      role="img"
      aria-label={`QR code for ${value}`}
    >
      {modules.map((cell) => (
        <rect
          key={`${cell.r}-${cell.c}`}
          x={cell.c + 0.08}
          y={cell.r + 0.08}
          width={0.84}
          height={0.84}
          rx={0.2}
          fill={cell.isFinderCore ? accent : '#0b101b'}
        />
      ))}
    </svg>
  );
}
