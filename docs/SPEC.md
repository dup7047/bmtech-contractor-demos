# Specification

This package is a static demo of five fictional contractor websites, plus a showcase page that presents them together. It is published as a static site on GitHub Pages. Every brand, person, project and dollar figure is invented. Every integration is simulated in the browser and labelled as such. There is no backend, no paid API, and no real personal data.

## Audience

The intended reader is a general-contractor prospect who is deciding between a personal portfolio site and a company website. Their current site is a basic brochure: a few photos, a phone number and a contact form, with no booking, no project storytelling and no way for clients to follow a live job. These demos show what a more complete site can look like, from a one-person practice to a commercial builder with a client portal.

## Routes and brands

| Route | Brand | Visual identity |
|---|---|---|
| `/` | Showcase | Overview of all five sites |
| `/portfolio` | Marcus Hale, Licensed General Contractor | Minimalist professional |
| `/commercial` | Ironline Builders NYC | Corporate executive |
| `/luxury` | Maison Atelier Renovations | Luxury architectural |
| `/ai` | NexBuild AI Contracting | Modern, technology-driven |
| `/portal`, `/portal/login`, `/portal/dashboard` | Forge & Steel Construction | Industrial bold |

Portal demo login (shown on the login page): `demo@forgesteel.test` / `demo1234`.

## Page structure

### Showcase (`/`)
A hero, one card per site with a preview image and an “Open site” link, and a short note on the shared stack.

### Portfolio (`/portfolio`)
Hero and biography, career timeline, completed projects, qualifications and certifications, references, a downloadable PDF portfolio, a consultation booking calendar, and a contact form.

### Commercial (`/commercial`)
Cinematic homepage, services, an NYC project map, a filterable portfolio, case studies, client testimonials, a typographic client-logo strip, an RFP form and a subcontractor registration form.

### Luxury (`/luxury`)
A cinematic homepage, before-and-after comparisons, kitchen and bathroom galleries with a lightbox, a cost estimator, a consultation calendar, an inquiry form with photo uploads, client reviews, and an inspiration gallery.

### AI contractor (`/ai`)
Feature overview, a scripted AI receptionist (chat), an intelligent estimate request with lead scoring and photo uploads, automated appointment booking, a simulated email/SMS follow-up timeline, and multilingual support (English, Spanish, Simplified Chinese).

### Client portal (`/portal`, login, dashboard)
A marketing site for the contractor, a demo login, and a dashboard with progress by phase, a construction calendar and milestones, daily site photos, document sharing, change orders and approvals, invoices and payment tracking, and notifications.

## Features and user journeys

- A homeowner browses a personal portfolio, downloads a sample PDF and books a consultation.
- An owner or developer browses commercial work on a map, reads a case study and submits an RFP; a trade partner registers as a subcontractor and receives a registration ID.
- A homeowner compares before-and-after images, browses kitchen and bathroom galleries in a lightbox, runs a cost estimate and sends an inquiry with photos.
- A customer chats with the receptionist in English, Spanish or Chinese, requests an estimate, is scored as a lead and books a site visit; a simulated follow-up sequence appears.
- A client signs in with the published demo credentials, reviews progress and photos, shares a document, approves a change order, pays an invoice (simulated) and manages notifications.

## Simulations and labelling

Booking, chat, uploads, lead scoring, follow-ups, portal login, payments, downloads, document sharing and notifications are all client-side simulations. Each one is marked with a “Simulated” badge (or equivalent visible label). Nothing is sent to a server, no file leaves the browser, and no payment is taken.

## Non-goals

This demo does not include real authentication, real payments or messaging, virtual tours, or a backend. It is not a production CMS. Features that would require a live service are intentionally simulated and labelled.

## Delivery

The app is a single Next.js, TypeScript and Tailwind project with fictional JSON sample data. It can run locally or be exported as static HTML for GitHub Pages.
