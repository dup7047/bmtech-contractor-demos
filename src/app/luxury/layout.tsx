import type { Metadata } from "next";
import ThemeShell from "@/components/shared/ThemeShell";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
import "@fontsource/jost/700.css";
import "@/themes/luxury.css";
import { preloadFonts } from "@/lib/preloadFonts";
import cg500 from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2";
import cg400 from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2";
import j300 from "@fontsource/jost/files/jost-latin-300-normal.woff2";
import j400 from "@fontsource/jost/files/jost-latin-400-normal.woff2";
import j500 from "@fontsource/jost/files/jost-latin-500-normal.woff2";
import cgi400 from "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-italic.woff2";

export const metadata: Metadata = {
  title: "Maison Atelier Renovations | Luxury Renovation (demo)",
  description: "Fictional demo: luxury architectural renovation studio.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  preloadFonts([cg500, cg400, j300, j400, j500, cgi400]);
  return <ThemeShell theme="luxury">{children}</ThemeShell>;
}
