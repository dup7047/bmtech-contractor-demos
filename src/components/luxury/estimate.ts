export type RoomType = "kitchen" | "bath" | "living" | "whole";
export type Tier = "classic" | "bespoke" | "signature";

export const ROOMS: Record<RoomType, { label: string; perSqFt: number; min: number; max: number }> = {
  kitchen: { label: "Kitchen", perSqFt: 420, min: 80, max: 600 },
  bath: { label: "Bathroom", perSqFt: 520, min: 35, max: 300 },
  living: { label: "Living space", perSqFt: 280, min: 120, max: 1200 },
  whole: { label: "Whole-floor", perSqFt: 340, min: 600, max: 4000 },
};

export const TIERS: Record<Tier, { label: string; multiplier: number; blurb: string }> = {
  classic: { label: "Classic", multiplier: 1, blurb: "Quality materials, refined detailing" },
  bespoke: { label: "Bespoke", multiplier: 1.45, blurb: "Custom joinery, natural stone" },
  signature: { label: "Signature", multiplier: 2.1, blurb: "Artisan finishes, architect-led design" },
};

export const ADDONS: Record<string, { label: string; cost: number }> = {
  lighting: { label: "Architectural lighting design", cost: 9500 },
  heating: { label: "Radiant floor heating", cost: 7500 },
  smart: { label: "Smart-home integration", cost: 12000 },
  joinery: { label: "Custom built-in joinery", cost: 18000 },
};

export type Estimate = { low: number; high: number; mid: number };

/** Pure estimate: sq ft x room rate x tier + add-ons, shown as a -10% / +15% range. */
export function estimate(room: RoomType, sqft: number, tier: Tier, addons: string[]): Estimate {
  const r = ROOMS[room];
  const area = Number.isFinite(sqft) ? Math.max(0, sqft) : 0;
  const extras = addons.reduce((s, k) => s + (ADDONS[k]?.cost ?? 0), 0);
  const mid = area * r.perSqFt * TIERS[tier].multiplier + extras;
  const round = (n: number) => Math.round(n / 500) * 500;
  return { low: round(mid * 0.9), high: round(mid * 1.15), mid: round(mid) };
}

export const money = (n: number) => "$" + n.toLocaleString("en-US");
