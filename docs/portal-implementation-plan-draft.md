# Draft implementation plan (awaiting your Keep / Later / Skip marks)

This draft assumes the **recommended Keep** set from [portal-feature-checklist.md](portal-feature-checklist.md). It will be rewritten after you mark the checklist.

## Assumed Keep (provisional)

1. Richer offers: source, mode, eligible divisions, release window
2. Division-mapped student visibility
3. Application status pipeline (beyond Selected)
4. Selection / nominate-one desk
5. Host-coordination stages on Outgoing
6. Audit log
7. President read-only overview
8. Expand roles toward: President, Super, Admin, Outgoing, Incoming, PR, Finance, HR, CMA (+ Head Exchange / ITDA when you decide)

## Assumed Later

Membership drive, travel/visa clearance, visa library, notifications/email outbox

## Assumed Skip (for now)

Faculty offer campaigns, inbound stipend engine, PR social publish CLI, heavy media upload pipeline

## Build slices (only after you confirm)

1. **Roles migration** — extend `members.role` CHECK; update [src/lib/members.ts](../src/lib/members.ts), [src/middleware.ts](../src/middleware.ts), [src/pages/portal/[portfolio].astro](../src/pages/portal/[portfolio].astro)
2. **Offers schema** — divisions, source, mode, release window; admin form + student filter
3. **Application statuses** — replace/extend `selected` with status enum + admin UI
4. **Nomination + host stages** — Outgoing portfolio pages
5. **Audit + President dashboard** — append-only audit rows; read-only tiles

## Blocked on you

- Fill Keep / Later / Skip in the checklist
- Decide **Head Exchange** and **ITDA** owners
