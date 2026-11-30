import SimulatedBadge from "@/components/shared/SimulatedBadge";
import type { Submission } from "./EstimateFlow";

export default function FollowUps({ submission }: { submission: Submission | null }) {
  const who = submission?.name.split(" ")[0] || "Alex";
  const project = submission?.projectType.toLowerCase() || "kitchen remodel";
  const steps = [
    { t: "T+0", ch: "Email", title: "Confirmation email", body: `Hi ${who}, thanks for your ${project} request. Your project score and next steps are attached.` },
    { t: "T+5 min", ch: "SMS", title: "Text from your estimator", body: `NexBuild: Hi ${who}! This is Jordan, your estimator. Want to book a free site visit this week? Reply YES.` },
    { t: "T+1 day", ch: "Email", title: "Reminder email", body: `Hi ${who}, a quick reminder: pick a site-visit slot and we'll bring material samples for your ${project}.` },
    { t: "T+3 days", ch: "SMS", title: "Friendly follow-up", body: `NexBuild: Still planning your ${project}, ${who}? Reply STOP to opt out or CALL and we'll ring you.` },
  ];
  const active = !!submission;
  return (
    <div className="ai-card p-6 sm:p-8" data-testid="followups">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted" role="status">
          {active ? `Sequence triggered for ${submission!.name}. Messages shown below are simulated.` : "Sample sequence. Submit the estimate form to personalise it."}
        </p>
        <SimulatedBadge label="Simulated email & SMS" />
      </div>
      <ol className="relative space-y-5 border-l border-border pl-6">
        {steps.map((s, i) => (
          <li key={s.t} className={active ? "ai-rise" : ""} style={active ? { animationDelay: `${i * 160}ms` } : undefined} data-testid="followup-item">
            <span aria-hidden="true" className={`absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-bg ${active ? "bg-gradient-to-br from-[#22D3EE] to-[#A78BFA]" : "bg-border"}`} />
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <span className="text-accent">{s.t}</span>
              <span className="rounded-full border border-border px-2 py-0.5 text-muted">{s.ch}</span>
              <span className="text-muted">{active ? "Sent (simulated)" : "Scheduled"}</span>
            </div>
            <h3 className="mt-1 font-display text-base font-semibold">{s.title}</h3>
            <p className={`mt-1 max-w-prose break-words rounded-xl border border-border bg-bg px-4 py-3 text-sm text-muted ${s.ch === "SMS" ? "rounded-bl-sm" : ""}`}>{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
