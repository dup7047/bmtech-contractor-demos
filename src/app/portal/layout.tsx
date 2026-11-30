import type { Metadata } from "next";
import ThemeShell from "@/components/shared/ThemeShell";
import "@fontsource/oswald/400.css";
import "@fontsource/oswald/500.css";
import "@fontsource/oswald/600.css";
import "@fontsource/oswald/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@/themes/portal.css";
import { preloadFonts } from "@/lib/preloadFonts";
import o700 from "@fontsource/oswald/files/oswald-latin-700-normal.woff2";
import o600 from "@fontsource/oswald/files/oswald-latin-600-normal.woff2";
import i400 from "@fontsource/inter/files/inter-latin-400-normal.woff2";
import i600 from "@fontsource/inter/files/inter-latin-600-normal.woff2";

export const metadata: Metadata = {
  title: "Forge & Steel Construction | Client Portal (demo)",
  description: "Fictional demo: industrial construction firm with a client portal.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  preloadFonts([o700, o600, i400, i600]);
  return <ThemeShell theme="portal">{children}</ThemeShell>;
}
