import React, { useEffect, useMemo, useState } from 'react';
import { playClick } from '../../utils/retroSound';

function getISTParts(date: Date) {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    weekday: 'short',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const pick = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return {
    year: Number(pick('year')),
    month: Number(pick('month')), // 1..12
    day: Number(pick('day')),
    hour: pick('hour'),
    minute: pick('minute'),
    second: pick('second'),
    weekday: pick('weekday').toUpperCase(),
  };
}

const MONTH_NAMES = [
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC',
];

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export const ClockWidget: React.FC = () => {
  const [now, setNow] = useState<Date>(() => new Date());
  const [calOpen, setCalOpen] = useState(true);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const ist = useMemo(() => getISTParts(now), [now]);
  const colonVisible = Number(ist.second) % 2 === 0;

  const calendarCells = useMemo(() => {
    const firstDay = new Date(ist.year, ist.month - 1, 1).getDay();
    const daysInMonth = new Date(ist.year, ist.month, 0).getDate();
    const cells: Array<number | null> = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  }, [ist.year, ist.month]);

  return (
    <section
      aria-label="IST Clock and Mini Calendar"
      className="w-full md:w-[188px] retro-window font-mono select-none"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-2 h-6 border-b-[1.5px] border-line bg-ink text-surface text-[9.5px]">
        <span className="font-bold tracking-wider">CLOCK.EXE</span>
        <button
          type="button"
          onClick={() => {
            playClick();
            setCalOpen((prev) => !prev);
          }}
          className={`px-1 py-0 text-[9px] font-bold border transition-colors duration-100 active:translate-y-[1px] ${
            calOpen
              ? 'bg-vermilion text-white border-white/70'
              : 'bg-surface text-ink border-line hover:bg-cobalt hover:text-white hover:border-white/70'
          }`}
          aria-expanded={calOpen}
          title={calOpen ? 'Collapse calendar' : 'Expand mini calendar'}
        >
          [ CAL ]
        </button>
      </div>

      {/* Live Digital IST Clock */}
      <div className="px-2.5 pt-2 pb-1 flex items-baseline justify-between gap-1.5 bg-surface">
        <div className="text-[18px] font-bold tracking-tight tabular-nums leading-none text-ink">
          <span>{ist.hour}</span>
          <span
            className={`transition-opacity duration-150 ${
              colonVisible ? 'opacity-100 text-vermilion' : 'opacity-25 text-ink'
            }`}
          >
            :
          </span>
          <span>{ist.minute}</span>
          <span className="text-[10.5px] font-semibold text-muted ml-0.5">
            {ist.second}
          </span>
        </div>
        <span className="text-[8.5px] font-bold px-1 py-0 border border-line-subtle bg-surface-alt text-cobalt">
          IST
        </span>
      </div>

      {/* Date line */}
      <div className="px-2.5 pb-1.5 text-[9.5px] font-semibold text-muted tracking-wide bg-surface">
        {ist.weekday}, {String(ist.day).padStart(2, '0')} {MONTH_NAMES[ist.month - 1]} {ist.year}
      </div>

      {/* Collapsible Mini Month Calendar */}
      {calOpen && (
        <div className="border-t-[1.5px] border-line bg-surface-alt p-1.5">
          <div className="flex items-center justify-between text-[9px] font-bold text-ink mb-1 px-0.5">
            <span>{MONTH_NAMES[ist.month - 1]} {ist.year}</span>
            <span className="text-vermilion">DAY {ist.day}</span>
          </div>

          <div className="grid grid-cols-7 gap-0.5 text-center text-[8.5px] font-bold text-muted mb-0.5">
            {WEEKDAYS.map((w, i) => (
              <span key={i}>{w}</span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0.5 text-center text-[9.5px] tabular-nums">
            {calendarCells.map((day, idx) => {
              if (day === null) {
                return <span key={`empty-${idx}`} />;
              }
              const isToday = day === ist.day;
              return (
                <span
                  key={day}
                  className={`py-0.5 leading-tight ${
                    isToday
                      ? 'bg-[#E04F26] text-white font-bold border border-[#1A1A1A]'
                      : 'text-ink font-medium'
                  }`}
                >
                  {day}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
