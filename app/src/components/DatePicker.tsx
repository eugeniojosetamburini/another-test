import { useMemo, useState, type MouseEvent } from 'react';
import { gsap, motion } from '../lib/motion';
import { useMotionEnabled } from '../hooks/useMotionEnabled';

type DatePickerProps = {
  checkIn: Date | null;
  checkOut: Date | null;
  onSelect: (start: Date | null, end: Date | null) => void;
  onClose: () => void;
};

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const isBetween = (date: Date, start: Date, end: Date) =>
  date > start && date < end;

export function DatePicker({
  checkIn,
  checkOut,
  onSelect,
  onClose,
}: DatePickerProps) {
  const [viewDate, setViewDate] = useState(
    () => checkIn ?? new Date(2026, 5, 1)
  );
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const motionEnabled = useMotionEnabled();

  const unavailable = useMemo(() => {
    const set = new Set<number>();
    for (let d = 5; d <= 8; d++) set.add(d);
    for (let d = 22; d <= 24; d++) set.add(d);
    return set;
  }, []);

  const daysInMonth = new Date(
    viewDate.getFullYear(),
    viewDate.getMonth() + 1,
    0
  ).getDate();
  const firstDay = new Date(
    viewDate.getFullYear(),
    viewDate.getMonth(),
    1
  ).getDay();

  const handleDayClick = (day: number, event: MouseEvent<HTMLButtonElement>) => {
    if (unavailable.has(day)) return;
    if (motionEnabled) {
      gsap.fromTo(
        event.currentTarget,
        { scale: 0.9 },
        { scale: 1, duration: motion.fast, ease: motion.ease }
      );
    }
    const clicked = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);

    if (!checkIn || (checkIn && checkOut)) {
      onSelect(clicked, null);
      return;
    }
    if (clicked < checkIn) {
      onSelect(clicked, null);
      return;
    }
    onSelect(checkIn, clicked);
  };

  const rangeEnd =
    checkOut ??
    (checkIn && hoverDate && hoverDate > checkIn ? hoverDate : null);

  return (
    <div
      className="rounded-2xl border border-border bg-card p-4"
      role="dialog"
      aria-label="Date picker"
    >
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={() =>
            setViewDate(
              new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1)
            )
          }
          aria-label="Previous month"
          className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
        >
          ‹
        </button>
        <span className="text-sm font-medium">
          {viewDate.toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric',
          })}
        </span>
        <button
          type="button"
          onClick={() =>
            setViewDate(
              new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1)
            )
          }
          aria-label="Next month"
          className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAYS.map((d) => (
          <div
            key={d}
            className="text-center text-[10px] uppercase tracking-wider text-muted-foreground py-1"
          >
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const date = new Date(
            viewDate.getFullYear(),
            viewDate.getMonth(),
            day
          );
          const isUnavailable = unavailable.has(day);
          const isStart = checkIn && isSameDay(date, checkIn);
          const isEnd = checkOut && isSameDay(date, checkOut);
          const inRange =
            checkIn &&
            rangeEnd &&
            (isBetween(date, checkIn, rangeEnd) || isStart || isEnd);

          return (
            <button
              key={day}
              type="button"
              disabled={isUnavailable}
              onClick={(e) => handleDayClick(day, e)}
              onMouseEnter={() => !isUnavailable && setHoverDate(date)}
              onMouseLeave={() => setHoverDate(null)}
              aria-label={`${day} ${viewDate.toLocaleDateString('en-US', { month: 'long' })}`}
              aria-pressed={isStart || isEnd || false}
              className={`
                h-9 w-full text-sm rounded-full transition-colors
                ${isUnavailable ? 'text-muted-foreground/40 line-through cursor-not-allowed' : 'hover:bg-muted cursor-pointer'}
                ${isStart || isEnd ? 'bg-primary text-primary-foreground hover:bg-primary' : ''}
                ${inRange && !isStart && !isEnd ? 'bg-muted rounded-none' : ''}
              `}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
        <button
          type="button"
          onClick={() => onSelect(null, null)}
          className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors"
        >
          Clear dates
        </button>
        <button
          type="button"
          onClick={onClose}
          className="text-xs font-medium uppercase tracking-label hover:opacity-70 transition-opacity"
        >
          Close
        </button>
      </div>
    </div>
  );
}
