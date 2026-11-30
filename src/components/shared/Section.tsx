export default function Section({
  id,
  children,
  className = "",
  innerClassName = "",
  "aria-labelledby": labelledBy,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  "aria-labelledby"?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`scroll-mt-20 py-16 sm:py-20 ${className}`}>
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 ${innerClassName}`}>{children}</div>
    </section>
  );
}
