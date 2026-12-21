import React from 'react';
import type { DesktopIconConfig } from '../data/portfolioData';
import { RetroDesktopGlyph } from './RetroIcons';
import { playClick } from '../utils/retroSound';

interface DesktopIconProps {
  config: DesktopIconConfig;
  isOpen: boolean;
  isActive: boolean;
  onOpen: () => void;
}

export const DesktopIcon: React.FC<DesktopIconProps> = ({
  config,
  isOpen,
  isActive,
  onOpen,
}) => {
  return (
    <button
      type="button"
      onClick={() => {
        playClick();
        onOpen();
      }}
      className={`group flex flex-col items-center justify-center gap-1.5 w-full min-h-[82px] md:min-h-0 md:w-[108px] shrink-0 px-1.5 py-2.5 md:py-2 text-center border-[1.5px] transition-all duration-150 ease-mech focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt ${
        isActive
          ? 'bg-cobalt/15 border-cobalt shadow-os-sm -translate-y-[1px]'
          : 'bg-surface/65 md:bg-transparent border-line/35 md:border-transparent hover:bg-surface/85 hover:border-line hover:shadow-os-sm hover:-translate-y-[2px]'
      } active:translate-x-[2px] active:translate-y-[2px] active:shadow-none`}
      title={`Open ${config.label}`}
    >
      <div className="relative p-1 transition-transform duration-150 ease-mech group-hover:scale-[1.04]">
        <RetroDesktopGlyph kind={config.kind} size={36} />
        {isOpen && (
          <span
            className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-acid border-[1.5px] border-[#1A1A1A]"
            title="Running"
            aria-hidden="true"
          />
        )}
      </div>
      <span
        className={`font-mono text-[10.5px] sm:text-[11px] leading-tight tracking-tight px-1.5 py-0.5 whitespace-nowrap max-w-full truncate transition-colors duration-150 ${
          isActive
            ? 'bg-cobalt text-white font-bold border border-[#1A1A1A]'
            : 'bg-surface/95 text-ink border border-line-subtle group-hover:border-line group-hover:bg-ink group-hover:text-surface font-semibold'
        }`}
      >
        {config.label}
      </span>
    </button>
  );
};
