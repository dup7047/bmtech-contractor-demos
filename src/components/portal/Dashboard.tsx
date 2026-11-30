"use client";
import { asset } from "@/lib/asset";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import SimulatedBadge from "@/components/shared/SimulatedBadge";
import data from "@/data/portal.json";
import DashboardHeader from "./DashboardHeader";
import Notifications, { type Notice } from "./Notifications";

const KEY = "fs-demo-auth";
const money = (n: number) => "$" + n.toLocaleString("en-US");
const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "calendar", label: "Calendar" },
  { id: "photos", label: "Daily photos" },
  { id: "documents", label: "Documents" },
  { id: "change-orders", label: "Change orders" },
  { id: "invoices", label: "Invoices & payments" },
];
const MONTH_OFFSET = 2; // Dec 1, 2026 is a Tuesday (Sunday-first grid)
const DAYS = 31;
const subscribe = () => () => {};

type CO = (typeof data.changeOrders)[number] & { status: string };
type Inv = (typeof data.invoices)[number] & { status: string };

function Panel({ id, title, badge, children }: { id: string; title: string; badge?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-16 py-8">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <span aria-hidden="true" className="hazard inline-block h-6 w-3" />
        <h2 id={`${id}-h`} className="font-display text-2xl font-bold sm:text-3xl">{title}</h2>
        {badge && <SimulatedBadge />}
      </div>
      {children}
    </section>
  );
}

const statusChip = (s: string) =>
  s === "Paid" || s === "Approved" ? "chip-white" : s === "Overdue" || s === "Declined" ? "chip-red" : "chip-yellow";

export default function Dashboard() {
  const router = useRouter();
  const authed = useSyncExternalStore(subscribe, () => sessionStorage.getItem(KEY) === "1", () => false);
  const [orders, setOrders] = useState<CO[]>(data.changeOrders);
  const [invoices, setInvoices] = useState<Inv[]>(data.invoices);
  const [photo, setPhoto] = useState(data.photos.length - 1);
  const [downloaded, setDownloaded] = useState<string[]>([]);
  const [toast, setToast] = useState("");
  const [notes, setNotes] = useState<Notice[]>(data.notifications);
  const [docs, setDocs] = useState(data.documents.map((d) => ({ ...d, sharedByYou: false })));
  const idRef = useRef(100);

  useEffect(() => {
    if (sessionStorage.getItem(KEY) !== "1") router.replace("/portal/login");
  }, [router]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 4500);
    return () => clearTimeout(t);
  }, [toast]);

  const logout = useCallback(() => {
    sessionStorage.removeItem(KEY);
    router.push("/portal/login");
  }, [router]);

  if (!authed) {
    return <p role="status" className="p-10 text-center font-display text-xl tracking-wider text-muted">Checking access…</p>;
  }

  const pushNote = (title: string, body: string) => {
    const id = `n-${idRef.current++}`;
    setNotes((ns) => [{ id, title, body, time: "Just now", unread: true }, ...ns]);
  };
  const decide = (id: string, status: "Approved" | "Declined") => {
    setOrders((os) => os.map((o) => (o.id === id ? { ...o, status } : o)));
    setToast(`Change order ${id} ${status.toLowerCase()}.`);
    pushNote(`Change order ${id} ${status.toLowerCase()}`, `You ${status.toLowerCase()} ${id}. The project team has been notified (simulated).`);
  };
  const pay = (id: string) => {
    setInvoices((is) => is.map((i) => (i.id === id ? { ...i, status: "Paid" } : i)));
    setToast(`Invoice ${id} paid (simulated, no payment taken).`);
    pushNote(`Invoice ${id} paid`, `Payment for ${id} was recorded. No real payment was taken.`);
  };
  const shareFile = (files: FileList | null) => {
    const f = files?.[0];
    if (!f) return;
    const ext = (f.name.split(".").pop() || "FILE").toUpperCase();
    const size = f.size < 1024 * 1024 ? `${Math.max(1, Math.round(f.size / 1024))} KB` : `${(f.size / (1024 * 1024)).toFixed(1)} MB`;
    setDocs((ds) => [{ name: f.name, type: ext, size, date: "just now", sharedByYou: true }, ...ds]);
    setToast(`“${f.name}” added to documents (simulated, nothing was uploaded).`);
  };
  const shareLink = (name: string) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    setToast(`Share link copied: https://portal.forgesteel.test/d/${slug} (simulated, nothing was copied).`);
  };
  const paidTotal = invoices.filter((i) => i.status === "Paid").reduce((a, i) => a + i.amount, 0);
  const outstanding = invoices.filter((i) => i.status !== "Paid").reduce((a, i) => a + i.amount, 0);
  const overdueCount = invoices.filter((i) => i.status === "Overdue").length;
  const approvedExtra = orders.filter((o) => o.status === "Approved").reduce((a, o) => a + o.amount, 0);
  const pending = orders.filter((o) => o.status === "Pending").length;
  const events: Record<number, string> = {};
  data.milestones.forEach((m) => {
    if (m.date.startsWith("2026-12")) events[Number(m.date.slice(8))] = m.title;
  });
  const p = data.project;

  return (
    <>
      <DashboardHeader
        project={p.name}
        links={[{ label: "Project site", href: "/portal" }, { label: "Overview", href: "#overview" }, { label: "Invoices", href: "#invoices" }]}
        onLogout={logout}
        tools={
          <Notifications
            items={notes}
            onRead={(id) => setNotes((ns) => ns.map((n) => (n.id === id ? { ...n, unread: false } : n)))}
            onReadAll={() => setNotes((ns) => ns.map((n) => ({ ...n, unread: false })))}
          />
        }
      />
      <nav aria-label="Dashboard sections" data-testid="section-nav" className="sticky top-0 z-30 border-b-2 border-border bg-surface">
        <ul className="scrollbar-thin relative mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6">
          {SECTIONS.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="block border-b-4 border-transparent px-3 py-3 font-display text-sm uppercase tracking-wider hover:border-accent hover:text-accent">{s.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="pt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Client dashboard</p>
          <h1 className="mt-1 break-words font-display text-3xl font-bold sm:text-5xl">{p.name}</h1>
          <p className="mt-1 text-muted">{p.address} · {p.super}</p>
        </div>

        <Panel id="overview" title="Overview">
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="card p-6">
              <p className="text-sm uppercase tracking-wider text-muted">Overall progress</p>
              <p className="font-display text-7xl font-bold text-accent">{p.overall}%</p>
              <div role="progressbar" aria-label="Overall progress" aria-valuenow={p.overall} aria-valuemin={0} aria-valuemax={100} className="mt-3 h-4 bg-bg">
                <div className="h-full bg-accent" style={{ width: `${p.overall}%` }} />
              </div>
              <p className="mt-4 text-sm text-muted">Target completion <span className="text-fg">{p.completion}</span></p>
              <dl className="mt-4 grid grid-cols-2 gap-3 border-t-2 border-border pt-4 text-sm">
                <div><dt className="text-muted">Pending approvals</dt><dd className="font-display text-2xl">{pending}</dd></div>
                <div><dt className="text-muted">Overdue invoices</dt><dd className="font-display text-2xl">{overdueCount}</dd></div>
              </dl>
            </div>
            <div className="card p-6 lg:col-span-2">
              <h3 className="font-display text-lg font-semibold">Progress by phase</h3>
              <ul className="mt-4 space-y-4">
                {p.phases.map((ph) => (
                  <li key={ph.name}>
                    <div className="flex justify-between gap-3 text-sm"><span>{ph.name}</span><span className="font-display">{ph.pct}%</span></div>
                    <div role="progressbar" aria-label={`${ph.name} progress`} aria-valuenow={ph.pct} aria-valuemin={0} aria-valuemax={100} className="mt-1 h-3 bg-bg">
                      <div className="h-full bg-accent transition-[width] duration-700" style={{ width: `${ph.pct}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Panel>

        <Panel id="calendar" title="Construction calendar">
          <div className="grid gap-5 lg:grid-cols-5">
            <div className="card p-4 sm:p-6 lg:col-span-3">
              <h3 className="font-display text-lg font-semibold">December 2026</h3>
              <div role="grid" aria-label="December 2026 milestones" className="mt-3 grid grid-cols-7 gap-1 text-center text-xs sm:text-sm">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                  <div key={i} role="columnheader" className="py-1 font-display text-muted">{d}</div>
                ))}
                {Array.from({ length: MONTH_OFFSET }, (_, i) => <div key={`o${i}`} role="gridcell" />)}
                {Array.from({ length: DAYS }, (_, i) => i + 1).map((d) => {
                  const ev = events[d];
                  return (
                    <div key={d} role="gridcell" aria-label={ev ? `December ${d}: ${ev}` : `December ${d}`} title={ev}
                      className={`flex aspect-square items-center justify-center border-2 ${ev ? "border-accent bg-accent font-bold text-accent-fg" : "border-border bg-bg"}`}>
                      {d}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="card p-6 lg:col-span-2">
              <h3 className="font-display text-lg font-semibold">Upcoming milestones</h3>
              <ol className="mt-4 space-y-4">
                {data.milestones.map((m) => (
                  <li key={m.date} className="border-l-4 border-accent pl-4">
                    <p className="font-display text-sm tracking-wider text-accent">
                      <time dateTime={m.date}>{new Date(m.date + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}</time>
                    </p>
                    <p>{m.title}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Panel>

        <Panel id="photos" title="Daily site photos">
          <div className="grid gap-5 lg:grid-cols-3">
            <figure className="card overflow-hidden lg:col-span-2">
              <div className="relative aspect-[16/10] bg-bg">
                <Image src={asset(data.photos[photo].src)} alt={data.photos[photo].alt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="flex flex-wrap justify-between gap-2 p-4 text-sm">
                <span>{data.photos[photo].caption}</span>
                <span className="font-display tracking-wider text-accent">{data.photos[photo].date}</span>
              </figcaption>
            </figure>
            <div role="group" aria-label="Choose photo date" className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              {data.photos.map((ph, i) => (
                <button key={ph.date} type="button" aria-pressed={i === photo} onClick={() => setPhoto(i)}
                  className={`flex items-center gap-3 border-4 p-2 text-left transition-colors ${i === photo ? "border-accent bg-surface" : "border-border hover:border-fg"}`}>
                  <span className="relative block h-14 w-16 shrink-0 overflow-hidden bg-bg">
                    <Image src={asset(ph.src)} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                  <span className="min-w-0 font-display text-sm tracking-wider">{ph.date}</span>
                </button>
              ))}
            </div>
          </div>
        </Panel>

        <Panel id="documents" title="Documents" badge>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <label className="btn btn-ghost btn-sm cursor-pointer">
              Share a document
              <input data-testid="share-document" type="file" className="sr-only" onChange={(e) => { shareFile(e.target.files); e.target.value = ""; }} />
            </label>
            <SimulatedBadge label="Simulated, nothing is uploaded" />
          </div>
          <ul className="card divide-y-2 divide-border" data-testid="documents-list">
            {docs.map((d) => {
              const done = downloaded.includes(d.name);
              return (
                <li key={d.name} className="flex flex-wrap items-center justify-between gap-3 p-4" data-testid={d.sharedByYou ? "shared-doc" : undefined}>
                  <div className="min-w-0">
                    <p className="break-words font-medium">{d.name}</p>
                    <p className="text-sm text-muted">
                      {d.type} · {d.size} · {d.date}
                      {d.sharedByYou && <span> · Shared by you · just now</span>}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className="btn btn-ghost btn-sm" aria-label={`Share ${d.name}`}
                      onClick={() => shareLink(d.name)}>
                      Share
                    </button>
                    <button type="button" className="btn btn-ghost btn-sm" aria-label={`Download ${d.name}`}
                      onClick={() => { setDownloaded((x) => [...x, d.name]); setToast(`Download of “${d.name}” simulated, no file was created.`); }}>
                      {done ? "Downloaded ✓" : "Download"}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel id="change-orders" title="Change orders" badge>
          <p className="mb-4 text-sm text-muted">Approved extra cost to date: <span className="font-display text-base text-fg">{money(approvedExtra)}</span></p>
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {orders.map((o) => (
              <li key={o.id} data-testid={`co-${o.id}`} className="card flex flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display tracking-wider text-accent">{o.id}</p>
                  <span className={`chip ${statusChip(o.status)}`} data-testid={`co-status-${o.id}`}>{o.status}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold">{o.title}</h3>
                <p className="mt-1 text-sm text-muted">{o.note}</p>
                <p className="mt-3 text-sm">{money(o.amount)} · {o.days ? `+${o.days} days` : "No schedule impact"}</p>
                {o.status === "Pending" && (
                  <div className="mt-4 flex gap-3">
                    <button type="button" className="btn btn-primary btn-sm" aria-label={`Approve ${o.id}`} onClick={() => decide(o.id, "Approved")}>Approve</button>
                    <button type="button" className="btn btn-ghost btn-sm" aria-label={`Decline ${o.id}`} onClick={() => decide(o.id, "Declined")}>Decline</button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Panel>

        <Panel id="invoices" title="Invoices & payments" badge>
          <dl className="mb-5 grid gap-4 sm:grid-cols-3">
            <div className="card p-5"><dt className="text-sm text-muted">Outstanding</dt><dd data-testid="total-outstanding" className="font-display text-3xl font-bold text-accent">{money(outstanding)}</dd></div>
            <div className="card p-5"><dt className="text-sm text-muted">Paid to date</dt><dd data-testid="total-paid" className="font-display text-3xl font-bold">{money(paidTotal)}</dd></div>
            <div className="card p-5"><dt className="text-sm text-muted">Overdue invoices</dt><dd className="font-display text-3xl font-bold">{overdueCount}</dd></div>
          </dl>
          <div className="scrollbar-thin relative max-w-full overflow-x-auto border-4 border-border">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">Invoices and payment status</caption>
              <thead className="bg-surface font-display uppercase tracking-wider">
                <tr>
                  <th scope="col" className="p-3">Invoice</th>
                  <th scope="col" className="p-3">Description</th>
                  <th scope="col" className="p-3">Due</th>
                  <th scope="col" className="p-3 text-right">Amount</th>
                  <th scope="col" className="p-3">Status</th>
                  <th scope="col" className="p-3"><span className="sr-only">Action</span></th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-border">
                {invoices.map((i) => (
                  <tr key={i.id} data-testid={`inv-${i.id}`}>
                    <th scope="row" className="whitespace-nowrap p-3 font-medium">{i.id}</th>
                    <td className="p-3">{i.desc}</td>
                    <td className="whitespace-nowrap p-3">{i.due}</td>
                    <td className="whitespace-nowrap p-3 text-right">{money(i.amount)}</td>
                    <td className="p-3"><span className={`chip ${statusChip(i.status)}`}>{i.status}</span></td>
                    <td className="p-3 text-right">
                      {i.status !== "Paid" && (
                        <button type="button" className="btn btn-primary btn-sm" aria-label={`Pay ${i.id}`} onClick={() => pay(i.id)}>Pay</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </main>

      <div role="status" aria-live="polite" data-testid="toast" className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex justify-center">
        {toast && <p className="pointer-events-auto max-w-md border-4 border-black bg-accent px-4 py-3 font-medium text-accent-fg shadow-[6px_6px_0_#fff]">{toast}</p>}
      </div>
    </>
  );
}
