# Feature build checklist — testing site → our portal

Tick when a feature is implemented **in this repo** (`iaeste-lc-karunya`).  
Reference: intaffairs Global Internship portal (ideas only). Our site stays the product.

Legend: `[x]` done · `[ ]` todo · `[-]` skipped for now

## Pipeline modules (from testing site)

### 01 Membership
- [ ] Membership drive (create window, fee, instructions)
- [ ] Membership EoI review (payment verify / approve / reject)
- [ ] Student membership gate (non-members cannot see offers) — we already gate via `members` CSV; drive UI still open

### 02 Faculty Offers
- [-] Faculty offer campaign + faculty submit form
- [-] Faculty offer review → Ready for AGC

### 03 Opportunities / Offer release
- [x] Richer offers: source, mode, eligible divisions, release window
- [x] Division-mapped offer visibility for students
- [ ] Offer lifecycle Draft → Scheduled → Released → Closed (beyond open/close we have)

### 04 Selection
- [x] **Application status pipeline** (Submitted → Under review → Shortlisted → Selected / Waitlisted / Not selected → Nominated)
- [x] Selection desk: rank + nominate exactly one per offer

### 05 Host coordination
- [x] Host stages after nomination (documents → submitted to host → accepted / rejected)

### 06 Travel & Visa
- [ ] Pre-departure / travel clearance stages
- [ ] Consular visa guidance library (per country)

### 07 Outbound internships
- [ ] Internship progress / completion tracking

### 08 Inbound
- [-] Inbound candidate intake + academics

### 09 Finance
- [-] Inbound stipend engine (calendar, attendance, invoices, policy)

### 10 Media
- [-] Media submit → verify → PR publish + showcase (heavy KV)

### 11 Administration
- [ ] Expand roles (President, Incoming, CMA, PR, Finance, Head Exchange, ITDA, …)
- [ ] Audit log
- [ ] Email outbox
- [ ] In-portal notifications + Next Steps
- [ ] President read-only oversight dashboard
- [ ] HR portfolio tools (beyond stub)
- [ ] Workspace launcher / institutional dashboard tiles

## Already shipped (before this checklist)
- [x] Google `@karunya.edu.in` portal sign-in + `members` table
- [x] Offers release / edit / close / reopen + PDF
- [x] Student apply (Factsheet / PUL / marksheet checks) + applicant details
- [x] Admin document review + Excel export + ZIP + delete offer
- [x] Portfolio stubs: admin, outgoing, hr

## Suggested next feature
**Pre-departure / travel clearance** — after host acceptance: preparing documents → cleared (Outgoing / CMA).

## Log
| Date | Feature | Notes |
|---|---|---|
| 2026-11-17 | Application status pipeline | Admin dropdown; student My applications; Excel Status column |
| 2026-11-17 | Richer offers + division visibility | source/mode/divisions/release window; member.division; portal + apply filter |
| 2026-11-17 | Selection desk | Manual rank 1–999; Nominate enforces one nominee per offer |
| 2026-11-18 | Host coordination | Outgoing desk; stages after nominate; admin can open Outgoing |
