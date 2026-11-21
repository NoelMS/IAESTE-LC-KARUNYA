# Portal testing guide

Use this after deploy to verify features ported from the intaffairs testing site into **our** portal.  
Tick boxes as you go. Site: production Workers deploy + D1 migrations applied (`0008`–`0019`).

Legend: `[ ]` not checked · `[x]` passed · `[!]` failed (note below)

---

## A. New pipeline (must check)

### 1. Admin (`/portal/admin`) — admin or super

- [ ] **Members** — set a test student’s **Division** (Save).
- [ ] **Release / Edit offer** — pick **source**, **mode**, **eligible divisions** (include that student’s division), optional **release window**.
- [ ] Open the offer’s applicants → change **Status**, set **Rank** (1 = top), click **Nominate** (only one nominee).
- [ ] Nominating a second student demotes the previous nominee (status back toward Selected; host stage cleared).

### 2. Student (`/portal`) — that member

- [ ] **Live offers** — only shows offers for their division (while open / in release window).
- [ ] Apply as usual (Factsheet / PUL / marksheet still validate).
- [ ] **My applications** — shows **status**, **rank** (if set), and **host stage** (after nominate).

### 3. Outgoing (`/portal/outgoing`) — outgoing, admin, or super

- [ ] After nominate, the student appears at **Documents pending**.
- [ ] Change host stage through to **Accepted by host** (or **Rejected**).
- [ ] Confirm the student sees that stage on My applications.
- [ ] Host stage filter tiles (click a stage, then “Show all”) work.
- [ ] On **Accepted by host**, student appears under **Pre-departure** at **Preparing documents**.
- [ ] Move pre-departure → Evidence reviewed → Cleared (or Resubmission requested).
- [ ] Leaving Accepted by host clears pre-departure.
- [ ] Student My applications shows pre-departure label when set.
- [ ] On **Cleared**, student appears under **Internship** at **Arrival pending**.
- [ ] Move internship → In progress → Under review → Completed.
- [ ] Leaving Cleared (pre-departure) clears internship.
- [ ] Student My applications shows internship label when set.
- [ ] Excel export includes **Internship** column.

### 4. CMA (`/portal/cma`) — cma, admin, or super

- [ ] Add a visa guide (country, title, body); optional PDF under 5 MB.
- [ ] Publish; confirm it appears on `/portal/visa` for a member.
- [ ] Unpublish hides it from members; draft still visible in CMA.
- [ ] Edit / replace / remove PDF / delete guide works.
- [ ] Duplicate country name is rejected.

### 5. Incoming (`/portal/incoming`) — incoming, admin, or super

- [ ] Add a **faculty offer**; move status to **Ready for AGC**.
- [ ] Faculty offer status tiles filter; edit / delete (delete blocked if candidates linked).
- [ ] Add a candidate (name, email any domain, nationality, home university).
- [ ] Link candidate only to Ready-for-AGC offer; non-ready offers rejected on new link.
- [ ] Stage tiles filter; change stage via dropdown.
- [ ] Edit / delete candidate works.
- [ ] Invalid email or end-before-start is rejected.
- [ ] Faculty offers do **not** appear on public `/offers` or student portal live list.
- [ ] Add an **academic activity** (code, title, lab/project, instructor).
- [ ] Enrol a candidate into an open activity; change enrolment status; close activity.
- [ ] Save **marks** and add an **attendance** session on an enrolment; delete a session.
- [ ] Old role `inbound` (if any) becomes `incoming` after migration `0016`.

### 6. Faculty (`/portal/faculty`) — faculty role

- [ ] Faculty submits offer as draft, then Submit for review → appears Under review on Incoming.
- [ ] Incoming sets Revision required → faculty can edit again; Ready for AGC locks faculty edits.
- [ ] Faculty cannot open `/portal/incoming` (404).
- [ ] Incoming still sees `Submitted by <email>` on faculty-submitted offers.

---

## B. Access & roles

- [ ] **member** — can open `/portal` and `/portal/visa`; gets 404 on `/portal/admin`, `/portal/outgoing`, `/portal/cma`, `/portal/incoming` (unless also those roles/super).
- [ ] **admin** — `/portal/admin` + `/portal/outgoing` + `/portal/cma` + `/portal/incoming` work.
- [ ] **outgoing** — `/portal/outgoing` works; `/portal/admin` is 404.
- [ ] **cma** — `/portal/cma` works; `/portal/admin` is 404.
- [ ] **incoming** — `/portal/incoming` works; `/portal/admin` is 404.
- [ ] **faculty** — `/portal/faculty` works; `/portal/incoming` is 404.
- [ ] **super** — admin + outgoing + cma + incoming + faculty + member tools; home lands on `/portal/workspace`.
- [ ] **hr** — `/portal/hr` directory + drives + EoIs (read); 404 on admin/outgoing unless also those roles.
- [ ] **president** — `/portal/president` read-only counts; 404 on admin.
- [ ] **pr** — `/portal/pr` draft/publish media posts.
- [ ] **finance** — `/portal/finance` stipend records (no payment transfer).
- [ ] Signed-out user hitting `/portal/*` redirects to login.

---

## C. Division, lifecycle & release rules

- [ ] Student with **no division** does not see division-mapped offers (message mentions asking Admin).
- [ ] Offer with divisions A+B is hidden from a student in division C.
- [ ] Offer outside its **release window** does not appear as live / accepting.
- [ ] **Draft** offer hidden from students and public `/offers`.
- [ ] **Scheduled** offer only appears inside its release window; **Released** is live (window still applies if set).
- [ ] **Close applications** → Closed; **Reopen** → Released with new deadline.
- [ ] Public `/offers` still lists accepting offers (no login/division filter).
- [ ] Apply URL for wrong-division offer shows a clear notice (does not accept POST).

## C2. Membership drive

- [ ] Admin publishes a drive; non-member Google sign-in lands on `/portal/join`.
- [ ] Admin **Edit** on a drive (`?drive=`) prefills the form; Save updates that drive (does not create a duplicate).
- [ ] Cancel returns to a blank Add form.
- [ ] Submit EoI; Admin moves status; **Approved** creates/updates Members row.
- [ ] After approve, student can open `/portal` and see offers.
- [ ] Outside drive window / unpublished → join shows no open drive.

---

## D. Status, rank, nominate edge cases

- [ ] New application defaults to **Submitted**.
- [ ] Status dropdown updates Excel **Status** column (`/portal/admin/export?offer=…`).
- [ ] Rank blank clears rank; invalid values are ignored.
- [ ] Applicants sort by rank (unranked last) on Admin.
- [ ] Setting status to **Nominated** in the dropdown also enforces one nominee + starts host stage.

---

## E. Host coordination edge cases

- [ ] Demoting nominee (status off Nominated) clears host stage and removes/hides them from the active host desk as appropriate.
- [ ] “Submitted to host” is only a **record** (no email sent by the app).
- [ ] Excel **Host stage** column fills after nominate / stage changes.

---

## F. Existing baseline (regression)

- [ ] Google `@karunya.edu.in` sign-in still works.
- [ ] Offer close now / reopen with future deadline works.
- [ ] Edit offer + PDF replace/remove works.
- [ ] Download Excel + ZIP still work.
- [ ] Delete offer frees documents (confirm only on a throwaway offer).
- [ ] CSV member import still works (optional **Division** column).
- [ ] Storage / daily application caps still behave (no surprise errors on normal use).

---

## G. Notes from this test run

| Date | Tester | Result | Notes |
|---|---|---|---|
|  |  |  |  |

---

## H. Ops desks (migration 0019)

- [ ] Incoming creates a **faculty campaign**, publishes it; faculty can submit only while window open.
- [ ] Faculty without open campaign sees “no active campaign”; cannot create new offers.
- [ ] `/portal/admin/audit` shows role / EoI / campaign / outbox actions.
- [ ] `/portal/admin/outbox` queues mail; Mark sent/failed works (no SMTP).
- [ ] Role change notifies the member at `/portal/notifications`.
- [ ] `/portal/next-steps` lists role checklist; `/portal/workspace` tiles match access.
- [ ] President / HR / PR / Finance desks open for their roles only.

---

## What’s built vs next

See [feature-build-checklist.md](feature-build-checklist.md).

**Done from testing site:** statuses through membership drive, Incoming/Faculty, plus ops pack (campaigns, audit, outbox, notifications, next steps, president/pr/finance/hr, workspace).

**Still skipped / optional:** full stipend calendar engine; heavy media KV factory; SMTP for outbox.
