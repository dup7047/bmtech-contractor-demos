"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { useEffect, useState } from "react";
import Brand from "./Brand";

type L = { label: string; href: string };

/** App-style header that honours the shared header test contract. */
export default function DashboardHeader({ project, links, onLogout, tools }: { project: string; links: L[]; onLogout: () => void; tools?: ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  const cls = "font-display text-sm uppercase tracking-wider hover:text-accent py-2";

  return (
    <header data-testid="site-header" className="border-b-4 border-accent bg-bg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <Link href="/portal" aria-label="Forge & Steel home" className="shrink-0"><Brand /></Link>
          <span aria-hidden="true" className="hidden h-8 w-px bg-border lg:block" />
          <p className="hidden min-w-0 truncate font-display text-sm uppercase tracking-wider text-muted lg:block">
            Project: <span className="text-fg">{project}</span>
          </p>
        </div>
        <div className="flex items-center gap-3 sm:gap-4">
          {tools}
          <nav aria-label="Primary" data-testid="desktop-nav" className="hidden items-center gap-6 md:flex">
            {links.map((l) => (
              <Link key={l.label} href={l.href} className={cls}>{l.label}</Link>
            ))}
            <button type="button" onClick={onLogout} className="btn btn-ghost btn-sm">Log out</button>
          </nav>
          <button
            type="button"
            data-testid="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center border-2 border-border md:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M3 5h14M3 10h14M3 15h14" />}
            </svg>
          </button>
        </div>
      </div>
      <div id="mobile-menu" data-testid="mobile-menu" hidden={!open} className="border-t-2 border-border md:hidden">
        <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
          {links.map((l) => (
            <Link key={l.label} href={l.href} onClick={() => setOpen(false)} className={`${cls} py-3`}>{l.label}</Link>
          ))}
          <button type="button" onClick={onLogout} className="btn btn-ghost btn-sm mt-2 self-start">Log out</button>
        </nav>
      </div>
      <p className="border-t-2 border-border px-4 py-2 font-display text-xs uppercase tracking-wider text-muted lg:hidden">
        Project: <span className="text-fg">{project}</span>
      </p>
    </header>
  );
}
