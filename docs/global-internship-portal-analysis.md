# IAESTE Karunya — Global Internship Portal: Full System Analysis

**Target system:** `https://intaffairs.karunya.edu/globalinternship/`
**Entry point analysed:** `index.php?page=test-login` (the development/private-testing login)
**Date of analysis:** 01 Nov 2026
**Analysis method:** Read-only crawl of every page reachable from the test-login roles (Super Admin, Student Administrator, President, Faculty, Inbound head, active Member, non-member). No data was created, changed or deleted.

> ⚠️ This document describes the **PHP "Global Internship" operations portal**, which is a *separate system* from the public Astro marketing site in this repository (`iaeste-lc-karunya`). The two share a brand ("IAESTE Karunya · Global opportunities, connected.") but no code. Keep that in mind when cross-referencing.

> At the time of capture the portal was in **"Development mode · Private testing"** with **no live data**: no membership drive open, no offers released, no candidates. So this analysis documents the **structure, modules, forms, fields, roles and workflow** faithfully, but the record tables were all empty ("No … yet"). Where a form or column exists, it is documented; where behaviour depends on data, it is inferred from the surrounding copy and marked as such.

---

## 1. Technology & platform

| Aspect | Finding | Evidence |
|---|---|---|
| Server | Apache | `Server: Apache` response header |
| Language | PHP (front-controller) | Every route is `index.php?page=<slug>`; actions post to `logout.php`, and auth uses `development_test_login` server-side |
| Routing | Single front controller with a `page` query param | All navigation is `index.php?page=…`; sub-views use extra params (`portfolio`, `offer_id`, `month`, `stage`, `status`) |
| Session | PHP session cookie `iaeste_aws_testing` | `Set-Cookie: iaeste_aws_testing=…; path=/globalinternship/; secure; HttpOnly; SameSite=Lax` |
| Hosting hint | AWS | Cookie name `iaeste_aws_testing` and the "AWS testing" naming |
| CSRF | Per-request hidden `csrf_token` on every POST form | `<input type="hidden" name="csrf_token" value="…">`; token rotates per page load |
| Security headers | `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin` | Response headers on every page |
| Front-end | Server-rendered HTML + a shared `assets/app.css`, `assets/workspace.css`, and a single `assets/workspace.js` (deferred). No SPA framework. | `<link>`/`<script>` tags in `<head>` |
| Accessibility | Skip-link (`Skip to content`), `aria-hidden` on icons, `tabindex="-1"` main region, labelled form controls | Markup on every page |

**Architecture in one line:** a server-rendered, role-gated PHP application with a single collapsible sidebar ("IAESTE Workspace" shell), CSRF-protected POST actions, and a PHP-session login. The public login (`page=login`) and site root (`index.php`) both **302-redirect to `page=test-login`** while in development mode — in production these would be the real Google/credential login.

---

## 2. Authentication & the test-login harness

### 2.1 The test-login page (`page=test-login`)
A development-only screen titled **"IAESTE Development Test Login"** with the banner *"PRIVATE TESTING · Demonstration records. Use demonstration records only."* It presents one-click "Enter as this user" buttons (POST with `csrf_token` + `account=<key>`) for every role, grouped into sections:

| Section | Account key | Display name / email | Role badge |
|---|---|---|---|
| **System** | `super_admin` | Super Administrator · superadmin@iaeste.local | Super Admin |
| **Administration** | `student_administrator` | Test Administrator · test.administrator@iaeste.local | Student Administrator (+ Active IAESTE Member) |
| **Faculty** | `faculty_researcher` | Test Faculty Researcher · test.faculty@karunya.edu | Faculty Researcher |
| **Student leadership & portfolios** | `president` | Test President · test.president@iaeste.local | President (+ member) |
| | `inbound` | Test Inbound Head · test.inbound@iaeste.local | Inbound |
| | `outbound` | Test Outbound Head · test.outbound@iaeste.local | Outbound |
| | `consular_member_affairs` | Test Consular Member Affairs Head | Consular Member Affairs |
| | `public_relations` | Test Public Relations Head | Public Relations |
| | `human_resources` | Test Human Resources Head | Human Resources |
| | `finance` | Test Finance Head · test.finance@iaeste.local | Finance |
| **Student access scenarios** | `active_member` | Test IAESTE Member · test.member@iaeste.local | Active IAESTE Member |
| | `non_member` | Test Non-member Student · test.nonmember@iaeste.local | (student, no role) |

A note at the bottom explains **Faculty Offer testing**: the faculty offer form only appears while the Super Administrator has an *active Faculty Offer Campaign within its opening/closing window* — confirming time-windowed feature gating.

### 2.2 Login landing (role → home route)
Logging in redirects each role to a different home, which reveals the access model:

| Role | Redirect target |
|---|---|
| `super_admin` | `page=dashboard` (full institutional overview + all 11 workspace groups) |
| `student_administrator` | `page=portfolio&portfolio=student_administrator` |
| `president` | `page=portfolio&portfolio=president` (read-only oversight) |
| `faculty_researcher` | `page=faculty-dashboard` |
| `inbound` | `page=inbound-admin` |
| `active_member` | `page=member-dashboard` |
| `non_member` | `page=not-member` ("Membership required") |

### 2.3 Sign-out & audit
Every authenticated page has a **"Sign out ↗"** button that POSTs to `logout.php`. Logins and logouts are written to the **Audit Log** as `development_test_login` / `logout` events on the `auth` entity, each stamped with user, email, timestamp (India time) and source IP.

### 2.4 Session security page (`page=superadmin-security`)
Super-admin-only "Change Super Administrator password" form: `current_password`, `new_password`, `confirm_password`. Copy explicitly says *"Replace the installation bootstrap password before the system is used with real student data,"* i.e. there is a bootstrap admin credential seeded at install.

---

## 3. The workspace shell & global navigation

Every signed-in page shares one chrome:

- **Brand/topbar:** page `<h1>`, the "PRIVATE TESTING · Demonstration records" subtitle, a **Next steps** link, and the **Sign out** button.
- **Collapsible left sidebar** (`☰` toggle) with two fixed items + numbered groups:
  - `⌂ IAESTE Workspace` (`page=workspace`) — the launcher grid.
  - `◫ My dashboard` (`page=dashboard`) — the overview.
  - Numbered, expandable groups (01–11 for super admin) each containing child links.
  - `◇ Notifications` (`page=iaeste-my-notifications`) pinned at the bottom.
- **Footer:** *"IAESTE Karunya · Global opportunities, connected."*

### 3.1 Super-admin navigation map (the complete module list)
This is the fullest sidebar; other roles see a subset.

| # | Group | Child link | Route (`page=`) |
|---|---|---|---|
| — | IAESTE Workspace | Launcher grid | `workspace` |
| — | My dashboard | Institutional overview | `dashboard` |
| 01 | **IAESTE Membership** | Drive settings | `superadmin-drive` |
| | | Applications | `superadmin-applications` |
| 02 | **IAESTE Faculty Offers** | Campaign settings | `faculty-campaign` |
| | | Offer register | `faculty-offers` |
| 03 | **IAESTE Opportunities** | Offer register | `offer-release` |
| | | Application review | `offer-applications` |
| 04 | **IAESTE Selection** | Ranking & nominations | `offer-selection` |
| 05 | **IAESTE Host Coordination** | Host case register | `iaeste-nomination-dashboard` |
| 06 | **IAESTE Travel & Visa** | Travel register | `iaeste-travel-dashboard` |
| | | Visa guidance library | `consular-library` |
| 07 | **IAESTE Internships** | Internship register | `iaeste-outbound-internships` |
| 08 | **IAESTE Inbound** | Candidate register | `inbound-admin` |
| | | Courses & assessments | `inbound-academics` |
| | | Academic calendar | `inbound-finance-calendar` |
| 09 | **IAESTE Finance** | Stipend register | `inbound-finance` |
| | | Invoices | `inbound-finance-invoices` |
| | | Stipend attendance | `inbound-finance-faculty` |
| | | Stipend policy | `inbound-finance-policy` |
| 10 | **IAESTE Media** | Showcase | `iaeste-media-gallery` |
| | | Verification | `iaeste-media-admin` |
| | | Publication studio | `iaeste-media-pr` |
| | | Inbound media | `inbound-media` |
| 11 | **IAESTE Administration** | People & roles | `superadmin-users` |
| | | Audit log | `audit` |
| | | Security | `superadmin-security` |
| | | Email delivery | `iaeste-email-outbox` |
| — | Notifications | My notifications | `iaeste-my-notifications` |

The **Workspace launcher** (`page=workspace`) mirrors these as cards, each showing its stage breadcrumbs (e.g. Membership = *Apply → Verify → Approve → Activate*).

---

## 4. The end-to-end mobility pipeline (how modules interact)

The dashboard spells out the master workflow as eight numbered workspaces. This is the backbone that links every module:

```
01 Membership      Apply → Verify → Approve → Activate
02 Faculty Offers  Campaign → Submit offer → Review → Ready for AGC
03 Opportunities   Receive → Classify → Release → Apply
04 Selection       Verify evidence → Review ranking → Confirm nomination
05 Host Coord.     Documents → Submit to host → Host decision
06 Travel & Visa   Host acceptance → Visa & travel → Review → Clearance
07 Internships     Arrival → Progress → Review → Completion
08 Inbound         Invite → Accept → Arrive → Learn → Complete
   (+ Finance and Media run in parallel across 07/08)
```

### 4.1 Data hand-offs between modules (the dependency chain)
The copy on each page states its upstream/downstream dependencies explicitly. Reconstructed chain:

1. **Membership (01)** gates everything student-facing. Only an **active member** with a recorded **eligible division** can see offers. Non-members are blocked at `page=not-member`.
2. **Faculty Offers (02)** are an *internal* exchange track. Faculty draft/submit offers → Student Admin reviews → marked **Ready for AGC**. Crucially: *"Faculty-generated offers never appear in the student-facing opportunity catalogue."* They **feed the Inbound module** — an Inbound candidate can only be created against a faculty offer that is **Ready for AGC** (the Inbound intake form's offer dropdown is populated from these).
3. **Opportunities / Offer Release (03)** is the *student-facing* catalogue. Student Admin **records** an incoming international offer (from AGC/exchange/other authorized source), classifies it, attaches the **official IAESTE Offer PDF**, maps it to **eligible divisions**, and **releases** it within a time window. Offers only appear to a student when: released **and** within the release window **and** has an uploaded PDF **and** mapped to the student's division.
4. **Selection (04)** consumes applications: verify evidence → review ranking leaderboard → **confirm exactly one nominated student per offer**.
5. **Host Coordination (05)** takes the nominee: collect/approve nomination documents → record **submission to host** → record the **official host decision**. *"Submitted to host" is a recorded administrative act; it does not transmit documents automatically.*
6. **Travel & Visa (06)** only opens for students with a **recorded host acceptance**: visa, insurance, itinerary, orientation → **Cleared for pre-departure**. The **Consular Visa Guidance Library** publishes per-country instructions; its country list is auto-populated from destinations in the Offer Release system.
7. **Internships (07)** only opens after host acceptance **and** pre-departure clearance: verify arrival → progress reports → review academic/experience PDFs → **Completion**. Feeds the **PR Media** handoff.
8. **Inbound (08)** is the mirror image for students coming *into* Karunya, with its own Finance (stipends) and academic (courses/assessments) sub-tracks.

**Recurring design principle:** nearly every page carries a disclaimer that it **records a stage, it does not perform the real-world action**. Selection ≠ host acceptance; "submitted to host" ≠ documents sent; no payment is actually transferred by the Finance module. The portal is a **system of record and coordination**, not an execution engine.

---

## 5. Module-by-module detail

### 5.1 Dashboard / overview (`page=dashboard`)
"IAESTE Overview — Global mobility, connected." A live institutional scoreboard of stat tiles, each "Live records":
- Active members · Membership review (awaiting action) · Faculty offers (ready for AGC) · Open opportunities (within release window) · Application review · Host decisions (accepted by host) · Travel review (ready for clearance) · Active internships.
Below, the 8-step workflow cards each deep-link to their workspace ("OPEN WORKSPACE ↗").

### 5.2 Membership (01)
- **Drive Control** (`superadmin-drive`): campaign history table (Drive | Window | State | EoIs | Actions) + **Create Membership Drive** form — fields: `title`, `academic_year`, `fee_amount` (number), `opens_at`/`closes_at` (datetime-local), `instructions` (textarea). Action `create`.
- **Applications** (`superadmin-applications`): tabbed queue — All / Submitted / Payment Verification / Clarification Required / Approved / Rejected. Columns: Student | Register No. | Drive | Status | Submitted. (This is the EoI/"Expression of Interest" review desk; "EoI" is the term used elsewhere.)
- **Student side:** a non-member hits `page=not-member` ("IAESTE internship offers are disclosed only to active IAESTE student members"); when a drive is open they'd apply (Apply → Verify → Approve → Activate). An active member's membership is shown on their dashboard: **Membership ID** (e.g. `TEST-A36FCEDD04`), **eligible division**, and **valid-until** date.

### 5.3 Faculty Offers (02)
- **Campaign settings** (`faculty-campaign`): history (Campaign | Window | State | Offers | Actions) + **Create Faculty Offer Campaign** form — `title`, `academic_year`, `opens_at`/`closes_at`, `introduction` (faculty instructions). Action `create`.
- **Offer register** (`faculty-offers`): filterable (search `q`, `status` ∈ Submitted / Under Review / Revision Required / Ready For Agc / Rejected, `campaign`). Columns: Offer | Supervisor | Division | Research | Interns | Status. **Export CSV / Export Excel** (respect current filters). Banner: *"Internal exchange offers only — not part of the student-facing offer pool."*
- **Faculty dashboard** (`faculty-dashboard`): personal snapshot — My submitted offers / In review / Revision requested / Ready for AGC. Journey: Prepare → Submit → Review/revisions → Ready for AGC → (External exchange handled outside the app).
- **Faculty offer form** (`faculty-offer-form`): **only reachable while a campaign window is open**; otherwise 302 → `faculty-dashboard` (confirmed). This is where faculty create/submit offers.

### 5.4 Opportunities / Offer Release (03)
- **Offer register** (`offer-release`): "+ Record Offer" + status tiles (All / Need setup / Ready-scheduled / Released). Rich filters:
  - **Status:** Draft, Under Classification, Ready For Release, Scheduled, Released, Closed, Withdrawn.
  - **Offer source:** Exchange Offer, Global Offer, Reserved Offer.
  - **Internship mode:** Regular, First Come First Serve (FCFS), Continuous Online Based Evaluation (COBE), Remote.
  - **Eligible division:** the full Karunya division list (see §7).
  - Table: Offer | Type/Mode | Eligible divisions | Timeline | Applicants | Offer PDF | Status | Action.
- **Application review** (`offer-applications`): admin desk — tiles Submitted/Review, Shortlisted, Selected/Waitlisted, Nominated. Filters: offer, status (Submitted, Under Review, Shortlisted, Waitlisted, Selected, Not Selected, Withdrawn, Nominated), division. Columns: Student | Offer | Division | Submitted | Status | Rank.
- **Student side:** `page=offers` ("Offers for your division") shows only released, in-window, PDF-attached offers mapped to the student's division, each with the official PDF + "a controlled application workflow." `page=student-applications` ("Your applications"): Offer | Country/Host | Submitted | Status | Rank.

### 5.5 Selection (04) (`offer-selection`)
"Offer Selection & Candidate Ranking — Nomination Desk." Pick an offer (`offer_id`) → **Open Selection Desk** → evidence-backed ranking leaderboard → confirm **exactly one** nominee per offer. Cross-links to Student Applications and Email Outbox.

### 5.6 Host Coordination (05) (`iaeste-nomination-dashboard`)
"Nomination Command Centre — Phase VI." Tiles: Nominated students / Document review / Host submissions / Host accepted. Filter by stage: Documents pending, Ready to submit, Submitted to host, Additional information, Accepted by host, Rejected by host. Columns: Offer | Nominated student | Documents | Workflow stage | Nomination date | Next action. Cross-links: Candidate Ranking, Email Outbox.

### 5.7 Travel & Visa (06)
- **Travel register** (`iaeste-travel-dashboard`): "Pre-Departure Management — Phase VII." Tiles: Host-accepted / Preparing-returned / Evidence reviewed / Cleared. Stage filter: Preparing documents, Evidence reviewed, Resubmission requested, Cleared for pre-departure. One row per nominated student with a recorded host acceptance (Student | Offer | Departure/arrival | Status | Action).
- **Visa guidance library** (`consular-library`): Consular Member Affairs "publishing workspace only — no visa or travel approval actions." Maintain per-country visa instructions + reference PDFs (draft/published). Countries appear automatically from the Offer Release register. Editorial content only; does not change any student's status.

### 5.8 Internships & Completion (07) (`iaeste-outbound-internships`)
"Internship & Completion — Outbound Portfolio." Host-accepted + pre-departure-cleared cases only. Tiles: Eligible internships / Arrival pending verification / Reports & PDFs to review / Open support requests. A "Who handles what?" panel splits duties:
- **Outbound:** arrival/start verification, periodic progress reports, host experience PDFs, private student support, completion readiness.
- **PR:** photos, video testimonials, reflection verification, optional publicity approvals, official social feeds (PR controls external publication).
- **Student side:** `iaeste-my-internship` and `iaeste-my-progress` ("My IAESTE Journey") are read-only trackers that only populate after host acceptance + clearance.

### 5.9 Inbound (08)
- **Candidate register** (`inbound-admin`): "International Inbound Dashboard." Stage pipeline Faculty offer → Academic review → Invitation → Internship → Completion. Register search (q, stage, country). **New candidate intake** form (3 sections):
  1. *Original offer & identity:* `offer_id` (a faculty offer **Ready for AGC**), `full_name` (as passport), `email`, `nationality`, `home_university`.
  2. *Academic/internship (optional):* `degree_program`, `discipline`, `internship_title`, `proposed_start`, `proposed_end`.
  3. *Travel identity (later):* `date_of_birth`, `passport_number`, `passport_expiry`.
  Action `create` → "Save candidate and open record." (Blocked unless an eligible Ready-for-AGC offer exists.)
- **Courses & assessments** (`inbound-academics`): create academic activities — `title`, `code`, `kind` (Laboratory course / Internship-Project), `instructor_user_id` (a faculty user), `start_date`, `end_date`, `venue`, `schedule_note`. Table: Code | Activity | Instructor | Type | Status.
- **Inbound media** (`inbound-media`): PR queue for inbound students' professional experience; publication still routed through the institution-managed PR workflow (no direct publishing credentials to students).
- **Faculty-facing inbound:** faculty see `inbound-faculty` and `inbound-finance-faculty` (daily attendance marking) for students assigned to them.

### 5.10 Finance (09) — inbound stipends
A costed, policy-driven stipend engine (no money actually moves):
- **Stipend register** (`inbound-finance`): monthly view. Policy stated: **₹10,000 stipend − ₹5,000 on-campus accommodation** for a normal full month. Responsibility chain: *Inbound confirms dates/accommodation → Faculty marks each working day's attendance → Finance reviews & issues invoice → Super Admin prints it and records the processing reference.* "No payment is transferred by this application."
- **Invoices** (`inbound-finance-invoices`): monthly register — Student | Invoice reference | Gross | Room deduction | Net | Status | Action. Download issued invoices + record institutional processing.
- **Stipend attendance** (`inbound-finance-faculty`): faculty mark daily internship attendance (Student | Register number | Stipend period | Action).
- **Academic calendar** (`inbound-finance-calendar`): record official holidays / special working days. Rules: *Sundays non-working by default; Saturdays working unless recorded otherwise.* Forms: save a calendar day (`calendar_date`, `day_type` ∈ Institutional holiday / Non-working day / Special working day, `description`, `reference_url`); **confirm month** (changing a date clears that month's confirmation). Drives the day-count for stipends.
- **Stipend policy** (`inbound-finance-policy`): two toggles — `pay_holidays` (pay recorded institutional holidays during active stipend period) and `pay_non_working` (pay calendar rest days). *Policy changes apply only to invoices issued after the change; issued invoices keep their original policy snapshot.* (Good auditable design.)

### 5.11 Media (10)
A three-stage pipeline — **Submit → Verify → Approve → Showcase**:
- **My Internship Media** (`iaeste-media-submit`, student): upload professional research/workplace media; opens only after host acceptance + pre-departure clearance; tourism/shopping photos rejected; publicity consent is voluntary.
- **Verification** (`iaeste-media-admin`, PR): documentation review per student (met vs missing requirements), file acceptance with checkboxes; acceptance drives **Outbound handoff readiness**; publicity consent *not* required for documentation acceptance.
- **Publication Studio** (`iaeste-media-pr`, PR): Step 1 verify documentation → authorize publicity → queue approved items. Publishing to official channels (YouTube/Facebook/Instagram) happens only when a **CLI worker is run with valid channel credentials** (credentials stay server-side). Also curates external posts synced from PR accounts (hidden until approved; featured first).
- **Showcase / Gallery** (`iaeste-media-gallery`, public-ish): "Global Experience Media Hub." Filter by platform (YouTube/Facebook/Instagram). Shows only approved posts.

### 5.12 Administration (11)
- **People & roles** (`superadmin-users`): one row per user (Name/email | Provider `Local` | current roles | assign-role select). Assignable roles: Consular Member Affairs, Faculty Researcher, Finance, Human Resources, Inbound, **Inbound Student**, Outbound, President, Public Relations, Student Administrator. Action `assign` per user.
- **Audit log** (`audit`): Time | User | Action | Entity | IP. Observed actions: `development_test_login`, `logout` on `auth`. Timestamped in India time with source IPs.
- **Security** (`superadmin-security`): change super-admin password (see §2.4).
- **Email delivery** (`iaeste-email-outbox`): outbound email queue — Recipient | Subject | Status | Attempts | Queued | Sent. (A real mail queue with retry tracking; the Selection/Nomination desks link here.)

### 5.13 Cross-cutting pages
- **Notifications** (`iaeste-my-notifications`): per-user feed ("You're up to date").
- **My Next Steps** (`iaeste-next-steps`): role-aware checklist with deep links (e.g. for Super Admin: oversee membership → review offers → review ranking → track nominations → oversee clearances → review audit). Explicitly *"a navigation aid, not evidence of approval."*

---

## 6. Role & permission model

Roles observed (from People & roles + test accounts): `super_admin`, `student_administrator`, `president`, `faculty_researcher`, `inbound`, `inbound_student`, `outbound`, `consular_member_affairs`, `public_relations`, `human_resources`, `finance`, plus plain **member** and **non-member** student states.

| Role | Scope | Notable boundary |
|---|---|---|
| **Super Administrator** | Everything (all 11 groups). Prints/records invoices, manages users, security, audit. | The only role that can change user roles and the bootstrap password. |
| **Student Administrator** | Operational core: membership decisions, faculty-offer review for AGC, offer release, applications & nominations. | Also an active member. Does the real approve/release/nominate work. |
| **President** | **Read-only oversight** dashboard. Can monitor and remind, **cannot** approve/edit/release/nominate. | Copy: "The President is not the system command centre." |
| **Faculty Researcher** | Create/submit faculty offers (when campaign open); review assigned inbound candidates; mark inbound attendance; academic assessments. | Faculty offers never reach the student catalogue. |
| **Inbound (head)** | Inbound candidate lifecycle, academics, inbound media. | Intake tied to Ready-for-AGC faculty offers. |
| **Outbound** | Internship & completion monitoring (Phase 07). | Shares the student with PR for media. |
| **Consular Member Affairs** | Publish country visa guidance only. | No visa/travel approval power. |
| **Public Relations** | Media verification, publication studio, official channels. | Controls all external publication. |
| **Finance** | Stipend register, invoices, calendar, policy. | Issues invoices; no payment transfer. |
| **Human Resources** | (role exists; dedicated dashboard not reached in this pass — likely internal member/committee HR) | — |
| **Active member (student)** | Member dashboard, browse eligible offers, apply, track journey, internship + media (post-clearance). | Division-restricted offer visibility. |
| **Non-member** | Blocked at `not-member`; can only wait for / apply in a membership drive. | — |

**Enforcement is at the router:** requesting a page you're not entitled to (or whose precondition fails) 302-redirects to your home. Confirmed examples: `membership-status` → `member-dashboard`, `faculty-offer-form` → `faculty-dashboard` (no open campaign), `login`/root → `test-login` (dev mode).

---

## 7. Reference data

**Karunya divisions** (used as the eligibility axis across Offer Release, Applications, and member profiles):
Civil Engineering · Electrical and Electronics Engineering · Electronics and Communication Engineering · Robotics Engineering · Mechanical Engineering · Aerospace Engineering · Biomedical Engineering · Bio-Technology · Food Processing Technology · Computer Science and Engineering · Data Science and Cyber Security · Artificial Intelligence and Machine Learning · Management Studies · Physical Sciences · Digital Sciences · Commerce & International Trade · Criminology and Forensic Science · Media Production and Digital Marketing · Agriculture · Water Institute.

**Offer sources:** Exchange Offer · Global Offer · Reserved Offer.
**Internship modes:** Regular · FCFS (First Come First Serve) · COBE (Continuous Online Based Evaluation) · Remote.
**Social platforms:** YouTube · Facebook · Instagram.
**Currency / finance:** INR; stipend ₹10,000, accommodation −₹5,000 per full month.

---

## 8. Status enumerations (state machines)

| Entity | States |
|---|---|
| Membership application (EoI) | Submitted → Payment Verification → Clarification Required → Approved / Rejected → (Activate) |
| Faculty offer | Draft → Submitted → Under Review → Revision Required → Ready For AGC / Rejected |
| Released offer | Draft → Under Classification → Ready For Release → Scheduled → Released → Closed / Withdrawn |
| Student application | Submitted → Under Review → Shortlisted → Selected / Waitlisted / Not Selected → Nominated (or Withdrawn) |
| Nomination / host | Documents pending → Ready to submit → Submitted to host → Additional information → Accepted / Rejected by host |
| Pre-departure | Preparing documents → Evidence reviewed → Resubmission requested → Cleared for pre-departure |
| Inbound candidate | Draft → Faculty review → Additional information → Not accepted / Academically accepted → Invited → Internship active → Completed |
| Media | Submitted → (documentation) Verified/Accepted → (publicity) Approved → Queued → Published (or Returned for correction) |
| Email | Queued → (Attempts) → Sent |

---

## 9. Observations & notes for maintainers

- **Strong separation of "record" vs "act."** Every dangerous real-world step (host submission, host acceptance, payment, external publishing) is modelled as a *recorded status*, with the actual action done out-of-band. Publishing even requires a separate server-side CLI worker with credentials. This is deliberate and should be preserved.
- **Auditability is good:** per-request CSRF, an auth audit trail with IPs, and immutable **policy snapshots** on issued invoices.
- **Time-window gating is pervasive:** membership drives, faculty campaigns, and offer release all have open/close windows, and features (e.g. faculty offer form) disappear outside them.
- **Division mapping is the backbone of student visibility** — a released offer with no division mapping, no PDF, or outside its window is invisible to students by design.
- **Dev-mode caveat:** the public `login` route and the one-click `test-login` must be disabled/replaced before real student data is used (the Security page's bootstrap-password warning hints the install isn't fully hardened yet).
- **Not verified in this pass** (no live data / gated): the actual student **EoI application form** and **offer application workflow** (drive & offers were closed), the **faculty offer form** fields (no open campaign), the HR dashboard, and any detail/record sub-pages reached by clicking a row. The field lists above for those flows are inferred from surrounding copy, not captured directly.

---

*Analysis captured read-only from the live site on 01 Nov 2026; record tables were empty (private-testing instance), so this documents structure, modules, roles, forms and workflow rather than live content.*
