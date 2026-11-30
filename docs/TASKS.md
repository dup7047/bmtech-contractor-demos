# Tasks

## Slice 0: Showcase
Goal: Present all five contractor sites on one page with a clear path into each demo.
Context: A prospect should understand the range of identities on offer before opening a site.
Acceptance criteria:
- The home route lists five sites, each with a preview, short description and working “Open site” link.
- The page is responsive at desktop 1440 and mobile 390, with no horizontal overflow and no console errors.
- Tests cover showcase links, console errors, overflow and navigation; test and typecheck commands pass
Out of scope: Analytics, CMS editing, real project enquiries from the showcase itself.
Status: Done

## Slice 1: Personal portfolio
Goal: A minimalist professional site for a licensed general contractor.
Context: Aimed at homeowners who want to know who they are hiring and book a conversation.
Acceptance criteria:
- Biography, career timeline, completed projects, qualifications and certifications, references and a downloadable portfolio are present.
- A consultation calendar lets a visitor pick a day and time and see a confirmation (simulated).
- Tests cover booking, console errors, overflow and navigation; test and typecheck commands pass
Out of scope: Real calendar holds, payments, live references.
Status: Done

## Slice 2: Commercial general contractor
Goal: A corporate site for a New York commercial builder.
Context: Aimed at owners, developers and trade partners evaluating a firm for larger work.
Acceptance criteria:
- A cinematic homepage, services section, NYC project map, filterable portfolio, case studies, testimonials and a client-logo strip are present.
- An RFP form and a subcontractor registration form validate input and, for registration, show a fictional registration ID (simulated).
- Tests cover services visibility, registration ID, portfolio filters, map pins, console errors, overflow and navigation; test and typecheck commands pass
Out of scope: Real bid intake, vendor prequalification review, live maps.
Status: Done

## Slice 3: Luxury renovation
Goal: A refined studio site for architectural kitchen and bath renovation.
Context: Aimed at homeowners who care about craft, range of cost and visual proof.
Acceptance criteria:
- Before-and-after comparisons, kitchen and bathroom galleries with an accessible lightbox, a cost estimator, consultation calendar, reviews, inspiration gallery and an inquiry form with photo uploads are present.
- The lightbox opens from a gallery image, supports previous/next and closes with Escape, with focus moving into it and back to the trigger.
- Tests cover the lightbox, estimator, console errors, overflow and navigation; test and typecheck commands pass
Out of scope: Real bookings, payment, virtual tours, live cost databases.
Status: Done

## Slice 4: AI-powered contractor
Goal: Show how a contractor site can qualify, book and follow up without a live call centre.
Context: Aimed at customers who expect instant answers, including in Spanish and Chinese.
Acceptance criteria:
- A scripted receptionist, intelligent estimate request with lead scoring, photo uploads, appointment booking and simulated email/SMS follow-ups are present.
- Switching the language to English, Spanish or Simplified Chinese updates chat replies, estimate labels, booking labels and follow-up messages, and sets the appropriate `lang` attribute.
- Tests cover English and Spanish chat intents, unit tests for lead scoring and receptionist replies, console errors, overflow and navigation; test and typecheck commands pass
Out of scope: A real language model, real messaging, paid APIs.
Status: Done

## Slice 5: Client portal
Goal: A contractor marketing site plus a private-feeling dashboard for a live job.
Context: Aimed at owners who want progress, documents and approvals in one place.
Acceptance criteria:
- Demo login, progress dashboard, construction calendar and milestones, daily site photos, document sharing, change orders, invoices and payments, and a notifications bell are present.
- Approving or declining a change order and paying an invoice add a notification; a document can be added locally and shared via a simulated link.
- Tests cover login, approvals, notifications, document sharing, console errors, overflow and navigation; test and typecheck commands pass
Out of scope: Real authentication, real payments, real file storage, email delivery.
Status: Done
