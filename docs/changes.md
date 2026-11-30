# Portal changes log

Detailed record of product behaviour changes (why, before, after, use case).  
Newest first.

---

## 2026-11-21 — PR **gallery upload** by film (Outgoing / Incoming / Events / Culture)

### What it was
Public `/gallery` films were fed only by code: drop files in `src/assets/`, edit `src/data/gallery.ts`, redeploy. PR desk could only save social **link** posts — no image upload into those films.

### What it contributed
Static Astro assets = fast, designed gallery. No non-dev path to add photos.

### What it is now
- PR (`/portal/pr`): pick a **film/category**, upload JPG/PNG (max 3 MB), title/place/year/alt, draft or **Publish**.
- Published photos appear on `/gallery` in that film alongside existing coded photos.
- Public images: `/gallery/img/:id`. PR draft preview: `/portal/pr/img/:id`.
- Migration `0020_gallery_photos`; bytes count toward storage cap.

### Use case
PR selects **Outgoing**, uploads a placement photo, checks Publish → opens `/gallery` → Outgoing reel includes the new frame. No code change.

### AWS note
Built on current **Cloudflare D1 + KV (`FILES`)**. College **AWS** deploy will need an equivalent object store (e.g. S3) and DB for `gallery_photos` when you move off Workers — same product behaviour, different bindings. No AWS rewrite in this change.

### Files
- `migrations/0020_gallery_photos.sql`
- `src/pages/portal/pr.astro`, `src/pages/portal/pr/img/[id].ts`
- `src/pages/gallery.astro`, `src/pages/gallery/img/[id].ts`
- `src/lib/files.ts`, `db.ts`, `members.ts`

---

## 2026-11-21 — PUL: turn off parent/mentor **signature image** check

### What it was
`checkPul` required the Parent Undertaking Letter to contain at least **two images beyond the template logos** (treated as parent + mentor signatures). Files without enough images were rejected in the browser before upload.

### What it contributed
Rough gate so blank templates without pasted signature images failed early. It could not tell a real signature from any other picture; Admin still reviews the file.

### What it is now
That image-count check is **off**. PUL still validates readable text, Undertaking template, offer number, country, and duration vs the offer. Signatures are not auto-checked; committee reviews manually.

### Use case
Student uploads a filled PUL that matches offer number/country/duration but has not embedded signature images yet (or signatures are ink-on-scan). Apply proceeds; Admin verifies signatures later.

### Files
- `src/lib/verify.ts` — comment out / skip signature image rule  
- `src/lib/verify.check.ts` — assert signatures error is absent  

---

## 2026-11-21 — Offers visible to **all members**; division is a **filter**, not a gate

### What it was
Admin “eligible divisions” hid offers from students outside those divisions. A student in AIML could not see (or apply to) an offer tagged only CSE. Blank division on the member often meant seeing nothing useful.

### What it contributed (previous intent)
Match the testing-site pattern: map offers to departments so only “relevant” students apply.

### What it is now
- Every **member** sees every **Released** offer (until deadline + grace), regardless of division tags.
- Admin division checkboxes are optional **tags** for filtering, not access control.
- Portal home has **Filter by division tag** (All / each division; “my division” labelled when set).
- Apply page no longer blocks “wrong division.”
- Untagged offers appear under **All**; they do not appear when a specific division filter is selected.

### Use case scenario
1. Admin releases a Germany internship tagged **Artificial Intelligence and Machine Learning**.
2. A Mechanical student still sees it under **All offers** and can apply.
3. An AIML student can choose filter **Artificial Intelligence and Machine Learning** to narrow the list to tagged offers (plus use All anytime).

### Files touched
- `src/lib/members.ts` — `offerVisibleTo` ignores division; added `offerMatchesDivisionFilter`
- `src/pages/portal/index.astro` — filter UI
- `src/pages/portal/apply/[id].astro` — remove wrong-division block
- `src/components/OfferFields.astro` / `admin.astro` — optional tags
- `src/lib/verify.check.ts`, `docs/Testing.md`

---

## 2026-11-21 — Removed offer **release window** (opens / closes)

### What it was
Admin could set optional **Release opens** and **Release closes** (India datetime) on an outbound offer, separate from the application **deadline**.

Visibility / apply rules previously required **all** of:
1. Lifecycle allowing show (`scheduled` or `released`)
2. Current time inside the release window (if set)
3. Before deadline + grace
4. Student division match

So an offer could still show a future **deadline**, but disappear (or never appear) because **Release closes** had passed — or stay hidden until **Release opens**.

### What it contributed (previous intent)
Borrowed from the testing-site “offer release” module: soft-launch / timed visibility without changing the printed deadline. Example: show only during a fair weekend while deadline text said end of month.

In practice for LC Karunya this caused confusion: two clocks, easy to set wrong, students blocked while “deadline” still looked open.

### What it is now
- **Release opens / Release closes** removed from the Admin offer form.
- Saving an offer **clears** those DB columns (legacy columns kept empty so old windows cannot come back).
- A **Released** offer is live for eligible divisions from the moment Admin sets lifecycle to **Released**, until **deadline + grace period**.
- **Draft** / **Scheduled** = prep, not shown to students.
- **Closed** = not accepting.
- Public `/offers` and portal apply use the same rule: Released + before deadline grace.

### Use case scenario (current)

1. Admin prepares an offer as **Draft** or **Scheduled** (students cannot see it).
2. When ready, Admin sets lifecycle to **Released**, deadline **30 Nov 2026, 11:59 PM** India, picks divisions.
3. Eligible members see it on `/portal` immediately and can **Apply**.
4. They may apply until the deadline; the portal still accepts for the configured **grace hours** after that, then it stops accepting.
5. Admin may set lifecycle to **Closed** earlier if needed.

No second “release closes” clock.

### Files touched
- `src/lib/members.ts` — `offerVisibleTo` (no window); removed `isReleasedNow`
- `src/lib/db.ts` — `isAccepting` = Released + deadline grace only
- `src/components/OfferFields.astro` — UI fields + help text
- `src/pages/portal/admin.astro` — no window validation; always save blank window columns
- `src/lib/verify.check.ts` — updated asserts
- `docs/Testing.md` / `docs/feature-build-checklist.md` — aligned

### Deploy note
Redeploy Workers. No new migration required (columns remain, unused). Re-save existing offers in Admin if they still had old window values you want cleared (saves blank them).
