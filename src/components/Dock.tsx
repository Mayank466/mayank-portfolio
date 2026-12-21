import React, { useEffect, useRef, useState } from 'react';
import { Command, Home, RotateCcw, FolderOpen, Terminal, FileText, User } from 'lucide-react';
import { OWNER, type WindowId } from '../data/portfolioData';
import type { WindowState } from './Window';
import { playClick } from '../utils/retroSound';

interface DockProps {
  windows: WindowState[];
  activeWindowId: WindowId | null;
  isMobile: boolean;
  stickyHidden: boolean;
  onShowSticky: () => void;
  onShowDesktop: () => void;
  onOpenWindow: (id: WindowId) => void;
  onOpenCommandPalette: () => void;
  onTaskClick: (id: WindowId) => void;
  onResetLayout: () => void;
}

export const Dock: React.FC<DockProps> = ({
  windows,
  activeWindowId,
  isMobile,
  stickyHidden,
  onShowSticky,
  onShowDesktop,
  onOpenWindow,
  onOpenCommandPalette,
  onTaskClick,
  onResetLayout,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const openWindows = windows.filter((w) => w.isOpen);

  // Close mobile Start Menu when tapping outside or resizing to desktop
  useEffect(() => {
    if (!menuOpen) return;
    const onOutside = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('pointerdown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!isMobile && menuOpen) setMenuOpen(false);
  }, [isMobile, menuOpen]);

  const handleSysClick = () => {
    playClick();
    if (isMobile) {
      setMenuOpen((prev) => !prev);
    } else {
      onResetLayout();
    }
  };

  return (
    <footer
      ref={menuRef}
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      className="no-print fixed bottom-0 left-0 right-0 z-[900] bg-surface-bar border-t-[1.5px] border-line select-none font-mono text-[12px]"
      role="contentinfo"
    >
      {/* Mobile Start Menu Popover (always clamped inside viewport) */}
      {isMobile && menuOpen && (
        <div
          role="menu"
          aria-label="Mobile Start Menu"
          style={{ bottom: 'calc(44px + env(safe-area-inset-bottom, 0px))' }}
          className="retro-window window-enter fixed left-2 w-[236px] max-w-[calc(100vw-16px)] max-h-[65dvh] overflow-y-auto z-[950]"
        >
          <div className="px-3 py-2 border-b-[1.5px] border-line bg-cobalt text-white text-[11px] font-bold tracking-wider flex items-center justify-between">
            <span>{OWNER.osName}</span>
            <span className="text-[9.5px] opacity-85">MENU</span>
          </div>

          <div className="p-1.5 space-y-1 text-[12px]">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                playClick();
                setMenuOpen(false);
                onShowDesktop();
              }}
              className="w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-ink hover:bg-surface-alt active:bg-cobalt active:text-white font-semibold"
            >
              <Home className="w-4 h-4 text-vermilion shrink-0" />
              <span>Desktop &amp; Widgets</span>
            </button>

            <div className="h-[1px] bg-line-subtle my-1" aria-hidden="true" />

            {[
              { id: 'about' as WindowId, label: 'ABOUT.TXT', icon: <User className="w-4 h-4 shrink-0" /> },
              { id: 'projects' as WindowId, label: 'PROJECTS/', icon: <FolderOpen className="w-4 h-4 shrink-0" /> },
              { id: 'terminal' as WindowId, label: 'TERMINAL.SH', icon: <Terminal className="w-4 h-4 shrink-0" /> },
              { id: 'resume' as WindowId, label: 'RESUME.PDF', icon: <FileText className="w-4 h-4 shrink-0" /> },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  playClick();
                  setMenuOpen(false);
                  onOpenWindow(item.id);
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-ink hover:bg-surface-alt active:bg-cobalt active:text-white font-medium"
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}

            <div className="h-[1px] bg-line-subtle my-1" aria-hidden="true" />

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                playClick();
                setMenuOpen(false);
                onOpenCommandPalette();
              }}
              className="w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-ink hover:bg-surface-alt active:bg-cobalt active:text-white font-medium"
            >
              <Command className="w-4 h-4 text-cobalt shrink-0" />
              <span>Command Palette</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                playClick();
                setMenuOpen(false);
                onResetLayout();
              }}
              className="w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-ink hover:bg-surface-alt active:bg-vermilion active:text-white font-medium"
            >
              <RotateCcw className="w-4 h-4 text-muted shrink-0" />
              <span>Reset Windows</span>
            </button>
          </div>
        </div>
      )}

      <div className="h-[40px] flex items-center justify-between px-2 gap-1.5 sm:gap-2">
        {/* Left: Start / Reset Button + Horizontally Scrollable Window Tabs */}
        <div className="flex items-center gap-1.5 min-w-0 flex-1">
          <button
            type="button"
            onClick={handleSysClick}
            aria-expanded={isMobile ? menuOpen : undefined}
            className={`os-bevel px-2.5 h-[28px] md:h-[26px] border-[1.5px] border-line font-bold shrink-0 text-[11.5px] ${
              menuOpen
                ? 'bg-ink text-surface'
                : 'bg-vermilion text-white hover:bg-ink'
            }`}
            title={
              isMobile
                ? 'Open Start Menu'
                : 'Reset default window layout (Esc: Close • Shift+R: Tile)'
            }
          >
            SYS
          </button>

          <span className="w-[1px] h-4 bg-line-subtle shrink-0" aria-hidden="true" />

          <div className="flex items-center flex-nowrap gap-1.5 overflow-x-auto no-scrollbar min-w-0 flex-1 py-1">
            {openWindows.length === 0 ? (
              <span className="text-muted text-[11px] px-1 whitespace-nowrap">
                NO ACTIVE TASKS
              </span>
            ) : (
              openWindows.map((win) => {
                const isActive = activeWindowId === win.id && !win.isMinimized;
                return (
                  <button
                    key={win.id}
                    type="button"
                    onClick={() => onTaskClick(win.id)}
                    className={`flex items-center gap-1.5 px-2.5 h-[28px] md:h-[26px] shrink-0 whitespace-nowrap max-w-[148px] sm:max-w-[168px] border-[1.5px] transition-all duration-150 ease-mech md:hover:-translate-y-[2px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                      isActive
                        ? 'bg-cobalt text-white border-line font-bold shadow-[2px_2px_0px_var(--shadow-color)]'
                        : win.isMinimized
                          ? 'bg-surface-alt text-muted border-dashed border-line hover:text-ink hover:bg-surface'
                          : 'bg-surface text-ink border-line shadow-[2px_2px_0px_var(--shadow-color)] hover:bg-surface-alt'
                    }`}
                    title={win.isMinimized ? `Restore ${win.title}` : `Focus ${win.title}`}
                  >
                    <span
                      className={`w-1.5 h-1.5 shrink-0 ${
                        isActive
                          ? 'bg-[#38C963]'
                          : win.isMinimized
                            ? 'bg-muted/60'
                            : 'bg-vermilion'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate uppercase text-[11px] sm:text-[11.5px]">
                      {win.title}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Optional Sticky Restore + Shortcut Hint + Command + Status */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l-[1.5px] border-line-subtle">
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
            className="os-bevel inline-flex items-center justify-center gap-1 px-2 h-[28px] md:h-[24px] border border-line bg-ink text-surface hover:bg-cobalt hover:border-cobalt text-[10.5px] font-bold"
            title="Open Command Palette (Ctrl+K / Cmd+K)"
            aria-label="Open Command Palette"
          >
            <Command className="w-3 h-3" strokeWidth={2.2} />
            <span>K</span>
          </button>
          <span
            className="w-2 h-2 rounded-full bg-acid status-dot-pulse shrink-0"
            title={OWNER.statusBadge}
            aria-hidden="true"
          />
          <span className="hidden sm:inline text-[11.5px] font-bold tracking-tight text-ink">
            {OWNER.statusBadge}
          </span>
        </div>
      </div>
    </footer>
  );
};
