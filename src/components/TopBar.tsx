import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { OWNER, QUICK_MENU_ITEMS, type WindowId } from '../data/portfolioData';
import { OSLogoMark } from './RetroIcons';

interface TopBarProps {
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  onOpenWindow: (id: WindowId) => void;
  activeWindowId: WindowId | null;
}

function formatIST(now: Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);
}

export const TopBar: React.FC<TopBarProps> = ({
  sfxEnabled,
  onToggleSfx,
  onOpenWindow,
  activeWindowId,
}) => {
  const [time, setTime] = useState<string>(() => formatIST(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(formatIST(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header
      className="no-print fixed top-0 left-0 right-0 h-8 z-[900] bg-surface-bar border-b-[1.5px] border-line flex items-center justify-between px-2.5 select-none font-mono text-[12px]"
      role="banner"
    >
      {/* Left: OS Identity + Quick Menu */}
      <div className="flex items-center gap-1 min-w-0">
        <button
          type="button"
          onClick={() => onOpenWindow('welcome')}
          className="flex items-center gap-1.5 px-1.5 py-0.5 font-bold tracking-tight text-ink hover:bg-surface-alt transition-colors duration-150 shrink-0"
          title="Focus WELCOME.TXT"
        >
          <OSLogoMark size={16} />
          <span className="truncate">{OWNER.osName}</span>
        </button>

        <span className="hidden sm:inline-block w-[1px] h-3.5 bg-line-subtle mx-1" aria-hidden="true" />

        <nav className="hidden sm:flex items-center gap-0.5" aria-label="Quick OS Menu">
          {QUICK_MENU_ITEMS.map((item) => {
            const isActive = activeWindowId === item.windowId;
            return (
              <button
                key={item.windowId}
                type="button"
                onClick={() => onOpenWindow(item.windowId)}
                className={`px-2 py-0.5 transition-colors duration-150 ${isActive
                  ? 'bg-ink text-surface font-semibold'
                  : 'text-ink hover:bg-surface-alt'
                  }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Right: Live IST Clock & SFX Toggle */}
      <div className="flex items-center gap-1.5 shrink-0">
        <div
          className="hidden md:flex items-center gap-1.5 px-2 py-0.5 text-muted tabular-nums border-r border-line-subtle"
          title="Indian Standard Time (Asia/Kolkata)"
        >
          <span className="text-[11px] font-semibold text-ink/70">IST</span>
          <span className="text-ink font-medium">{time}</span>
        </div>

        <button
          type="button"
          onClick={onToggleSfx}
          className={`os-bevel flex items-center gap-1 px-2 py-0.5 border border-line text-[11.5px] font-semibold ${sfxEnabled
            ? 'bg-acid/15 text-acid hover:bg-acid hover:text-white'
            : 'bg-surface text-muted hover:bg-surface-alt hover:text-ink'
            }`}
          title={`Toggle retro sound effects (currently ${sfxEnabled ? 'ON' : 'OFF'})`}
          aria-label={`Sound effects ${sfxEnabled ? 'on' : 'off'}`}
          aria-pressed={sfxEnabled}
        >
          {sfxEnabled ? (
            <Volume2 className="w-3 h-3 shrink-0" strokeWidth={2.2} />
          ) : (
            <VolumeX className="w-3 h-3 shrink-0" strokeWidth={2.2} />
          )}
          <span className="hidden md:inline">[ SFX: {sfxEnabled ? 'ON' : 'OFF'} ]</span>
          <span className="md:hidden">{sfxEnabled ? 'ON' : 'OFF'}</span>
        </button>
      </div>
    </header>
  );
};
