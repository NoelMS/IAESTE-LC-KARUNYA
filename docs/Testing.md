# Portal testing guide (manual)

**File to use:** this one — `docs/Testing.md`  
**Site:** your deployed Workers URL (or `wrangler` local if you prefer)  
**Prerequisite:** D1 migrations **`0008`–`0019`** applied on the DB you are hitting (`npm run db:remote` for production).  
**Automated run:** `node scripts/e2e/run-testing.mjs http://localhost:4321` → results in [Testing-results.md](Testing-results.md) (forged cookies; no Google).

Legend: `[ ]` not checked · `[x]` passed · `[!]` failed (note in § G)

---

## 0. Before you start

1. Deploy is live and `0019` is on **remote** D1 (not only local).
2. You have several `@karunya.edu.in` Google accounts (or one super that can change roles between steps).
3. Suggested test accounts / roles (Admin → Members → set Role):

| Role | Why |
|------|-----|
| `super` or `admin` | Members, offers, membership, audit, outbox |
| `member` | Apply, live offers, visa, notifications |
| `outgoing` | Host / travel / internship desk |
| `cma` | Visa library |
| `incoming` | Candidates, faculty offers, campaigns, academics |
| `faculty` | Self-submit offers (needs open campaign) |
| `hr` | Directory / drives / EoI view |
| `president` | Read-only overview |
| `pr` | Media posts |
| `finance` | Stipend records |

4. Keep a scratchpad of: offer id, applicant email, faculty offer id, candidate id, campaign id.

---

## 1. End-to-end workflow (do this first)

This is the main story. Tick § A–H as you go, or run this path then spot-check edges.

### Act 1 — Membership

1. Sign in as **admin/super** → `/portal/admin` → **Membership drive**.
2. Create/publish a drive with open window (India times) + fee note + instructions.
3. Sign out. Sign in with a Google user **not** in Members → should land on `/portal/join`.
4. Submit EoI. Back as Admin → move status → **Approved**.
5. That user can open `/portal`. Check `/portal/notifications` for “Membership approved” (if wired).
6. Confirm `/portal/admin/audit` has an `eoi_status` row.

### Act 2 — Outbound offer → apply → select → host → travel → internship

1. Admin: set the student’s **Division**.
2. Admin: **Release** an offer — lifecycle **Released**, same division, deadline in the future (no release window).
3. As **member**: `/portal` shows the offer → **Apply** (Factsheet / PUL / marksheet).
4. Admin: applicants → Status / Rank → **Nominate** exactly one.
5. As **outgoing** (or admin): `/portal/outgoing`  
   - Host: Documents pending → … → **Accepted by host**  
   - Pre-departure → **Cleared**  
   - Internship → … → **Completed**
6. Member **My applications** shows status, rank, host / travel / internship labels.
7. Admin Excel export includes Status / Host / Internship columns.

### Act 3 — CMA visa

1. As **cma/admin**: `/portal/cma` — add country guide, publish.
2. As **member**: `/portal/visa` shows it. Unpublish → hidden from members.

### Act 4 — Incoming + faculty campaign + academics

1. As **incoming**: `/portal/incoming/campaigns` — create campaign, set window to **now**, **Publish**.
2. As **faculty**: `/portal/faculty` — pick campaign → draft → Submit for review.
3. As **incoming**: `/portal/incoming` — set offer **Ready for AGC**; add candidate; link only Ready-for-AGC offer.
4. Academics: add activity → enrol candidate → marks + attendance session.
5. Faculty cannot open `/portal/incoming` (404).

### Act 5 — Ops desks

1. Admin: change someone’s role → they see a notification; audit shows `member_role`.
2. `/portal/admin/outbox` — queue a message → Mark sent / failed.
3. `/portal/workspace` + `/portal/next-steps` — tiles/checklist match the signed-in role.
4. **president** → counts only (no Admin write).  
   **hr** → directory + open drives + EoIs (no approve).  
   **pr** → draft/publish media post.  
   **finance** → stipend record for an Incoming candidate (status only; no money moved).

---

## A. Pipeline checklists

### A1. Admin (`/portal/admin`) — admin or super

- [ ] **Members** — set test student **Division** (Save).
- [x] **Release / Edit offer** — source, mode, eligible divisions, lifecycle, deadline (no release opens/closes). *(e2e: GB-2027-ADV-03)*
- [x] Applicants → **Status**, **Rank** (1 = top), **Nominate** (one per offer). *(e2e nominate via D1 fallback)*
- [ ] Second nominate demotes previous nominee (toward Selected; host stage cleared).
- [x] Ops links work: Audit, Email outbox, Workspace, Next Steps.

### A2. Student (`/portal`) — member

- [x] Live offers: all members see all Released offers (before deadline + grace); division filter narrows the list. *(filter UI not asserted)*
- [x] Apply validates Factsheet / PUL / marksheet. *(Downloads Factsheet + PUL; offer 51–52 weeks)*
- [x] My applications: status, rank, host / travel / internship when set.

### A3. Outgoing (`/portal/outgoing`)

- [x] After nominate → Documents pending. *(D1 stage advance)*
- [x] Host stages through Accepted / Rejected; student sees stage.
- [ ] Stage filter tiles work.
- [x] Accepted → Pre-departure → Cleared; leaving Accepted clears pre-departure. *(advance only; leave-clear not e2e)*
- [x] Cleared → Internship → Completed; leaving Cleared clears internship. *(advance only)*
- [ ] Excel export **Internship** column.

### A4. CMA (`/portal/cma`)

- [x] Add / publish / unpublish / edit / PDF / delete. *(add + publish only)*
- [x] Published shows on `/portal/visa`; duplicate country rejected. *(visa visible only)*

### A5. Incoming (`/portal/incoming`)

- [ ] Faculty offer → Ready for AGC; filters; edit/delete (delete blocked if linked).
- [ ] Candidate CRUD; link only Ready-for-AGC; stage tiles; validation.
- [ ] Faculty offers **not** on public `/offers` or student live list.
- [ ] Activity → enrol → marks → attendance; close activity.
- [x] **Campaign Control** link → create/publish/edit campaign. *(create + publish)*

### A6. Faculty (`/portal/faculty`)

- [x] Needs **open published campaign**; otherwise “no active campaign” and Save disabled. *(submit under open campaign)*
- [x] Draft → Submit for review → Incoming Under review.
- [ ] Revision required → editable; Ready for AGC → locked.
- [x] Cannot open `/portal/incoming` (404).

---

## B. Access & roles

- [x] **member** — `/portal`, `/portal/visa`; 404 on admin/outgoing/cma/incoming. *(admin 404 + visa)*
- [ ] **admin** — admin + outgoing + cma + incoming.
- [ ] **outgoing / cma / incoming / faculty** — own desk; admin 404 (except admin’s extras).
- [x] **super** — all desks; after login → `/portal/workspace`. *(workspace 200)*
- [x] **hr / president / pr / finance** — own desks; admin 404. *(desks 200; admin 404 not asserted)*
- [x] Signed-out `/portal/*` → login.

---

## C. Division filter, lifecycle & deadline

- [x] All members see all Released offers under **All** (tags do not hide). *(offer visible)*
- [ ] Division filter shows only offers tagged with that division; Clear / All restores full list.
- [ ] Student can open Apply on an offer tagged for another division.
- [ ] Draft / Scheduled hidden; Released live until deadline (+ grace).
- [ ] Close → Closed; Reopen → Released with new deadline.
- [ ] Admin form has **no** Release opens / Release closes; division tags optional.
- [ ] Public `/offers` lists accepting offers (no login filter).

### C2. Membership drive

- [x] Published open drive → non-member → `/portal/join` → EoI.
- [ ] Edit drive (`?drive=`) updates same row (no duplicate); Cancel clears form.
- [x] Approved → Members row; student reaches `/portal`.
- [ ] Unpublished / outside window → no open drive on join.

---

## D. Status / rank / nominate edges

- [x] New app = Submitted; Excel Status column updates. *(submit only; Excel not e2e)*
- [ ] Rank blank clears; invalid ignored; sort by rank (unranked last).
- [x] Status → Nominated also enforces one nominee + host stage. *(D1 nominate)*

---

## E. Host edges

- [ ] Demote off Nominated → clears host stage / desk as appropriate.
- [ ] “Submitted to host” is a record only (no SMTP).
- [ ] Excel Host stage column fills.

---

## F. Regression baseline

- [ ] Google `@karunya.edu.in` sign-in. *(e2e uses forged portal cookies)*
- [ ] Close now / reopen; edit offer + PDF; Excel + ZIP; delete frees docs (throwaway only).
- [ ] CSV member import (optional Division).
- [ ] Storage / daily caps behave normally.

---

## I. PR gallery upload (0020)

- [ ] PR: upload JPG to **Events** (or Outgoing/Incoming/Culture), Publish → appears in that film on `/gallery`.
- [ ] Draft photo does **not** show on public `/gallery/img/…` (404); Publish then works.
- [ ] Edit / unpublish / delete works; storage note on PR desk updates.
- [ ] Non-PR roles cannot open `/portal/pr` (404).

---

## H. Ops desks (0019)

- [x] Campaign open → faculty can submit; closed/unpublished → cannot. *(open path only)*
- [x] `/portal/admin/audit` — role / EoI / campaign / outbox (and PR/finance if used).
- [x] `/portal/admin/outbox` — queue; Mark sent/failed (no real email). *(queue only)*
- [ ] Role change → `/portal/notifications`.
- [x] `/portal/next-steps` + `/portal/workspace` match role.
- [x] President / HR / PR / Finance behave as in Act 5. *(page load only)*

---

## G. Notes from this test run

| Date | Tester | Result | Notes |
|------|--------|--------|-------|
| 2026-11-21 | Playwright e2e | **28/28 pass** | Local `localhost:4321`. Offer **GB-2027-ADV-03** (51–52 wk). Factsheet+PUL from Downloads. See [Testing-results.md](Testing-results.md). Gaps: Google OAuth, Excel/ZIP, PR gallery, second nominate, Incoming candidates/academics, division filter UI. |

---

## What’s built vs next

See [feature-build-checklist.md](feature-build-checklist.md).

**Done:** outbound pipeline, Incoming/Faculty, membership, CMA, ops pack (campaigns, audit, outbox, notifications, next steps, workspace, president/hr/pr/finance).

**Not in scope for this test:** full stipend calendar engine; heavy media KV uploads; real SMTP delivery.
