# Contractor Website Demos

Five fictional contractor websites and a showcase page, built as one Next.js + TypeScript + Tailwind app.
All brands, people, projects and data are fictional. Every integration (booking, AI receptionist, uploads, portal login, payments) is simulated in the browser. No real backend or paid APIs are involved.

| Route | Site | Visual identity |
|---|---|---|
| `/` | Showcase | Presents all five sites |
| `/portfolio` | Marcus Hale, Licensed General Contractor | Minimalist professional |
| `/commercial` | Ironline Builders NYC | Corporate executive |
| `/luxury` | Maison Atelier Renovations | Luxury architectural |
| `/ai` | NexBuild AI Contracting | Modern, technology-driven |
| `/portal` (+ `/portal/login`, `/portal/dashboard`) | Forge & Steel Construction | Industrial bold |

Portal demo login: `demo@forgesteel.test` / `demo1234` (shown on the login page).

## Run locally
```bash
npm install
npm run dev            # http://localhost:3000
npm run build && npm run start -- -p 3100
```

## Docs
- [Specification](docs/SPEC.md)
- [Design decisions](docs/DECISIONS.md)
- [Tasks](docs/TASKS.md)
- [Requirements traceability](docs/REQUIREMENTS.md)

## Tests
```bash
npx playwright install chromium
npm run typecheck                      # tsc --noEmit
npm run test:unit                      # estimator, lead scoring, receptionist intents (no browser)
npm run build && npx playwright test   # desktop 1440 + mobile 390: console errors, overflow, navigation, feature smoke
npm run lh                             # Lighthouse (needs a server on :3100)
npm run shots && npm run sheets        # full-page screenshots + contact sheets
```

## GitHub Pages
`npm run build:pages` produces a static export in `out/` under the `/bmtech-contractor-demos` base path. `.github/workflows/pages.yml` deploys it on every push to `main`.

Images are AI-generated placeholders bundled in `public/img/`. Fonts are self-hosted via `@fontsource`.
