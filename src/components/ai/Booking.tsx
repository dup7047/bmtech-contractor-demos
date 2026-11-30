"use client";
import { useId, useState } from "react";
import SimulatedBadge from "@/components/shared/SimulatedBadge";
import data from "@/data/ai.json";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Booking() {
  const uid = useId();
  const [day, setDay] = useState(2);
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const d = data.slots[day];

  if (done && slot) {
    return (
      <div role="status" data-testid="booking-confirmation" className="ai-card ai-rise p-6 sm:p-8">
        <div className="flex items-center gap-2"><h3 className="font-display text-xl font-semibold">Site visit confirmed</h3><SimulatedBadge label="Simulated booking" /></div>
        <p className="mt-3">{name}, you&apos;re booked for <strong>{d.day} at {slot}</strong>. A crew lead will meet you on site, and a confirmation would be sent to {email}.</p>
        <p className="mt-2 text-sm text-muted">Calendar invites for you and the crew lead were queued (simulated).</p>
        <button type="button" className="ai-btn-ghost mt-5" onClick={() => { setDone(false); setSlot(null); }}>Book another time</button>
      </div>
    );
  }
  return (
    <form
      noValidate
      className="ai-card min-w-0 p-6 sm:p-8"
      aria-label="Book a site visit"
      onSubmit={(e) => {
        e.preventDefault();
        if (!slot) return setError("Pick a time slot first.");
        if (!name.trim()) return setError("Please enter your name.");
        if (!EMAIL.test(email)) return setError("Please enter a valid email address.");
        setError(""); setDone(true);
      }}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-xl font-semibold">Free site visit</h3>
        <SimulatedBadge label="Simulated booking" />
      </div>
      <fieldset className="min-w-0">
        <legend className="mb-2 text-sm font-medium">Choose a day</legend>
        <div className="relative flex gap-2 overflow-x-auto pb-2">
          {data.slots.map((s, i) => (
            <button key={s.day} type="button" aria-pressed={day === i} onClick={() => { setDay(i); setSlot(null); }} className={`shrink-0 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${day === i ? "border-accent bg-accent/10 text-accent" : "border-border bg-bg hover:border-accent/60"}`}>
              {s.day}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-5 min-w-0">
        <legend className="mb-2 text-sm font-medium">Available times on {d.day}</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {d.times.map((t) => {
            const taken = d.taken.includes(t);
            return (
              <button key={t} type="button" disabled={taken} aria-pressed={slot === t} onClick={() => setSlot(t)} className={`rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${taken ? "cursor-not-allowed border-border text-muted line-through opacity-60" : slot === t ? "border-transparent bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-accent-fg" : "border-border bg-bg hover:border-accent"}`}>
                {t}<span className="sr-only">{taken ? " (unavailable)" : ""}</span>
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-n`} className="block text-sm font-medium">Full name</label>
          <input id={`${uid}-n`} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm focus:border-accent focus:outline-none" />
        </div>
        <div>
          <label htmlFor={`${uid}-e`} className="block text-sm font-medium">Email</label>
          <input id={`${uid}-e`} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm focus:border-accent focus:outline-none" />
        </div>
      </div>
      <p role="alert" className="mt-4 min-h-5 text-sm text-[#FCA5A5]">{error}</p>
      <button type="submit" className="ai-btn mt-2">Confirm booking</button>
    </form>
  );
}
