# Testing portal — modules, features, and assessment

Playwright crawl of all 12 test logins on 2026-11-17T08:38:10.707Z.

## Module catalogue

### 01-membership — Membership

Membership drives, EoI review (Submitted → Payment Verification → Clarification → Approved/Rejected → Activate). Gates student offer access.

Pages: `superadmin-drive`, `superadmin-applications`, `member-dashboard`, `not-member`, `membership-status`, `admin-applications`

### 02-faculty — Faculty Offers

Internal exchange offers from faculty. Never enter the student catalogue. Feed Inbound when Ready for AGC.

Pages: `faculty-campaign`, `faculty-offers`, `faculty-dashboard`, `faculty-offer-form`

### 03-opportunities — Opportunities / Offer Release

Record/classify/release international offers with PDF + division mapping. Students apply only to released, in-window, division-matched offers.

Pages: `offer-release`, `offer-release-form`, `offer-applications`, `offers`, `student-applications`

### 04-selection — Selection

Evidence-backed ranking; confirm exactly one nominee per offer.

Pages: `offer-selection`

### 05-host — Host Coordination

Documents → submit to host (recorded, not auto-sent) → host accepted/rejected.

Pages: `iaeste-nomination-dashboard`

### 06-travel — Travel & Visa

Pre-departure evidence + clearance. Consular library is guidance-only.

Pages: `iaeste-travel-dashboard`, `consular-library`, `iaeste-my-travel`

### 07-internships — Outbound Internships

Arrival → progress → completion after host acceptance + clearance.

Pages: `iaeste-outbound-internships`, `iaeste-my-internship`, `iaeste-my-progress`, `iaeste-viii-handoff`

### 08-inbound — Inbound

Incoming students against Ready-for-AGC faculty offers; academics and inbound media.

Pages: `inbound-admin`, `inbound-academics`, `inbound-faculty`, `inbound-media`, `inbound-overview`

### 09-finance — Finance (inbound stipends)

₹10k − ₹5k accommodation stipend engine. Records invoices; does not transfer money.

Pages: `inbound-finance`, `inbound-finance-invoices`, `inbound-finance-faculty`, `inbound-finance-calendar`, `inbound-finance-policy`

### 10-media — Media

Submit → verify → approve → showcase. External publish via server CLI credentials.

Pages: `iaeste-media-gallery`, `iaeste-media-admin`, `iaeste-media-pr`, `iaeste-media-submit`, `inbound-media`

### 11-admin — Administration

People/roles, audit log, security password, email outbox, notifications, workspace launcher.

Pages: `superadmin-users`, `audit`, `superadmin-security`, `iaeste-email-outbox`, `iaeste-my-notifications`, `iaeste-next-steps`, `workspace`, `dashboard`

## What I think

The testing portal is a **full LC operations system of record**: membership → faculty exchange → offer release → selection → host → travel → internship, plus the inbound mirror with stipends and a PR media factory. That is the right *shape* for a national-level IAESTE office.

For **IAESTE LC Karunya on Cloudflare Workers**, copying everything would be a mistake. We already solved the painful student-facing part (auth, apply, document checks, admin select/export) in Astro. The highest-value gap is the **middle of the outbound pipeline** after apply: statuses, nomination, host tracking, and clearer role homes for Outgoing / Admin / President.

Preserve their best design habits:
- record vs act (no fake “send to host” automation)
- time-window gating
- division as the visibility axis
- auditability

Avoid their weak spot: **authorization that is mostly navigational**. Our middleware must keep denying by role on the server.

## See also

- [portal-walkthrough.md](portal-walkthrough.md) — per-login page dump
- [portal-roles-can-cant.md](portal-roles-can-cant.md) — intended vs blocked
- [portal-feature-checklist.md](portal-feature-checklist.md) — Keep/Later/Skip
- [global-internship-portal-analysis.md](global-internship-portal-analysis.md) — earlier structural analysis
