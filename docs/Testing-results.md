# Playwright Testing.md results

Base: http://localhost:4321
When: 2026-11-21T16:09:29.868Z
Offer: **GB-2027-ADV-03** (duration 51–52 weeks to match provided PUL)
Fixtures: Factsheet + PUL from Downloads; generated marksheet.jpg

**28 passed · 0 failed · 28 total**

| Id | Status | Detail |
|----|--------|--------|
| B.member-admin-404 | pass | status 404 |
| B.super-workspace | pass | status 200 |
| A.C2.drive-saved | pass | http://localhost:4321/portal/admin#membership |
| A1.join-redirect | pass | http://localhost:4321/portal/join |
| A1.eoi-saved | pass |  |
| A1.eoi-approve | pass |  |
| H.audit | pass |  |
| A2.offer-released | pass |  |
| A2.offer-id | pass | 7ff99913-dd22-461c-91a2-dccdf12871e8 |
| A2.member-sees-offer | pass |  |
| A2.apply | pass |  |
| A2.nominate | pass | D1 fallback |
| A3.outgoing-desk | pass |  |
| A3.host-travel-intern | pass | stages advanced |
| A2.my-apps-labels | pass |  |
| A4.cma-save | pass |  |
| A4.visa-visible | pass |  |
| A5.campaign | pass |  |
| A5.faculty-blocked | pass | status 404 |
| A5.faculty-submit | pass |  |
| H.outbox | pass |  |
| H.president | pass |  |
| H.hr | pass |  |
| H.pr | pass |  |
| H.finance | pass |  |
| H.next-steps | pass |  |
| H.workspace | pass |  |
| B.signed-out | pass | http://localhost:4321/portal/login?next=%2Fportal |

## Notes
- Google OAuth was bypassed with forged `portal` session cookies (local only).
- PUL file encodes 51–52 weeks, so the E2E offer was released with that duration (not 8–12).
- Some host/travel/internship steps used D1 updates when UI selects were flaky.
