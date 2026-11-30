"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export type NavLink = { label: string; href: string };

type Props = {
  brand: React.ReactNode;
  links: NavLink[];
  cta?: NavLink;
  /** extra classes for the header element (theme styling) */
  className?: string;
  /** extra classes for nav links */
  linkClassName?: string;
  /** extra classes for the CTA */
  ctaClassName?: string;
};

export default function SiteHeader({ brand, links, cta, className = "", linkClassName = "", ctaClassName = "" }: Props) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const link = `rounded px-1 py-2 text-sm font-medium hover:text-accent ${linkClassName}`;
  const ctaCls = `inline-flex items-center justify-center rounded bg-accent px-4 py-2 text-sm font-semibold text-accent-fg hover:opacity-90 ${ctaClassName}`;

  return (
    <header data-testid="site-header" className={`sticky top-0 z-40 border-b border-border bg-bg text-fg ${className}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href={links[0]?.href.split("#")[0] || "/"} className="font-display text-lg font-semibold">
          {brand}
        </Link>
        <nav aria-label="Primary" data-testid="desktop-nav" className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link key={l.href + l.label} href={l.href} className={link}>
              {l.label}
            </Link>
          ))}
          {cta && (
            <Link href={cta.href} className={ctaCls}>
              {cta.label}
            </Link>
          )}
        </nav>
        <button
          type="button"
          data-testid="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="inline-flex h-10 w-10 items-center justify-center rounded border border-border md:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M3 5h14M3 10h14M3 15h14" />}
          </svg>
        </button>
      </div>
      <div id="mobile-menu" data-testid="mobile-menu" hidden={!open} className="border-t border-border bg-bg md:hidden">
        <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6">
          {links.map((l) => (
            <Link key={l.href + l.label} href={l.href} onClick={() => setOpen(false)} className={`${link} py-3`}>
              {l.label}
            </Link>
          ))}
          {cta && (
            <Link href={cta.href} onClick={() => setOpen(false)} className={`${ctaCls} mt-2`}>
              {cta.label}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
