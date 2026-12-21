import React, { useEffect, useRef, useState } from 'react';
import { Minus, Square, X, Copy } from 'lucide-react';
import type { WindowId } from '../data/portfolioData';

export interface WindowState {
  id: WindowId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  minWidth?: number;
  minHeight?: number;
  zIndex: number;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  badge?: string;
}

interface SnapPreview {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
}

type ResizeDir = 'e' | 's' | 'w' | 'se' | 'sw';

interface WindowProps {
  win: WindowState;
  isActive: boolean;
  isMobile: boolean;
  onFocus: (id: WindowId) => void;
  onClose: (id: WindowId) => void;
  onMinimize: (id: WindowId) => void;
  onToggleMaximize: (id: WindowId) => void;
  onMove: (id: WindowId, x: number, y: number) => void;
  onResize: (id: WindowId, width: number, height: number, x?: number, y?: number) => void;
  children: React.ReactNode;
}

const TOP_BAR_HEIGHT = 32;
const DOCK_HEIGHT = 40;
const SNAP_THRESHOLD = 16;
const DEFAULT_MIN_WIDTH = 380;
const DEFAULT_MIN_HEIGHT = 280;

const controlBtnActiveClass =
  'w-5 h-5 flex items-center justify-center border border-[#1A1A1A] bg-[#F7F6F2] text-[#1A1A1A] shadow-[1.5px_1.5px_0px_#1A1A1A] hover:bg-white active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all duration-100';

const controlBtnInactiveClass =
  'w-5 h-5 flex items-center justify-center border border-line bg-surface-alt text-muted hover:text-ink hover:bg-surface active:translate-x-[1px] active:translate-y-[1px] transition-all duration-100';

function computeSnap(
  rawX: number,
  rawY: number,
  effW: number,
  effH: number
): { snappedX: number; snappedY: number; preview: SnapPreview | null } {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const maxY = vh - DOCK_HEIGHT - effH;
  const maxX = vw - effW;

  let snappedX = rawX;
  let snappedY = rawY;
  const edges: string[] = [];

  if (Math.abs(rawX) <= SNAP_THRESHOLD) {
    snappedX = 0;
    edges.push('LEFT');
  } else if (Math.abs(rawX - maxX) <= SNAP_THRESHOLD) {
    snappedX = Math.max(0, maxX);
    edges.push('RIGHT');
  }

  if (Math.abs(rawY - TOP_BAR_HEIGHT) <= SNAP_THRESHOLD) {
    snappedY = TOP_BAR_HEIGHT;
    edges.push('TOP');
  } else if (Math.abs(rawY - maxY) <= SNAP_THRESHOLD) {
    snappedY = Math.max(TOP_BAR_HEIGHT, maxY);
    edges.push('DOCK');
  }

  if (edges.length === 0) {
    return { snappedX: rawX, snappedY: rawY, preview: null };
  }

  return {
    snappedX,
    snappedY,
    preview: {
      x: snappedX,
      y: snappedY,
      width: effW,
      height: effH,
      label: `SNAP: ${edges.join(' + ')}`,
    },
  };
}

export const Window: React.FC<WindowProps> = ({
  win,
  isActive,
  isMobile,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  onResize,
  children,
}) => {
  const [snapPreview, setSnapPreview] = useState<SnapPreview | null>(null);
  const snapPreviewRef = useRef<SnapPreview | null>(null);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    active: boolean;
  }>({ startX: 0, startY: 0, originX: 0, originY: 0, active: false });
  const resizeRef = useRef<{
    active: boolean;
    dir: ResizeDir;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    originW: number;
    originH: number;
  }>({
    active: false,
    dir: 'se',
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    originW: 0,
    originH: 0,
  });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (resizeRef.current.active) {
        const r = resizeRef.current;
        const dx = e.clientX - r.startX;
        const dy = e.clientY - r.startY;
        const maxW = window.innerWidth - 12;
        const maxH = window.innerHeight - TOP_BAR_HEIGHT - DOCK_HEIGHT - 8;
        const minW = Math.min(win.minWidth ?? DEFAULT_MIN_WIDTH, maxW);
        const minH = Math.min(win.minHeight ?? DEFAULT_MIN_HEIGHT, maxH);

        let nextW = r.originW;
        let nextH = r.originH;
        let nextX = r.originX;

        if (r.dir === 'e' || r.dir === 'se') {
          nextW = Math.max(minW, Math.min(window.innerWidth - r.originX - 4, r.originW + dx));
        }
        if (r.dir === 'w' || r.dir === 'sw') {
          const proposedW = Math.max(minW, Math.min(maxW, r.originW - dx));
          const maxLeftShift = r.originX + r.originW - proposedW;
          if (maxLeftShift >= 4) {
            nextW = proposedW;
            nextX = maxLeftShift;
          } else {
            nextX = 4;
            nextW = Math.max(minW, r.originX + r.originW - 4);
          }
        }
        if (r.dir === 's' || r.dir === 'se' || r.dir === 'sw') {
          const maxBottomH = window.innerHeight - DOCK_HEIGHT - r.originY - 4;
          nextH = Math.max(minH, Math.min(Math.min(maxH, maxBottomH), r.originH + dy));
        }

        onResize(win.id, nextW, nextH, nextX !== r.originX ? nextX : undefined);
        return;
      }

      if (!dragRef.current.active) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      const effW = Math.min(win.width, window.innerWidth - 24);
      const effH = Math.min(
        win.height,
        window.innerHeight - TOP_BAR_HEIGHT - DOCK_HEIGHT - 16
      );
      const clampedX = Math.max(
        -effW + 120,
        Math.min(window.innerWidth - 100, dragRef.current.originX + dx)
      );
      const clampedY = Math.max(
        TOP_BAR_HEIGHT,
        Math.min(window.innerHeight - DOCK_HEIGHT - 36, dragRef.current.originY + dy)
      );

      const { preview } = computeSnap(clampedX, clampedY, effW, effH);
      snapPreviewRef.current = preview;
      setSnapPreview(preview);
      onMove(win.id, clampedX, clampedY);
    };

    const handlePointerUp = () => {
      if (resizeRef.current.active) {
        resizeRef.current.active = false;
        document.body.style.userSelect = '';
        document.body.style.cursor = '';
        return;
      }
      if (!dragRef.current.active) return;
      dragRef.current.active = false;
      document.body.style.userSelect = '';
      if (snapPreviewRef.current) {
        onMove(win.id, snapPreviewRef.current.x, snapPreviewRef.current.y);
      }
      snapPreviewRef.current = null;
      setSnapPreview(null);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [onMove, onResize, win.id, win.width, win.height, win.minWidth, win.minHeight]);

  const startResize = (dir: ResizeDir) => (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || win.isMaximized) return;
    e.preventDefault();
    e.stopPropagation();
    onFocus(win.id);
    const effW = Math.min(win.width, window.innerWidth - 24);
    const effH = Math.min(
      win.height,
      window.innerHeight - TOP_BAR_HEIGHT - DOCK_HEIGHT - 16
    );
    resizeRef.current = {
      active: true,
      dir,
      startX: e.clientX,
      startY: e.clientY,
      originX: win.x,
      originY: win.y,
      originW: effW,
      originH: effH,
    };
    document.body.style.userSelect = 'none';
    document.body.style.cursor =
      dir === 'se'
        ? 'nwse-resize'
        : dir === 'sw'
          ? 'nesw-resize'
          : dir === 's'
            ? 'ns-resize'
            : 'ew-resize';
  };

  if (!win.isOpen || win.isMinimized) return null;

  const handleTitlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || win.isMaximized) return;
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus(win.id);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: win.x,
      originY: win.y,
      active: true,
    };
    document.body.style.userSelect = 'none';
  };

  const titleBarStyle: React.CSSProperties = {
    backgroundColor: isActive ? 'var(--bg-title-active)' : 'var(--bg-title-inactive)',
    color: isActive ? 'var(--text-title-active)' : 'var(--text-title-inactive)',
  };

  // Mobile near full-screen sheet layout (<768px): drag & resize disabled
  if (isMobile) {
    return (
      <section
        role="dialog"
        aria-label={win.title}
        onPointerDown={() => onFocus(win.id)}
        style={{
          zIndex: win.zIndex,
          bottom: 'calc(48px + env(safe-area-inset-bottom, 0px))',
        }}
        className={`retro-window window-enter fixed inset-x-2 top-[40px] flex flex-col overflow-hidden ${
          win.id === 'resume' ? 'print-only-resume' : ''
        }`}
      >
        <div
          style={titleBarStyle}
          className="flex items-center justify-between px-2.5 h-10 border-b-[1.5px] border-line shrink-0 gap-2 select-none"
        >
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`w-2.5 h-2.5 shrink-0 border ${
                isActive
                  ? 'bg-[#38C963] border-white/90'
                  : 'bg-surface-alt border-line-subtle'
              }`}
              aria-hidden="true"
            />
            <h2 className="font-mono text-[12px] font-bold tracking-wider uppercase truncate">
              {win.title}
            </h2>
          </div>

          <div
            className={`flex-1 h-3.5 ${
              isActive ? 'titlebar-hatch-active' : 'titlebar-hatch-inactive'
            }`}
            aria-hidden="true"
          />

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onMinimize(win.id)}
              className="w-8 h-8 flex items-center justify-center border-[1.5px] border-[#1A1A1A] bg-[#F7F6F2] text-[#1A1A1A] shadow-[1.5px_1.5px_0px_#1A1A1A] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all duration-100"
              aria-label={`Minimize ${win.title}`}
              title="Minimize to desktop"
            >
              <Minus className="w-3.5 h-3.5" strokeWidth={2.5} />
            </button>
            <button
              type="button"
              onClick={() => onClose(win.id)}
              className="w-8 h-8 flex items-center justify-center border-[1.5px] border-[#1A1A1A] bg-[#E04F26] text-white shadow-[1.5px_1.5px_0px_#1A1A1A] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all duration-100"
              aria-label={`Close ${win.title}`}
              title="Close"
            >
              <X className="w-3.5 h-3.5" strokeWidth={2.5} />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto overflow-x-hidden min-h-0 mobile-scroll">
          {children}
        </div>
      </section>
    );
  }

  // Desktop draggable window
  const style: React.CSSProperties = win.isMaximized
    ? {
        position: 'fixed',
        top: TOP_BAR_HEIGHT,
        left: 0,
        right: 0,
        bottom: DOCK_HEIGHT,
        width: '100vw',
        height: `calc(100vh - ${TOP_BAR_HEIGHT + DOCK_HEIGHT}px)`,
        zIndex: win.zIndex,
      }
    : {
        position: 'fixed',
        top: win.y,
        left: win.x,
        width: Math.min(win.width, window.innerWidth - 24),
        height: Math.min(win.height, window.innerHeight - TOP_BAR_HEIGHT - DOCK_HEIGHT - 16),
        zIndex: win.zIndex,
      };

  return (
    <>
      {/* Screen-edge snap preview outline while dragging */}
      {snapPreview && (
        <div
          aria-hidden="true"
          style={{
            left: snapPreview.x,
            top: snapPreview.y,
            width: snapPreview.width,
            height: snapPreview.height,
            zIndex: win.zIndex - 1,
          }}
          className="snap-preview-box no-print pointer-events-none fixed flex items-start justify-end p-2 motion-safe:transition-opacity motion-safe:duration-100"
        >
          <span
            style={{
              backgroundColor: 'var(--bg-title-active)',
              color: '#FFFFFF',
            }}
            className="font-mono text-[10.5px] font-bold px-1.5 py-0.5 tracking-wider"
          >
            {snapPreview.label}
          </span>
        </div>
      )}

      <section
        role="dialog"
        aria-label={win.title}
        style={style}
        onPointerDown={() => {
          if (!isActive) onFocus(win.id);
        }}
        className={`retro-window window-enter flex flex-col overflow-hidden motion-safe:transition-shadow motion-safe:duration-150 ease-mech ${
          win.isMaximized
            ? 'retro-window--maximized'
            : isActive
              ? ''
              : 'retro-window--inactive'
        } ${win.id === 'resume' ? 'print-only-resume' : ''}`}
      >
        {/* Active Cobalt/Vermilion vs Muted Stone Title Bar */}
        <div
          onPointerDown={handleTitlePointerDown}
          onDoubleClick={() => onToggleMaximize(win.id)}
          style={titleBarStyle}
          className={`relative flex items-center justify-between px-2.5 h-[34px] border-b-[1.5px] border-line shrink-0 select-none gap-2 ${
            win.isMaximized ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
          }`}
        >
          {/* Left status square + title + badge */}
          <div className="flex items-center gap-2 z-10 pr-1 min-w-0">
            <span
              className={`w-2.5 h-2.5 shrink-0 border ${
                isActive
                  ? 'bg-[#38C963] border-white/90'
                  : 'bg-surface-alt border-line-subtle'
              }`}
              aria-hidden="true"
            />
            <h2 className="font-mono text-[12px] font-bold tracking-wider uppercase truncate">
              {win.title}
            </h2>
            {win.badge && (
              <span
                className={`hidden lg:inline-block font-mono text-[10px] font-bold px-1.5 py-0.5 uppercase border ${
                  isActive
                    ? 'border-white/45 bg-black/20 text-white'
                    : 'border-line-subtle bg-surface-alt text-muted'
                }`}
              >
                {win.badge}
              </span>
            )}
          </div>

          {/* Diagonal retro hatch spacer */}
          <div
            className={`flex-1 h-4 mx-1 ${
              isActive ? 'titlebar-hatch-active' : 'titlebar-hatch-inactive'
            }`}
            aria-hidden="true"
          />

          {/* Beveled Window Controls */}
          <div className="flex items-center gap-1.5 z-10 pl-0.5 shrink-0">
            <button
              type="button"
              onClick={() => onMinimize(win.id)}
              className={isActive ? controlBtnActiveClass : controlBtnInactiveClass}
              aria-label={`Minimize ${win.title}`}
              title="Minimize"
            >
              <Minus className="w-2.5 h-2.5" strokeWidth={2.5} />
            </button>
            <button
              type="button"
              onClick={() => onToggleMaximize(win.id)}
              className={isActive ? controlBtnActiveClass : controlBtnInactiveClass}
              aria-label={win.isMaximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
              title={win.isMaximized ? 'Restore' : 'Maximize'}
            >
              {win.isMaximized ? (
                <Copy className="w-2.5 h-2.5" strokeWidth={2.2} />
              ) : (
                <Square className="w-2.5 h-2.5" strokeWidth={2.5} />
              )}
            </button>
            <button
              type="button"
              onClick={() => onClose(win.id)}
              className={`${
                isActive ? controlBtnActiveClass : controlBtnInactiveClass
              } hover:!bg-[#E04F26] hover:!text-white hover:!border-[#1A1A1A]`}
              aria-label={`Close ${win.title}`}
              title="Close"
            >
              <X className="w-2.5 h-2.5" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Window Content */}
        <div className="flex-1 overflow-auto min-h-0">{children}</div>

        {/* Desktop Resize Handles & Classic Bottom-Right Grip */}
        {!win.isMaximized && (
          <>
            <div
              onPointerDown={startResize('e')}
              aria-hidden="true"
              className="no-print absolute top-8 right-0 bottom-3 w-[6px] cursor-ew-resize z-20"
            />
            <div
              onPointerDown={startResize('w')}
              aria-hidden="true"
              className="no-print absolute top-8 left-0 bottom-3 w-[6px] cursor-ew-resize z-20"
            />
            <div
              onPointerDown={startResize('s')}
              aria-hidden="true"
              className="no-print absolute bottom-0 left-3 right-3 h-[6px] cursor-ns-resize z-20"
            />
            <div
              onPointerDown={startResize('sw')}
              aria-hidden="true"
              className="no-print absolute bottom-0 left-0 w-3 h-3 cursor-nesw-resize z-30"
            />
            <div
              onPointerDown={startResize('se')}
              title="Drag to resize window"
              aria-label={`Resize ${win.title}`}
              className="no-print absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize z-30 flex items-end justify-end p-[2px] group"
            >
              <svg
                viewBox="0 0 12 12"
                className="w-3 h-3 text-muted group-hover:text-cobalt transition-colors duration-100"
                fill="none"
                aria-hidden="true"
              >
                <line x1="11" y1="3" x2="3" y2="11" stroke="currentColor" strokeWidth="1.5" />
                <line x1="11" y1="6.5" x2="6.5" y2="11" stroke="currentColor" strokeWidth="1.5" />
                <line x1="11" y1="10" x2="10" y2="11" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
          </>
        )}
      </section>
    </>
  );
};
