import type { Metadata } from "next";
import ThemeShell from "@/components/shared/ThemeShell";
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@/themes/portfolio.css";

export const metadata: Metadata = {
  title: "Marcus Hale | Licensed General Contractor (demo)",
  description: "Fictional demo: personal portfolio for a licensed general contractor.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ThemeShell theme="portfolio">{children}</ThemeShell>;
}
