import React, { useEffect, useRef, useState } from 'react';
import {
  OWNER,
  PROJECTS,
  STACK_CATEGORIES,
  type WindowId,
} from '../data/portfolioData';
import { playClick } from '../utils/retroSound';

interface TerminalEntry {
  id: number;
  type: 'input' | 'output' | 'accent' | 'success' | 'error';
  text: string;
}

interface TerminalAppProps {
  onOpenWindow: (id: WindowId) => void;
  onCopyEmail: () => void;
}

const KNOWN_COMMANDS = [
  'help',
  'whoami',
  'projects',
  'skills',
  'contact',
  'ls',
  'clear',
  'sudo hire',
  'date',
  'open projects',
  'open resume',
  'open stack',
  'open contact',
];

const INITIAL_BANNER: TerminalEntry[] = [
  { id: 1, type: 'accent', text: 'MAYANK_OS v2.6 — Interactive Shell (tty01)' },
  { id: 2, type: 'output', text: 'Type `help` for available commands. Try `sudo hire`.' },
];

export const TerminalApp: React.FC<TerminalAppProps> = ({
  onOpenWindow,
  onCopyEmail,
}) => {
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_BANNER);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const nextIdRef = useRef(3);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [entries]);

  const append = (items: Omit<TerminalEntry, 'id'>[]) => {
    setEntries((prev) => [
      ...prev,
      ...items.map((item) => ({ ...item, id: nextIdRef.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    playClick();
    const trimmed = raw.trim();
    if (!trimmed) {
      append([{ type: 'input', text: '' }]);
      return;
    }

    setHistory((prev) => [trimmed, ...prev.slice(0, 40)]);
    setHistoryIdx(-1);
    append([{ type: 'input', text: trimmed }]);

    const lower = trimmed.toLowerCase();
    const parts = lower.split(/\s+/);
    const cmd = parts[0];

    if (lower === 'clear' || lower === 'cls') {
      setEntries([]);
      return;
    }

    if (lower === 'sudo hire') {
      append([
        { type: 'success', text: '[sudo] password for recruiter: ********' },
        { type: 'success', text: 'ACCESS GRANTED.' },
        {
          type: 'accent',
          text: `> Scheduling interview protocol with ${OWNER.name}...`,
        },
        {
          type: 'output',
          text: [
            `  Candidate : ${OWNER.name} (${OWNER.education}, ${OWNER.gradYear})`,
            `  CGPA      : ${OWNER.cgpa}`,
            `  Role Fit  : ${OWNER.roleTarget}`,
            `  Reach Out : ${OWNER.email} (copied to clipboard!)`,
            `  GitHub    : ${OWNER.githubDisplay}`,
            '',
            '  Good call. Bonus points for reading the terminal.',
          ].join('\n'),
        },
      ]);
      onCopyEmail();
      return;
    }

    if (cmd === 'sudo') {
      append([
        {
          type: 'error',
          text: `sudo: '${trimmed.slice(5)}' not permitted. Try \`sudo hire\`.`,
        },
      ]);
      return;
    }

    switch (cmd) {
      case 'help':
        append([
          { type: 'accent', text: 'AVAILABLE COMMANDS' },
          {
            type: 'output',
            text: [
              '  help          Show this command manual',
              '  whoami        Display engineer profile & education',
              '  projects      List featured engineering builds',
              '  skills        Print categorized technical stack',
              '  contact       Show email, GitHub & LinkedIn links',
              '  ls            List desktop filesystem entries',
              '  open <name>   Open window (about|projects|stack|contact|resume)',
              '  date          Print current IST system timestamp',
              '  clear         Clear terminal scrollback buffer',
              '  sudo hire     Execute elevated hiring protocol',
            ].join('\n'),
          },
        ]);
        break;

      case 'whoami':
        append([
          { type: 'accent', text: `${OWNER.name} — ${OWNER.roleTarget}` },
          {
            type: 'output',
            text: [
              `  Education : ${OWNER.education} (${OWNER.gradYear}, ${OWNER.cgpa})`,
              `  Focus     : ${OWNER.focusAreas.join(' | ')}`,
              `  Status    : ${OWNER.statusBadge}`,
              `  Location  : ${OWNER.location}`,
            ].join('\n'),
          },
        ]);
        break;

      case 'projects':
        append([
          { type: 'accent', text: `/MAYANK_OS/PROJECTS (${PROJECTS.length} items)` },
          {
            type: 'output',
            text: PROJECTS.map(
              (p, i) =>
                `  0${i + 1}. ${p.title} [${p.status}]\n      Stack: ${p.stack.join(', ')}\n      ${p.shortDesc}`
            ).join('\n\n'),
          },
          { type: 'output', text: '\n  Tip: Run `open projects` to inspect visually.' },
        ]);
        break;

      case 'skills':
        append([
          { type: 'accent', text: 'STACK.SYS — HARDWARE / SOFTWARE MANIFEST' },
          {
            type: 'output',
            text: STACK_CATEGORIES.map(
              (cat) =>
                `  [${cat.label}]\n    ${cat.items.map((item) => item.name).join(' · ')}`
            ).join('\n\n'),
          },
        ]);
        break;

      case 'contact':
        append([
          { type: 'accent', text: 'CONTACT CHANNELS' },
          {
            type: 'output',
            text: [
              `  Email    : ${OWNER.email}`,
              `  GitHub   : ${OWNER.githubDisplay}`,
              `  LinkedIn : ${OWNER.linkedinDisplay}`,
              '',
              '  Run `open contact` for quick mail composer & copy tool.',
            ].join('\n'),
          },
        ]);
        break;

      case 'ls':
        append([
          {
            type: 'output',
            text: 'WELCOME.TXT   ABOUT.TXT   PROJECTS/   STACK.SYS   TERMINAL.SH   CONTACT.MAIL   RESUME.PDF',
          },
        ]);
        break;

      case 'date': {
        const now = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          dateStyle: 'medium',
          timeStyle: 'medium',
        }).format(new Date());
        append([{ type: 'output', text: `${now} IST (Asia/Kolkata)` }]);
        break;
      }

      case 'open': {
        const target = parts[1];
        const map: Record<string, WindowId> = {
          welcome: 'welcome',
          'welcome.txt': 'welcome',
          about: 'about',
          'about.txt': 'about',
          projects: 'projects',
          'projects/': 'projects',
          stack: 'stack',
          'stack.sys': 'stack',
          contact: 'contact',
          'contact.mail': 'contact',
          resume: 'resume',
          'resume.pdf': 'resume',
        };
        if (target && map[target]) {
          onOpenWindow(map[target]);
          append([{ type: 'success', text: `Opened ${target.toUpperCase()}.` }]);
        } else {
          append([
            {
              type: 'error',
              text: 'Usage: open <welcome|about|projects|stack|contact|resume>',
            },
          ]);
        }
        break;
      }

      case 'echo':
        append([{ type: 'output', text: trimmed.slice(5) }]);
        break;

      default:
        append([
          {
            type: 'error',
            text: `sh: command not found: ${cmd}. Type \`help\` for valid commands.`,
          },
        ]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      const nextIdx = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const q = input.toLowerCase();
      if (!q) return;
      const match = KNOWN_COMMANDS.find((c) => c.startsWith(q));
      if (match) setInput(match);
    }
  };

  return (
    <div
      className="h-full min-h-[260px] flex flex-col font-mono text-[13px] leading-relaxed cursor-text"
      style={{ backgroundColor: 'var(--terminal-bg)', color: 'var(--terminal-fg)' }}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Mini status strip */}
      <div
        className="flex items-center justify-between px-3 py-1.5 border-b text-[11px] shrink-0"
        style={{ borderColor: 'rgba(255,255,255,0.12)', color: 'var(--terminal-muted)' }}
      >
        <span>mayank@workstation:~</span>
        <span>BASH / 80×24</span>
      </div>

      {/* Scrollback */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
        {entries.map((entry) => {
          if (entry.type === 'input') {
            return (
              <div key={entry.id} className="flex gap-2 break-all">
                <span
                  style={{ color: 'var(--accent-green)' }}
                  className="shrink-0 font-bold"
                >
                  mayank@os:~$
                </span>
                <span>{entry.text}</span>
              </div>
            );
          }

          const color =
            entry.type === 'accent'
              ? 'var(--terminal-accent)'
              : entry.type === 'success'
                ? 'var(--accent-green)'
                : entry.type === 'error'
                  ? 'var(--accent-vermilion)'
                  : 'var(--terminal-fg)';

          return (
            <pre
              key={entry.id}
              className="whitespace-pre-wrap break-words font-mono text-[12.5px] m-0"
              style={{ color }}
            >
              {entry.text}
            </pre>
          );
        })}

        {/* Active prompt */}
        <div className="flex items-center gap-2 pt-0.5">
          <span
            style={{ color: 'var(--accent-green)' }}
            className="shrink-0 font-bold"
          >
            mayank@os:~$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Terminal command input"
            className="min-w-0 flex-1 bg-transparent border-none outline-none font-mono text-[13px] p-0"
            style={{ color: 'var(--terminal-fg)', caretColor: 'var(--terminal-accent)' }}
          />
        </div>
        <div ref={endRef} />
      </div>

      {/* Quick shortcut bar */}
      <div
        className="flex items-center gap-1.5 px-2.5 py-1.5 border-t overflow-x-auto shrink-0"
        style={{ borderColor: 'rgba(255,255,255,0.12)' }}
      >
        <span className="text-[11px] mr-1 shrink-0" style={{ color: 'var(--terminal-muted)' }}>
          QUICK:
        </span>
        {['help', 'whoami', 'projects', 'skills', 'sudo hire', 'clear'].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              runCommand(cmd);
              inputRef.current?.focus();
            }}
            className="px-1.5 py-0.5 text-[11px] border shrink-0 transition-colors duration-150 hover:bg-white/10"
            style={{
              borderColor: 'rgba(255,255,255,0.2)',
              color: cmd === 'sudo hire' ? 'var(--terminal-accent)' : 'var(--terminal-fg)',
            }}
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
};
