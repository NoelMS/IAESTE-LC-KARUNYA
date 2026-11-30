# Feature build checklist — testing site → our portal

Tick when a feature is implemented **in this repo** (`iaeste-lc-karunya`).  
Reference: intaffairs Global Internship portal (ideas only). Our site stays the product.

Legend: `[x]` done · `[ ]` todo · `[-]` skipped for now

## Pipeline modules (from testing site)

### 01 Membership
- [x] Membership drive (create window, fee, instructions)
- [x] Membership drive edit-by-id (Admin `?drive=` prefill + upsert)
- [x] Membership EoI review (payment verify / approve / reject)
- [x] Student membership gate (non-members → `/portal/join`; members CSV/import still works)

### 02 Faculty Offers
- [x] Faculty offer register + review → Ready for AGC (committee on `/portal/incoming`)
- [x] Faculty self-submit (`/portal/faculty`)
- [x] Faculty campaigns (`/portal/incoming/campaigns`; faculty submit requires open published window)

### 03 Opportunities / Offer release
- [x] Richer offers: source, mode, eligible divisions (release window **removed** 2026-11-21 — see `docs/changes.md`)
- [x] Division tags + student filter (all members see all live offers; filter optional) — was hard gate; changed 2026-11-21 (`docs/changes.md`)
- [x] Offer lifecycle Draft → Scheduled → Released → Closed (Released + deadline + grace = live)

### 04 Selection
- [x] **Application status pipeline** (Submitted → Under review → Shortlisted → Selected / Waitlisted / Not selected → Nominated)
- [x] Selection desk: rank + nominate exactly one per offer

### 05 Host coordination
- [x] Host stages after nomination (documents → submitted to host → accepted / rejected)

### 06 Travel & Visa
- [x] Pre-departure / travel clearance stages
- [x] Consular visa guidance library (per country)

### 07 Outbound internships
- [x] Internship progress / completion tracking

### 08 Incoming (testing site: Inbound)
- [x] Candidate register + stages (`/portal/incoming`, role `incoming`)
- [x] Faculty-offer linkage (Ready for AGC only)
- [x] Academics (courses / enrolment)
- [x] Attendance sessions + marks on enrolments

### 09 Finance
- [x] Stipend invoice register (records only — no bank transfer / calendar engine) at `/portal/finance`
- [-] Full inbound stipend engine (daily attendance → policy → auto invoices)

### 10 Media
- [x] Lean PR media posts + published showcase (`/portal/pr`)
- [x] PR gallery upload by film (Outgoing/Incoming/Events/Culture) → `/gallery` (migration `0020`)
- [-] Student media submit → verify → heavy factory

### 11 Administration
- [x] CMA + Incoming + Faculty + President + PR + Finance + HR roles
- [x] Audit log (`/portal/admin/audit`)
- [x] Email outbox queue (`/portal/admin/outbox`; no SMTP on free Workers)
- [x] In-portal notifications + Next Steps
- [x] President read-only oversight dashboard
- [x] HR portfolio tools (directory, open drives, EoI view)
- [x] Workspace launcher / institutional dashboard tiles

## Already shipped (before this checklist)
- [x] Google `@karunya.edu.in` portal sign-in + `members` table
- [x] Offers release / edit / close / reopen + PDF
- [x] Student apply (Factsheet / PUL / marksheet checks) + applicant details
- [x] Admin document review + Excel export + ZIP + delete offer
- [x] Portfolio desks: admin, outgoing, hr, cma, incoming, faculty, president, pr, finance

## Suggested next feature
Optional polish: notify on nominate/host stage; SMTP provider for outbox; full stipend calendar engine; heavy media KV.

## Log
| Date | Feature | Notes |
|---|---|---|
| 2026-11-17 | Application status pipeline | Admin dropdown; student My applications; Excel Status column |
| 2026-11-17 | Richer offers + division visibility | source/mode/divisions/release window; member.division; portal + apply filter |
| 2026-11-17 | Selection desk | Manual rank 1–999; Nominate enforces one nominee per offer |
| 2026-11-18 | Host coordination | Outgoing desk; stages after nominate; admin can open Outgoing |
| 2026-11-18 | Pre-departure clearance | Outgoing desk after host accepted; travel_stage pipeline |
| 2026-11-18 | Outbound internship | arrival_pending → completed after travel cleared |
| 2026-11-18 | CMA visa library | cma role; /portal/cma CRUD; /portal/visa for members |
| 2026-11-18 | Incoming candidate register | role renamed to incoming; stages; text-only desk |
| 2026-11-18 | Faculty offers + AGC link | faculty_offers on Incoming desk; candidate FK when Ready for AGC |
| 2026-11-18 | Incoming academics | activities + enrolments on /portal/incoming |
| 2026-11-18 | Faculty self-submit | faculty role; /portal/faculty; locked after Ready for AGC |
| 2026-11-18 | Attendance + marks | sessions + assessment fields on Incoming enrolments |
| 2026-11-21 | Offer lifecycle | draft/scheduled/released/closed; is_open kept in sync |
| 2026-11-21 | Membership drive + EoI | /portal/join; Admin review; approve → members |
| 2026-11-21 | Ops pack | campaigns, audit, outbox, notifications, next steps, president/pr/finance/hr, workspace |
| 2026-11-21 | Remove release window | Live = Released + deadline + grace only; see docs/changes.md |
| 2026-11-21 | Division filter not gate | All members see all live offers; tags + portal filter; see docs/changes.md |
| 2026-11-21 | PR gallery CMS | Category + upload → /gallery; migration 0020; see docs/changes.md |
| 2026-11-21 | PUL signatures off | Parent/mentor image-count check disabled temporarily |
| 2026-11-21 | Membership drive edit-by-id | Admin Edit link `?drive=`; form prefill; same-row upsert |
