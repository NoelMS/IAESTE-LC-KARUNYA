# Portal feature checklist — testing site → our IAESTE portal

Mark the last column **Keep**, **Later**, or **Skip**.

Our target roles: President | Super | Head Exchange (TBD) | Incoming | Outgoing | PR | Finance | ITDA (TBD) | Admin | HR | CMA

Role mapping suggestions from the testing site:
- testing Inbound → **Incoming**
- testing Outbound → **Outgoing**
- testing Consular Member Affairs → **CMA**
- testing Student Administrator → **Admin**
- testing Super Administrator → **Super** (platform) — **ITDA** may own tech pieces (users/audit/email) once you decide
- testing Public Relations → **PR**
- testing Finance → **Finance**
- testing Human Resources → **HR**
- testing President → **President**
- **Head Exchange**: TBD (likely offer release + selection, formerly Student Admin ops)

Free-plan constraints (our Cloudflare setup): KV ~1 GB / 1,000 writes/day; Worker CPU ~10 ms/request on free plan; browser-side PDF checks already used for that reason.

| Feature | Who in testing portal | Proposed owner (our roles) | Free-plan note | Keep / Later / Skip |
|---|---|---|---|---|
| Membership drive (create window, fee, instructions) | Super Admin | Super / Admin | Low DB writes; OK on free plan |  |
| Membership EoI review queue (payment verify / approve / reject) | Super / Student Admin | Admin | Low |  |
| Student membership gate (non-members cannot see offers) | All student routes | All roles (rule) | None |  |
| Faculty offer campaign + faculty submit form | Super + Faculty | Skip or later — no faculty portal in Astro yet | Medium forms |  |
| Faculty offer review → Ready for AGC | Student Admin / Super | Head Exchange (TBD) / Admin | Low |  |
| Offer release register (draft→released, PDF, divisions, source, mode) | Student Admin / Super | Head Exchange (TBD) / Admin | KV for PDFs — already have offers+pdf_key |  |
| Division-mapped offer visibility for students | Member offers page | member + Admin | Needs member.division column |  |
| Application status pipeline (Submitted…Nominated) beyond Selected tick | Student Admin | Admin | Schema change on applications |  |
| Selection desk: rank + nominate exactly one | Student Admin / Super | Admin / Head Exchange (TBD) | Low |  |
| Host coordination stages after nomination | Student Admin / Super | Outgoing | New table; low writes |  |
| Pre-departure / travel clearance stages | Outbound-related | Outgoing / CMA | New table + file uploads → KV pressure |  |
| Consular visa guidance library (per country) | CMA | CMA | Static-ish content; OK |  |
| Outbound internship progress / completion | Outbound | Outgoing | Medium |  |
| Inbound candidate intake + academics | Inbound | Incoming | Large module; many tables |  |
| Inbound stipend finance (calendar, attendance, invoices, policy) | Finance / Faculty / Super | Finance | Complex; no real payments — still heavy UI |  |
| Media submit → verify → PR publish studio + gallery | PR + students | PR | KV heavy if storing media |  |
| People & roles admin | Super | ITDA (TBD) / Super | We already have members CSV + roles |  |
| Audit log (auth + actions) | Super | ITDA (TBD) / Super | D1 writes; keep lean |  |
| Email outbox / queued mail | Super / ops desks | ITDA (TBD) / Admin | Needs email provider; Workers-friendly |  |
| In-portal notifications + Next Steps checklist | All | All | Low |  |
| President read-only oversight dashboard | President | President | Read-only queries |  |
| HR portfolio tools | HR (sidebar thin in crawl) | HR | Unclear in testing data — confirm duties |  |
| Workspace launcher + institutional dashboard tiles | Super | Super / President | Read aggregations |  |
| CSRF + session security model | Platform | Keep Google OAuth we already have | N/A |  |

## Already in our Astro portal (do not rebuild blindly)

From graphify + `src/lib/members.ts` / portal pages:
- Google OAuth `@karunya.edu.in` + `members` table roles: `member | admin | outgoing | hr | super`
- Public `/offers` + portal apply with Factsheet/PUL/marksheet checks, applicant details, select + Excel export
- Offer open/close + India-time deadline + 2h grace
- Admin CSV member import
- Portfolio stubs: `/portal/outgoing`, `/portal/hr`, `/portal/admin`

## Opinion (what is worth copying)

**Copy soon (fits our current Offers + Admin spine):** division-mapped visibility, richer offer metadata (source/mode), application status pipeline past a single Selected flag, selection/nomination desk, host-coordination stages on Outgoing, audit log, President read-only overview.

**Later:** membership drive (replace CSV), travel/visa clearance, visa library, notifications/email outbox.

**Skip or keep out of this Workers app unless you get paid plan + clear owners:** inbound stipend engine, faculty-offer campaigns, PR publish-to-social CLI, full media pipeline with large uploads. Those are whole products; the testing portal also admits they only *record* real-world actions.

**Security takeaway from the crawl:** enforce authorization in the server/router (we already redirect in middleware). Do not rely on hiding sidebar links — the testing site soft-opens many admin URLs to other logged-in roles.

## Appendix — Record Received Offer form (`offer-release-form`)

Captured as Super Admin. Fields that matter if we deepen our offer model:

| Field | Type | Required | Notes |
|---|---|---|---|
| `offer_number` | text | yes | |
| `source_type` | select | yes | Exchange Offer / Global Offer / Reserved Offer |
| `mode_of_internship` | select | yes | Regular / FCFS / COBE / Remote |
| `country` | text | yes | |
| `host_organisation` | text | yes | |
| `offer_title` | text | yes | |
| `field_of_work` | text | yes | |
| `duration_text` | text | yes | free text period |
| `application_deadline` | datetime-local | yes | |
| `nomination_deadline` | datetime-local | yes | must be ≥ application deadline |
| `offer_form` | file (PDF) | yes | official IAESTE Offer PDF |
| `cv_requirement` | select | no | Not required / Optional / Required |
| `transcript_requirement` | select | no | same |
| `motivation_requirement` | select | no | same |
| `factsheet_requirement` | select | no | same |
| `divisions[]` | checkboxes | yes (≥1) | Karunya division list |
| `release_start_at` / `release_end_at` | datetime-local | no | student visibility window |

## Docs index

- [portal-modules-assessment.md](portal-modules-assessment.md) — modules + opinion
- [portal-roles-can-cant.md](portal-roles-can-cant.md) — per login can/cannot
- [portal-walkthrough.md](portal-walkthrough.md) — full page dump
- [global-internship-portal-analysis.md](global-internship-portal-analysis.md) — earlier analysis
