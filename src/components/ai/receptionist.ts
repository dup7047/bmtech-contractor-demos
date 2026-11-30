import data from "../../data/ai.json";

export type Intent = "emergency" | "booking" | "estimate" | "hours" | "area" | "human" | "thanks" | "greeting" | "fallback";
export type Lang = "en" | "es" | "zh";
export type Reply = { intent: Intent; text: string; chips: string[] };

const RULES: { intent: Intent; re: RegExp }[] = [
  { intent: "emergency", re: /emergencia|紧急|i have an emergency|is this an emergency|tengo una emergencia|我有紧急情况|\b(emergency|urgent|flood\w*|burst|leak\w*|fire|smoke|gas|sparks?|collaps\w*|water damage|no power)\b/ },
  { intent: "booking", re: /cita|预约|reservar una visita|book a site visit|预约现场勘查|\b(book\w*|appointment|schedul\w*|site visit|visit|consult\w*|reserve)\b/ },
  { intent: "estimate", re: /presupuesto|报价|pedir presupuesto|get an estimate|获取报价|\b(estimate|quote|cost|price|pricing|how much|budget|ballpark)\b/ },
  { intent: "hours", re: /horario|营业时间|cuál es el horario|cual es el horario|what are your hours|营业时间是|\b(hours?|open|close[sd]?|opening|when are you|weekend|sunday|saturday)\b/ },
  { intent: "area", re: /dónde trabajan|donde trabajan|服务范围|where do you work|服务范围是|\b(area|serve|service area|location|where|city|cities|near)\b/ },
  { intent: "human", re: /hablar con una persona|转人工|talk to a human|\b(human|person|agent|representative|someone|call me|phone)\b/ },
  { intent: "thanks", re: /gracias|谢谢|\b(thanks?|thank you|cheers|great|perfect)\b/ },
  { intent: "greeting", re: /hola|你好|\b(hi|hello|hey|good (morning|afternoon|evening))\b/ },
];

function pack(lang: Lang, intent: Intent): Omit<Reply, "intent"> {
  const replies = data.i18n[lang].chat.replies;
  const r = replies[intent];
  return { text: r.text, chips: [...r.chips] };
}

export function detectIntent(input: string): Intent {
  const text = input.toLowerCase();
  for (const r of RULES) if (r.re.test(text)) return r.intent;
  return "fallback";
}

export function respond(input: string, lang: Lang = "en"): Reply {
  const intent = detectIntent(input);
  return { intent, ...pack(lang, intent) };
}

export function greeting(lang: Lang = "en"): Reply {
  return { intent: "greeting", ...pack(lang, "greeting") };
}
