export default function Brand() {
  return (
    <span className="inline-flex items-center gap-2 uppercase tracking-wide">
      <span aria-hidden="true" className="hazard inline-block h-6 w-6 border-2 border-accent" />
      <span className="text-lg font-bold leading-none">
        Forge <span className="text-accent">&amp;</span> Steel
      </span>
    </span>
  );
}
