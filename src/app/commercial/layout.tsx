import type { Metadata } from "next";
import ThemeShell from "@/components/shared/ThemeShell";
import "@fontsource/archivo/400.css";
import "@fontsource/archivo/500.css";
import "@fontsource/archivo/600.css";
import "@fontsource/archivo/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@/themes/commercial.css";

export const metadata: Metadata = {
  title: "Ironline Builders NYC | Commercial General Contractor (demo)",
  description: "Fictional demo: corporate commercial general contractor website.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ThemeShell theme="commercial">{children}</ThemeShell>;
}
