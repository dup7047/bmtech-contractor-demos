"use client";
import { useEffect, useId, useRef, useState } from "react";
import SimulatedBadge from "@/components/shared/SimulatedBadge";

export type Notice = { id: string; title: string; body: string; time: string; unread: boolean };

export default function Notifications({
  items,
  onRead,
  onReadAll,
}: {
  items: Notice[];
  onRead: (id: string) => void;
  onReadAll: () => void;
}) {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState({ email: true, sms: false, inApp: true });
  const root = useRef<HTMLDivElement>(null);
  const unread = items.filter((n) => n.unread).length;
  const label = `Notifications, ${unread} unread`;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onClick = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const toggle = (key: keyof typeof prefs) => setPrefs((p) => ({ ...p, [key]: !p[key] }));

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        data-testid="notifications-bell"
        aria-label={label}
        aria-expanded={open}
        aria-controls={`${uid}-panel`}
        onClick={() => setOpen((o) => !o)}
        className="relative inline-flex h-10 w-10 items-center justify-center border-2 border-border hover:border-accent"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 8a6 6 0 1 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9" />
          <path d="M10 21a2 2 0 0 0 4 0" />
        </svg>
        {unread > 0 && (
          <span data-testid="notif-badge" className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center bg-accent px-1 font-display text-[11px] font-bold text-accent-fg">
            {unread}
          </span>
        )}
      </button>
      {open && (
        <div
          id={`${uid}-panel`}
          data-testid="notifications-panel"
          role="dialog"
          aria-label="Notifications"
          className="absolute right-0 z-50 mt-2 w-[min(24rem,calc(100vw-2rem))] border-4 border-black bg-bg shadow-[6px_6px_0_#fff] max-sm:fixed max-sm:left-4 max-sm:right-4 max-sm:top-16 max-sm:mt-0 max-sm:w-auto"
        >
          <div className="flex items-center justify-between gap-3 border-b-2 border-border px-4 py-3">
            <p className="font-display text-sm uppercase tracking-wider">Notifications</p>
            <button type="button" data-testid="mark-all-read" className="text-xs font-semibold uppercase tracking-wider text-accent underline underline-offset-4 disabled:text-muted disabled:no-underline" disabled={unread === 0} onClick={onReadAll}>
              Mark all as read
            </button>
          </div>
          <ul className="max-h-[50vh] overflow-y-auto">
            {items.map((n) => (
              <li key={n.id} className={`border-b border-border px-4 py-3 ${n.unread ? "bg-surface" : ""}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium">
                      {n.unread && <span className="mr-2 inline-block h-2 w-2 bg-accent align-middle" aria-hidden="true" />}
                      {n.title}
                    </p>
                    <p className="mt-1 text-sm text-muted">{n.body}</p>
                    <p className="mt-1 font-display text-xs uppercase tracking-wider text-accent">{n.time}</p>
                  </div>
                  {n.unread && (
                    <button type="button" className="shrink-0 text-xs font-semibold uppercase tracking-wider underline underline-offset-4" onClick={() => onRead(n.id)}>
                      Mark read
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="border-t-2 border-border px-4 py-3">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <p className="font-display text-xs uppercase tracking-wider">Notification preferences</p>
              <SimulatedBadge />
            </div>
            <fieldset>
              <legend className="sr-only">Notification preferences</legend>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {([
                  ["email", "Email", prefs.email],
                  ["sms", "SMS", prefs.sms],
                  ["inApp", "In-app", prefs.inApp],
                ] as const).map(([key, labelText, on]) => (
                  <label key={key} className="inline-flex items-center gap-2">
                    <input type="checkbox" checked={on} onChange={() => toggle(key)} className="h-4 w-4 accent-[var(--accent)]" />
                    {labelText}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </div>
      )}
    </div>
  );
}
