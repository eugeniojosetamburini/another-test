import { useState } from 'react';
import { DatePicker } from './DatePicker';

type BookingWidgetProps = {
  nightlyRate?: number;
  compact?: boolean;
  className?: string;
};

const formatDate = (date: Date | null) =>
  date
    ? date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : 'Add date';

export const BookingWidget = ({
  nightlyRate = 2400,
  compact = false,
  className = '',
}: BookingWidgetProps) => {
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [guests, setGuests] = useState(2);
  const [showCalendar, setShowCalendar] = useState(false);
  const [reserved, setReserved] = useState(false);

  const nights =
    checkIn && checkOut
      ? Math.max(
          1,
          Math.round(
            (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)
          )
        )
      : 0;

  const total = nights * nightlyRate;

  const handleDateSelect = (start: Date | null, end: Date | null) => {
    setCheckIn(start);
    setCheckOut(end);
    if (start && end) setShowCalendar(false);
  };

  return (
    <div
      className={`rounded-3xl bg-card p-6 shadow-luxury ${className}`}
      aria-label="Booking widget"
    >
      {reserved ? (
        <div className="space-y-3 text-center py-4">
          <p className="font-display text-2xl tracking-tight">Request received</p>
          <p className="text-sm text-muted-foreground">
            A concierge will confirm your stay within 24 hours.
          </p>
          <button
            type="button"
            onClick={() => setReserved(false)}
            className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
          >
            Edit dates
          </button>
        </div>
      ) : (
        <>
          <div
            className={`grid grid-cols-2 gap-px rounded-2xl border border-border overflow-hidden bg-border ${compact ? 'mb-4' : 'mb-6'}`}
          >
            <button
              type="button"
              onClick={() => setShowCalendar(true)}
              className="bg-card px-4 py-3 text-left hover:bg-muted transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              aria-label="Select check-in date"
            >
              <span className="block text-[10px] uppercase tracking-eyebrow text-muted-foreground font-medium mb-1">
                Check-in
              </span>
              <span className="text-sm font-medium">{formatDate(checkIn)}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowCalendar(true)}
              className="bg-card px-4 py-3 text-left hover:bg-muted transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              aria-label="Select checkout date"
            >
              <span className="block text-[10px] uppercase tracking-eyebrow text-muted-foreground font-medium mb-1">
                Checkout
              </span>
              <span className="text-sm font-medium">{formatDate(checkOut)}</span>
            </button>
          </div>

          <div className={`border border-border rounded-2xl px-4 py-3 ${compact ? 'mb-4' : 'mb-6'}`}>
            <span className="block text-[10px] uppercase tracking-eyebrow text-muted-foreground font-medium mb-2">
              Guests
            </span>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">
                {guests} guest{guests !== 1 ? 's' : ''}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  disabled={guests <= 1}
                  aria-label="Decrease guests"
                  className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-lg hover:bg-muted disabled:opacity-40 transition-colors"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(8, g + 1))}
                  disabled={guests >= 8}
                  aria-label="Increase guests"
                  className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-lg hover:bg-muted disabled:opacity-40 transition-colors"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {showCalendar && (
            <div className="mb-6">
              <DatePicker
                checkIn={checkIn}
                checkOut={checkOut}
                onSelect={handleDateSelect}
                onClose={() => setShowCalendar(false)}
              />
            </div>
          )}

          <div className={`${compact ? 'mb-4' : 'mb-6'} space-y-1`}>
            <p className="font-display text-xl tracking-tight">
              €{nightlyRate.toLocaleString()}
              <span className="text-sm font-normal text-muted-foreground font-[family-name:var(--font-body)]">
                {' '}
                / night
              </span>
            </p>
            {nights > 0 && (
              <p className="text-sm text-muted-foreground transition-opacity duration-150">
                €{total.toLocaleString()} total · {nights} night{nights !== 1 ? 's' : ''}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => checkIn && checkOut && setReserved(true)}
            disabled={!checkIn || !checkOut}
            className="w-full h-12 rounded-full bg-primary text-primary-foreground text-sm font-medium tracking-wide uppercase hover:opacity-90 disabled:opacity-40 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Reserve stay
          </button>
          <p className="text-center text-xs text-muted-foreground mt-3">
            You won&apos;t be charged yet
          </p>
        </>
      )}
    </div>
  );
};
