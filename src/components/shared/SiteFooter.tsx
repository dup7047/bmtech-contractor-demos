import Link from "next/link";
import type { NavLink } from "./SiteHeader";

export default function SiteFooter({
  brand,
  links = [],
  note,
  className = "",
}: {
  brand: React.ReactNode;
  links?: NavLink[];
  note?: React.ReactNode;
  className?: string;
}) {
  return (
    <footer className={`border-t border-border bg-surface text-fg ${className}`}>
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold">{brand}</p>
          <p className="mt-1 text-sm text-muted">Fictional demo site. All names, licences and data are sample content.</p>
          {note && <div className="mt-1 text-sm text-muted">{note}</div>}
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {links.map((l) => (
            <Link key={l.href + l.label} href={l.href} className="hover:text-accent">
              {l.label}
            </Link>
          ))}
          <Link href="/" className="hover:text-accent">
            Showcase
          </Link>
        </nav>
      </div>
    </footer>
  );
}
