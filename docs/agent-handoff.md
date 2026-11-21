# Agent handoff — continue from CLI session

**Repo:** `D:\iaeste-lc-karunya` (Astro 7 + Cloudflare Workers / D1 / KV)  
**Product:** IAESTE LC Karunya portal (ours). Testing site = ideas only, not a rewrite.  
**Mode that was active:** Ponytail (smallest complete change). Prefer that unless told otherwise.  
**Last built (local):** migration `0018` applied; `npm run check:verify` passed.  
**Ship still needed if not done:** `npm run db:remote` then deploy (migrations through `0018`).

## How to continue in Cursor IDE

1. **File → Open Folder** → `D:\iaeste-lc-karunya` (same git repo).
2. Start a **new Agent chat** in the IDE.
3. Paste a starter prompt like:

```
Continue portal feature port from testing site.
Read docs/agent-handoff.md, docs/feature-build-checklist.md, docs/Testing.md, CLAUDE.md.
Build the next suggested features (or ask which). Keep changes minimal; reuse existing portal patterns.
```

4. Optionally attach those files with `@docs/agent-handoff.md` `@docs/feature-build-checklist.md`.
5. **Commit + push** uncommitted work from the CLI session first if you want the IDE/cloud agent on a clean baseline (ask before committing if unsure).

Chat history from CLI does **not** auto-appear in IDE. This file + the checklist **are** the durable context.

## Conventions (do not fight these)

- Portal naming: **Incoming** (not Inbound), role `incoming`, route `/portal/incoming`.
- Roles: `member | admin | outgoing | hr | cma | incoming | faculty | super`.
- Admin also opens Outgoing / CMA / Incoming. Faculty only `/portal/faculty`.
- Pure rules in `src/lib/members.ts`; self-check via `npm run check:verify`.
- Migrations in `migrations/` (`0008`–`0018` for this port). Apply local/remote with `npm run db:local` / `npm run db:remote`.
- Free-plan guards: KV size/writes, no server-side PDF parse (`verify.ts` is browser-only).
- Explain workflows simply + deeply before big builds; often ship **2 features at a time**.
- Docs to update when shipping: `docs/feature-build-checklist.md`, `docs/Testing.md`.

## Done in this port (high level)

| Area | Where |
|------|--------|
| Application statuses + selection desk (rank/nominate) | Admin, `members.ts` |
| Richer offers + divisions + release window | Admin, portal, apply |
| Host → pre-departure → internship stages | `/portal/outgoing` |
| CMA visa library | `/portal/cma`, `/portal/visa` |
| Incoming candidates + faculty offers + AGC link | `/portal/incoming` |
| Incoming academics + enrolment + attendance/marks | `/portal/incoming` |
| Faculty self-submit | `/portal/faculty` |
| Offer lifecycle draft/scheduled/released/closed | Admin + visibility helpers |
| Membership drive + EoI | Admin `#membership`, `/portal/join` |

## Remaining from testing site

**Still todo**
- Faculty **campaigns** (self-submit exists)
- More roles with real tools: President, PR, Finance, …
- Audit log
- Email outbox
- In-portal notifications + Next Steps
- President read-only dashboard
- HR tools beyond stub
- Workspace launcher / dashboard tiles
- Drive **edit-by-id** polish (add-only form today)

**Parked (`[-]` — heavy / later)**
- Inbound stipend engine (calendar, invoices, policy)
- Media submit → verify → PR → showcase (KV pressure)

**Suggested next (checklist):** in-portal notifications / email outbox — or President/PR stubs with real tools.

## Recent migrations

- `0013` internship + CMA role/visa_guides  
- `0014` inbound_candidates (+ later role rename)  
- `0015` faculty_offers  
- `0016` inbound→incoming + academics  
- `0017` faculty submitted_by + attendance/marks  
- `0018` offer lifecycle + membership_drives / membership_eois  

SQL table `inbound_candidates` kept that name; UI says Incoming.

## Key files

- `CLAUDE.md` — commands + architecture  
- `src/lib/members.ts` — roles, stages, visibility, EoI, lifecycle  
- `src/lib/db.ts` — types, caps, `isAccepting`  
- `src/middleware.ts` — `/portal/join` open to non-members with session  
- `docs/feature-build-checklist.md` — source of truth for done/todo  
- `docs/Testing.md` — manual test checklist  

## Workflow reminders for next builds

1. **Notifications / email:** needs a send path (Workers + provider); start with in-portal store if email is deferred.  
2. **Finance / media:** only if user explicitly un-parks; media hits free KV limits.  
3. Prefer extending existing desks (`admin`, `incoming`, …) over new frameworks.
