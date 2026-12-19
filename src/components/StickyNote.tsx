import React, { useEffect, useRef, useState } from 'react';
import { Minus, Palette, Plus, X } from 'lucide-react';
import { playClick } from '../utils/retroSound';
import { OWNER } from '../data/portfolioData';

export type StickyColor = 'amber' | 'mint' | 'sky';

export interface StickyNoteState {
  x: number;
  y: number;
  color: StickyColor;
  isMinimized: boolean;
  isVisible: boolean;
}

const STORAGE_KEY = 'mayank_os_sticky_note';
const COLOR_ORDER: StickyColor[] = ['amber', 'mint', 'sky'];
const NOTE_WIDTH = 248;
const TOP_BAR_HEIGHT = 32;
const DOCK_HEIGHT = 40;

const PALETTE: Record<
  StickyColor,
  { bg: string; header: string; border: string; text: string; muted: string; shadow: string; link: string; label: string }
> = {
  amber: {
    label: 'AMBER',
    bg: '#F6E27F',
    header: '#E7CE55',
    border: '#1A1A1A',
    text: '#1A1A1A',
    muted: '#4D451D',
    shadow: '#1A1A1A',
    link: '#1A4BD6',
  },
  mint: {
    label: 'MINT',
    bg: '#C9ECD5',
    header: '#A2D9B6',
    border: '#1A1A1A',
    text: '#1A1A1A',
    muted: '#294B36',
    shadow: '#1A1A1A',
    link: '#1A4BD6',
  },
  sky: {
    label: 'SKY',
    bg: '#CBE2FA',
    header: '#A1C8F2',
    border: '#1A1A1A',
    text: '#1A1A1A',
    muted: '#254263',
    shadow: '#1A1A1A',
    link: '#1A4BD6',
  },
};

function getDefaultPosition(): { x: number; y: number } {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  return {
    x: Math.max(120, vw - NOTE_WIDTH - 20),
    y: Math.max(206, vh - 268),
  };
}

export function loadStickyNoteState(): StickyNoteState {
  const defaults = getDefaultPosition();
  const fallback: StickyNoteState = {
    x: defaults.x,
    y: defaults.y,
    color: 'amber',
    isMinimized: false,
    isVisible: true,
  };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StickyNoteState>;
    const x =
      typeof parsed.x === 'number'
        ? Math.max(0, Math.min(window.innerWidth - NOTE_WIDTH, parsed.x))
        : defaults.x;
    const y =
      typeof parsed.y === 'number'
        ? Math.max(TOP_BAR_HEIGHT, Math.min(window.innerHeight - DOCK_HEIGHT - 36, parsed.y))
        : defaults.y;
    const color: StickyColor =
      parsed.color === 'amber' || parsed.color === 'mint' || parsed.color === 'sky'
        ? parsed.color
        : 'amber';
    return {
      x,
      y,
      color,
      isMinimized: false,
      isVisible: true,
    };
  } catch {
    return fallback;
  }
}

interface StickyNoteProps {
  state: StickyNoteState;
  onChange: (next: StickyNoteState) => void;
}

export const StickyNote: React.FC<StickyNoteProps> = ({
  state,
  onChange,
}) => {
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({ active: false, startX: 0, startY: 0, originX: 0, originY: 0 });
  const stateRef = useRef(state);
  stateRef.current = state;

  // Persist to localStorage on every state update
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  // Global drag listeners
  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      if (!dragRef.current.active) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      const nextX = Math.max(
        4,
        Math.min(window.innerWidth - NOTE_WIDTH - 4, dragRef.current.originX + dx)
      );
      const nextY = Math.max(
        TOP_BAR_HEIGHT + 4,
        Math.min(window.innerHeight - DOCK_HEIGHT - 36, dragRef.current.originY + dy)
      );
      onChange({ ...stateRef.current, x: nextX, y: nextY });
    };

    const handleUp = () => {
      if (!dragRef.current.active) return;
      dragRef.current.active = false;
      setDragging(false);
      document.body.style.userSelect = '';
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [onChange]);

  if (!state.isVisible) return null;

  const colors = PALETTE[state.color];

  const handleHeaderDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      originX: state.x,
      originY: state.y,
    };
    setDragging(true);
    document.body.style.userSelect = 'none';
  };

  const cycleColor = () => {
    playClick();
    const idx = COLOR_ORDER.indexOf(state.color);
    const next = COLOR_ORDER[(idx + 1) % COLOR_ORDER.length];
    onChange({ ...state, color: next });
  };

  const toggleMinimize = () => {
    playClick();
    onChange({ ...state, isMinimized: !state.isMinimized });
  };

  const hideNote = () => {
    playClick();
    onChange({ ...state, isVisible: false });
  };

  return (
    <aside
      aria-label="Desktop Sticky Note"
      style={{
        left: state.x,
        top: state.y,
        width: NOTE_WIDTH,
        backgroundColor: colors.bg,
        color: colors.text,
        border: `1.5px solid ${colors.border}`,
        boxShadow: dragging ? `6px 6px 0px ${colors.shadow}` : `4px 4px 0px ${colors.shadow}`,
      }}
      className="no-print hidden md:block fixed z-[7] font-mono transition-shadow duration-150 select-none"
    >
      {/* Top masking-tape accent tab */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[7px] left-1/2 -translate-x-1/2 w-12 h-[10px] border border-black/25"
        style={{ backgroundColor: 'rgba(255,255,255,0.42)' }}
      />

      {/* Draggable Header / Tape Strip */}
      <div
        onPointerDown={handleHeaderDown}
        style={{
          backgroundColor: colors.header,
          borderBottom: state.isMinimized ? 'none' : `1.5px solid ${colors.border}`,
        }}
        className="flex items-center justify-between px-2 h-7 cursor-grab active:cursor-grabbing gap-1"
      >
        <span className="text-[10.5px] font-bold tracking-wider uppercase truncate">
          NOTE_01.TXT
        </span>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={cycleColor}
            className="w-4 h-4 flex items-center justify-center border border-current/70 hover:bg-black/15 active:translate-y-[1px] transition-all duration-100"
            title={`Cycle note color (${PALETTE[state.color].label})`}
            aria-label="Cycle sticky note color"
          >
            <Palette className="w-2.5 h-2.5" strokeWidth={2.3} />
          </button>
          <button
            type="button"
            onClick={toggleMinimize}
            className="w-4 h-4 flex items-center justify-center border border-current/70 hover:bg-black/15 active:translate-y-[1px] transition-all duration-100"
            title={state.isMinimized ? 'Expand note' : 'Minimize note'}
            aria-label={state.isMinimized ? 'Expand sticky note' : 'Minimize sticky note'}
          >
            {state.isMinimized ? (
              <Plus className="w-2.5 h-2.5" strokeWidth={2.5} />
            ) : (
              <Minus className="w-2.5 h-2.5" strokeWidth={2.5} />
            )}
          </button>
          <button
            type="button"
            onClick={hideNote}
            className="w-4 h-4 flex items-center justify-center border border-current/70 hover:bg-[#E04F26] hover:text-white hover:border-[#1A1A1A] active:translate-y-[1px] transition-all duration-100"
            title="Hide sticky note"
            aria-label="Hide sticky note"
          >
            <X className="w-2.5 h-2.5" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Note Body */}
      {!state.isMinimized && (
        <div className="p-2.5 space-y-2 text-[11.5px] leading-relaxed">
          <div>
            <div className="font-bold text-[12.5px]">Mayank Biswas</div>
            <div style={{ color: colors.muted }} className="text-[11px]">
              B.Tech CSE &apos;27 ·
              <br />
              Jagannath Univ.
            </div>
          </div>

          <div
            className="py-1.5 border-y border-dashed text-[11px] font-semibold"
            style={{ borderColor: colors.muted }}
          >
            → Open to SWE / Full-Stack roles
          </div>

          <div className="space-y-1 text-[11px]">
            <div style={{ color: colors.muted }} className="font-bold uppercase tracking-wide text-[10px]">
              Links:
            </div>
            <a
              href={OWNER.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClick()}
              style={{ color: colors.link }}
              className="block underline underline-offset-2 font-semibold hover:opacity-80"
            >
              • GitHub / Mayank466
            </a>
            <a
              href={OWNER.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClick()}
              style={{ color: colors.link }}
              className="block underline underline-offset-2 font-semibold hover:opacity-80"
            >
              • LinkedIn / mayank-biswas
            </a>
          </div>
        </div>
      )}
    </aside>
  );
};
