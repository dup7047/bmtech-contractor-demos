"use client";
import { useId, useState } from "react";
import { SimulatedBadge } from "@/components/shared";
import { ADDONS, ROOMS, TIERS, estimate, money, type RoomType, type Tier } from "./estimate";

export default function Estimator() {
  const uid = useId();
  const [room, setRoom] = useState<RoomType>("kitchen");
  const [sqft, setSqft] = useState(200);
  const [tier, setTier] = useState<Tier>("bespoke");
  const [addons, setAddons] = useState<string[]>([]);
  const est = estimate(room, sqft, tier, addons);
  const field = "mt-2 w-full border-0 border-b border-border bg-transparent px-0 py-2 text-fg focus:border-accent focus:outline-none focus:ring-0";
  const label = "block text-xs font-medium uppercase tracking-[0.25em] text-muted";

  return (
    <div data-testid="estimator" className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
      <form onSubmit={(e) => e.preventDefault()} className="space-y-8" aria-label="Renovation cost estimator">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <label htmlFor={`${uid}-room`} className={label}>Room type</label>
            <select id={`${uid}-room`} className={field} value={room} onChange={(e) => { const r = e.target.value as RoomType; setRoom(r); setSqft((s) => Math.min(ROOMS[r].max, Math.max(ROOMS[r].min, s))); }}>
              {Object.entries(ROOMS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor={`${uid}-sqft`} className={label}>Area: {sqft.toLocaleString("en-US")} sq ft</label>
            <input id={`${uid}-sqft`} type="range" min={ROOMS[room].min} max={ROOMS[room].max} step={5} value={sqft} onChange={(e) => setSqft(Number(e.target.value))} className="mt-4 w-full accent-[var(--accent)]" />
          </div>
        </div>
        <fieldset>
          <legend className={label}>Finish tier</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {(Object.keys(TIERS) as Tier[]).map((k) => (
              <label key={k} className={`cursor-pointer border p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${tier === k ? "border-accent bg-surface" : "border-border hover:border-accent"}`}>
                <input type="radio" name={`${uid}-tier`} value={k} checked={tier === k} onChange={() => setTier(k)} className="sr-only" />
                <span className="block font-display text-xl">{TIERS[k].label}</span>
                <span className="mt-1 block text-sm text-muted">{TIERS[k].blurb}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className={label}>Add-ons</legend>
          <div className="mt-3 space-y-3">
            {Object.entries(ADDONS).map(([k, a]) => (
              <label key={k} className="flex cursor-pointer items-center justify-between gap-4 border-b border-border pb-3">
                <span className="flex items-center gap-3">
                  <input type="checkbox" checked={addons.includes(k)} onChange={(e) => setAddons((cur) => (e.target.checked ? [...cur, k] : cur.filter((x) => x !== k)))} className="h-4 w-4 accent-[var(--accent)]" />
                  <span>{a.label}</span>
                </span>
                <span className="text-sm text-muted">+{money(a.cost)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </form>
      <aside aria-label="Estimated range" className="self-start bg-fg p-8 text-bg sm:p-10">
        <div className="mb-6 flex items-center justify-between gap-3">
          <p className="text-xs uppercase tracking-[0.25em] text-[color:var(--champagne)]">Indicative range</p>
          <SimulatedBadge label="Simulated estimate" />
        </div>
        <p data-testid="estimate-range" aria-live="polite" className="font-display text-4xl leading-tight sm:text-5xl">
          {money(est.low)}<span className="mx-2 text-[color:var(--champagne)]">–</span><span className="whitespace-nowrap">{money(est.high)}</span>
        </p>
        <div className="my-6 h-px bg-[color:var(--champagne)]/60" />
        <p className="text-sm leading-relaxed text-bg/80">
          {ROOMS[room].label}, {sqft.toLocaleString("en-US")} sq ft, {TIERS[tier].label} finishes{addons.length ? `, ${addons.length} add-on${addons.length > 1 ? "s" : ""}` : ""}. Fictional figures for demonstration only; a real quote follows a site visit.
        </p>
        <a href="#inquiry" className="mt-6 inline-block border border-bg px-6 py-3 text-xs uppercase tracking-[0.25em] transition-colors hover:bg-bg hover:text-fg">Request a detailed proposal</a>
      </aside>
    </div>
  );
}
