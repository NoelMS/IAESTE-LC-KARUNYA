# Testing portal — what each login can and cannot do

**Crawled:** 2026-11-17T08:38:10.707Z with Playwright (read-only).
**Important:** the site mostly **hides** links in the sidebar by role. Direct URL probes often still **open** the page HTML for other authenticated users (soft gating). Below, **Intended** = home + sidebar. **Hard-blocked** = seed URL redirected away. Treat soft-open admin pages as a security debt if this system goes live.

Companion deep dump: [portal-walkthrough.md](portal-walkthrough.md). Prior structural analysis: [global-internship-portal-analysis.md](global-internship-portal-analysis.md).

## Super Administrator (`super_admin`)

- **Lands on:** `dashboard`
- **Intended modules (sidebar + home):** `audit`, `consular-library`, `dashboard`, `faculty-campaign`, `faculty-offers`, `iaeste-email-outbox`, `iaeste-media-admin`, `iaeste-media-gallery`, `iaeste-media-pr`, `iaeste-my-notifications`, `iaeste-nomination-dashboard`, `iaeste-outbound-internships`, `iaeste-travel-dashboard`, `inbound-academics`, `inbound-admin`, `inbound-finance`, `inbound-finance-calendar`, `inbound-finance-faculty`, `inbound-finance-invoices`, `inbound-finance-policy`, `inbound-media`, `offer-applications`, `offer-release`, `offer-selection`, `superadmin-applications`, `superadmin-drive`, `superadmin-security`, `superadmin-users`, `workspace`

### Can do (intended)
- **Membership:** `superadmin-drive`, `superadmin-applications` — Membership drives, EoI review (Submitted → Payment Verification → Clarification → Approved/Rejected → Activate). Gates student offer access.
- **Faculty Offers:** `faculty-campaign`, `faculty-offers` — Internal exchange offers from faculty. Never enter the student catalogue. Feed Inbound when Ready for AGC.
- **Opportunities / Offer Release:** `offer-release`, `offer-applications` — Record/classify/release international offers with PDF + division mapping. Students apply only to released, in-window, division-matched offers.
- **Selection:** `offer-selection` — Evidence-backed ranking; confirm exactly one nominee per offer.
- **Host Coordination:** `iaeste-nomination-dashboard` — Documents → submit to host (recorded, not auto-sent) → host accepted/rejected.
- **Travel & Visa:** `iaeste-travel-dashboard`, `consular-library` — Pre-departure evidence + clearance. Consular library is guidance-only.
- **Outbound Internships:** `iaeste-outbound-internships` — Arrival → progress → completion after host acceptance + clearance.
- **Inbound:** `inbound-admin`, `inbound-academics`, `inbound-media` — Incoming students against Ready-for-AGC faculty offers; academics and inbound media.
- **Finance (inbound stipends):** `inbound-finance`, `inbound-finance-invoices`, `inbound-finance-faculty`, `inbound-finance-calendar`, `inbound-finance-policy` — ₹10k − ₹5k accommodation stipend engine. Records invoices; does not transfer money.
- **Media:** `iaeste-media-gallery`, `iaeste-media-admin`, `iaeste-media-pr`, `inbound-media` — Submit → verify → approve → showcase. External publish via server CLI credentials.
- **Administration:** `superadmin-users`, `audit`, `superadmin-security`, `iaeste-email-outbox`, `iaeste-my-notifications`, `workspace`, `dashboard` — People/roles, audit log, security password, email outbox, notifications, workspace launcher.

### Cannot do (hard redirects observed)
- `member-dashboard → not-member`
- `membership-status → not-member`

### Soft-open by direct URL (not in sidebar; page still loaded)
`faculty-dashboard`, `faculty-offer-form`, `iaeste-media-submit`, `iaeste-my-internship`, `iaeste-my-progress`, `iaeste-next-steps`, `inbound-faculty`, `not-member`, `offers`, `portfolio?portfolio=president`, `student-applications`

## Student Administrator (`student_administrator`)

- **Lands on:** `portfolio?portfolio=student_administrator`
- **Intended modules (sidebar + home):** `admin-applications`, `dashboard`, `faculty-offers`, `iaeste-media-gallery`, `iaeste-media-submit`, `iaeste-my-internship`, `iaeste-my-notifications`, `iaeste-nomination-dashboard`, `iaeste-travel-dashboard`, `membership-status`, `offer-applications`, `offer-release`, `offer-selection`, `offers`, `portfolio`, `student-applications`, `workspace`

### Can do (intended)
- **Membership:** `membership-status`, `admin-applications` — Membership drives, EoI review (Submitted → Payment Verification → Clarification → Approved/Rejected → Activate). Gates student offer access.
- **Faculty Offers:** `faculty-offers` — Internal exchange offers from faculty. Never enter the student catalogue. Feed Inbound when Ready for AGC.
- **Opportunities / Offer Release:** `offer-release`, `offer-applications`, `offers`, `student-applications` — Record/classify/release international offers with PDF + division mapping. Students apply only to released, in-window, division-matched offers.
- **Selection:** `offer-selection` — Evidence-backed ranking; confirm exactly one nominee per offer.
- **Host Coordination:** `iaeste-nomination-dashboard` — Documents → submit to host (recorded, not auto-sent) → host accepted/rejected.
- **Travel & Visa:** `iaeste-travel-dashboard` — Pre-departure evidence + clearance. Consular library is guidance-only.
- **Outbound Internships:** `iaeste-my-internship` — Arrival → progress → completion after host acceptance + clearance.
- **Media:** `iaeste-media-gallery`, `iaeste-media-submit` — Submit → verify → approve → showcase. External publish via server CLI credentials.
- **Administration:** `iaeste-my-notifications`, `workspace`, `dashboard` — People/roles, audit log, security password, email outbox, notifications, workspace launcher.

### Cannot do (hard redirects observed)
- `dashboard → portfolio?portfolio=student_administrator`
- `membership-status → member-dashboard`
- `not-member → member-dashboard`

### Soft-open by direct URL (not in sidebar; page still loaded)
`audit`, `consular-library`, `faculty-campaign`, `faculty-dashboard`, `faculty-offer-form`, `iaeste-email-outbox`, `iaeste-media-admin`, `iaeste-media-pr`, `iaeste-my-progress`, `iaeste-next-steps`, `iaeste-outbound-internships`, `inbound-academics`, `inbound-admin`, `inbound-faculty`, `inbound-finance`, `inbound-finance-calendar`, `inbound-finance-faculty`, `inbound-finance-invoices`, `inbound-finance-policy`, `inbound-media`, `member-dashboard`, `superadmin-applications`, `superadmin-drive`, `superadmin-security`, `superadmin-users`

## Faculty Researcher (`faculty_researcher`)

- **Lands on:** `faculty-dashboard`
- **Intended modules (sidebar + home):** `dashboard`, `faculty-dashboard`, `faculty-offer-form`, `iaeste-media-gallery`, `iaeste-my-notifications`, `inbound-academics`, `inbound-faculty`, `inbound-finance-faculty`, `workspace`

### Can do (intended)
- **Faculty Offers:** `faculty-dashboard`, `faculty-offer-form` — Internal exchange offers from faculty. Never enter the student catalogue. Feed Inbound when Ready for AGC.
- **Inbound:** `inbound-academics`, `inbound-faculty` — Incoming students against Ready-for-AGC faculty offers; academics and inbound media.
- **Finance (inbound stipends):** `inbound-finance-faculty` — ₹10k − ₹5k accommodation stipend engine. Records invoices; does not transfer money.
- **Media:** `iaeste-media-gallery` — Submit → verify → approve → showcase. External publish via server CLI credentials.
- **Administration:** `iaeste-my-notifications`, `workspace`, `dashboard` — People/roles, audit log, security password, email outbox, notifications, workspace launcher.

### Cannot do (hard redirects observed)
- `dashboard → faculty-dashboard`
- `faculty-offer-form → faculty-dashboard`
- `member-dashboard → not-member`
- `membership-status → not-member`

### Soft-open by direct URL (not in sidebar; page still loaded)
`audit`, `consular-library`, `faculty-campaign`, `faculty-offers`, `iaeste-email-outbox`, `iaeste-media-admin`, `iaeste-media-pr`, `iaeste-media-submit`, `iaeste-my-internship`, `iaeste-my-progress`, `iaeste-next-steps`, `iaeste-nomination-dashboard`, `iaeste-outbound-internships`, `iaeste-travel-dashboard`, `inbound-admin`, `inbound-finance`, `inbound-finance-calendar`, `inbound-finance-invoices`, `inbound-finance-policy`, `inbound-media`, `not-member`, `offer-applications`, `offer-release`, `offer-selection`, `offers`, `portfolio?portfolio=president`, `student-applications`, `superadmin-applications`, `superadmin-drive`, `superadmin-security`, `superadmin-users`

## President (`president`)

- **Lands on:** `portfolio?portfolio=president`
- **Intended modules (sidebar + home):** `admin-applications`, `dashboard`, `faculty-offers`, `iaeste-media-gallery`, `iaeste-media-submit`, `iaeste-my-internship`, `iaeste-my-notifications`, `inbound-overview`, `membership-status`, `offer-applications`, `offer-release`, `offer-selection`, `offers`, `portfolio`, `student-applications`, `workspace`

### Can do (intended)
- **Membership:** `membership-status`, `admin-applications` — Membership drives, EoI review (Submitted → Payment Verification → Clarification → Approved/Rejected → Activate). Gates student offer access.
- **Faculty Offers:** `faculty-offers` — Internal exchange offers from faculty. Never enter the student catalogue. Feed Inbound when Ready for AGC.
- **Opportunities / Offer Release:** `offer-release`, `offer-applications`, `offers`, `student-applications` — Record/classify/release international offers with PDF + division mapping. Students apply only to released, in-window, division-matched offers.
- **Selection:** `offer-selection` — Evidence-backed ranking; confirm exactly one nominee per offer.
- **Outbound Internships:** `iaeste-my-internship` — Arrival → progress → completion after host acceptance + clearance.
- **Inbound:** `inbound-overview` — Incoming students against Ready-for-AGC faculty offers; academics and inbound media.
- **Media:** `iaeste-media-gallery`, `iaeste-media-submit` — Submit → verify → approve → showcase. External publish via server CLI credentials.
- **Administration:** `iaeste-my-notifications`, `workspace`, `dashboard` — People/roles, audit log, security password, email outbox, notifications, workspace launcher.

### Cannot do (hard redirects observed)
- `dashboard → portfolio?portfolio=president`
- `membership-status → member-dashboard`
- `not-member → member-dashboard`

### Soft-open by direct URL (not in sidebar; page still loaded)
`audit`, `consular-library`, `faculty-campaign`, `faculty-dashboard`, `faculty-offer-form`, `iaeste-email-outbox`, `iaeste-media-admin`, `iaeste-media-pr`, `iaeste-my-progress`, `iaeste-next-steps`, `iaeste-nomination-dashboard`, `iaeste-outbound-internships`, `iaeste-travel-dashboard`, `inbound-academics`, `inbound-admin`, `inbound-faculty`, `inbound-finance`, `inbound-finance-calendar`, `inbound-finance-faculty`, `inbound-finance-invoices`, `inbound-finance-policy`, `inbound-media`, `member-dashboard`, `superadmin-applications`, `superadmin-drive`, `superadmin-security`, `superadmin-users`

## Inbound Head (`inbound`)

- **Lands on:** `inbound-admin`
- **Intended modules (sidebar + home):** `dashboard`, `iaeste-media-gallery`, `iaeste-media-submit`, `iaeste-my-internship`, `iaeste-my-notifications`, `inbound-academics`, `inbound-admin`, `inbound-finance`, `inbound-finance-calendar`, `inbound-media`, `membership-status`, `offers`, `student-applications`, `workspace`

### Can do (intended)
- **Membership:** `membership-status` — Membership drives, EoI review (Submitted → Payment Verification → Clarification → Approved/Rejected → Activate). Gates student offer access.
- **Opportunities / Offer Release:** `offers`, `student-applications` — Record/classify/release international offers with PDF + division mapping. Students apply only to released, in-window, division-matched offers.
- **Outbound Internships:** `iaeste-my-internship` — Arrival → progress → completion after host acceptance + clearance.
- **Inbound:** `inbound-admin`, `inbound-academics`, `inbound-media` — Incoming students against Ready-for-AGC faculty offers; academics and inbound media.
- **Finance (inbound stipends):** `inbound-finance`, `inbound-finance-calendar` — ₹10k − ₹5k accommodation stipend engine. Records invoices; does not transfer money.
- **Media:** `iaeste-media-gallery`, `iaeste-media-submit`, `inbound-media` — Submit → verify → approve → showcase. External publish via server CLI credentials.
- **Administration:** `iaeste-my-notifications`, `workspace`, `dashboard` — People/roles, audit log, security password, email outbox, notifications, workspace launcher.

### Cannot do (hard redirects observed)
- `dashboard → inbound-admin`
- `membership-status → member-dashboard`
- `not-member → member-dashboard`

### Soft-open by direct URL (not in sidebar; page still loaded)
`audit`, `consular-library`, `faculty-campaign`, `faculty-dashboard`, `faculty-offer-form`, `faculty-offers`, `iaeste-email-outbox`, `iaeste-media-admin`, `iaeste-media-pr`, `iaeste-my-progress`, `iaeste-next-steps`, `iaeste-nomination-dashboard`, `iaeste-outbound-internships`, `iaeste-travel-dashboard`, `inbound-faculty`, `inbound-finance-faculty`, `inbound-finance-invoices`, `inbound-finance-policy`, `member-dashboard`, `offer-applications`, `offer-release`, `offer-selection`, `portfolio?portfolio=president`, `superadmin-applications`, `superadmin-drive`, `superadmin-security`, `superadmin-users`

## Outbound Head (`outbound`)

- **Lands on:** `iaeste-outbound-internships`
- **Intended modules (sidebar + home):** `dashboard`, `iaeste-media-gallery`, `iaeste-media-submit`, `iaeste-my-internship`, `iaeste-my-notifications`, `iaeste-outbound-internships`, `membership-status`, `offers`, `student-applications`, `workspace`

### Can do (intended)
- **Membership:** `membership-status` — Membership drives, EoI review (Submitted → Payment Verification → Clarification → Approved/Rejected → Activate). Gates student offer access.
- **Opportunities / Offer Release:** `offers`, `student-applications` — Record/classify/release international offers with PDF + division mapping. Students apply only to released, in-window, division-matched offers.
- **Outbound Internships:** `iaeste-outbound-internships`, `iaeste-my-internship` — Arrival → progress → completion after host acceptance + clearance.
- **Media:** `iaeste-media-gallery`, `iaeste-media-submit` — Submit → verify → approve → showcase. External publish via server CLI credentials.
- **Administration:** `iaeste-my-notifications`, `workspace`, `dashboard` — People/roles, audit log, security password, email outbox, notifications, workspace launcher.

### Cannot do (hard redirects observed)
- `dashboard → iaeste-outbound-internships`
- `membership-status → member-dashboard`
- `not-member → member-dashboard`

### Soft-open by direct URL (not in sidebar; page still loaded)
`audit`, `consular-library`, `faculty-campaign`, `faculty-dashboard`, `faculty-offer-form`, `faculty-offers`, `iaeste-email-outbox`, `iaeste-media-admin`, `iaeste-media-pr`, `iaeste-my-progress`, `iaeste-next-steps`, `iaeste-nomination-dashboard`, `iaeste-travel-dashboard`, `inbound-academics`, `inbound-admin`, `inbound-faculty`, `inbound-finance`, `inbound-finance-calendar`, `inbound-finance-faculty`, `inbound-finance-invoices`, `inbound-finance-policy`, `inbound-media`, `member-dashboard`, `offer-applications`, `offer-release`, `offer-selection`, `portfolio?portfolio=president`, `superadmin-applications`, `superadmin-drive`, `superadmin-security`, `superadmin-users`

## Consular Member Affairs (CMA) (`consular_member_affairs`)

- **Lands on:** `consular-library`
- **Intended modules (sidebar + home):** `consular-library`, `dashboard`, `iaeste-media-gallery`, `iaeste-media-submit`, `iaeste-my-internship`, `iaeste-my-notifications`, `membership-status`, `offers`, `student-applications`, `workspace`

### Can do (intended)
- **Membership:** `membership-status` — Membership drives, EoI review (Submitted → Payment Verification → Clarification → Approved/Rejected → Activate). Gates student offer access.
- **Opportunities / Offer Release:** `offers`, `student-applications` — Record/classify/release international offers with PDF + division mapping. Students apply only to released, in-window, division-matched offers.
- **Travel & Visa:** `consular-library` — Pre-departure evidence + clearance. Consular library is guidance-only.
- **Outbound Internships:** `iaeste-my-internship` — Arrival → progress → completion after host acceptance + clearance.
- **Media:** `iaeste-media-gallery`, `iaeste-media-submit` — Submit → verify → approve → showcase. External publish via server CLI credentials.
- **Administration:** `iaeste-my-notifications`, `workspace`, `dashboard` — People/roles, audit log, security password, email outbox, notifications, workspace launcher.

### Cannot do (hard redirects observed)
- `dashboard → consular-library`
- `membership-status → member-dashboard`
- `not-member → member-dashboard`

### Soft-open by direct URL (not in sidebar; page still loaded)
`audit`, `faculty-campaign`, `faculty-dashboard`, `faculty-offer-form`, `faculty-offers`, `iaeste-email-outbox`, `iaeste-media-admin`, `iaeste-media-pr`, `iaeste-my-progress`, `iaeste-next-steps`, `iaeste-nomination-dashboard`, `iaeste-outbound-internships`, `iaeste-travel-dashboard`, `inbound-academics`, `inbound-admin`, `inbound-faculty`, `inbound-finance`, `inbound-finance-calendar`, `inbound-finance-faculty`, `inbound-finance-invoices`, `inbound-finance-policy`, `inbound-media`, `member-dashboard`, `offer-applications`, `offer-release`, `offer-selection`, `portfolio?portfolio=president`, `superadmin-applications`, `superadmin-drive`, `superadmin-security`, `superadmin-users`

## Public Relations (`public_relations`)

- **Lands on:** `iaeste-media-pr`
- **Intended modules (sidebar + home):** `dashboard`, `iaeste-media-admin`, `iaeste-media-gallery`, `iaeste-media-pr`, `iaeste-media-submit`, `iaeste-my-internship`, `iaeste-my-notifications`, `inbound-media`, `membership-status`, `offers`, `student-applications`, `workspace`

### Can do (intended)
- **Membership:** `membership-status` — Membership drives, EoI review (Submitted → Payment Verification → Clarification → Approved/Rejected → Activate). Gates student offer access.
- **Opportunities / Offer Release:** `offers`, `student-applications` — Record/classify/release international offers with PDF + division mapping. Students apply only to released, in-window, division-matched offers.
- **Outbound Internships:** `iaeste-my-internship` — Arrival → progress → completion after host acceptance + clearance.
- **Inbound:** `inbound-media` — Incoming students against Ready-for-AGC faculty offers; academics and inbound media.
- **Media:** `iaeste-media-gallery`, `iaeste-media-admin`, `iaeste-media-pr`, `iaeste-media-submit`, `inbound-media` — Submit → verify → approve → showcase. External publish via server CLI credentials.
- **Administration:** `iaeste-my-notifications`, `workspace`, `dashboard` — People/roles, audit log, security password, email outbox, notifications, workspace launcher.

### Cannot do (hard redirects observed)
- `dashboard → iaeste-media-pr`
- `membership-status → member-dashboard`
- `not-member → member-dashboard`

### Soft-open by direct URL (not in sidebar; page still loaded)
`audit`, `consular-library`, `faculty-campaign`, `faculty-dashboard`, `faculty-offer-form`, `faculty-offers`, `iaeste-email-outbox`, `iaeste-my-progress`, `iaeste-next-steps`, `iaeste-nomination-dashboard`, `iaeste-outbound-internships`, `iaeste-travel-dashboard`, `inbound-academics`, `inbound-admin`, `inbound-faculty`, `inbound-finance`, `inbound-finance-calendar`, `inbound-finance-faculty`, `inbound-finance-invoices`, `inbound-finance-policy`, `member-dashboard`, `offer-applications`, `offer-release`, `offer-selection`, `portfolio?portfolio=president`, `superadmin-applications`, `superadmin-drive`, `superadmin-security`, `superadmin-users`

## Human Resources (`human_resources`)

- **Lands on:** `workspace`
- **Intended modules (sidebar + home):** `dashboard`, `iaeste-media-gallery`, `iaeste-media-submit`, `iaeste-my-internship`, `iaeste-my-notifications`, `membership-status`, `offers`, `student-applications`, `workspace`

### Can do (intended)
- **Membership:** `membership-status` — Membership drives, EoI review (Submitted → Payment Verification → Clarification → Approved/Rejected → Activate). Gates student offer access.
- **Opportunities / Offer Release:** `offers`, `student-applications` — Record/classify/release international offers with PDF + division mapping. Students apply only to released, in-window, division-matched offers.
- **Outbound Internships:** `iaeste-my-internship` — Arrival → progress → completion after host acceptance + clearance.
- **Media:** `iaeste-media-gallery`, `iaeste-media-submit` — Submit → verify → approve → showcase. External publish via server CLI credentials.
- **Administration:** `iaeste-my-notifications`, `workspace`, `dashboard` — People/roles, audit log, security password, email outbox, notifications, workspace launcher.

### Cannot do (hard redirects observed)
- `dashboard → workspace`
- `membership-status → member-dashboard`
- `not-member → member-dashboard`

### Soft-open by direct URL (not in sidebar; page still loaded)
`audit`, `consular-library`, `faculty-campaign`, `faculty-dashboard`, `faculty-offer-form`, `faculty-offers`, `iaeste-email-outbox`, `iaeste-media-admin`, `iaeste-media-pr`, `iaeste-my-progress`, `iaeste-next-steps`, `iaeste-nomination-dashboard`, `iaeste-outbound-internships`, `iaeste-travel-dashboard`, `inbound-academics`, `inbound-admin`, `inbound-faculty`, `inbound-finance`, `inbound-finance-calendar`, `inbound-finance-faculty`, `inbound-finance-invoices`, `inbound-finance-policy`, `inbound-media`, `member-dashboard`, `offer-applications`, `offer-release`, `offer-selection`, `portfolio?portfolio=president`, `superadmin-applications`, `superadmin-drive`, `superadmin-security`, `superadmin-users`

## Finance (`finance`)

- **Lands on:** `inbound-finance`
- **Intended modules (sidebar + home):** `dashboard`, `iaeste-media-gallery`, `iaeste-media-submit`, `iaeste-my-internship`, `iaeste-my-notifications`, `inbound-finance`, `inbound-finance-invoices`, `membership-status`, `offers`, `student-applications`, `workspace`

### Can do (intended)
- **Membership:** `membership-status` — Membership drives, EoI review (Submitted → Payment Verification → Clarification → Approved/Rejected → Activate). Gates student offer access.
- **Opportunities / Offer Release:** `offers`, `student-applications` — Record/classify/release international offers with PDF + division mapping. Students apply only to released, in-window, division-matched offers.
- **Outbound Internships:** `iaeste-my-internship` — Arrival → progress → completion after host acceptance + clearance.
- **Finance (inbound stipends):** `inbound-finance`, `inbound-finance-invoices` — ₹10k − ₹5k accommodation stipend engine. Records invoices; does not transfer money.
- **Media:** `iaeste-media-gallery`, `iaeste-media-submit` — Submit → verify → approve → showcase. External publish via server CLI credentials.
- **Administration:** `iaeste-my-notifications`, `workspace`, `dashboard` — People/roles, audit log, security password, email outbox, notifications, workspace launcher.

### Cannot do (hard redirects observed)
- `dashboard → inbound-finance`
- `membership-status → member-dashboard`
- `not-member → member-dashboard`

### Soft-open by direct URL (not in sidebar; page still loaded)
`audit`, `consular-library`, `faculty-campaign`, `faculty-dashboard`, `faculty-offer-form`, `faculty-offers`, `iaeste-email-outbox`, `iaeste-media-admin`, `iaeste-media-pr`, `iaeste-my-progress`, `iaeste-next-steps`, `iaeste-nomination-dashboard`, `iaeste-outbound-internships`, `iaeste-travel-dashboard`, `inbound-academics`, `inbound-admin`, `inbound-faculty`, `inbound-finance-calendar`, `inbound-finance-faculty`, `inbound-finance-policy`, `inbound-media`, `member-dashboard`, `offer-applications`, `offer-release`, `offer-selection`, `portfolio?portfolio=president`, `superadmin-applications`, `superadmin-drive`, `superadmin-security`, `superadmin-users`

## Active Member (`active_member`)

- **Lands on:** `member-dashboard`
- **Intended modules (sidebar + home):** `dashboard`, `iaeste-media-gallery`, `iaeste-media-submit`, `iaeste-my-internship`, `iaeste-my-notifications`, `member-dashboard`, `membership-status`, `offers`, `student-applications`, `workspace`

### Can do (intended)
- **Membership:** `member-dashboard`, `membership-status` — Membership drives, EoI review (Submitted → Payment Verification → Clarification → Approved/Rejected → Activate). Gates student offer access.
- **Opportunities / Offer Release:** `offers`, `student-applications` — Record/classify/release international offers with PDF + division mapping. Students apply only to released, in-window, division-matched offers.
- **Outbound Internships:** `iaeste-my-internship` — Arrival → progress → completion after host acceptance + clearance.
- **Media:** `iaeste-media-gallery`, `iaeste-media-submit` — Submit → verify → approve → showcase. External publish via server CLI credentials.
- **Administration:** `iaeste-my-notifications`, `workspace`, `dashboard` — People/roles, audit log, security password, email outbox, notifications, workspace launcher.

### Cannot do (hard redirects observed)
- `dashboard → member-dashboard`
- `membership-status → member-dashboard`
- `not-member → member-dashboard`

### Soft-open by direct URL (not in sidebar; page still loaded)
`audit`, `consular-library`, `faculty-campaign`, `faculty-dashboard`, `faculty-offer-form`, `faculty-offers`, `iaeste-email-outbox`, `iaeste-media-admin`, `iaeste-media-pr`, `iaeste-my-progress`, `iaeste-next-steps`, `iaeste-nomination-dashboard`, `iaeste-outbound-internships`, `iaeste-travel-dashboard`, `inbound-academics`, `inbound-admin`, `inbound-faculty`, `inbound-finance`, `inbound-finance-calendar`, `inbound-finance-faculty`, `inbound-finance-invoices`, `inbound-finance-policy`, `inbound-media`, `offer-applications`, `offer-release`, `offer-selection`, `portfolio?portfolio=president`, `superadmin-applications`, `superadmin-drive`, `superadmin-security`, `superadmin-users`

## Non-member (`non_member`)

- **Lands on:** `not-member`
- **Intended modules (sidebar + home):** `dashboard`, `iaeste-media-gallery`, `iaeste-my-notifications`, `membership-status`, `not-member`, `workspace`

### Can do (intended)
- **Membership:** `not-member`, `membership-status` — Membership drives, EoI review (Submitted → Payment Verification → Clarification → Approved/Rejected → Activate). Gates student offer access.
- **Media:** `iaeste-media-gallery` — Submit → verify → approve → showcase. External publish via server CLI credentials.
- **Administration:** `iaeste-my-notifications`, `workspace`, `dashboard` — People/roles, audit log, security password, email outbox, notifications, workspace launcher.

### Cannot do (hard redirects observed)
- `dashboard → not-member`
- `member-dashboard → not-member`
- `membership-status → not-member`

### Soft-open by direct URL (not in sidebar; page still loaded)
`audit`, `consular-library`, `faculty-campaign`, `faculty-dashboard`, `faculty-offer-form`, `faculty-offers`, `iaeste-email-outbox`, `iaeste-media-admin`, `iaeste-media-pr`, `iaeste-media-submit`, `iaeste-my-internship`, `iaeste-my-progress`, `iaeste-next-steps`, `iaeste-nomination-dashboard`, `iaeste-outbound-internships`, `iaeste-travel-dashboard`, `inbound-academics`, `inbound-admin`, `inbound-faculty`, `inbound-finance`, `inbound-finance-calendar`, `inbound-finance-faculty`, `inbound-finance-invoices`, `inbound-finance-policy`, `inbound-media`, `offer-applications`, `offer-release`, `offer-selection`, `offers`, `portfolio?portfolio=president`, `student-applications`, `superadmin-applications`, `superadmin-drive`, `superadmin-security`, `superadmin-users`

## Super Admin deep note

Super Admin is the only login whose **home is the institutional dashboard** and whose **sidebar lists all 11 workspace groups**. In practice that means they can:

1. Create membership drives and review EoIs
2. Open/close faculty offer campaigns and review faculty offers to Ready for AGC
3. Record, classify, schedule and release student-facing offers; review applications; run selection/nomination
4. Oversee host coordination, travel clearance, outbound internships
5. Run inbound intake, academics, stipend calendar/policy/invoices
6. Oversee media verification/publication studio
7. Assign roles, read audit log, change super-admin password, watch email outbox

Hard-blocked even for Super Admin in this crawl: `member-dashboard` and `membership-status` redirected to `not-member` (the superadmin test account is not an active student member).
