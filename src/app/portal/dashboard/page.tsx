import type { Metadata } from "next";
import Dashboard from "@/components/portal/Dashboard";

export const metadata: Metadata = { title: "Dashboard | Forge & Steel Client Portal (demo)" };

export default function Page() {
  return <Dashboard />;
}
