import React, { useCallback, useEffect, useRef, useState } from 'react';

interface BootScreenProps {
  onComplete: () => void;
}

const TOTAL_DURATION_MS = 1900;
const FADE_DURATION_MS = 220;
const DOT_COUNT = 8;

// 21x22 pixel-art Pac-Man closely matching the user's reference
// '.' = transparent, 'K' = #1c1b19, 'Y' = #f7e668, 'W' = #ffffff
const PACMAN_OPEN = [
  '........KKKKKK.......',
  '......KKYYYYYYKK.....',
  '....KKYYYYYYYYYYKK...',
  '...KYYYYYYYYYYYYYYK..',
  '..KYYYYYYYYKKKYYYYYK.',
  '..KYYYYYYYKKWWKYYYYK.',
  '.KYYYYYYYYKKKWWKYYYYK',
  '.KYYYYYYYYKKKKKKYYYYK',
  '.KYYYYYYYYYKKKKYYYYYK',
  'KYYYYYYYYYYYYYYYYYYYK',
  'KYYYYYYYYYYYYYYKKKKKK',
  'KYYYYYYYYYYYYKK......',
  'KYYYYYYYYYYYKK.......',
  'KYYYYYYYYYYKK........',
  '.KYYYYYYYYYYKK.......',
  '.KYYYYYYYYYYYKK......',
  '..KYYYYYYYYYYYKK.....',
  '..KYYYYYYYYYYYYKK..KK',
  '...KYYYYYYYYYYYYKKKK.',
  '....KKYYYYYYYYYYKK...',
  '......KKYYYYYYKK.....',
  '........KKKKKK.......',
];

const PACMAN_MID = [
  '........KKKKKK.......',
  '......KKYYYYYYKK.....',
  '....KKYYYYYYYYYYKK...',
  '...KYYYYYYYYYYYYYYK..',
  '..KYYYYYYYYKKKYYYYYK.',
  '..KYYYYYYYKKWWKYYYYK.',
  '.KYYYYYYYYKKKWWKYYYYK',
  '.KYYYYYYYYKKKKKKYYYYK',
  '.KYYYYYYYYYKKKKYYYYYK',
  'KYYYYYYYYYYYYYYYYYYYK',
  'KYYYYYYYYYYYYYYYYYYYY',
  'KYYYYYYYYYYYYYYYYKKKK',
  'KYYYYYYYYYYYYYYKK....',
  'KYYYYYYYYYYYYYYKK....',
  '.KYYYYYYYYYYYYYYYKKKK',
  '.KYYYYYYYYYYYYYYYYYYK',
  '..KYYYYYYYYYYYYYYYYK.',
  '..KYYYYYYYYYYYYYYKK..',
  '...KYYYYYYYYYYYYKK...',
  '....KKYYYYYYYYYYKK...',
  '......KKYYYYYYKK.....',
  '........KKKKKK.......',
];

const PACMAN_CLOSED = [
  '........KKKKKK.......',
  '......KKYYYYYYKK.....',
  '....KKYYYYYYYYYYKK...',
  '...KYYYYYYYYYYYYYYK..',
  '..KYYYYYYYYKKKYYYYYK.',
  '..KYYYYYYYKKWWKYYYYK.',
  '.KYYYYYYYYKKKWWKYYYYK',
  '.KYYYYYYYYKKKKKKYYYYK',
  '.KYYYYYYYYYKKKKYYYYYK',
  'KYYYYYYYYYYYYYYYYYYYK',
  'KYYYYYYYYYYYYYYYYYYYK',
  'KYYYYYYYYYYYYYYYYYYYK',
  'KYYYYYYYYYYYYKKKKKKK.',
  'KYYYYYYYYYYYYYYYYYYYK',
  '.KYYYYYYYYYYYYYYYYYYK',
  '.KYYYYYYYYYYYYYYYYYYK',
  '..KYYYYYYYYYYYYYYYYK.',
  '..KYYYYYYYYYYYYYYYYK.',
  '...KYYYYYYYYYYYYYYK..',
  '....KKYYYYYYYYYYKK...',
  '......KKYYYYYYKK.....',
  '........KKKKKK.......',
];

const FRAMES = [PACMAN_OPEN, PACMAN_MID, PACMAN_CLOSED, PACMAN_MID];
const GRID_W = PACMAN_OPEN[0].length;
const GRID_H = PACMAN_OPEN.length;

export const BootScreen: React.FC<BootScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0); // 0..100
  const [fading, setFading] = useState(false);
  const dismissedRef = useRef(false);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setProgress(100);
    setFading(true);
    window.setTimeout(onComplete, FADE_DURATION_MS);
  }, [onComplete]);

  useEffect(() => {
    let start: number | null = null;
    let rafId = 0;

    const tick = (now: number) => {
      if (dismissedRef.current) return;
      if (start === null) start = now;
      const pct = Math.max(0, Math.min(100, ((now - start) / TOTAL_DURATION_MS) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        dismiss();
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [dismiss]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dismiss]);

  const safeProgress = Math.max(0, Math.min(100, progress));
  const roundedPct = Math.round(safeProgress);
  const pacmanLeft = 10 + (safeProgress / 100) * 80;
  const frameIndex = Math.abs(Math.floor(safeProgress / 4.2)) % FRAMES.length;
  const activeFrame = FRAMES[frameIndex] ?? FRAMES[0];

  return (
    <div
      role="presentation"
      aria-label="Loading"
      onClick={dismiss}
      className={`desktop-grid fixed inset-0 z-[10000] min-h-screen h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center gap-3.5 px-5 select-none cursor-pointer transition-opacity duration-200 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Compact single rounded light 3D beveled frame */}
      <div
        className="w-full max-w-[360px] px-5 py-4 sm:px-7 sm:py-5 rounded-2xl bg-[#f7f6f2] overflow-hidden"
        style={{
          border: '1.5px solid #c9bfaa',
          boxShadow:
            'inset 2px 2px 0px #ffffff, inset -2px -2px 0px #dcd2be, 0 6px 0px #d5ccb8, 0 10px 20px rgba(28, 27, 25, 0.12)',
        }}
      >
        <div className="relative w-full h-[56px] sm:h-[60px]">
          {/* Row of clean pixel food dots cleared left-to-right */}
          {Array.from({ length: DOT_COUNT }).map((_, i) => {
            const dotPct = 24 + (i / (DOT_COUNT - 1)) * 62;
            if (pacmanLeft >= dotPct - 1.5) return null;
            return (
              <span
                key={i}
                aria-hidden="true"
                style={{ left: `${dotPct}%` }}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] bg-[#d95d24] rounded-[1px]"
              />
            );
          })}

          {/* Crisp reference-accurate pixel Pac-Man */}
          <svg
            width="46"
            height="48"
            viewBox={`0 0 ${GRID_W} ${GRID_H}`}
            shapeRendering="crispEdges"
            aria-hidden="true"
            style={{ left: `${pacmanLeft}%` }}
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-[42px] h-[44px] sm:w-[46px] sm:h-[48px] will-change-transform"
          >
            {activeFrame.map((row, y) =>
              row.split('').map((cell, x) => {
                if (cell === '.') return null;
                const fill =
                  cell === 'K'
                    ? '#1c1b19'
                    : cell === 'W'
                      ? '#ffffff'
                      : '#f7e668';
                return (
                  <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} />
                );
              })
            )}
          </svg>
        </div>
      </div>

      {/* Crisp pixel-letter 0–100% loader counter */}
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={roundedPct}
        style={{ fontFamily: "'Silkscreen', 'JetBrains Mono', monospace" }}
        className="text-[15px] sm:text-[17px] font-bold tracking-[0.12em] tabular-nums text-[#1c1b19]"
      >
        <span>{String(roundedPct).padStart(3, '0')}</span>
        <span className="text-[#d95d24] ml-0.5">%</span>
      </div>
    </div>
  );
};
