import DemoBanner from "./DemoBanner";

export type ThemeName = "portfolio" | "commercial" | "luxury" | "ai" | "portal" | "showcase";

/** Wrapper that sets data-theme and renders the demo banner. Use in every site layout. */
export default function ThemeShell({ theme, children }: { theme: ThemeName; children: React.ReactNode }) {
  return (
    <div data-theme={theme} className="font-body min-h-screen bg-bg text-fg">
      <DemoBanner />
      {children}
    </div>
  );
}
