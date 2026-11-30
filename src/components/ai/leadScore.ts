export type LeadInput = {
  projectType: string;
  scope: string;
  budget: string;
  timeline: string;
  photos: number;
  details?: string;
};
export type LeadTier = "Hot" | "Warm" | "Cold";
export type LeadResult = { score: number; tier: LeadTier; reasons: string[] };

const BUDGET: Record<string, [number, string]> = {
  under10: [8, "Budget under $10k limits the scope we can take on"],
  "10to30": [20, "Healthy $10k–$30k budget"],
  "30to75": [30, "Strong $30k–$75k budget"],
  "75plus": [35, "Premium $75k+ budget, a high-value project"],
};
const TIMELINE: Record<string, [number, string]> = {
  asap: [30, "Wants to start within 2 weeks, high urgency"],
  "1to3": [22, "Planning to start in 1–3 months"],
  "3to6": [12, "Start is 3–6 months out"],
  research: [4, "Still researching, no start date"],
};
const SCOPE: Record<string, [number, string]> = {
  small: [8, "Small scope, a quick job"],
  medium: [14, "Medium scope, a solid project"],
  large: [20, "Large scope, multi-week job"],
};
const TYPE_BONUS: Record<string, number> = {
  "Addition / ADU": 8,
  "Commercial fit-out": 8,
  "Kitchen remodel": 6,
  "Bathroom remodel": 5,
  "Smart-home retrofit": 5,
  "Roofing & exterior": 4,
};

/** Pure, deterministic lead scoring (0–100). */
export function scoreLead(input: LeadInput): LeadResult {
  const reasons: string[] = [];
  let score = 0;
  const add = (entry: [number, string] | undefined) => {
    if (!entry) return;
    score += entry[0];
    reasons.push(`+${entry[0]}: ${entry[1]}`);
  };
  add(BUDGET[input.budget]);
  add(TIMELINE[input.timeline]);
  add(SCOPE[input.scope]);
  const bonus = TYPE_BONUS[input.projectType] ?? 0;
  if (bonus) {
    score += bonus;
    reasons.push(`+${bonus}: ${input.projectType} is a core NexBuild service`);
  }
  const photoPts = Math.min(Math.max(input.photos, 0), 3) * 2;
  if (photoPts) {
    score += photoPts;
    reasons.push(`+${photoPts}: ${input.photos} photo${input.photos === 1 ? "" : "s"} attached, so the scope is easier to price`);
  } else {
    reasons.push("+0: No photos attached; adding some improves accuracy");
  }
  if ((input.details ?? "").trim().length >= 40) {
    score += 3;
    reasons.push("+3: Detailed project description");
  }
  score = Math.max(0, Math.min(100, Math.round(score)));
  const tier: LeadTier = score >= 70 ? "Hot" : score >= 45 ? "Warm" : "Cold";
  return { score, tier, reasons };
}
