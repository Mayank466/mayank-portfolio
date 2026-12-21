import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import {
  DESKTOP_ICONS,
  OWNER,
  PROJECTS,
  type WindowId,
} from './data/portfolioData';
import { TopBar } from './components/TopBar';
import { DesktopIcon } from './components/DesktopIcon';
import { Window, type WindowState } from './components/Window';
import { Dock } from './components/Dock';
import { CommandPalette } from './components/CommandPalette';
import { BootScreen } from './components/BootScreen';
import { ClockWidget } from './components/widgets/ClockWidget';
import { AudioWidget } from './components/widgets/AudioWidget';
import {
  StickyNote,
  loadStickyNoteState,
  type StickyNoteState,
} from './components/StickyNote';
import { TerminalApp } from './components/TerminalApp';
import { ProjectDetailView, ProjectExplorer } from './components/ProjectExplorer';
import {
  AboutView,
  ContactView,
  ResumeView,
  StackView,
  WelcomeView,
} from './components/WindowViews';
import {
  isSoundEnabled,
  playBootChime,
  playClick,
  playWindowClose,
  playWindowOpen,
  setSoundEnabled,
} from './utils/retroSound';

function buildInitialWindows(): WindowState[] {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  // On mobile (<768px), start with windows minimized to the dock so Desktop & Widgets appear first
  const startMinimizedOnMobile = vw < 768;

  // Responsive initial placement so both WELCOME.TXT and PROJECTS/ read clearly on load
  const welcomeW = Math.min(480, Math.max(390, vw * 0.36));
  const welcomeH = Math.min(505, vh - 110);
  const projectsW = Math.min(640, Math.max(460, vw * 0.48));
  const projectsH = Math.min(590, vh - 110);

  const welcomeX = Math.max(132, Math.round(vw * 0.12));
  const welcomeY = Math.max(66, Math.round(vh * 0.13));

  const projectsX = Math.max(
    140,
    Math.min(vw - projectsW - 36, Math.round(welcomeX + welcomeW - 72))
  );
  const projectsY = Math.max(108, Math.min(vh - projectsH - 58, welcomeY + 86));

  const baseWindows: WindowState[] = [
    {
      id: 'welcome',
      title: 'WELCOME.TXT',
      badge: 'README',
      x: welcomeX,
      y: welcomeY,
      width: welcomeW,
      height: welcomeH,
      minWidth: 390,
      minHeight: 455,
      zIndex: 11,
      isOpen: true,
      isMinimized: startMinimizedOnMobile,
      isMaximized: false,
    },
    {
      id: 'projects',
      title: 'PROJECTS/',
      badge: `0${PROJECTS.length} ITEMS`,
      x: projectsX,
      y: projectsY,
      width: projectsW,
      height: projectsH,
      minWidth: 440,
      minHeight: 360,
      zIndex: 10,
      isOpen: true,
      isMinimized: startMinimizedOnMobile,
      isMaximized: false,
    },
    {
      id: 'about',
      title: 'ABOUT.TXT',
      x: Math.max(128, Math.round(vw * 0.18)),
      y: 78,
      width: 540,
      height: 440,
      minWidth: 420,
      minHeight: 340,
      zIndex: 1,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
    },
    {
      id: 'stack',
      title: 'STACK.SYS',
      badge: 'SPEC',
      x: Math.max(140, Math.round(vw * 0.24)),
      y: 86,
      width: 600,
      height: 470,
      minWidth: 440,
      minHeight: 360,
      zIndex: 1,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
    },
    {
      id: 'terminal',
      title: 'TERMINAL.SH',
      badge: 'TTY01',
      x: Math.max(145, Math.round(vw * 0.22)),
      y: 96,
      width: 620,
      height: 420,
      minWidth: 460,
      minHeight: 320,
      zIndex: 1,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
    },
    {
      id: 'contact',
      title: 'CONTACT.MAIL',
      badge: 'OUTBOX',
      x: Math.max(150, Math.round(vw * 0.26)),
      y: 100,
      width: 540,
      height: 410,
      minWidth: 420,
      minHeight: 340,
      zIndex: 1,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
    },
    {
      id: 'resume',
      title: 'RESUME.PDF',
      badge: 'A4',
      x: Math.max(120, Math.round((vw - 740) / 2)),
      y: 52,
      width: 740,
      height: Math.min(620, vh - 96),
      minWidth: 520,
      minHeight: 420,
      zIndex: 1,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
    },
  ];

  // Dynamic project inspection windows
  const projectDetailWindows: WindowState[] = PROJECTS.map((proj, idx) => ({
    id: `project:${proj.id}` as WindowId,
    title: proj.fileName,
    badge: proj.category,
    x: Math.max(140, Math.round(vw * 0.2 + idx * 28)),
    y: Math.max(62, 74 + idx * 24),
    width: 580,
    height: 490,
    minWidth: 440,
    minHeight: 380,
    zIndex: 1,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
  }));

  return [...baseWindows, ...projectDetailWindows];
}

export function App() {
  const [windows, setWindows] = useState<WindowState[]>(() => buildInitialWindows());
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [showBoot, setShowBoot] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        sessionStorage.setItem('mynkdesk_booted', 'true');
        return false;
      }
      return sessionStorage.getItem('mynkdesk_booted') !== 'true';
    } catch {
      return false;
    }
  });
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(() => isSoundEnabled());
  const [stickyState, setStickyState] = useState<StickyNoteState>(() =>
    loadStickyNoteState()
  );
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const zCounterRef = useRef(20);
  const toastTimerRef = useRef<number | null>(null);
  const startupChimedRef = useRef(false);
  const windowsRef = useRef(windows);
  windowsRef.current = windows;

  // Track responsive breakpoint (<768px stacked fallback)
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Play startup chime once on first user interaction if SFX was persisted as ON
  useEffect(() => {
    const onFirstGesture = () => {
      if (startupChimedRef.current) return;
      startupChimedRef.current = true;
      if (isSoundEnabled()) {
        playBootChime();
      }
      window.removeEventListener('pointerdown', onFirstGesture);
    };
    window.addEventListener('pointerdown', onFirstGesture);
    return () => window.removeEventListener('pointerdown', onFirstGesture);
  }, []);

  const handleBootComplete = useCallback(() => {
    setShowBoot(false);
    try {
      sessionStorage.setItem('mynkdesk_booted', 'true');
    } catch {
      // Ignore storage failures
    }
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showBoot) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showBoot]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      if (next) {
        startupChimedRef.current = true;
        playBootChime();
      }
      showToast(next ? 'AUDIO: SFX ENABLED' : 'AUDIO: SFX MUTED');
      return next;
    });
  }, [showToast]);

  const copyEmail = useCallback(() => {
    const finish = () => {
      setCopiedEmail(true);
      showToast(`COPIED: ${OWNER.email}`);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(OWNER.email).then(finish).catch(finish);
    } else {
      finish();
    }
  }, [showToast]);

  const focusWindow = useCallback((id: WindowId) => {
    const nextZ = ++zCounterRef.current;
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ, isMinimized: false } : w))
    );
  }, []);

  const openWindow = useCallback((id: WindowId) => {
    const target = windowsRef.current.find((w) => w.id === id);
    if (target && (!target.isOpen || target.isMinimized)) {
      playWindowOpen();
    }
    const nextZ = ++zCounterRef.current;
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, isOpen: true, isMinimized: false, zIndex: nextZ } : w
      )
    );
  }, []);

  const closeWindow = useCallback((id: WindowId) => {
    playWindowClose();
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isOpen: false, isMaximized: false } : w))
    );
  }, []);

  const minimizeWindow = useCallback((id: WindowId) => {
    playWindowClose();
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    );
  }, []);

  const toggleMaximize = useCallback((id: WindowId) => {
    playClick();
    const nextZ = ++zCounterRef.current;
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, isMaximized: !w.isMaximized, zIndex: nextZ } : w
      )
    );
  }, []);

  const moveWindow = useCallback((id: WindowId, x: number, y: number) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)));
  }, []);

  const resizeWindow = useCallback(
    (id: WindowId, width: number, height: number, x?: number, y?: number) => {
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id
            ? {
              ...w,
              width,
              height,
              ...(typeof x === 'number' ? { x } : {}),
              ...(typeof y === 'number' ? { y } : {}),
            }
            : w
        )
      );
    },
    []
  );

  const resetLayout = useCallback(() => {
    zCounterRef.current = 20;
    setWindows(buildInitialWindows());
    showToast('DESKTOP LAYOUT RESET');
  }, [showToast]);

  const activeWindowId = useMemo<WindowId | null>(() => {
    const visible = windows.filter((w) => w.isOpen && !w.isMinimized);
    if (!visible.length) return null;
    return visible.reduce((top, cur) => (cur.zIndex > top.zIndex ? cur : top)).id;
  }, [windows]);

  const tileOpenWindows = useCallback(() => {
    const visible = windowsRef.current.filter((w) => w.isOpen && !w.isMinimized);
    if (visible.length === 0) {
      showToast('NO OPEN WINDOWS TO TILE');
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const padLeft = 128;
    const padRight = 18;
    const padTop = 42;
    const padBottom = 50;
    const gap = 12;

    const availW = Math.max(360, vw - padLeft - padRight);
    const availH = Math.max(260, vh - padTop - padBottom);
    const cols = Math.ceil(Math.sqrt(visible.length));
    const rows = Math.ceil(visible.length / cols);
    const cellW = Math.floor((availW - gap * (cols - 1)) / cols);
    const cellH = Math.floor((availH - gap * (rows - 1)) / rows);

    const tileMap = new Map<
      WindowId,
      { x: number; y: number; width: number; height: number; zIndex: number }
    >();
    visible.forEach((win, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      tileMap.set(win.id, {
        x: padLeft + col * (cellW + gap),
        y: padTop + row * (cellH + gap),
        width: cellW,
        height: cellH,
        zIndex: 10 + i,
      });
    });

    zCounterRef.current = 10 + visible.length;
    setWindows((prev) =>
      prev.map((w) => {
        const next = tileMap.get(w.id);
        if (!next) return w;
        return {
          ...w,
          x: next.x,
          y: next.y,
          width: next.width,
          height: next.height,
          zIndex: next.zIndex,
          isMaximized: false,
        };
      })
    );

    playBootChime();
    showToast(`TILED ${visible.length} WINDOW${visible.length === 1 ? '' : 'S'}`);
  }, [showToast]);

  // Global keyboard shortcuts: Esc closes focused window, Shift+R tiles open windows
  useEffect(() => {
    const onNavKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (showBoot || isTyping || isCommandOpen) return;

      if (e.key === 'Escape' && activeWindowId) {
        e.preventDefault();
        closeWindow(activeWindowId);
      } else if (
        e.shiftKey &&
        e.key.toLowerCase() === 'r' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey
      ) {
        e.preventDefault();
        tileOpenWindows();
      }
    };
    window.addEventListener('keydown', onNavKey);
    return () => window.removeEventListener('keydown', onNavKey);
  }, [showBoot, isCommandOpen, activeWindowId, closeWindow, tileOpenWindows]);

  const handleTaskClick = useCallback(
    (id: WindowId) => {
      const target = windows.find((w) => w.id === id);
      if (!target) return;
      if (target.isMinimized) {
        playWindowOpen();
        focusWindow(id);
      } else if (activeWindowId === id && !isMobile) {
        minimizeWindow(id);
      } else {
        playClick();
        focusWindow(id);
      }
    },
    [windows, activeWindowId, focusWindow, minimizeWindow, isMobile]
  );

  const showDesktopMobile = useCallback(() => {
    setWindows((prev) =>
      prev.map((w) => (w.isOpen ? { ...w, isMinimized: true } : w))
    );
  }, []);

  const renderWindowContent = (win: WindowState): React.ReactNode => {
    if (win.id === 'welcome') return <WelcomeView onOpenWindow={openWindow} />;
    if (win.id === 'about') return <AboutView onOpenWindow={openWindow} />;
    if (win.id === 'projects') return <ProjectExplorer onOpenWindow={openWindow} />;
    if (win.id === 'stack') return <StackView />;
    if (win.id === 'terminal') {
      return (
        <TerminalApp
          onOpenWindow={openWindow}
          onCopyEmail={copyEmail}
        />
      );
    }
    if (win.id === 'contact') {
      return <ContactView onCopyEmail={copyEmail} copied={copiedEmail} />;
    }
    if (win.id === 'resume') return <ResumeView />;
    if (win.id.startsWith('project:')) {
      const projectId = win.id.slice('project:'.length);
      const project = PROJECTS.find((p) => p.id === projectId);
      if (project) return <ProjectDetailView project={project} />;
    }
    return null;
  };

  const activeMobileWindow = useMemo<WindowState | null>(() => {
    if (!isMobile || !activeWindowId) return null;
    return windows.find((w) => w.id === activeWindowId && w.isOpen && !w.isMinimized) ?? null;
  }, [isMobile, windows, activeWindowId]);

  return (
    <div className="desktop-grid shell-dvh w-full relative overflow-x-hidden">
      {/* One-time-per-session minimal pixel Pac-Man boot screen */}
      {showBoot && <BootScreen onComplete={handleBootComplete} />}

      {/* Fixed Top OS Menu Bar */}
      <TopBar
        sfxEnabled={sfxEnabled}
        onToggleSfx={toggleSfx}
        onOpenWindow={openWindow}
        activeWindowId={activeWindowId}
      />

      {/* Desktop Surface */}
      <main
        style={
          isMobile
            ? { paddingBottom: 'calc(64px + env(safe-area-inset-bottom, 0px))' }
            : undefined
        }
        className={`pt-8 ${isMobile
          ? 'px-3 space-y-4 overflow-x-hidden min-h-[100dvh]'
          : 'relative overflow-hidden desktop-main-dvh pb-[52px]'
          }`}
      >
        {/* Giant faint outlined background watermark behind desktop icons & windows */}
        {!isMobile && (
          <div
            className="no-print fixed top-11 bottom-12 left-5 right-5 pointer-events-none select-none z-[1] flex flex-col justify-between overflow-hidden"
            aria-hidden="true"
          >
            <div className="watermark-meta flex justify-between font-mono text-[10px] text-muted/45 tracking-widest">
              <span>+ DRAFTING_GRID // 20×100PX</span>
              <span>IST UTC+05:30</span>
            </div>
            <div className="desktop-watermark-text font-mono font-bold text-[clamp(44px,7.8vw,122px)] leading-none text-center whitespace-nowrap">
              MAYANK_OS // 2026
            </div>
            <div className="watermark-meta flex justify-between items-end font-mono text-[10px] text-muted/50 tracking-widest">
              <span>SYS.REV.2.6 // WORKSTATION</span>
              <span className="text-right leading-snug">
                {OWNER.education} · {OWNER.gradYear}
                <br />
                PRESS ⌘K / CTRL+K TO LAUNCH
              </span>
            </div>
          </div>
        )}

        {/* Top-right Retro Desk Widget Column (behind draggable windows z-10+) */}
        {!isMobile && (
          <div className="no-print hidden md:flex flex-col gap-2.5 fixed top-12 right-5 z-[5]">
            <ClockWidget />
            <AudioWidget sfxEnabled={sfxEnabled} />
          </div>
        )}

        {/* Draggable Retro Sticky Note Widget (desktop) */}
        {!isMobile && (
          <StickyNote
            state={stickyState}
            onChange={setStickyState}
          />
        )}

        {/* Desktop Shortcut Icons */}
        <aside
          aria-label="Desktop shortcuts"
          className={
            isMobile
              ? 'no-print grid grid-cols-3 gap-2 pt-3'
              : 'no-print fixed top-11 left-3 z-[5] flex flex-col gap-2'
          }
        >
          {DESKTOP_ICONS.map((icon) => {
            const win = windows.find((w) => w.id === icon.windowId);
            return (
              <DesktopIcon
                key={icon.id}
                config={icon}
                isOpen={Boolean(win?.isOpen)}
                isActive={activeWindowId === icon.windowId}
                onOpen={() => openWindow(icon.windowId)}
              />
            );
          })}
        </aside>

        {/* Mobile Desk Widgets + Inline WELCOME.TXT below in scrollable home view */}
        {isMobile && (
          <>
            <div className="no-print grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ClockWidget />
              <AudioWidget sfxEnabled={sfxEnabled} />
            </div>

            <section
              aria-label="WELCOME.TXT"
              className="retro-window w-full overflow-hidden mb-3"
            >
              <div
                style={{
                  backgroundColor: 'var(--bg-title-active)',
                  color: 'var(--text-title-active)',
                }}
                className="flex items-center justify-between px-2.5 h-9 border-b-[1.5px] border-line gap-2 select-none"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 shrink-0 border bg-[#38C963] border-white/90"
                    aria-hidden="true"
                  />
                  <h2 className="font-mono text-[12px] font-bold tracking-wider uppercase truncate">
                    WELCOME.TXT
                  </h2>
                </div>
                <div className="flex-1 h-3.5 titlebar-hatch-active" aria-hidden="true" />
                <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 uppercase border border-white/45 bg-black/20 text-white shrink-0">
                  README
                </span>
              </div>
              <WelcomeView onOpenWindow={openWindow} />
            </section>
          </>
        )}

        {/* Windows Layer */}
        {isMobile ? (
          activeMobileWindow ? (
            <Window
              key={activeMobileWindow.id}
              win={activeMobileWindow}
              isActive
              isMobile
              onFocus={focusWindow}
              onClose={closeWindow}
              onMinimize={minimizeWindow}
              onToggleMaximize={toggleMaximize}
              onMove={moveWindow}
              onResize={resizeWindow}
            >
              {renderWindowContent(activeMobileWindow)}
            </Window>
          ) : null
        ) : (
          windows.map((win) => (
            <Window
              key={win.id}
              win={win}
              isActive={activeWindowId === win.id}
              isMobile={false}
              onFocus={focusWindow}
              onClose={closeWindow}
              onMinimize={minimizeWindow}
              onToggleMaximize={toggleMaximize}
              onMove={moveWindow}
              onResize={resizeWindow}
            >
              {renderWindowContent(win)}
            </Window>
          ))
        )}
      </main>

      {/* Bottom Taskbar / Dock */}
      <Dock
        windows={windows}
        activeWindowId={activeWindowId}
        isMobile={isMobile}
        stickyHidden={!stickyState.isVisible}
        onShowSticky={() =>
          setStickyState((prev) => ({ ...prev, isVisible: true, isMinimized: false }))
        }
        onShowDesktop={showDesktopMobile}
        onOpenWindow={openWindow}
        onOpenCommandPalette={() => setIsCommandOpen(true)}
        onTaskClick={handleTaskClick}
        onResetLayout={resetLayout}
      />

      {/* Interactive Command Palette */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onOpenWindow={openWindow}
        onCopyEmail={copyEmail}
        onResetLayout={resetLayout}
      />

      {/* Snappy System Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print window-enter fixed top-11 right-3 z-[1300] flex items-center gap-2 px-3 py-1.5 bg-ink text-surface border border-line shadow-os-sm font-mono text-[11px] font-semibold"
        >
          <Check className="w-3.5 h-3.5 text-acid" strokeWidth={2.5} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
