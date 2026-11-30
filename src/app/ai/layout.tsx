import type { Metadata } from "next";
import ThemeShell from "@/components/shared/ThemeShell";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@/themes/ai.css";

export const metadata: Metadata = {
  title: "NexBuild AI Contracting | AI-Powered Contractor (demo)",
  description: "Fictional demo: AI-powered contractor with a 24/7 receptionist.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ThemeShell theme="ai">{children}</ThemeShell>;
}
