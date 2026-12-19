import React from 'react';
import type { DesktopIconConfig } from '../data/portfolioData';

export interface RetroIconProps {
  size?: number;
  className?: string;
}

const PAPER = '#F7F6F2';
const INK = '#1A1A1A';
const VERMILION = '#E04F26';
const COBALT = '#1A4BD6';
const ACID = '#1E8E3E';
const SURFACE_ALT = '#E6E4DF';

export const OSLogoMark: React.FC<RetroIconProps> = ({ size = 16, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" fill={PAPER} stroke={INK} strokeWidth="2" />
    <rect x="5" y="5" width="6" height="6" fill={INK} />
    <rect x="13" y="5" width="6" height="6" fill={COBALT} />
    <rect x="5" y="13" width="14" height="6" fill={VERMILION} />
  </svg>
);

/** ABOUT.TXT — folded document */
export const AboutDocIcon: React.FC<RetroIconProps> = ({ size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 2H15L20 7V22H4V2Z"
      fill={PAPER}
      stroke={INK}
      strokeWidth="1.5"
      strokeLinejoin="miter"
    />
    <path
      d="M15 2V7H20"
      fill={SURFACE_ALT}
      stroke={INK}
      strokeWidth="1.5"
      strokeLinejoin="miter"
    />
    <rect x="7" y="10" width="10" height="1.5" fill={INK} />
    <rect x="7" y="13.5" width="10" height="1.5" fill={INK} />
    <rect x="7" y="17" width="6" height="1.5" fill={COBALT} />
    <rect x="14.5" y="17" width="2.5" height="1.5" fill={VERMILION} />
  </svg>
);

/** PROJECTS/ — tabbed folder */
export const ProjectsFolderIcon: React.FC<RetroIconProps> = ({ size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M2 5H9L11 8H22V20H2V5Z"
      fill={SURFACE_ALT}
      stroke={INK}
      strokeWidth="1.5"
      strokeLinejoin="miter"
    />
    <rect x="2" y="9" width="20" height="11" fill={PAPER} stroke={INK} strokeWidth="1.5" />
    <rect x="5" y="12" width="5" height="2" fill={VERMILION} />
    <rect x="5" y="16" width="14" height="1.5" fill={COBALT} />
    <rect x="3" y="6" width="5" height="1.5" fill={INK} />
  </svg>
);

/** STACK.SYS — IC chip */
export const StackChipIcon: React.FC<RetroIconProps> = ({ size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Top & bottom pins */}
    <rect x="7.5" y="2" width="1.5" height="3" fill={INK} />
    <rect x="11.25" y="2" width="1.5" height="3" fill={INK} />
    <rect x="15" y="2" width="1.5" height="3" fill={INK} />
    <rect x="7.5" y="19" width="1.5" height="3" fill={INK} />
    <rect x="11.25" y="19" width="1.5" height="3" fill={INK} />
    <rect x="15" y="19" width="1.5" height="3" fill={INK} />
    {/* Left & right pins */}
    <rect x="2" y="7.5" width="3" height="1.5" fill={INK} />
    <rect x="2" y="11.25" width="3" height="1.5" fill={INK} />
    <rect x="2" y="15" width="3" height="1.5" fill={INK} />
    <rect x="19" y="7.5" width="3" height="1.5" fill={INK} />
    <rect x="19" y="11.25" width="3" height="1.5" fill={INK} />
    <rect x="19" y="15" width="3" height="1.5" fill={INK} />
    {/* Chip package */}
    <rect x="5" y="5" width="14" height="14" fill={PAPER} stroke={INK} strokeWidth="1.5" />
    {/* Die core */}
    <rect x="8" y="8" width="8" height="8" fill={SURFACE_ALT} stroke={INK} strokeWidth="1.5" />
    <rect x="10" y="10" width="4" height="4" fill={COBALT} />
    {/* Pin-1 dot */}
    <rect x="6.5" y="6.5" width="1.5" height="1.5" fill={ACID} />
  </svg>
);

/** TERMINAL.SH — dark shell with `>` prompt & cursor */
export const TerminalShellIcon: React.FC<RetroIconProps> = ({ size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="3" width="20" height="18" fill={INK} stroke={INK} strokeWidth="1.5" />
    {/* Title strip */}
    <rect x="2" y="3" width="20" height="4" fill={PAPER} stroke={INK} strokeWidth="1.5" />
    <rect x="4" y="4.25" width="2" height="1.5" fill={VERMILION} />
    <rect x="7" y="4.25" width="2" height="1.5" fill={COBALT} />
    {/* Pixel-crisp `>` prompt */}
    <rect x="6" y="10" width="1.5" height="1.5" fill={ACID} />
    <rect x="7.5" y="11.5" width="1.5" height="1.5" fill={ACID} />
    <rect x="9" y="13" width="1.5" height="1.5" fill={ACID} />
    <rect x="7.5" y="14.5" width="1.5" height="1.5" fill={ACID} />
    <rect x="6" y="16" width="1.5" height="1.5" fill={ACID} />
    {/* Block cursor */}
    <rect x="12" y="15.5" width="5" height="2" fill={PAPER} />
  </svg>
);

/** CONTACT.MAIL — envelope + stamp */
export const ContactMailIcon: React.FC<RetroIconProps> = ({ size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="5" width="20" height="14" fill={PAPER} stroke={INK} strokeWidth="1.5" />
    {/* Envelope flap */}
    <path
      d="M2.5 5.5L12 13L21.5 5.5"
      fill="none"
      stroke={INK}
      strokeWidth="1.5"
      strokeLinejoin="miter"
    />
    {/* Lower fold lines */}
    <path d="M2.5 18.5L8.5 12" stroke={INK} strokeWidth="1.2" strokeOpacity="0.45" />
    <path d="M21.5 18.5L15.5 12" stroke={INK} strokeWidth="1.2" strokeOpacity="0.45" />
    {/* Postage stamp */}
    <rect x="16" y="7" width="4" height="3.5" fill={VERMILION} stroke={INK} strokeWidth="1" />
    {/* Address line accent */}
    <rect x="5" y="15.5" width="6" height="1.5" fill={COBALT} />
  </svg>
);

/** RESUME.PDF — classic 3.5" floppy disk */
export const ResumeFloppyIcon: React.FC<RetroIconProps> = ({ size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Disk shell with beveled top-right corner */}
    <path
      d="M3 3H18L21 6V21H3V3Z"
      fill={PAPER}
      stroke={INK}
      strokeWidth="1.5"
      strokeLinejoin="miter"
    />
    {/* Metal shutter */}
    <rect x="7" y="3" width="9" height="6" fill={SURFACE_ALT} stroke={INK} strokeWidth="1.5" />
    <rect x="12" y="4.5" width="2" height="3" fill={INK} />
    {/* Bottom label sticker */}
    <rect x="6" y="12" width="12" height="9" fill={COBALT} stroke={INK} strokeWidth="1.5" />
    <rect x="8" y="14" width="8" height="1.5" fill={PAPER} />
    <rect x="8" y="17" width="5" height="1.5" fill={PAPER} />
    {/* Write-protect tab accent */}
    <rect x="16" y="17" width="1.5" height="2" fill={VERMILION} />
  </svg>
);

export const RetroDesktopGlyph: React.FC<{
  kind: DesktopIconConfig['kind'];
  size?: number;
  className?: string;
}> = ({ kind, size = 36, className = '' }) => {
  switch (kind) {
    case 'file':
      return <AboutDocIcon size={size} className={className} />;
    case 'folder':
      return <ProjectsFolderIcon size={size} className={className} />;
    case 'sys':
      return <StackChipIcon size={size} className={className} />;
    case 'terminal':
      return <TerminalShellIcon size={size} className={className} />;
    case 'mail':
      return <ContactMailIcon size={size} className={className} />;
    case 'pdf':
      return <ResumeFloppyIcon size={size} className={className} />;
  }
};
