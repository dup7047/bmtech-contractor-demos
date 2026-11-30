import Link from "next/link";
import data from "@/data/portal.json";
import SiteHeader from "@/components/shared/SiteHeader";
import SiteFooter from "@/components/shared/SiteFooter";
import Brand from "@/components/portal/Brand";
import LoginForm from "@/components/portal/LoginForm";

export default function Page() {
  return (
    <>
      <SiteHeader
        brand={<Brand />}
        links={data.nav}
        className="border-b-4 border-accent"
        linkClassName="font-display uppercase tracking-wider"
      />
      <main className="relative overflow-hidden">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-5">
          <div className="md:col-span-3">
            <div className="card relative overflow-hidden">
              <div className="hazard hazard-bar" aria-hidden="true" />
              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Client portal</p>
                <h1 className="mt-1 font-display text-4xl font-bold sm:text-5xl">Sign in</h1>
                <p className="mt-2 mb-6 text-muted">Access progress, photos, documents, change orders and invoices.</p>
                <LoginForm />
              </div>
            </div>
          </div>
          <aside aria-labelledby="demo-creds" className="md:col-span-2">
            <div className="border-4 border-accent bg-bg p-6">
              <h2 id="demo-creds" className="font-display text-xl font-semibold text-accent">Demo credentials</h2>
              <p className="mt-2 text-sm text-muted">This is a fictional demo. Use these to look around (they are already filled in).</p>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-muted">Email</dt>
                  <dd className="break-all font-mono text-base">{data.demo.email}</dd>
                </div>
                <div>
                  <dt className="text-muted">Password</dt>
                  <dd className="font-mono text-base">{data.demo.password}</dd>
                </div>
              </dl>
            </div>
            <p className="mt-6 text-sm">
              <Link href="/portal" className="font-semibold underline underline-offset-4 hover:text-accent">← Back to Forge &amp; Steel</Link>
            </p>
          </aside>
        </div>
      </main>
      <SiteFooter brand="Forge & Steel Construction" links={[{ label: "Home", href: "/portal" }]} />
    </>
  );
}
