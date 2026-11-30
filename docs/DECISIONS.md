# Design decisions

| Decision | Justification |
|---|---|
| Theming with CSS variables and Tailwind tokens, one theme file per site | Each brand can have its own colour, type and motion without forking the shared components. |
| Map as a static inline SVG, free, with no tiles or API key | The commercial project map stays offline, has no usage cost and never depends on a third-party map service. |
| Animation is CSS-only and reduced-motion aware | Motion can be delivered without a JavaScript animation library, and it respects `prefers-reduced-motion`. |
| Self-hosted fonts | Fonts load from the app itself, so the demo has no third-party font request and no layout shift from a late font CDN. |
| Generated placeholder imagery, bundled in `public/img/` | Every photograph ships with the site, so pages stay consistent offline and on GitHub Pages. |
| JSON sample data | Brands, projects and copy can be edited without a database, and the same files feed the static export. |
| Static export for GitHub Pages | The package can be shared from a simple static host with no server runtime. |
| Playwright and Lighthouse as the quality gates | Desktop 1440 and mobile 390 are checked for console errors, overflow and navigation; Lighthouse watches performance and accessibility. |
