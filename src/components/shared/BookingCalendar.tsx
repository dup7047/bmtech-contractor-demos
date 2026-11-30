"use client";
import { useId, useState } from "react";
import SimulatedBadge from "./SimulatedBadge";

const SLOTS = ["9:00 AM", "10:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"];
const DOW = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const fmt = (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

export default function BookingCalendar({
  title = "Book a consultation",
  className = "",
}: {
  title?: string;
  className?: string;
}) {
  const uid = useId();
  const [today] = useState(() => startOfDay(new Date()));
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [date, setDate] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState(false);

  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells: (Date | null)[] = [...Array(first.getDay()).fill(null), ...Array.from({ length: days }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))];
  const atCurrent = month.getFullYear() === today.getFullYear() && month.getMonth() === today.getMonth();
  const disabled = (d: Date) => d < today || d.getDay() === 0 || d.getDay() === 6;

  if (confirmed && date && slot) {
    return (
      <div role="status" data-testid="booking-confirmation" className={`rounded-lg border border-accent bg-surface p-6 ${className}`}>
        <h3 className="font-display text-xl font-semibold">Booking confirmed</h3>
        <p className="mt-2">
          {name}, you’re booked for {fmt(date)} at {slot}. A confirmation would be sent to {email}.
        </p>
        <p className="mt-2 text-sm text-muted">Demo only: no appointment was created and no email was sent.</p>
        <button type="button" className="mt-4 text-sm font-semibold text-accent underline" onClick={() => { setConfirmed(false); setDate(null); setSlot(null); }}>
          Book another time
        </button>
      </div>
    );
  }

  const submit = () => {
    const e: Record<string, string> = {};
    if (!date) e.date = "Choose a date.";
    if (!slot) e.slot = "Choose a time.";
    if (!name.trim()) e.name = "Name is required.";
    if (!EMAIL.test(email.trim())) e.email = "Enter a valid email address.";
    setErrors(e);
    if (!Object.keys(e).length) setConfirmed(true);
  };
  const input = "mt-1 w-full rounded border border-border bg-bg px-3 py-2 text-fg";
  const errCls = "mt-1 text-sm font-medium [color:color-mix(in_srgb,#DC2626_65%,var(--fg))]";

  return (
    <div data-testid="booking-calendar" className={`rounded-lg border border-border bg-surface p-4 sm:p-6 ${className}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-xl font-semibold">{title}</h3>
        <SimulatedBadge label="Simulated booking" />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <button type="button" aria-label="Previous month" disabled={atCurrent} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} className="h-9 w-9 rounded border border-border disabled:opacity-40">
              ‹
            </button>
            <p id={`${uid}-month`} aria-live="polite" className="font-semibold">
              {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </p>
            <button type="button" aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} className="h-9 w-9 rounded border border-border">
              ›
            </button>
          </div>
          <div role="group" aria-labelledby={`${uid}-month`} className="grid grid-cols-7 gap-1 text-center text-sm" suppressHydrationWarning>
            {DOW.map((d) => (
              <span key={d} aria-hidden="true" className="py-1 text-xs font-semibold text-muted">
                {d}
              </span>
            ))}
            {cells.map((d, i) =>
              d ? (
                <button
                  key={i}
                  type="button"
                  disabled={disabled(d)}
                  aria-label={fmt(d)}
                  aria-pressed={date?.getTime() === d.getTime()}
                  onClick={() => { setDate(d); setErrors((e) => ({ ...e, date: "" })); }}
                  className={`h-10 rounded text-sm ${date?.getTime() === d.getTime() ? "bg-accent font-bold text-accent-fg" : "hover:bg-border"} disabled:cursor-not-allowed disabled:text-muted disabled:opacity-50 disabled:hover:bg-transparent`}
                >
                  {d.getDate()}
                </button>
              ) : (
                <span key={i} />
              ),
            )}
          </div>
          {errors.date && <p role="alert" className={errCls}>{errors.date}</p>}
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">{date ? `Times on ${date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}` : "Pick a date to see times"}</p>
          <div className="flex flex-wrap gap-2">
            {SLOTS.map((s) => (
              <button key={s} type="button" disabled={!date} aria-pressed={slot === s} onClick={() => { setSlot(s); setErrors((e) => ({ ...e, slot: "" })); }} className={`rounded border px-3 py-2 text-sm disabled:opacity-50 ${slot === s ? "border-accent bg-accent font-semibold text-accent-fg" : "border-border hover:border-accent"}`}>
                {s}
              </button>
            ))}
          </div>
          {errors.slot && <p role="alert" className={errCls}>{errors.slot}</p>}
          <div className="mt-4 space-y-3">
            <div>
              <label htmlFor={`${uid}-n`} className="block text-sm font-medium">Name *</label>
              <input id={`${uid}-n`} className={input} value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-ne` : undefined} autoComplete="name" />
              {errors.name && <p id={`${uid}-ne`} role="alert" className={errCls}>{errors.name}</p>}
            </div>
            <div>
              <label htmlFor={`${uid}-e`} className="block text-sm font-medium">Email *</label>
              <input id={`${uid}-e`} type="email" className={input} value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${uid}-ee` : undefined} autoComplete="email" />
              {errors.email && <p id={`${uid}-ee`} role="alert" className={errCls}>{errors.email}</p>}
            </div>
            <button type="button" onClick={submit} className="rounded bg-accent px-5 py-2.5 font-semibold text-accent-fg hover:opacity-90">
              Confirm booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
