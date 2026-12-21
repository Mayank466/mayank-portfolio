import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Copy,
  FileText,
  FolderOpen,
  Mail,
  RotateCcw,
  Search,
  Terminal,
  User,
  Cpu,
} from 'lucide-react';
import { OWNER, PROJECTS, type WindowId } from '../data/portfolioData';
import { playClick } from '../utils/retroSound';

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  category: 'WINDOWS' | 'PROJECTS' | 'SYSTEM';
  icon: React.ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWindow: (id: WindowId) => void;
  onCopyEmail: () => void;
  onResetLayout: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenWindow,
  onCopyEmail,
  onResetLayout,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const windowActions: CommandAction[] = [
      {
        id: 'open-welcome',
        label: 'Open WELCOME.TXT',
        hint: 'Hero overview',
        category: 'WINDOWS',
        icon: <FileText className="w-3.5 h-3.5" />,
        run: () => onOpenWindow('welcome'),
      },
      {
        id: 'open-about',
        label: 'Open ABOUT.TXT',
        hint: 'Education & bio',
        category: 'WINDOWS',
        icon: <User className="w-3.5 h-3.5" />,
        run: () => onOpenWindow('about'),
      },
      {
        id: 'open-projects',
        label: 'Open PROJECTS/',
        hint: `${PROJECTS.length} featured builds`,
        category: 'WINDOWS',
        icon: <FolderOpen className="w-3.5 h-3.5" />,
        run: () => onOpenWindow('projects'),
      },
      {
        id: 'open-stack',
        label: 'Open STACK.SYS',
        hint: 'Tech spec sheet',
        category: 'WINDOWS',
        icon: <Cpu className="w-3.5 h-3.5" />,
        run: () => onOpenWindow('stack'),
      },
      {
        id: 'open-terminal',
        label: 'Launch TERMINAL.SH',
        hint: 'Interactive CLI',
        category: 'WINDOWS',
        icon: <Terminal className="w-3.5 h-3.5" />,
        run: () => onOpenWindow('terminal'),
      },
      {
        id: 'open-contact',
        label: 'Open CONTACT.MAIL',
        hint: OWNER.email,
        category: 'WINDOWS',
        icon: <Mail className="w-3.5 h-3.5" />,
        run: () => onOpenWindow('contact'),
      },
      {
        id: 'open-resume',
        label: 'Open RESUME.PDF',
        hint: 'Preview & print',
        category: 'WINDOWS',
        icon: <FileText className="w-3.5 h-3.5" />,
        run: () => onOpenWindow('resume'),
      },
    ];

    const projectActions: CommandAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      hint: p.stack.slice(0, 3).join(' · '),
      category: 'PROJECTS',
      icon: <ArrowRight className="w-3.5 h-3.5" />,
      run: () => onOpenWindow(`project:${p.id}`),
    }));

    const sysActions: CommandAction[] = [
      {
        id: 'copy-email',
        label: 'Copy email address',
        hint: OWNER.email,
        category: 'SYSTEM',
        icon: <Copy className="w-3.5 h-3.5" />,
        run: () => onCopyEmail(),
      },
      {
        id: 'reset-layout',
        label: 'Reset Desktop Layout',
        hint: 'Restore default windows',
        category: 'SYSTEM',
        icon: <RotateCcw className="w-3.5 h-3.5" />,
        run: () => onResetLayout(),
      },
    ];

    return [...windowActions, ...projectActions, ...sysActions];
  }, [onOpenWindow, onCopyEmail, onResetLayout]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        playClick();
        filtered[selectedIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-[1200] flex items-start justify-center pt-[10vh] sm:pt-[14vh] px-3 sm:px-4 bg-black/35"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="retro-window window-enter w-full max-w-[540px] max-h-[82dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div
          style={{
            backgroundColor: 'var(--bg-title-active)',
            color: 'var(--text-title-active)',
          }}
          className="flex items-center justify-between gap-2 px-3 h-[34px] border-b-[1.5px] border-line font-mono text-[11px]"
        >
          <span className="font-bold tracking-wider uppercase shrink-0">
            COMMAND_PALETTE.EXE
          </span>
          <div className="flex-1 h-3.5 titlebar-hatch-active" aria-hidden="true" />
          <span className="text-white/85 text-[10px] font-semibold shrink-0">ESC TO CLOSE</span>
        </div>

        {/* Input */}
        <div className="flex items-center gap-2.5 px-3 py-2.5 border-b border-line bg-surface">
          <Search className="w-4 h-4 text-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to project, open window, copy email, reset layout..."
            className="w-full bg-transparent text-ink placeholder:text-muted font-mono text-[13px] focus:outline-none"
          />
        </div>

        {/* Results */}
        <div className="flex-1 min-h-0 max-h-[320px] overflow-y-auto divide-y divide-line-subtle">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-[11px] text-muted">
              NO MATCHING COMMAND FOR &quot;{query}&quot;
            </div>
          ) : (
            filtered.map((item, index) => {
              const selected = index === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(index)}
                  onClick={() => {
                    playClick();
                    item.run();
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2 text-left transition-colors duration-100 ${
                    selected ? 'bg-cobalt text-white' : 'bg-surface text-ink hover:bg-surface-alt'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={selected ? 'text-white' : 'text-muted'}>{item.icon}</span>
                    <div className="min-w-0">
                      <div className="font-mono text-[13px] font-semibold truncate">
                        {item.label}
                      </div>
                      <div
                        className={`font-mono text-[11px] truncate ${
                          selected ? 'text-white/80' : 'text-muted'
                        }`}
                      >
                        {item.hint}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`font-mono text-[10.5px] px-1.5 py-0.5 border shrink-0 ${
                      selected
                        ? 'border-white/50 text-white'
                        : 'border-line-subtle text-muted bg-surface-alt'
                    }`}
                  >
                    {item.category}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer hint */}
        <div className="flex items-center justify-between px-3 py-1.5 border-t border-line bg-surface-alt font-mono text-[11px] text-muted">
          <span>↑↓ NAVIGATE · ↵ EXECUTE</span>
          <span>{filtered.length} COMMANDS</span>
        </div>
      </div>
    </div>
  );
};
