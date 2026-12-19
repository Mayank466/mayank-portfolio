import React from 'react';
import { Command } from 'lucide-react';
import { OWNER, type WindowId } from '../data/portfolioData';
import type { WindowState } from './Window';
import { playClick } from '../utils/retroSound';

interface DockProps {
  windows: WindowState[];
  activeWindowId: WindowId | null;
  stickyHidden: boolean;
  onShowSticky: () => void;
  onOpenCommandPalette: () => void;
  onTaskClick: (id: WindowId) => void;
  onResetLayout: () => void;
}

export const Dock: React.FC<DockProps> = ({
  windows,
  activeWindowId,
  stickyHidden,
  onShowSticky,
  onOpenCommandPalette,
  onTaskClick,
  onResetLayout,
}) => {
  const openWindows = windows.filter((w) => w.isOpen);

  return (
    <footer
      className="no-print fixed bottom-0 left-0 right-0 h-[40px] z-[900] bg-surface-bar border-t-[1.5px] border-line flex items-center justify-between px-2 gap-2 select-none font-mono text-[12px]"
      role="contentinfo"
    >
      {/* Left: Running / Minimized Window Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto min-w-0 py-1">
        <button
          type="button"
          onClick={() => {
            playClick();
            onResetLayout();
          }}
          className="os-bevel px-2.5 h-[26px] border-[1.5px] border-line bg-vermilion text-white hover:bg-ink font-bold shrink-0 text-[11.5px]"
          title="Reset default window layout (Esc: Close • Shift+R: Tile)"
        >
          SYS
        </button>

        <span className="w-[1px] h-4 bg-line-subtle shrink-0 mx-0.5" aria-hidden="true" />

        {openWindows.length === 0 ? (
          <span className="text-muted text-[11.5px] px-1">NO ACTIVE TASKS</span>
        ) : (
          openWindows.map((win) => {
            const isActive = activeWindowId === win.id && !win.isMinimized;
            return (
              <button
                key={win.id}
                type="button"
                onClick={() => onTaskClick(win.id)}
                className={`flex items-center gap-1.5 px-2.5 h-[26px] shrink-0 max-w-[168px] border-[1.5px] transition-all duration-150 ease-mech hover:-translate-y-[2px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${isActive
                  ? 'bg-cobalt text-white border-line font-bold shadow-[2px_2px_0px_var(--shadow-color)]'
                  : win.isMinimized
                    ? 'bg-surface-alt text-muted border-dashed border-line hover:text-ink hover:bg-surface'
                    : 'bg-surface text-ink border-line shadow-[2px_2px_0px_var(--shadow-color)] hover:bg-surface-alt'
                  }`}
                title={win.isMinimized ? `Restore ${win.title}` : `Focus ${win.title}`}
              >
                <span
                  className={`w-1.5 h-1.5 shrink-0 ${isActive
                    ? 'bg-[#38C963]'
                    : win.isMinimized
                      ? 'bg-muted/60'
                      : 'bg-vermilion'
                    }`}
                  aria-hidden="true"
                />
                <span className="truncate uppercase text-[11.5px]">{win.title}</span>
              </button>
            );
          })
        )}
      </div>

      {/* Right: Optional Sticky Restore + Shortcut Hint + Availability Status */}
      <div className="flex items-center gap-2 shrink-0 pl-2.5 border-l-[1.5px] border-line-subtle">
        <span className="hidden lg:inline text-[10.5px] text-muted pr-1 border-r border-line-subtle">
          Esc: Close • Shift+R: Tile
        </span>
        {stickyHidden && (
          <button
            type="button"
            onClick={() => {
              playClick();
              onShowSticky();
            }}
            className="os-bevel hidden md:inline-flex items-center px-1.5 h-[24px] border border-line bg-[#F6E27F] text-[#1A1A1A] text-[10.5px] font-bold"
            title="Show desktop sticky note"
          >
            + NOTE
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            playClick();
            onOpenCommandPalette();
          }}
          className="os-bevel inline-flex items-center gap-1 px-2 h-[24px] border border-line bg-ink text-surface hover:bg-cobalt hover:border-cobalt text-[10.5px] font-bold"
          title="Open Command Palette (Ctrl+K / Cmd+K)"
        >
          <Command className="w-3 h-3" strokeWidth={2.2} />
          <span>K</span>
        </button>
        <span
          className="w-2 h-2 rounded-full bg-acid status-dot-pulse shrink-0"
          aria-hidden="true"
        />
        <span className="hidden sm:inline text-[11.5px] font-bold tracking-tight text-ink">
          {OWNER.statusBadge}
        </span>
        <span className="sm:hidden text-[11.5px] font-bold tracking-tight text-ink">
          OPEN TO WORK
        </span>
      </div>
    </footer>
  );
};
