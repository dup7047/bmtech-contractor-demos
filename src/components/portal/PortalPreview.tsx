import SimulatedBadge from "@/components/shared/SimulatedBadge";

/** Static mock of the dashboard, used on the marketing page. */
export default function PortalPreview() {
  const phases = [
    { n: "Structural steel", p: 78 },
    { n: "Concrete decks", p: 55 },
    { n: "Envelope", p: 20 },
  ];
  return (
    <div className="card relative overflow-hidden" role="img" aria-label="Preview of the client dashboard showing 62 percent overall progress and phase bars">
      <div className="hazard hazard-bar" />
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Project</p>
            <p className="font-display text-lg font-semibold">Hudson Yards, Tower B</p>
          </div>
          <SimulatedBadge label="Sample data" />
        </div>
        <p className="mt-5 font-display text-6xl font-bold text-accent">62%</p>
        <p className="text-sm text-muted">Overall complete · on schedule</p>
        <ul className="mt-5 space-y-3" aria-hidden="true">
          {phases.map((ph) => (
            <li key={ph.n}>
              <div className="flex justify-between text-xs uppercase tracking-wider">
                <span>{ph.n}</span>
                <span>{ph.p}%</span>
              </div>
              <div className="mt-1 h-3 bg-bg">
                <div className="h-full bg-accent" style={{ width: `${ph.p}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2" aria-hidden="true">
          <span className="chip chip-yellow">2 change orders</span>
          <span className="chip chip-outline">4 new photos</span>
          <span className="chip chip-red">1 overdue</span>
        </div>
      </div>
    </div>
  );
}
