export type Intent = "emergency" | "booking" | "estimate" | "hours" | "area" | "human" | "thanks" | "greeting" | "fallback";
export type Reply = { intent: Intent; text: string; chips: string[] };

const RULES: { intent: Intent; re: RegExp }[] = [
  { intent: "emergency", re: /\b(emergency|urgent|flood\w*|burst|leak\w*|fire|smoke|gas|sparks?|collaps\w*|water damage|no power)\b/ },
  { intent: "booking", re: /\b(book\w*|appointment|schedul\w*|site visit|visit|consult\w*|reserve)\b/ },
  { intent: "estimate", re: /\b(estimate|quote|cost|price|pricing|how much|budget|ballpark)\b/ },
  { intent: "hours", re: /\b(hours?|open|close[sd]?|opening|when are you|weekend|sunday|saturday)\b/ },
  { intent: "area", re: /\b(area|serve|service area|location|where|city|cities|near)\b/ },
  { intent: "human", re: /\b(human|person|agent|representative|someone|call me|phone)\b/ },
  { intent: "thanks", re: /\b(thanks?|thank you|cheers|great|perfect)\b/ },
  { intent: "greeting", re: /\b(hi|hello|hey|good (morning|afternoon|evening))\b/ },
];

const REPLIES: Record<Intent, Omit<Reply, "intent">> = {
  emergency: {
    text: "That sounds urgent. If anyone is in danger, call 911 first. I'm flagging this as an emergency and paging the on-call crew lead, who typically calls back within 15 minutes. Shut off water or power at the main if it's safe to do so.",
    chips: ["Book a site visit", "Talk to a human"],
  },
  booking: {
    text: "Happy to book a free site visit. We have openings Monday to Friday, 9:00 AM to 4:30 PM. Pick a slot in the Automated booking section below and you'll get an instant confirmation.",
    chips: ["Get an estimate", "What are your hours?"],
  },
  estimate: {
    text: "Most projects get a first estimate range in about two minutes. Tell me the project type, scope, budget and timeline in the Intelligent estimate form below, and I'll score it and queue a callback from an estimator.",
    chips: ["Book a site visit", "Is this an emergency?"],
  },
  hours: {
    text: "Our office is open Monday to Friday, 7:00 AM to 6:00 PM, and Saturday 8:00 AM to 2:00 PM. I'm here 24/7, and emergency calls are answered by an on-call lead around the clock.",
    chips: ["Book a site visit", "Where do you work?"],
  },
  area: {
    text: "NexBuild serves the greater Oakridge metro area and a 40-mile radius around it, covering residential and light-commercial projects. Share your zip code and I'll confirm coverage.",
    chips: ["Get an estimate", "Talk to a human"],
  },
  human: {
    text: "No problem. I've noted a callback request for the front desk. A person will phone you during office hours. This is a demo, so no real call is placed.",
    chips: ["What are your hours?", "Book a site visit"],
  },
  thanks: { text: "You're welcome! Anything else I can help with?", chips: ["Get an estimate", "Book a site visit"] },
  greeting: {
    text: "Hi! I'm the NexBuild receptionist. I can help with estimates, booking a site visit, hours or an emergency. What do you need?",
    chips: ["Get an estimate", "Book a site visit", "What are your hours?", "I have an emergency"],
  },
  fallback: {
    text: "I'm a simple scripted assistant, so I didn't quite catch that. I can help with estimates, booking, hours, service area or emergencies. Try one of these:",
    chips: ["Get an estimate", "Book a site visit", "What are your hours?", "I have an emergency"],
  },
};

export function detectIntent(input: string): Intent {
  const text = input.toLowerCase();
  for (const r of RULES) if (r.re.test(text)) return r.intent;
  return "fallback";
}

export function respond(input: string): Reply {
  const intent = detectIntent(input);
  return { intent, ...REPLIES[intent] };
}

export const GREETING: Reply = { intent: "greeting", ...REPLIES.greeting };
