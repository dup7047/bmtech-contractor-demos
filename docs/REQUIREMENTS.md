# Requirements traceability

Every brief requirement is listed once, with the route and section it lives in, the main component file, and the test that covers it. Routes are written without a host or deploy prefix.

| Requirement | Route + section | Component file | Test |
|---|---|---|---|
| Biography | `/portfolio#about` | `src/components/portfolio/About.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Career timeline | `/portfolio#career` | `src/components/shared/Timeline.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Completed projects | `/portfolio#projects` | `src/components/shared/PortfolioGrid.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Qualifications & certifications | `/portfolio#credentials` | `src/components/portfolio/Credentials.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| References / testimonials | `/portfolio#references` | `src/components/shared/Testimonials.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Downloadable portfolio | `/portfolio#download` | `src/components/portfolio/Download.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Consultation booking | `/portfolio#booking` | `src/components/shared/BookingCalendar.tsx` | `tests/e2e/features.spec.ts` (“portfolio: booking calendar…”) |
| Cinematic homepage | `/commercial` hero | `src/app/commercial/page.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Services | `/commercial#services` | `src/app/commercial/page.tsx`, `src/data/commercial.json` | `tests/e2e/features.spec.ts` (“commercial: services section and subcontractor registration ID”) |
| NYC project map | `/commercial#projects` | `src/components/commercial/ProjectMap.tsx` | `tests/e2e/features.spec.ts` (“commercial: filter chip… map pin…”) |
| Filterable portfolio | `/commercial#portfolio` | `src/components/commercial/PortfolioFilter.tsx` | `tests/e2e/features.spec.ts` (“commercial: filter chip…”) |
| Case studies | `/commercial#case-studies` | `src/app/commercial/page.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Client testimonials | `/commercial#clients` | `src/components/shared/Testimonials.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Client logo strip | `/commercial#clients` | `src/app/commercial/page.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| RFP form | `/commercial#contact` | `src/components/commercial/ContactTabs.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Subcontractor registration | `/commercial#contact` | `src/components/commercial/ContactTabs.tsx` | `tests/e2e/features.spec.ts` (“commercial: services section and subcontractor registration ID”) |
| Before/after gallery | `/luxury#before-after` | `src/components/luxury/BeforeAfter.tsx` | `tests/e2e/features.spec.ts` (“luxury: before/after slider and estimator”) |
| Kitchen and bathroom galleries | `/luxury#showcase`, `/luxury#kitchens`, `/luxury#bathrooms` | `src/components/luxury/Galleries.tsx` | `tests/e2e/features.spec.ts` (“luxury: kitchen lightbox…”) |
| Cost estimator | `/luxury#estimator` | `src/components/luxury/Estimator.tsx`, `src/components/luxury/estimate.ts` | `tests/e2e/features.spec.ts` (“luxury: before/after slider and estimator”); `tests/unit/estimate.spec.ts` |
| Consultation calendar | `/luxury#consultation` | `src/components/shared/BookingCalendar.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Customer reviews | `/luxury#reviews` | `src/app/luxury/page.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Inspiration gallery | `/luxury#gallery` | `src/app/luxury/page.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Inquiry with photo uploads | `/luxury#inquiry` | `src/components/luxury/InquiryForm.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| AI receptionist | `/ai#receptionist` | `src/components/ai/ChatPanel.tsx`, `src/components/ai/receptionist.ts` | `tests/e2e/features.spec.ts` (“ai: chat replies…”); `tests/unit/receptionist.spec.ts` |
| Intelligent estimate request | `/ai#estimate` | `src/components/ai/EstimateFlow.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Customer photo uploads | `/ai#estimate` | `src/components/ai/EstimateFlow.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Automated appointment booking | `/ai#booking` | `src/components/ai/Booking.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Lead qualification | `/ai#estimate` | `src/components/ai/leadScore.ts` | `tests/unit/leadScore.spec.ts` |
| Automated email/SMS follow-ups | `/ai#followups` | `src/components/ai/FollowUps.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Multilingual support | `/ai` (language toggle) | `src/components/ai/AiSite.tsx`, `src/data/ai.json` | `tests/e2e/features.spec.ts` (“ai: Spanish language switch…”); `tests/unit/receptionist.spec.ts` |
| Demo login | `/portal/login` | `src/components/portal/LoginForm.tsx` | `tests/e2e/features.spec.ts` (portal tests via `loginPortal`) |
| Progress dashboard | `/portal/dashboard#overview` | `src/components/portal/Dashboard.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Construction calendar / milestones | `/portal/dashboard#calendar` | `src/components/portal/Dashboard.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Daily site photos | `/portal/dashboard#photos` | `src/components/portal/Dashboard.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Document sharing | `/portal/dashboard#documents` | `src/components/portal/Dashboard.tsx` | `tests/e2e/features.spec.ts` (“portal: sharing a document adds a row”) |
| Change orders & approvals | `/portal/dashboard#change-orders` | `src/components/portal/Dashboard.tsx` | `tests/e2e/features.spec.ts` (“portal: login then approve a change order”) |
| Invoices & payment tracking | `/portal/dashboard#invoices` | `src/components/portal/Dashboard.tsx` | `tests/e2e/sites.spec.ts` (load, nav) |
| Notifications | `/portal/dashboard` header | `src/components/portal/Notifications.tsx` | `tests/e2e/features.spec.ts` (“portal: notifications panel…”) |
| Showcase page | `/` | `src/app/page.tsx` | `tests/e2e/sites.spec.ts` (“showcase 'Open site' links work”) |
| Fictional and simulated labels | All sites | `src/components/shared/SimulatedBadge.tsx`, `src/components/shared/DemoBanner.tsx` | `tests/e2e/sites.spec.ts` (load); feature tests assert simulated success states |
| Responsive (desktop 1440 and mobile 390) | All routes | Shared layouts and theme files under `src/themes/` | `tests/e2e/sites.spec.ts` (desktop and mobile projects) |
| Shared components | All sites | `src/components/shared/*` | `tests/e2e/sites.spec.ts` (header nav, overflow) |
