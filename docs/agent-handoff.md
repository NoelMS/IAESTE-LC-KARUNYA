# Agent handoff — continue in Cursor IDE

**Repo:** `D:\iaeste-lc-karunya` (Astro 7 + Cloudflare Workers / D1 / KV)  
**Product:** IAESTE LC Karunya portal (ours). Testing site = ideas only.  
**Mode:** Ponytail (smallest complete change) until user says stop.  
**Last built (local):** migration `0019` applied; `npm run check:verify` passed.  
**You must still:** `npm run db:remote` then deploy (through `0019`) before production use.

## Open this folder in IDE

1. **File → Open Folder** → `D:\iaeste-lc-karunya`
2. New Agent chat. Paste:

```
Continue IAESTE LC Karunya portal.
Read docs/agent-handoff.md, docs/feature-build-checklist.md, docs/Testing.md.
Ops pack (0019) is done locally — do not rebuild it.
Next: only what I ask, or optional polish listed in handoff.
Keep diffs minimal; reuse portal patterns. Ponytail unless I say stop.
```

3. Attach `@docs/agent-handoff.md` `@docs/feature-build-checklist.md` if useful.
4. Commit from CLI/IDE only when you ask — uncommitted ops work may still be local.

CLI chat history does **not** carry over. This file + checklist are the durable context.

## Conventions

- UI name **Incoming** (not Inbound). SQL table may still be `inbound_candidates`.
- Roles: `member | admin | outgoing | hr | cma | incoming | faculty | president | pr | finance | super`
- Admin also opens Outgoing / CMA / Incoming. Super opens everything; super home → `/portal/workspace`.
- Pure rules: `src/lib/members.ts`. Check: `npm run check:verify`.
- Migrations `0008`–`0019`. Local/remote: `npm run db:local` / `npm run db:remote`.
- Free plan: no SMTP (outbox is queue + manual mark); lean media links only; KV caps in `db.ts`.
- Update `docs/feature-build-checklist.md` + `docs/Testing.md` when shipping.

## Done (ops pack — do not redo)

| Area | Path / note |
|------|-------------|
| Faculty campaigns | `/portal/incoming/campaigns`; faculty submit needs open published window |
| Audit log | `/portal/admin/audit` + `writeAudit` on key Admin/EoI/role/campaign/outbox/PR/finance actions |
| Email outbox | `/portal/admin/outbox` — queue only |
| Notifications | `/portal/notifications` (role-change + EoI approve notify) |
| Next Steps | `/portal/next-steps` via `nextStepsFor` |
| Workspace tiles | `/portal/workspace` |
| President | `/portal/president` read-only counts |
| HR | `/portal/hr` directory + drives + EoI list (no approve) |
| PR | `/portal/pr` media_posts draft/publish |
| Finance | `/portal/finance` stipend_records (no bank transfer) |

Also earlier: statuses, selection, host/travel/internship, CMA, Incoming academics, faculty self-submit, lifecycle, membership drive/EoI.

## Optional next (only if asked)

- Wire more `writeAudit` / `writeNotification` (nominate, host stage, …)
- SMTP provider for outbox (currently manual Mark sent)
- Un-park: full stipend calendar engine; heavy media KV factory
- Commit + `db:remote` + deploy

## Just shipped (local)

- Membership drive **edit-by-id** on `/portal/admin#membership` (`?drive=<id>` Edit → prefill → upsert).

## Migrations

- `0013`–`0018` — internship/CMA/Incoming/faculty/lifecycle/membership  
- **`0019`** — roles rebuild (president/pr/finance), `faculty_campaigns`, `audit_log`, `notifications`, `email_outbox`, `media_posts`, `stipend_records`, `faculty_offers.campaign_id`

## Key files

- `CLAUDE.md` — commands  
- `src/lib/members.ts` — roles, `canAccess`, `home`, campaigns, next steps, workspace tiles  
- `src/lib/db.ts` — types + `writeAudit` / `writeNotification` / `queueEmail`  
- `src/middleware.ts` — portfolio gate via `canAccess`  
- `docs/feature-build-checklist.md` — done/todo source of truth  
- `docs/Testing.md` — section **H. Ops desks**

## First actions in IDE (recommended)

1. Confirm folder is `D:\iaeste-lc-karunya`.
2. Run `npm run check:verify` once.
3. If deploying: `npm run db:remote` then your usual deploy.
4. Smoke-test section H in `docs/Testing.md` with real Google roles.
