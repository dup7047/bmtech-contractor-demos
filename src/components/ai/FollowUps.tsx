import SimulatedBadge from "@/components/shared/SimulatedBadge";
import data from "@/data/ai.json";
import type { Submission } from "./EstimateFlow";
import type { Lang } from "./receptionist";

export default function FollowUps({ submission, lang = "en" }: { submission: Submission | null; lang?: Lang }) {
  const t = data.i18n[lang].followupCopy;
  const who = submission?.name.split(" ")[0] || "Alex";
  const typeIdx = submission ? data.projectTypes.indexOf(submission.projectType) : -1;
  const project = (typeIdx >= 0 ? data.i18n[lang].estimateForm.projectTypes[typeIdx] : submission?.projectType || data.i18n[lang].estimateForm.projectTypes[0]).toLowerCase();
  const steps = t.items.map((s) => ({
    ...s,
    body: s.body.replace(/\{who\}/g, who).replace(/\{project\}/g, project),
  }));
  const active = !!submission;
  const status = active ? t.active.replace("{name}", submission!.name) : t.sample;
  return (
    <div className="ai-card p-6 sm:p-8" data-testid="followups">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted" role="status">{status}</p>
        <SimulatedBadge label="Simulated email & SMS" />
      </div>
      <ol className="relative space-y-5 border-l border-border pl-6">
        {steps.map((s, i) => (
          <li key={s.t} className={active ? "ai-rise" : ""} style={active ? { animationDelay: `${i * 160}ms` } : undefined} data-testid="followup-item">
            <span aria-hidden="true" className={`absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-bg ${active ? "bg-gradient-to-br from-[#22D3EE] to-[#A78BFA]" : "bg-border"}`} />
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <span className="text-accent">{s.t}</span>
              <span className="rounded-full border border-border px-2 py-0.5 text-muted">{s.ch}</span>
              <span className="text-muted">{active ? t.sent : t.scheduled}</span>
            </div>
            <h3 className="mt-1 font-display text-base font-semibold">{s.title}</h3>
            <p className={`mt-1 max-w-prose break-words rounded-xl border border-border bg-bg px-4 py-3 text-sm text-muted ${s.ch === "SMS" || s.ch === "短信" ? "rounded-bl-sm" : ""}`}>{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
