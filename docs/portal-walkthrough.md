# Testing portal walkthrough (Playwright crawl)

**Source:** `https://intaffairs.karunya.edu/globalinternship/`
**Crawled at:** 2026-11-17T08:38:10.707Z
**Method:** Playwright Chromium, read-only (login POST only; all other navigation GET). Action URLs with `delete|withdraw|approve|release|assign|action=` were skipped. No operational forms were submitted.

> This is a deep per-login capture of the PHP Global Internship operations portal (separate from the Astro marketing/portal site in this repo). Empty tables are expected: the instance was still in private testing with little/no live data.

## Contents
- [Super Administrator](#super-administrator)
- [Student Administrator](#student-administrator)
- [Faculty Researcher](#faculty-researcher)
- [President](#president)
- [Inbound Head](#inbound-head)
- [Outbound Head](#outbound-head)
- [Consular Member Affairs (CMA)](#consular-member-affairs-cma)
- [Public Relations](#public-relations)
- [Human Resources](#human-resources)
- [Finance](#finance)
- [Active Member (student)](#active-member-student)
- [Non-member student](#non-member-student)
- [Role × page access matrix](#role--page-access-matrix)
- [Modules & pipeline (overview)](#modules--pipeline-overview)

## Modules & pipeline overview

The dashboard frames eight mobility stages, with Finance and Media running alongside:

```
01 Membership       Apply → Verify → Approve → Activate
02 Faculty Offers   Campaign → Submit → Review → Ready for AGC
03 Opportunities    Receive → Classify → Release → Apply
04 Selection        Verify evidence → Ranking → Confirm nomination
05 Host Coord.      Documents → Submit to host → Host decision
06 Travel & Visa    Host acceptance → Visa/travel → Clearance
07 Internships      Arrival → Progress → Review → Completion
08 Inbound          Invite → Accept → Arrive → Learn → Complete
```

Design principle repeated across pages: the portal **records** administrative stages; it does **not** itself email the host, transfer money, or publish to social channels (except via a separate server-side CLI for PR).

## Super Administrator

- **Account key:** `super_admin`
- **Home after login:** `dashboard` — https://intaffairs.karunya.edu/globalinternship/index.php?page=dashboard
- **Pages captured:** 44 unique destinations (59 requests)
- **Seed routes redirected away:** 2

### Blocked / redirected seed routes
| Requested | Landed on |
|---|---|
| `member-dashboard` | `not-member` |
| `membership-status` | `not-member` |

### Sidebar (as shown)
- **IAESTE KarunyaGlobal mobility workspace** → `workspace`
- **⌂IAESTE Workspace** → `workspace`
- **◫My dashboard** → `dashboard`
- **Drive settings** → `superadmin-drive`
- **Applications** → `superadmin-applications`
- **Campaign settings** → `faculty-campaign`
- **Offer register** → `faculty-offers`
- **Offer register** → `offer-release`
- **Application review** → `offer-applications`
- **Ranking & nominations** → `offer-selection`
- **Host case register** → `iaeste-nomination-dashboard`
- **Travel register** → `iaeste-travel-dashboard`
- **Visa guidance library** → `consular-library`
- **Internship register** → `iaeste-outbound-internships`
- **Candidate register** → `inbound-admin`
- **Courses & assessments** → `inbound-academics`
- **Academic calendar** → `inbound-finance-calendar`
- **Stipend register** → `inbound-finance`
- **Invoices** → `inbound-finance-invoices`
- **Stipend attendance** → `inbound-finance-faculty`
- **Stipend policy** → `inbound-finance-policy`
- **Showcase** → `iaeste-media-gallery`
- **Verification** → `iaeste-media-admin`
- **Publication studio** → `iaeste-media-pr`
- **Inbound media** → `inbound-media`
- **People & roles** → `superadmin-users`
- **Audit log** → `audit`
- **Security** → `superadmin-security`
- **Email delivery** → `iaeste-email-outbox`
- **◇Notifications** → `iaeste-my-notifications`
- **Courses & projectsCreate and manage academic offerings** → `inbound-academics`
- **Student mappingAssign students to eligible offerings** → `inbound-academics`
- **RegistrationsView enrolment and student progress** → `inbound-academics`
- **Attendance & marksOpen assigned courses for faculty assessment** → `inbound-academics`

### My Next Steps
- PRIVATE TESTING · Demonstration records
- A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
- Review membership decisions and role assignments.
- Check released offer criteria, requirements and deadlines.
- Ensure evidence decisions are complete, then refresh the offer ranking.
- Approve nomination documents and monitor official host decisions.
- Check visa, insurance, itinerary and orientation cases after host acceptance.
- Examine recorded decisions and account activity.
- This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Link/action: **☰**
- Link/action: **Sign out ↗**

<details><summary>Page text sample</summary>

```
☰ IAESTE My Next StepsPRIVATE TESTING · Demonstration records Next stepsSign out ↗ IAESTE KARUNYA · ROLE-BASED GUIDANCE What should I do next? A concise checklist for your current role. Select a category, read the required action and use its direct link to continue. YOUR WORKSPACE Super Administrator 01 Oversee membership applications Review membership decisions and role assignments. Open applications → 02 Review international offers Check released offer criteria, requirements and deadlines. Manage offers → 03 Review evidence and candidate ranking Ensure evidence decisions are complete, then refresh the offer ranking. Open ranking → 04 Track nominations and host responses Approve nomination documents and monitor official host decisions. Nomination desk → 05 Oversee pre-departure clearances Check visa, insurance, itinerary and orientation cases after host acceptance. Travel dashboard → 06 Review the audit trail Examine recorded decisions and account activity. Audit log → This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace ab
```

</details>

### Pages this login can open

#### `admin-applications` — IAESTE Membership Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
- Tiles / cards:
  - Student Register No. Drive Status Submitted No applications found.
- Tables:
  - Table 1 columns: Student | Register No. | Drive | Status | Submitted | 
    - sample: Student · Register No. · Drive · Status · Submitted · 
    - sample: No applications found.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `audit` — IAESTE Audit Log
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
- Tables:
  - Table 1 columns: Time | User | Action | Entity | IP
    - sample: Time · User · Action · Entity · IP
    - sample: 17 Nov 2026, 08:38:11 AM · Super Administratorsuperadmin@iaeste.local · development_test_login · auth · 14.139.187.145
    - sample: 17 Nov 2026, 08:38:02 AM · Super Administratorsuperadmin@iaeste.local · development_test_login · auth · 14.139.187.145
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `consular-library` — IAESTE Visa Guidance Library
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Maintain visa instructions and reference PDFs for host-accepted IAESTE students. This is a publishing workspace only — no visa or travel approval actions.
  - No country instructions have been created. Choose a destination from the international-offer register below.
  - No international-offer destinations are currently available. Countries appear automatically when they are entered in the Offer Release system.
  - Country content is editorial information only. It does not update a student's application, visa status, travel clearance or Internship & Completion handoff.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `dashboard` — IAESTE Overview
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Tuesday, 17 Nov 2026 · Live institutional overview
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **All workspaces →** → `workspace` (a)

#### `faculty-campaign` — IAESTE Faculty Offer Campaign
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
- Tiles / cards:
  - CAMPAIGN HISTORYFaculty Offer CampaignsView Faculty OffersCampaignWindowStateOffersActionsNo Faculty Offer Campaign has been created yet.
  - NEW CAMPAIGNCreate Faculty Offer CampaignCampaign TitleAcademic YearOpening Date & TimeClosing Date & TimeFaculty Instructions / IntroductionCreate Campaign
- Tables:
  - Table 1 columns: Campaign | Window | State | Offers | Actions
    - sample: Campaign · Window · State · Offers · Actions
    - sample: No Faculty Offer Campaign has been created yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `POST` → `(same page)`
    - `title` (input) **required** — placeholder="IAESTE Faculty Offer Generation Campaign 2026–2027" label: Campaign Title
    - `academic_year` (input) **required** — placeholder="2026–2027" label: Academic Year
    - `opens_at` (datetime-local) **required** label: Opening Date & Time
    - `closes_at` (datetime-local) **required** label: Closing Date & Time
    - `introduction` (textarea) — placeholder="Campaign purpose, AGC exchange context, contact details..." label: Faculty Instructions / Introduction
    - Button: **Create Campaign** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **View Faculty Offers** → `faculty-offers` (a)
  - **Create Campaign** (button)

#### `faculty-dashboard` — (no title)

#### `faculty-offer-form` — (no title)

#### `faculty-offers` — IAESTE Faculty Offers
- Subtitle: PRIVATE TESTING · Demonstration records
- Banners:
  - Internal exchange offers only: These faculty-generated offers are not part of the student-facing offer pool.
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
- Tiles / cards:
  - All statuses Submitted Under Review Revision Required Ready For Agc Rejected All campaigns Filter Reset
- Filters:
  - **q** (`q`, text) placeholder="Search offer, supervisor, division, research"
  - **status** (`status`): All statuses | Submitted | Under Review | Revision Required | Ready For Agc | Rejected
  - **All statuses Submitted Under Review Revision Required Ready For Agc Rejected** (`campaign`): All campaigns
- Tables:
  - Table 1 columns: Offer | Supervisor | Division | Research | Interns | Status | 
    - sample: Offer · Supervisor · Division · Research · Interns · Status · 
    - sample: No faculty offers match this view.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `q` (input) — placeholder="Search offer, supervisor, division, research" label: Search offer, supervisor, division, research
    - `status` (select) — options: All statuses | Submitted | Under Review | Revision Required | Ready For Agc | Rejected label: status
    - `campaign` (select) — options: All campaigns label: campaign
    - Button: **Filter** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (button)
  - **Reset** → `faculty-offers` (a)
  - **Export CSV** → `faculty-offers?q=&status=&campaign=&export=csv` (a)
  - **Export Excel** → `faculty-offers?q=&status=&campaign=&export=excel` (a)
  - **Campaign Control** → `faculty-campaign` (a)

#### `iaeste-email-outbox` — IAESTE Email Delivery
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
- Tiles / cards:
  - RecipientSubjectStatusAttemptsQueuedSentNo email notifications yet.
- Tables:
  - Table 1 columns: Recipient | Subject | Status | Attempts | Queued | Sent
    - sample: Recipient · Subject · Status · Attempts · Queued · Sent
    - sample: No email notifications yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-media-admin` — IAESTE PR Media Documentation Review
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - This page accepts internship documentation for the Outbound handoff. Students do not have to consent to publicity. Official social-media publishing is a separate PR decision.
  - Select a student to see exactly which media requirements are met and which files still need review.
  - No student media have been submitted yet. Ask the student to upload material from My Internship Media.
  - Inspect original media before accepting. Use the checkboxes to accept several files that you have individually reviewed.
  - No media documentation is awaiting review. If the handoff remains blocked, students may still need to submit the required files.
- Tiles / cards:
  - Pending documentation review0 Documentation accepted0 Returned for correction0
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **PR Publishing Studio →** → `iaeste-media-pr` (a)
  - **Internship & Completion handoffs →** → `iaeste-viii-handoff` (a)

#### `iaeste-media-gallery` — IAESTE Global Experience Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Explore professional learning, laboratory research, mentoring and academic collaborations. Content is curated by the PR Portfolio.
  - No approved social media posts are available yet. The PR team will publish and approve stories for this gallery.
- Filters:
  - **PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM** (`platform`): All platforms | YOUTUBE | FACEBOOK | INSTAGRAM
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `platform` (select) — options: All platforms | YOUTUBE | FACEBOOK | INSTAGRAM label: PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (submit)

#### `iaeste-media-pr` — IAESTE PR Media Studio
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Only consented, PR-verified professional content can be approved and queued here. Publishing credentials stay on the server.
  - 0 items awaiting documentation acceptance. This determines Outbound handoff readiness. Students do not need publicity consent for documentation to be accepted.
  - Preview and accept professional photos, videos and reflections for academic documentation before considering publication.
  - No documentation awaits PR verification. If handoff counts are still short, the student may need to upload the missing materials.
  - No content awaiting PR approval.
- Tiles / cards:
  - Awaiting documentation review0Awaiting PR decision0Ready for publishing0Recent publishing jobs0
- Tables:
  - Table 1 columns: Asset | Platform | Status | Link / message
    - sample: Asset · Platform · Status · Link / message
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **View live gallery** → `iaeste-media-gallery` (a)
  - **Open full verification queue →** → `iaeste-media-admin` (a)
  - **Review all students →** → `iaeste-media-admin` (a)

#### `iaeste-media-submit` — (no title)

#### `iaeste-my-internship` — IAESTE My Internship & Completion
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A single place for arrival, work reports, experience documents, and your professional media portfolio.
  - Internship monitoring opens once official host acceptance and pre-departure clearance are recorded. Existing application records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Media portfolio →** → `iaeste-media-submit` (a)
  - **View pre-departure status** → `iaeste-my-travel` (a)

#### `iaeste-my-notifications` — IAESTE Notifications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Your IAESTE updates will appear here.
- Tiles / cards:
  - You’re up to date.Your IAESTE updates will appear here.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-my-progress` — IAESTE My IAESTE Journey
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Follow your international internship application from selection through host response and travel clearance.
  - When you submit an IAESTE offer application, its decisions and subsequent nomination updates will appear here.
  - Updates shown here are read from saved IAESTE records. "Submitted to host" indicates a recorded administrative submission; it does not send documents automatically. Only confirmed host acceptance enables pre-departure activities.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)
  - **Portal Notifications** → `iaeste-my-notifications` (a)
  - **Explore IAESTE Offers** → `offers` (a)

#### `iaeste-my-travel` — (no title)

#### `iaeste-next-steps` — IAESTE My Next Steps
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
  - Review membership decisions and role assignments.
  - Check released offer criteria, requirements and deadlines.
  - Ensure evidence decisions are complete, then refresh the offer ranking.
  - Approve nomination documents and monitor official host decisions.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-nomination-dashboard` — IAESTE Nomination Management
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Monitor verified nomination documents, official submissions and recorded host decisions in one secure workflow.
  - All nominated students · showing up to 500 most recently updated cases
- Tiles / cards:
  - Nominated students0All recorded nominationsDocument review0Uploads / approvals pendingHost submissions0Includes recorded responsesHost accepted0Official response recorded
- Filters:
  - **Stage All stagesDocuments pendingReady to submitSubmitted to hostAdditional informationAccepted by hostRejected by host** (`stage`): All stages | Documents pending | Ready to submit | Submitted to host | Additional information | Accepted by host | Rejected by host
- Tables:
  - Table 1 columns: Offer | Nominated student | Documents | Workflow stage | Nomination date | Next action
    - sample: Offer · Nominated student · Documents · Workflow stage · Nomination date · Next action
    - sample: No nominations are recorded in this view yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `stage` (select) — options: All stages | Documents pending | Ready to submit | Submitted to host | Additional information | Accepted by host | Rejected by host label: Stage All stagesDocuments pendingReady to submitSubmitted to hostAdditional informationAccepted by hostRejected by host
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Candidate Ranking** → `offer-selection` (a)
  - **Email Outbox** → `iaeste-email-outbox` (a)
  - **Filter** (submit)

#### `iaeste-outbound-internships` — IAESTE Internship & Completion
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Verify arrival, monitor international internships, review academic/experience documents, support students, and confirm final completion.
  - Host-accepted and pre-departure-cleared cases only. Click an internship to inspect its complete monitoring record.
  - No cleared internship cases have been recorded.
  - Actual arrival/start verification, periodic progress reports, host experience PDFs, private student support, completion readiness.
  - Student photographs, professional video testimonials, reflection verification, optional publicity approvals, and official social feeds. PR controls external publication.
- Tiles / cards:
  - Eligible internships0Arrival pending verification0Reports & PDFs to review0Open support requests0
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **PR Media Studio →** → `iaeste-media-pr` (a)

#### `iaeste-travel-dashboard` — IAESTE Pre-Departure Management
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Monitor host-accepted students through visa, insurance, travel and departure-readiness checks.
  - One row per nominated student with an officially recorded host acceptance.
- Tiles / cards:
  - Host-accepted cases0Preparing / returned0Evidence reviewed0Cleared checklist0
- Filters:
  - **Stage** (`stage`): All stages | Preparing documents | Evidence reviewed | Resubmission requested | Cleared for pre-departure
- Tables:
  - Table 1 columns: Student | Offer | Departure / arrival | Status | Action
    - sample: Student · Offer · Departure / arrival · Status · Action
    - sample: No host-accepted students match this filter.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `stage` (select) — options: All stages | Preparing documents | Evidence reviewed | Resubmission requested | Cleared for pre-departure label: Stage
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **← Nomination Desk** → `iaeste-nomination-dashboard` (a)
  - **Filter** (submit)

#### `iaeste-viii-handoff` — IAESTE Internship Completion Register
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Outbound confirms professional reports, final experience evidence, support resolution, and PR-accepted media. Completion is recorded here without a separate handoff stage.
  - One register for active internships, final verification and completed cases. All changes take place within the Outbound case.
  - Existing ready-for-handoff records remain available for final Outbound confirmation. Completion does not automatically issue host certificates.
- Tiles / cards:
  - Completed internships0Active monitoring0Arrival verification0
- Filters:
  - **Filter** (`stage`): All recorded stages | Internship completed | Ready for final confirmation | Internship active | Final checks | Arrival to verify | Arrival correction needed
- Tables:
  - Table 1 columns: Student | International offer | Monitoring stage | Completion | Action
    - sample: Student · International offer · Monitoring stage · Completion · Action
    - sample: No internship records match this filter. Cases appear after host acceptance, pre-departure clearance and student arrival submission.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `stage` (select) — options: All recorded stages | Internship completed | Ready for final confirmation | Internship active | Final checks | Arrival to verify | Arrival correction needed label: Filter
    - Button: **Apply** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Outbound monitoring →** → `iaeste-outbound-internships` (a)
  - **Apply** (submit)

#### `inbound-academics` — IAESTE Inbound Academic Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Create activities, assign students and follow enrolment.
  - Each course or project is linked to its academic instructor.
- Filters:
  - **Activity typeLaboratory courseInternship / Project** (`kind`): Laboratory course | Internship / Project
  - **Assigned faculty instructor *Select facultyTest Faculty Researcher** (`instructor_user_id`): Select faculty | Test Faculty Researcher
- Tables:
  - Table 1 columns: Code | Activity | Instructor | Type | Status | Action
    - sample: Code · Activity · Instructor · Type · Status · Action
    - sample: No academic activities available in your workspace.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `POST` → `(same page)`
    - `title` (text) **required** label: Course / project title *
    - `code` (text) **required** label: Course code *
    - `kind` (select) **required** — options: Laboratory course | Internship / Project label: Activity typeLaboratory courseInternship / Project
    - `instructor_user_id` (select) **required** — options: Select faculty | Test Faculty Researcher label: Assigned faculty instructor *Select facultyTest Faculty Researcher
    - `start_date` (date) label: Start date
    - `end_date` (date) label: End date
    - `venue` (text) label: Venue
    - `schedule_note` (text) label: Schedule / instructions
    - Button: **Create academic activity** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Create academic activity** (submit)

#### `inbound-admin` — IAESTE International Inbound Dashboard
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Coordinate international candidates, faculty reviews and active internships from one place.
  - No faculty reviews, clarifications or invitations currently need action.
  - Search students, find the current stage and open the relevant case.
  - No faculty offers marked Ready for AGC are available. A candidate can be created once an eligible offer exists.
- Tiles / cards:
  - International candidates0U Awaiting faculty review0R Invitation to prepare0I Active internships0A Completed0C
  - International candidates0U
  - International candidates
  - 0
  - U
  - Awaiting faculty review0R
  - Awaiting faculty review
  - R
  - Invitation to prepare0I
  - Invitation to prepare
  - I
  - Active internships0A
  - Active internships
  - A
  - Completed0C
  - Completed
  - C
  - No faculty reviews, clarifications or invitations currently need action.
- Filters:
  - **Student, offer or faculty** (`q`, search) placeholder="Search records"
  - **StageAll stagesDraftFaculty reviewAdditional informationNot acceptedAcademically acceptedInvitedInternship activeCompleted** (`status`): All stages | Draft | Faculty review | Additional information | Not accepted | Academically accepted | Invited | Internship active | Completed
  - **CountryAll countries** (`country`): All countries
  - **Karunya faculty offer *Select an original faculty offer** (`offer_id`): Select an original faculty offer
- Tables:
  - Table 1 columns: Student | Country | Faculty offer | Supervisor | Current stage | Action
    - sample: Student · Country · Faculty offer · Supervisor · Current stage · Action
    - sample: No candidates have been registered yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `q` (search) — placeholder="Search records" label: Student, offer or faculty
    - `status` (select) — options: All stages | Draft | Faculty review | Additional information | Not accepted | Academically accepted | Invited | Internship active | Completed label: StageAll stagesDraftFaculty reviewAdditional informationNot acceptedAcademically acceptedInvitedInternship activeCompleted
    - `country` (select) — options: All countries label: CountryAll countries
    - Button: **Filter** (submit)
  - Form 3: `POST` → `(same page)`
    - `offer_id` (select) **required** — options: Select an original faculty offer label: Karunya faculty offer *Select an original faculty offer
    - `full_name` (text) **required** label: Full name as passport *
    - `email` (email) **required** label: Student email *
    - `nationality` (text) **required** label: Nationality *
    - `home_university` (text) **required** label: Home university *
    - `degree_program` (text) label: Degree / programme
    - `discipline` (text) label: Discipline
    - `internship_title` (text) label: Internship or project title
    - `proposed_start` (date) label: Proposed start
    - `proposed_end` (date) label: Proposed end
    - `date_of_birth` (date) label: Date of birth
    - `passport_number` (text) label: Passport number
    - `passport_expiry` (date) label: Passport expiry
    - Button: **Save candidate and open record** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (submit)
  - **Save candidate and open record** (submit)

#### `inbound-faculty` — IAESTE Inbound Faculty Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Manage only students and courses assigned to your faculty account.
- Tables:
  - Table 1 columns: Student | Country | Offer | Stage | 
    - sample: Student · Country · Offer · Stage · 
  - Table 2 columns: Code | Academic activity | Type | Enrolled | 
    - sample: Code · Academic activity · Type · Enrolled · 
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `inbound-finance` — IAESTE Inbound Stipend & Accommodation
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Monthly ₹10,000 stipend, less ₹5,000 on-campus accommodation for a normal full month.
  - November 2026 · Monthly calculations are based on verified daily attendance.
  - Inbound confirms student dates and accommodation. Faculty marks each working day's stipend attendance. Finance reviews and issues the invoice. Super Administration prints it and records the processing reference. No payment is transferred by this application.
- Tiles / cards:
  - Students0Awaiting invoice0Issued to Super Admin0Processing recorded0
- Tables:
  - Table 1 columns: Inbound student | Register no. | Faculty supervisor | Invoice status | Next step
    - sample: Inbound student · Register no. · Faculty supervisor · Invoice status · Next step
    - sample: No eligible inbound records for this view.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `month` (month) **required** label: Month
    - Button: **View** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **View** (button)

#### `inbound-finance-calendar` — IAESTE Karunya Academic Calendar
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Enter official holiday dates and special Saturday/Sunday working days. Sundays are non-working by default; Saturdays are working unless recorded otherwise.
  - Source: Karunya Academic Calendar. Imported dates are not automatically verified by the application.
  - After checking the published Karunya calendar, confirm that all holidays and special working days have been recorded. Changing a calendar date removes its month's confirmation.
  - Current month: 2026-11 · Not confirmed
- Filters:
  - **Day classificationInstitutional holidayNon-working daySpecial working day** (`day_type`): Institutional holiday | Non-working day | Special working day
- Tables:
  - Table 1 columns: Date | Type | Description | 
    - sample: Date · Type · Description · 
    - sample: No exceptions recorded for this month.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `POST` → `(same page)`
    - `calendar_date` (date) **required** label: Date
    - `day_type` (select) — options: Institutional holiday | Non-working day | Special working day label: Day classificationInstitutional holidayNon-working daySpecial working day
    - `description` (text) **required** label: Official calendar label
    - `reference_url` (url) label: Reference URL (https://)
    - Button: **Save calendar day** (button)
  - Form 3: `POST` → `(same page)`
    - `reference_url` (url) **required** label: Reviewed academic calendar source
    - Button: **Confirm this month** (button)
  - Form 4: `GET` → `(same page)`
    - `month` (month) label: month
    - Button: **View** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Save calendar day** (button)
  - **Confirm this month** (button)
  - **View** (button)

#### `inbound-finance-faculty` — IAESTE Daily Inbound Attendance
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Mark the daily internship attendance that Finance uses to calculate monthly stipends.
- Tables:
  - Table 1 columns: Student | Register number | Stipend period | Action
    - sample: Student · Register number · Stipend period · Action
    - sample: No inbound students are currently assigned to your faculty account.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `inbound-finance-invoices` — IAESTE Stipend Invoice Register
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Download issued invoices and record subsequent institutional processing.
- Tiles / cards:
  - Invoices awaiting processing0Net balance awaiting processingINR 0.00Processing recorded0Invoice records0
- Tables:
  - Table 1 columns: Student | Invoice reference | Gross | Room deduction | Net | Status | Action
    - sample: Student · Invoice reference · Gross · Room deduction · Net · Status · Action
    - sample: No stipend invoices have been issued for this month.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `month` (month) label: Month
    - Button: **View** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **View** (button)

#### `inbound-finance-policy` — IAESTE Finance Day-Counting Policy
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Default: present working days and institutional holidays/rest days during an active stipend period are paid. Absence or unpaid leave is not. Accommodation is charged for occupied calendar days, whether the student attended or not.
  - Policy changes apply to invoices issued after the change. Previously issued invoices retain their original policy snapshots.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `POST` → `(same page)`
    - `pay_holidays` (checkbox) label: Pay recorded institutional holidays during the active stipend period
    - `pay_non_working` (checkbox) label: Pay calendar rest/non-working days during the active stipend period
    - Button: **Save financial policy** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Save financial policy** (button)

#### `inbound-media` — IAESTE PR · Inbound Media Studio
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Professional work and learning only—not shopping, personal trips, or tourism.
  - This queue provides documentation and promotional review. Publication of an inbound asset must still go through the existing institution-managed PR publishing workflow; no direct publishing credentials are exposed to students.
- Tables:
  - Table 1 columns: Student / type | Experience | Documentation | Publicity | Review / File
    - sample: Student / type · Experience · Documentation · Publicity · Review / File
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `not-member` — IAESTE Membership Required
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - IAESTE internship offers are disclosed only to active IAESTE student members.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `offer-applications` — IAESTE Student Offer Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Review applications, manage waitlists and record nomination decisions in line with the offer nomination deadline.
- Tiles / cards:
  - Submitted / Review0Shortlisted0Selected / Waitlisted0Nominated0
  - Submitted / Review0
  - Shortlisted0
  - Selected / Waitlisted0
  - Nominated0
- Filters:
  - **q** (`q`, text) placeholder="Search student, register no. or offer..."
  - **offer_id** (`offer_id`): All offers
  - **All offers** (`status`): All statuses | Submitted | Under Review | Shortlisted | Waitlisted | Selected | Not Selected | Withdrawn | Nominated
  - **All statusesSubmittedUnder ReviewShortlistedWaitlistedSelectedNot SelectedWithdrawnNominated** (`division`): All divisions | Civil Engineering | Electrical and Electronics Engineering | Electronics and Communication Engineering | Robotics Engineering | Mechanical Engineering | Aerospace Engineering | Biomedical Engineering | Bio-Technology | Food Processing Technology | Computer Science and Engineering | Data Science and Cyber Security | Artificial Intelligence and Machine Learning | Management Studies | Physical Sciences | Digital Sciences | Commerce & International Trade | Criminology and Forensic Science | Media Production and Digital Marketing | Agriculture | Water Institute
- Tables:
  - Table 1 columns: Student | Offer | Division | Submitted | Status | Rank | 
    - sample: Student · Offer · Division · Submitted · Status · Rank · 
    - sample: No applications match the selected filters.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `q` (input) — placeholder="Search student, register no. or offer..." label: Search student, register no. or offer...
    - `offer_id` (select) — options: All offers label: offer_id
    - `status` (select) — options: All statuses | Submitted | Under Review | Shortlisted | Waitlisted | Selected | Not Selected | Withdrawn | Nominated label: status
    - `division` (select) — options: All divisions | Civil Engineering | Electrical and Electronics Engineering | Electronics and Communication Engineering | Robotics Engineering | Mechanical Engineering | Aerospace Engineering | Biomedical Engineering | Bio-Technology | Food Processing Technology | Computer Science and Engineering | Data Science and Cyber Security | Artificial Intelligence and Machine Learning | Management Studies | Physical Sciences | Digital Sciences | Commerce & International Trade | Criminology and Forensic Science | Media Production and Digital Marketing | Agriculture | Water Institute label: division
    - Button: **Filter** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (button)
  - **Reset** → `offer-applications` (a)

#### `offer-release` — IAESTE Offer Release
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Manage received offers and their release status in one register.
- Tiles / cards:
  - All offers0
  - Need setup0
  - Ready / scheduled0
  - Released0
- Filters:
  - **Search offers** (`q`, search) placeholder="Search offer number, title, host or country"
  - **Status All statuses Draft Under Classification Ready For Release Scheduled Released Closed Withdrawn** (`status`): All statuses | Draft | Under Classification | Ready For Release | Scheduled | Released | Closed | Withdrawn
  - **Offer source All sources Exchange OfferGlobal OfferReserved Offer** (`source`): All sources | Exchange Offer | Global Offer | Reserved Offer
  - **Internship mode All modes RegularFirst Come First Serve (FCFS)Continuous Online Based Evaluation (COBE)Remote** (`mode`): All modes | Regular | First Come First Serve (FCFS) | Continuous Online Based Evaluation (COBE) | Remote
  - **Eligible division All divisions Civil EngineeringElectrical and Electronics EngineeringElectronics and Communication EngineeringRobotics EngineeringMechanical EngineeringAerospace EngineeringBiomedical EngineeringBio-TechnologyFood Processing Technology Computer Science and EngineeringData Science and Cyber SecurityArtificial Intelligence and Machine Learning Management Studies Physical SciencesDigital SciencesCommerce & International TradeCriminology and Forensic Science Media Production and Digital Marketing AgricultureWater Institute** (`division`): All divisions | Civil Engineering | Electrical and Electronics Engineering | Electronics and Communication Engineering | Robotics Engineering | Mechanical Engineering | Aerospace Engineering | Biomedical Engineering | Bio-Technology | Food Processing Technology | Computer Science and Engineering | Data Science and Cyber Security | Artificial Intelligence and Machine Learning | Management Studies | Physical Sciences | Digital Sciences | Commerce & International Trade | Criminology and Forensic Science | Media Production and Digital Marketing | Agriculture | Water Institute
- Tables:
  - Table 1 columns: Offer | Type / Mode | Eligible divisions | Timeline | Applicants | Offer PDF | Status | Action
    - sample: Offer · Type / Mode · Eligible divisions · Timeline · Applicants · Offer PDF · Status · Action
    - sample: No offers match your search. Adjust the filters or clear them.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `q` (search) — placeholder="Search offer number, title, host or country" label: Search offers
    - `status` (select) — options: All statuses | Draft | Under Classification | Ready For Release | Scheduled | Released | Closed | Withdrawn label: Status All statuses Draft Under Classification Ready For Release Scheduled Released Closed Withdrawn
    - `source` (select) — options: All sources | Exchange Offer | Global Offer | Reserved Offer label: Offer source All sources Exchange OfferGlobal OfferReserved Offer
    - `mode` (select) — options: All modes | Regular | First Come First Serve (FCFS) | Continuous Online Based Evaluation (COBE) | Remote label: Internship mode All modes RegularFirst Come First Serve (FCFS)Continuous Online Based Evaluation (COBE)Remote
    - `division` (select) — options: All divisions | Civil Engineering | Electrical and Electronics Engineering | Electronics and Communication Engineering | Robotics Engineering | Mechanical Engineering | Aerospace Engineering | Biomedical Engineering | Bio-Technology | Food Processing Technology | Computer Science and Engineering | Data Science and Cyber Security | Artificial Intelligence and Machine Learning | Management Studies | Physical Sciences | Digital Sciences | Commerce & International Trade | Criminology and Forensic Science | Media Production and Digital Marketing | Agriculture | Water Institute label: Eligible division All divisions Civil EngineeringElectrical and Electronics EngineeringElectronics and Communication EngineeringRobotics EngineeringMechanical EngineeringAerospace EngineeringBiomedical EngineeringBio-TechnologyFood Processing Technology Computer Science and EngineeringData Science and Cyber SecurityArtificial Intelligence and Machine Learning Management Studies Physical SciencesDigital SciencesCommerce & International TradeCriminology and Forensic Science Media Production and Digital Marketing AgricultureWater Institute
    - Button: **Apply** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **+ Record Offer** → `offer-release-form` (a)
  - **Apply** (submit)

#### `offer-release-form` — IAESTE Record Received Offer
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Record only the information required to classify and release an offer. The uploaded IAESTE Offer is the authoritative document made available to eligible students.
  - Enter the exact identifying and eligibility information required for this received offer.
  - Upload the official IAESTE Offer PDF that students will view after all access checks are satisfied.
  - Required for a new offer. This PDF becomes the official document released to eligible students.
  - Configure only the documents students should upload when applying for this offer.
- Filters:
  - **Offer Source / Type *Select offer sourceExchange OfferGlobal OfferReserved Offer** (`source_type`): Select offer source | Exchange Offer | Global Offer | Reserved Offer
  - **Mode of Internship *Select internship modeRegularFirst Come First Serve (FCFS)Continuous Online Based Evaluation (COBE)Remote** (`mode_of_internship`): Select internship mode | Regular | First Come First Serve (FCFS) | Continuous Online Based Evaluation (COBE) | Remote
  - **Curriculum Vitae (CV)Not requiredOptionalRequired** (`cv_requirement`): Not required | Optional | Required
  - **Academic TranscriptNot requiredOptionalRequired** (`transcript_requirement`): Not required | Optional | Required
  - **Motivation LetterNot requiredOptionalRequired** (`motivation_requirement`): Not required | Optional | Required
  - **Fact Sheet (PDF upload)Not requiredOptionalRequiredThe applicant uploads a completed Fact Sheet PDF. The structured IAESTE Factsheet sections remain part of the application.** (`factsheet_requirement`): Not required | Optional | Required
  - **⌕** (``, search) placeholder="Search divisions or schools..."
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `POST` → `(same page)`
    - `offer_number` (input) **required** — placeholder="e.g. exact IAESTE offer number" label: Offer Number *
    - `source_type` (select) **required** — options: Select offer source | Exchange Offer | Global Offer | Reserved Offer label: Offer Source / Type *Select offer sourceExchange OfferGlobal OfferReserved Offer
    - `mode_of_internship` (select) **required** — options: Select internship mode | Regular | First Come First Serve (FCFS) | Continuous Online Based Evaluation (COBE) | Remote label: Mode of Internship *Select internship modeRegularFirst Come First Serve (FCFS)Continuous Online Based Evaluation (COBE)Remote
    - `country` (input) **required** — placeholder="Country" label: Country *
    - `host_organisation` (input) **required** — placeholder="Host institution or organisation" label: Host Institution / Organisation *
    - `offer_title` (input) **required** — placeholder="Concise title of the opportunity" label: Offer Title *
    - `field_of_work` (input) **required** — placeholder="e.g. Artificial Intelligence" label: Field / Area *
    - `duration_text` (input) **required** — placeholder="e.g. 8–12 weeks" label: Duration / Period *
    - `application_deadline` (datetime-local) **required** label: Application Deadline *
    - `nomination_deadline` (datetime-local) **required** — — Final deadline for forwarding selected candidates' nominations. Must be on or after the application deadline. label: Nomination Deadline *Final deadline for forwarding selected candidates' nominations. Must be on or after the application deadline.
    - `offer_form` (file) **required** — — PDF only · maximum 5 MB · securely stored and served only after authorization checks. label: offer_form
    - `cv_requirement` (select) — options: Not required | Optional | Required label: Curriculum Vitae (CV)Not requiredOptionalRequired
    - `transcript_requirement` (select) — options: Not required | Optional | Required label: Academic TranscriptNot requiredOptionalRequired
    - `motivation_requirement` (select) — options: Not required | Optional | Required label: Motivation LetterNot requiredOptionalRequired
    - `factsheet_requirement` (select) — options: Not required | Optional | Required label: Fact Sheet (PDF upload)Not requiredOptionalRequiredThe applicant uploads a completed Fact Sheet PDF. The structured IAESTE Factsheet sections remain part of the application.
    - Button: **⌘ Select eligible divisions Choose one or more divisions ⌄** (button)
    - `Search eligible divisions` (search) — placeholder="Search divisions or schools..." label: Search eligible divisions
    - `Select school` (checkbox) label: Select school
    - `divisions[]` (checkbox) label: Civil Engineering
    - `divisions[]` (checkbox) label: Electrical and Electronics Engineering
    - `divisions[]` (checkbox) label: Electronics and Communication Engineering
    - `divisions[]` (checkbox) label: Robotics Engineering
    - `divisions[]` (checkbox) label: Mechanical Engineering
    - `divisions[]` (checkbox) label: Aerospace Engineering
    - `divisions[]` (checkbox) label: Biomedical Engineering
    - `divisions[]` (checkbox) label: Bio-Technology
    - `divisions[]` (checkbox) label: Food Processing Technology
    - `Select school` (checkbox) label: Select school
    - `divisions[]` (checkbox) label: Computer Science and Engineering
    - `divisions[]` (checkbox) label: Data Science and Cyber Security
    - `divisions[]` (checkbox) label: Artificial Intelligence and Machine Learning
    - `Select school` (checkbox) label: Select school
    - `divisions[]` (checkbox) label: Management Studies
    - `Select school` (checkbox) label: Select school
    - `divisions[]` (checkbox) label: Physical Sciences
    - `divisions[]` (checkbox) label: Digital Sciences
    - `divisions[]` (checkbox) label: Commerce & International Trade
    - `divisions[]` (checkbox) label: Criminology and Forensic Science
    - `Select school` (checkbox) label: Select school
    - `divisions[]` (checkbox) label: Media Production and Digital Marketing
    - `Select school` (checkbox) label: Select school
    - `divisions[]` (checkbox) label: Agriculture
    - `divisions[]` (checkbox) label: Water Institute
    - Button: **Clear all** (button)
    - Button: **Apply selection** (button)
    - `release_start_at` (datetime-local) label: Release Opens
    - `release_end_at` (datetime-local) label: Release Closes
    - Button: **Save Received Offer** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **← Back to Offer Release** → `offer-release` (a)
  - **⌘ Select eligible divisions Choose one or more divisions ⌄** (button)
  - **Clear all** (button)
  - **Apply selection** (button)
  - **Save Received Offer** (submit)
  - **Cancel** → `offer-release` (a)

#### `offer-selection` — IAESTE Offer Selection
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Generate a transparent shortlist, inspect the evidence-backed ranking and confirm exactly one nominated student for each offer. Use the candidate leaderboard to review eligibility and take the next action.
  - Open any received offer and move directly into ranking and nomination decisions.
- Filters:
  - **offer_id** (`offer_id`): Select an offer...
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `offer_id` (select) **required** — options: Select an offer... label: offer_id
    - Button: **Open Selection Desk** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Student Applications** → `offer-applications` (a)
  - **Nomination Management →** → `iaeste-nomination-dashboard` (a)
  - **Email Outbox** → `iaeste-email-outbox` (a)
  - **Open Selection Desk** (button)

#### `offers` — IAESTE Offer Access Restricted
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - You cannot access IAESTE offers without an active membership.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `portfolio` — (no title)

#### `student-applications` — (no title)

#### `superadmin-applications` — IAESTE Membership Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
- Tiles / cards:
  - Student Register No. Drive Status Submitted No applications found.
- Tables:
  - Table 1 columns: Student | Register No. | Drive | Status | Submitted | 
    - sample: Student · Register No. · Drive · Status · Submitted · 
    - sample: No applications found.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `superadmin-drive` — IAESTE Membership Drive Control
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
- Tiles / cards:
  - CAMPAIGN HISTORY Membership Drives DriveWindowStateEoIsActions No Membership Drive has been created yet.
  - NEW CAMPAIGN Create Membership Drive Drive Title Academic Year Membership Fee Opening Date & Time Closing Date & Time Student Instructions Create Drive
- Tables:
  - Table 1 columns: Drive | Window | State | EoIs | Actions
    - sample: Drive · Window · State · EoIs · Actions
    - sample: No Membership Drive has been created yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `POST` → `(same page)`
    - `title` (input) **required** — placeholder="Membership Drive 2026–27" label: Drive Title
    - `academic_year` (input) **required** — placeholder="2026–27" label: Academic Year
    - `fee_amount` (number) **required** label: Membership Fee
    - `opens_at` (datetime-local) **required** label: Opening Date & Time
    - `closes_at` (datetime-local) **required** label: Closing Date & Time
    - `instructions` (textarea) — placeholder="Payment instructions, eligibility notes, contact information..." label: Student Instructions
    - Button: **Create Drive** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Create Drive** (submit)

#### `superadmin-security` — IAESTE Security
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Replace the installation bootstrap password before the system is used with real student data.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `POST` → `(same page)`
    - `current_password` (password) **required** label: Current Password
    - `new_password` (password) **required** label: New Password
    - `confirm_password` (password) **required** label: Confirm New Password
    - Button: **Change Password** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Change Password** (submit)

#### `superadmin-users` — IAESTE Users & Roles
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
- Filters:
  - **role** (`role`): Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator
  - **role** (`role`): Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator
  - **role** (`role`): Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator
  - **role** (`role`): Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator
  - **role** (`role`): Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator
  - **role** (`role`): Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator
  - **role** (`role`): Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator
  - **role** (`role`): Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator
  - **role** (`role`): Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator
  - **role** (`role`): Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator
  - **role** (`role`): Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator
  - **role** (`role`): Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator
- Tables:
  - Table 1 columns: User | Provider | Roles | Assign role
    - sample: User · Provider · Roles · Assign role
    - sample: Test Non-member Studenttest.nonmember@iaeste.local · Local · Student / no portfolio role · Consular Member AffairsFaculty ResearcherFinanceHuman ResourcesInboundInbound StudentOutboundPresidentPublic RelationsStudent AdministratorAssign
    - sample: Test IAESTE Membertest.member@iaeste.local · Local · Student / no portfolio role · Consular Member AffairsFaculty ResearcherFinanceHuman ResourcesInboundInbound StudentOutboundPresidentPublic RelationsStudent AdministratorAssign
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `POST` → `(same page)`
    - `role` (select) — options: Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator label: role
    - Button: **Assign** (submit)
  - Form 3: `POST` → `(same page)`
    - `role` (select) — options: Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator label: role
    - Button: **Assign** (submit)
  - Form 4: `POST` → `(same page)`
    - `role` (select) — options: Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator label: role
    - Button: **Assign** (submit)
  - Form 5: `POST` → `(same page)`
    - `role` (select) — options: Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator label: role
    - Button: **Assign** (submit)
  - Form 6: `POST` → `(same page)`
    - `role` (select) — options: Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator label: role
    - Button: **Assign** (submit)
  - Form 7: `POST` → `(same page)`
    - `role` (select) — options: Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator label: role
    - Button: **Assign** (submit)
  - Form 8: `POST` → `(same page)`
    - `role` (select) — options: Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator label: role
    - Button: **Assign** (submit)
  - Form 9: `POST` → `(same page)`
    - `role` (select) — options: Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator label: role
    - Button: **Assign** (submit)
  - Form 10: `POST` → `(same page)`
    - `role` (select) — options: Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator label: role
    - Button: **Assign** (submit)
  - Form 11: `POST` → `(same page)`
    - `role` (select) — options: Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator label: role
    - Button: **Assign** (submit)
  - Form 12: `POST` → `(same page)`
    - `role` (select) — options: Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator label: role
    - Button: **Assign** (submit)
  - Form 13: `POST` → `(same page)`
    - `role` (select) — options: Consular Member Affairs | Faculty Researcher | Finance | Human Resources | Inbound | Inbound Student | Outbound | President | Public Relations | Student Administrator label: role
    - Button: **Assign** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Assign** (submit)

#### `workspace` — IAESTE Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Choose a workspace to continue.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My dashboard →** → `dashboard` (a)

### What this login cannot do (from seed probes)
Requesting these pages while logged in as this role redirected away:
- `member-dashboard` → sent to `not-member`
- `membership-status` → sent to `not-member`

## Student Administrator

- **Account key:** `student_administrator`
- **Home after login:** `portfolio?portfolio=student_administrator` — https://intaffairs.karunya.edu/globalinternship/index.php?page=portfolio&portfolio=student_administrator
- **Pages captured:** 42 unique destinations (53 requests)
- **Seed routes redirected away:** 3

### Blocked / redirected seed routes
| Requested | Landed on |
|---|---|
| `dashboard` | `portfolio?portfolio=student_administrator` |
| `not-member` | `member-dashboard` |
| `membership-status` | `member-dashboard` |

### Sidebar (as shown)
- **IAESTE KarunyaGlobal mobility workspace** → `workspace`
- **⌂IAESTE Workspace** → `workspace`
- **◫My dashboard** → `dashboard`
- **Applications** → `admin-applications`
- **My membership** → `membership-status`
- **Offer register** → `faculty-offers`
- **Offer register** → `offer-release`
- **Application review** → `offer-applications`
- **Available opportunities** → `offers`
- **My applications** → `student-applications`
- **Ranking & nominations** → `offer-selection`
- **Host case register** → `iaeste-nomination-dashboard`
- **Travel register** → `iaeste-travel-dashboard`
- **My internship** → `iaeste-my-internship`
- **Showcase** → `iaeste-media-gallery`
- **My internship media** → `iaeste-media-submit`
- **◇Notifications** → `iaeste-my-notifications`
- **Browse eligible offers↗** → `offers`

### My Next Steps
- PRIVATE TESTING · Demonstration records
- A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
- Review new and pending IAESTE membership requests.
- Approve authentic documents or request resubmission where required.
- Recalculate candidates after evidence and review changes.
- Verify the three required PDFs, then record official host submission.
- Check host-accepted students and record institutional clearance.
- This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Link/action: **☰**
- Link/action: **Sign out ↗**

<details><summary>Page text sample</summary>

```
☰ IAESTE My Next StepsPRIVATE TESTING · Demonstration records Next stepsSign out ↗ IAESTE KARUNYA · ROLE-BASED GUIDANCE What should I do next? A concise checklist for your current role. Select a category, read the required action and use its direct link to continue. YOUR WORKSPACE Student Administrator Show next steps for Student Administrator Student Member <button class="btn btn-secondary" type="submit">View guide</button> 01 Process student membership applications Review new and pending IAESTE membership requests. Review membership → 02 Verify supporting evidence Approve authentic documents or request resubmission where required. Open applicants → 03 Generate or refresh offer ranking Recalculate candidates after evidence and review changes. Generate ranking → 04 Process nomination documents Verify the three required PDFs, then record official host submission. Nomination cases → 05 Complete pre-departure reviews Check host-accepted students and record institutional clearance. Pre-departure desk → This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, cho
```

</details>

### Pages this login can open

#### `admin-applications` — IAESTE Membership Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
- Tiles / cards:
  - Student Register No. Drive Status Submitted No applications found.
- Tables:
  - Table 1 columns: Student | Register No. | Drive | Status | Submitted | 
    - sample: Student · Register No. · Drive · Status · Submitted · 
    - sample: No applications found.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `audit` — (no title)

#### `consular-library` — (no title)

#### `faculty-campaign` — (no title)

#### `faculty-dashboard` — (no title)

#### `faculty-offer-form` — (no title)

#### `faculty-offers` — IAESTE Faculty Offers
- Subtitle: PRIVATE TESTING · Demonstration records
- Banners:
  - Internal exchange offers only: These faculty-generated offers are not part of the student-facing offer pool.
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
- Tiles / cards:
  - All statuses Submitted Under Review Revision Required Ready For Agc Rejected All campaigns Filter Reset
- Filters:
  - **q** (`q`, text) placeholder="Search offer, supervisor, division, research"
  - **status** (`status`): All statuses | Submitted | Under Review | Revision Required | Ready For Agc | Rejected
  - **All statuses Submitted Under Review Revision Required Ready For Agc Rejected** (`campaign`): All campaigns
- Tables:
  - Table 1 columns: Offer | Supervisor | Division | Research | Interns | Status | 
    - sample: Offer · Supervisor · Division · Research · Interns · Status · 
    - sample: No faculty offers match this view.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `q` (input) — placeholder="Search offer, supervisor, division, research" label: Search offer, supervisor, division, research
    - `status` (select) — options: All statuses | Submitted | Under Review | Revision Required | Ready For Agc | Rejected label: status
    - `campaign` (select) — options: All campaigns label: campaign
    - Button: **Filter** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (button)
  - **Reset** → `faculty-offers` (a)
  - **Export CSV** → `faculty-offers?q=&status=&campaign=&export=csv` (a)
  - **Export Excel** → `faculty-offers?q=&status=&campaign=&export=excel` (a)

#### `iaeste-email-outbox` — (no title)

#### `iaeste-media-admin` — (no title)

#### `iaeste-media-gallery` — IAESTE Global Experience Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Explore professional learning, laboratory research, mentoring and academic collaborations. Content is curated by the PR Portfolio.
  - No approved social media posts are available yet. The PR team will publish and approve stories for this gallery.
- Filters:
  - **PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM** (`platform`): All platforms | YOUTUBE | FACEBOOK | INSTAGRAM
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `platform` (select) — options: All platforms | YOUTUBE | FACEBOOK | INSTAGRAM label: PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (submit)

#### `iaeste-media-pr` — (no title)

#### `iaeste-media-submit` — IAESTE My Internship Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Document actual research and workplace activities. Sightseeing, shopping and tourism photos are not accepted. Promotional permission is entirely voluntary.
  - Your host acceptance and Pre-Departure pre-departure clearance must be recorded before Internship & Completion submissions open. Your earlier applications and saved records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Experience showcase** → `iaeste-media-gallery` (a)

#### `iaeste-my-internship` — IAESTE My Internship & Completion
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A single place for arrival, work reports, experience documents, and your professional media portfolio.
  - Internship monitoring opens once official host acceptance and pre-departure clearance are recorded. Existing application records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Media portfolio →** → `iaeste-media-submit` (a)
  - **View pre-departure status** → `iaeste-my-travel` (a)

#### `iaeste-my-notifications` — IAESTE Notifications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Your IAESTE updates will appear here.
- Tiles / cards:
  - You’re up to date.Your IAESTE updates will appear here.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-my-progress` — IAESTE My IAESTE Journey
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Follow your international internship application from selection through host response and travel clearance.
  - When you submit an IAESTE offer application, its decisions and subsequent nomination updates will appear here.
  - Updates shown here are read from saved IAESTE records. "Submitted to host" indicates a recorded administrative submission; it does not send documents automatically. Only confirmed host acceptance enables pre-departure activities.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)
  - **Portal Notifications** → `iaeste-my-notifications` (a)
  - **Explore IAESTE Offers** → `offers` (a)

#### `iaeste-my-travel` — (no title)

#### `iaeste-next-steps` — IAESTE My Next Steps
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
  - Review new and pending IAESTE membership requests.
  - Approve authentic documents or request resubmission where required.
  - Recalculate candidates after evidence and review changes.
  - Verify the three required PDFs, then record official host submission.
- Filters:
  - **Show next steps for** (`view`): Student Administrator | Student Member
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `view` (select) — options: Student Administrator | Student Member label: Show next steps for
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-nomination-dashboard` — IAESTE Nomination Management
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Monitor verified nomination documents, official submissions and recorded host decisions in one secure workflow.
  - All nominated students · showing up to 500 most recently updated cases
- Tiles / cards:
  - Nominated students0All recorded nominationsDocument review0Uploads / approvals pendingHost submissions0Includes recorded responsesHost accepted0Official response recorded
- Filters:
  - **Stage All stagesDocuments pendingReady to submitSubmitted to hostAdditional informationAccepted by hostRejected by host** (`stage`): All stages | Documents pending | Ready to submit | Submitted to host | Additional information | Accepted by host | Rejected by host
- Tables:
  - Table 1 columns: Offer | Nominated student | Documents | Workflow stage | Nomination date | Next action
    - sample: Offer · Nominated student · Documents · Workflow stage · Nomination date · Next action
    - sample: No nominations are recorded in this view yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `stage` (select) — options: All stages | Documents pending | Ready to submit | Submitted to host | Additional information | Accepted by host | Rejected by host label: Stage All stagesDocuments pendingReady to submitSubmitted to hostAdditional informationAccepted by hostRejected by host
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Candidate Ranking** → `offer-selection` (a)
  - **Email Outbox** → `iaeste-email-outbox` (a)
  - **Filter** (submit)

#### `iaeste-outbound-internships` — (no title)

#### `iaeste-travel-dashboard` — IAESTE Pre-Departure Management
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Monitor host-accepted students through visa, insurance, travel and departure-readiness checks.
  - One row per nominated student with an officially recorded host acceptance.
- Tiles / cards:
  - Host-accepted cases0Preparing / returned0Evidence reviewed0Cleared checklist0
- Filters:
  - **Stage** (`stage`): All stages | Preparing documents | Evidence reviewed | Resubmission requested | Cleared for pre-departure
- Tables:
  - Table 1 columns: Student | Offer | Departure / arrival | Status | Action
    - sample: Student · Offer · Departure / arrival · Status · Action
    - sample: No host-accepted students match this filter.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `stage` (select) — options: All stages | Preparing documents | Evidence reviewed | Resubmission requested | Cleared for pre-departure label: Stage
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **← Nomination Desk** → `iaeste-nomination-dashboard` (a)
  - **Filter** (submit)

#### `inbound-academics` — (no title)

#### `inbound-admin` — (no title)

#### `inbound-faculty` — (no title)

#### `inbound-finance` — (no title)

#### `inbound-finance-calendar` — (no title)

#### `inbound-finance-faculty` — (no title)

#### `inbound-finance-invoices` — (no title)

#### `inbound-finance-policy` — (no title)

#### `inbound-media` — (no title)

#### `member-dashboard` — IAESTE Student Dashboard
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - One secure view of your membership, eligible offers, applications, institutional nomination, host response and pre-departure.
  - Released to your registered division
  - Includes drafts and submitted applications
  - Submitted or under institutional review
  - Institutional nomination recorded
- Tiles / cards:
  - Active IAESTE membership
  - Eligible offers0Released to your registered division
  - Eligible offers
  - 0
  - My applications0Includes drafts and submitted applications
  - My applications
  - In review0Submitted or under institutional review
  - In review
  - Nominated0Institutional nomination recorded
  - Nominated
  - 01Membership & eligibilityActive member · division restricted
  - 02Offer applicationChoose an eligible offer
  - 03Review & selectionInstitutional review
  - 04NominationAwait official nomination
  - 05Nomination documentsAfter nomination only
  - 06Host submissionSubmission by IAESTE team
  - 07Host decisionAwait official response
  - 08Pre-departureOnly after host acceptance
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Explore media →** → `iaeste-media-gallery` (a)

#### `offer-applications` — IAESTE Student Offer Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Review applications, manage waitlists and record nomination decisions in line with the offer nomination deadline.
- Tiles / cards:
  - Submitted / Review0Shortlisted0Selected / Waitlisted0Nominated0
  - Submitted / Review0
  - Shortlisted0
  - Selected / Waitlisted0
  - Nominated0
- Filters:
  - **q** (`q`, text) placeholder="Search student, register no. or offer..."
  - **offer_id** (`offer_id`): All offers
  - **All offers** (`status`): All statuses | Submitted | Under Review | Shortlisted | Waitlisted | Selected | Not Selected | Withdrawn | Nominated
  - **All statusesSubmittedUnder ReviewShortlistedWaitlistedSelectedNot SelectedWithdrawnNominated** (`division`): All divisions | Civil Engineering | Electrical and Electronics Engineering | Electronics and Communication Engineering | Robotics Engineering | Mechanical Engineering | Aerospace Engineering | Biomedical Engineering | Bio-Technology | Food Processing Technology | Computer Science and Engineering | Data Science and Cyber Security | Artificial Intelligence and Machine Learning | Management Studies | Physical Sciences | Digital Sciences | Commerce & International Trade | Criminology and Forensic Science | Media Production and Digital Marketing | Agriculture | Water Institute
- Tables:
  - Table 1 columns: Student | Offer | Division | Submitted | Status | Rank | 
    - sample: Student · Offer · Division · Submitted · Status · Rank · 
    - sample: No applications match the selected filters.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `q` (input) — placeholder="Search student, register no. or offer..." label: Search student, register no. or offer...
    - `offer_id` (select) — options: All offers label: offer_id
    - `status` (select) — options: All statuses | Submitted | Under Review | Shortlisted | Waitlisted | Selected | Not Selected | Withdrawn | Nominated label: status
    - `division` (select) — options: All divisions | Civil Engineering | Electrical and Electronics Engineering | Electronics and Communication Engineering | Robotics Engineering | Mechanical Engineering | Aerospace Engineering | Biomedical Engineering | Bio-Technology | Food Processing Technology | Computer Science and Engineering | Data Science and Cyber Security | Artificial Intelligence and Machine Learning | Management Studies | Physical Sciences | Digital Sciences | Commerce & International Trade | Criminology and Forensic Science | Media Production and Digital Marketing | Agriculture | Water Institute label: division
    - Button: **Filter** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (button)
  - **Reset** → `offer-applications` (a)

#### `offer-release` — IAESTE Offer Release
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Manage received offers and their release status in one register.
- Tiles / cards:
  - All offers0
  - Need setup0
  - Ready / scheduled0
  - Released0
- Filters:
  - **Search offers** (`q`, search) placeholder="Search offer number, title, host or country"
  - **Status All statuses Draft Under Classification Ready For Release Scheduled Released Closed Withdrawn** (`status`): All statuses | Draft | Under Classification | Ready For Release | Scheduled | Released | Closed | Withdrawn
  - **Offer source All sources Exchange OfferGlobal OfferReserved Offer** (`source`): All sources | Exchange Offer | Global Offer | Reserved Offer
  - **Internship mode All modes RegularFirst Come First Serve (FCFS)Continuous Online Based Evaluation (COBE)Remote** (`mode`): All modes | Regular | First Come First Serve (FCFS) | Continuous Online Based Evaluation (COBE) | Remote
  - **Eligible division All divisions Civil EngineeringElectrical and Electronics EngineeringElectronics and Communication EngineeringRobotics EngineeringMechanical EngineeringAerospace EngineeringBiomedical EngineeringBio-TechnologyFood Processing Technology Computer Science and EngineeringData Science and Cyber SecurityArtificial Intelligence and Machine Learning Management Studies Physical SciencesDigital SciencesCommerce & International TradeCriminology and Forensic Science Media Production and Digital Marketing AgricultureWater Institute** (`division`): All divisions | Civil Engineering | Electrical and Electronics Engineering | Electronics and Communication Engineering | Robotics Engineering | Mechanical Engineering | Aerospace Engineering | Biomedical Engineering | Bio-Technology | Food Processing Technology | Computer Science and Engineering | Data Science and Cyber Security | Artificial Intelligence and Machine Learning | Management Studies | Physical Sciences | Digital Sciences | Commerce & International Trade | Criminology and Forensic Science | Media Production and Digital Marketing | Agriculture | Water Institute
- Tables:
  - Table 1 columns: Offer | Type / Mode | Eligible divisions | Timeline | Applicants | Offer PDF | Status | Action
    - sample: Offer · Type / Mode · Eligible divisions · Timeline · Applicants · Offer PDF · Status · Action
    - sample: No offers match your search. Adjust the filters or clear them.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `q` (search) — placeholder="Search offer number, title, host or country" label: Search offers
    - `status` (select) — options: All statuses | Draft | Under Classification | Ready For Release | Scheduled | Released | Closed | Withdrawn label: Status All statuses Draft Under Classification Ready For Release Scheduled Released Closed Withdrawn
    - `source` (select) — options: All sources | Exchange Offer | Global Offer | Reserved Offer label: Offer source All sources Exchange OfferGlobal OfferReserved Offer
    - `mode` (select) — options: All modes | Regular | First Come First Serve (FCFS) | Continuous Online Based Evaluation (COBE) | Remote label: Internship mode All modes RegularFirst Come First Serve (FCFS)Continuous Online Based Evaluation (COBE)Remote
    - `division` (select) — options: All divisions | Civil Engineering | Electrical and Electronics Engineering | Electronics and Communication Engineering | Robotics Engineering | Mechanical Engineering | Aerospace Engineering | Biomedical Engineering | Bio-Technology | Food Processing Technology | Computer Science and Engineering | Data Science and Cyber Security | Artificial Intelligence and Machine Learning | Management Studies | Physical Sciences | Digital Sciences | Commerce & International Trade | Criminology and Forensic Science | Media Production and Digital Marketing | Agriculture | Water Institute label: Eligible division All divisions Civil EngineeringElectrical and Electronics EngineeringElectronics and Communication EngineeringRobotics EngineeringMechanical EngineeringAerospace EngineeringBiomedical EngineeringBio-TechnologyFood Processing Technology Computer Science and EngineeringData Science and Cyber SecurityArtificial Intelligence and Machine Learning Management Studies Physical SciencesDigital SciencesCommerce & International TradeCriminology and Forensic Science Media Production and Digital Marketing AgricultureWater Institute
    - Button: **Apply** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **+ Record Offer** → `offer-release-form` (a)
  - **Apply** (submit)

#### `offer-release-form` — IAESTE Record Received Offer
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Record only the information required to classify and release an offer. The uploaded IAESTE Offer is the authoritative document made available to eligible students.
  - Enter the exact identifying and eligibility information required for this received offer.
  - Upload the official IAESTE Offer PDF that students will view after all access checks are satisfied.
  - Required for a new offer. This PDF becomes the official document released to eligible students.
  - Configure only the documents students should upload when applying for this offer.
- Filters:
  - **Offer Source / Type *Select offer sourceExchange OfferGlobal OfferReserved Offer** (`source_type`): Select offer source | Exchange Offer | Global Offer | Reserved Offer
  - **Mode of Internship *Select internship modeRegularFirst Come First Serve (FCFS)Continuous Online Based Evaluation (COBE)Remote** (`mode_of_internship`): Select internship mode | Regular | First Come First Serve (FCFS) | Continuous Online Based Evaluation (COBE) | Remote
  - **Curriculum Vitae (CV)Not requiredOptionalRequired** (`cv_requirement`): Not required | Optional | Required
  - **Academic TranscriptNot requiredOptionalRequired** (`transcript_requirement`): Not required | Optional | Required
  - **Motivation LetterNot requiredOptionalRequired** (`motivation_requirement`): Not required | Optional | Required
  - **Fact Sheet (PDF upload)Not requiredOptionalRequiredThe applicant uploads a completed Fact Sheet PDF. The structured IAESTE Factsheet sections remain part of the application.** (`factsheet_requirement`): Not required | Optional | Required
  - **⌕** (``, search) placeholder="Search divisions or schools..."
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `POST` → `(same page)`
    - `offer_number` (input) **required** — placeholder="e.g. exact IAESTE offer number" label: Offer Number *
    - `source_type` (select) **required** — options: Select offer source | Exchange Offer | Global Offer | Reserved Offer label: Offer Source / Type *Select offer sourceExchange OfferGlobal OfferReserved Offer
    - `mode_of_internship` (select) **required** — options: Select internship mode | Regular | First Come First Serve (FCFS) | Continuous Online Based Evaluation (COBE) | Remote label: Mode of Internship *Select internship modeRegularFirst Come First Serve (FCFS)Continuous Online Based Evaluation (COBE)Remote
    - `country` (input) **required** — placeholder="Country" label: Country *
    - `host_organisation` (input) **required** — placeholder="Host institution or organisation" label: Host Institution / Organisation *
    - `offer_title` (input) **required** — placeholder="Concise title of the opportunity" label: Offer Title *
    - `field_of_work` (input) **required** — placeholder="e.g. Artificial Intelligence" label: Field / Area *
    - `duration_text` (input) **required** — placeholder="e.g. 8–12 weeks" label: Duration / Period *
    - `application_deadline` (datetime-local) **required** label: Application Deadline *
    - `nomination_deadline` (datetime-local) **required** — — Final deadline for forwarding selected candidates' nominations. Must be on or after the application deadline. label: Nomination Deadline *Final deadline for forwarding selected candidates' nominations. Must be on or after the application deadline.
    - `offer_form` (file) **required** — — PDF only · maximum 5 MB · securely stored and served only after authorization checks. label: offer_form
    - `cv_requirement` (select) — options: Not required | Optional | Required label: Curriculum Vitae (CV)Not requiredOptionalRequired
    - `transcript_requirement` (select) — options: Not required | Optional | Required label: Academic TranscriptNot requiredOptionalRequired
    - `motivation_requirement` (select) — options: Not required | Optional | Required label: Motivation LetterNot requiredOptionalRequired
    - `factsheet_requirement` (select) — options: Not required | Optional | Required label: Fact Sheet (PDF upload)Not requiredOptionalRequiredThe applicant uploads a completed Fact Sheet PDF. The structured IAESTE Factsheet sections remain part of the application.
    - Button: **⌘ Select eligible divisions Choose one or more divisions ⌄** (button)
    - `Search eligible divisions` (search) — placeholder="Search divisions or schools..." label: Search eligible divisions
    - `Select school` (checkbox) label: Select school
    - `divisions[]` (checkbox) label: Civil Engineering
    - `divisions[]` (checkbox) label: Electrical and Electronics Engineering
    - `divisions[]` (checkbox) label: Electronics and Communication Engineering
    - `divisions[]` (checkbox) label: Robotics Engineering
    - `divisions[]` (checkbox) label: Mechanical Engineering
    - `divisions[]` (checkbox) label: Aerospace Engineering
    - `divisions[]` (checkbox) label: Biomedical Engineering
    - `divisions[]` (checkbox) label: Bio-Technology
    - `divisions[]` (checkbox) label: Food Processing Technology
    - `Select school` (checkbox) label: Select school
    - `divisions[]` (checkbox) label: Computer Science and Engineering
    - `divisions[]` (checkbox) label: Data Science and Cyber Security
    - `divisions[]` (checkbox) label: Artificial Intelligence and Machine Learning
    - `Select school` (checkbox) label: Select school
    - `divisions[]` (checkbox) label: Management Studies
    - `Select school` (checkbox) label: Select school
    - `divisions[]` (checkbox) label: Physical Sciences
    - `divisions[]` (checkbox) label: Digital Sciences
    - `divisions[]` (checkbox) label: Commerce & International Trade
    - `divisions[]` (checkbox) label: Criminology and Forensic Science
    - `Select school` (checkbox) label: Select school
    - `divisions[]` (checkbox) label: Media Production and Digital Marketing
    - `Select school` (checkbox) label: Select school
    - `divisions[]` (checkbox) label: Agriculture
    - `divisions[]` (checkbox) label: Water Institute
    - Button: **Clear all** (button)
    - Button: **Apply selection** (button)
    - `release_start_at` (datetime-local) label: Release Opens
    - `release_end_at` (datetime-local) label: Release Closes
    - Button: **Save Received Offer** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **← Back to Offer Release** → `offer-release` (a)
  - **⌘ Select eligible divisions Choose one or more divisions ⌄** (button)
  - **Clear all** (button)
  - **Apply selection** (button)
  - **Save Received Offer** (submit)
  - **Cancel** → `offer-release` (a)

#### `offer-selection` — IAESTE Offer Selection
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Generate a transparent shortlist, inspect the evidence-backed ranking and confirm exactly one nominated student for each offer. Use the candidate leaderboard to review eligibility and take the next action.
  - Open any received offer and move directly into ranking and nomination decisions.
- Filters:
  - **offer_id** (`offer_id`): Select an offer...
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `offer_id` (select) **required** — options: Select an offer... label: offer_id
    - Button: **Open Selection Desk** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Student Applications** → `offer-applications` (a)
  - **Nomination Management →** → `iaeste-nomination-dashboard` (a)
  - **Email Outbox** → `iaeste-email-outbox` (a)
  - **Open Selection Desk** (button)

#### `offers` — IAESTE Offers
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Only currently released offers assigned to your recorded division are shown. Each offer contains the official IAESTE Offer PDF and a controlled application workflow.
  - The system only displays offers that are currently released, within their valid release window, have an uploaded IAESTE Offer PDF, and are mapped to your division.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My Applications** → `student-applications` (a)

#### `portfolio` — IAESTE Administration Dashboard
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Manage membership decisions, faculty offers prepared for AGC, incoming international offers and student nominations.
  - The displayed stages summarise EoI review and do not bypass approval or membership checks.
  - Faculty-generated offers are not the offers released here. AGC and exchange activity takes place outside this application.
- Tiles / cards:
  - Operational review workspace
  - Membership EoIs00 awaiting reviewFaculty exchange offers00 ready for AGCIncoming offer release00 ready or scheduledStudent applications00 in review
  - Membership EoIs00 awaiting review
  - Membership EoIs
  - 0
  - Faculty exchange offers00 ready for AGC
  - Faculty exchange offers
  - Incoming offer release00 ready or scheduled
  - Incoming offer release
  - Student applications00 in review
  - Student applications
  - 01EoIs received0 received
  - 02Verification0 pending action
  - 03Approved members0 approved
  - 01Receive / enter offer0 offers recorded
  - 02Classify and release0 offers released
  - 03Review applications0 in review
  - 04Nomination0 nominated
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `student-applications` — IAESTE My Offer Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Application decisions and nomination progress are shown here. Submitted records remain available even after an offer closes.
- Tiles / cards:
  - OfferCountry / HostSubmittedStatusRank You have not submitted any offer applications yet.
- Tables:
  - Table 1 columns: Offer | Country / Host | Submitted | Status | Rank | 
    - sample: Offer · Country / Host · Submitted · Status · Rank · 
    - sample: You have not submitted any offer applications yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)

#### `superadmin-applications` — (no title)

#### `superadmin-drive` — (no title)

#### `superadmin-security` — (no title)

#### `superadmin-users` — (no title)

#### `workspace` — IAESTE Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Choose a workspace to continue.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My dashboard →** → `dashboard` (a)

### What this login cannot do (from seed probes)
Requesting these pages while logged in as this role redirected away:
- `dashboard` → sent to `portfolio?portfolio=student_administrator`
- `not-member` → sent to `member-dashboard`
- `membership-status` → sent to `member-dashboard`

## Faculty Researcher

- **Account key:** `faculty_researcher`
- **Home after login:** `faculty-dashboard` — https://intaffairs.karunya.edu/globalinternship/index.php?page=faculty-dashboard
- **Pages captured:** 39 unique destinations (47 requests)
- **Seed routes redirected away:** 4

### Blocked / redirected seed routes
| Requested | Landed on |
|---|---|
| `dashboard` | `faculty-dashboard` |
| `faculty-offer-form` | `faculty-dashboard` |
| `member-dashboard` | `not-member` |
| `membership-status` | `not-member` |

### Sidebar (as shown)
- **IAESTE KarunyaGlobal mobility workspace** → `workspace`
- **⌂IAESTE Workspace** → `workspace`
- **◫My dashboard** → `dashboard`
- **My faculty workspace** → `faculty-dashboard`
- **Submit an offer** → `faculty-offer-form`
- **Courses & assessments** → `inbound-academics`
- **My supervised students** → `inbound-faculty`
- **Stipend attendance** → `inbound-finance-faculty`
- **Showcase** → `iaeste-media-gallery`
- **◇Notifications** → `iaeste-my-notifications`
- **Attendance & marksOpen assigned courses for faculty assessment** → `inbound-academics`
- **Courses & projectsCreate and manage academic offerings** → `inbound-academics`
- **RegistrationsView enrolment and student progress** → `inbound-academics`

### My Next Steps
- PRIVATE TESTING · Demonstration records
- A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
- Review whether the current campaign is accepting new submissions.
- Provide project, research and hosting information; revise if returned.
- Check feedback and resubmit any offer requiring changes.
- This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Link/action: **☰**
- Link/action: **Sign out ↗**

<details><summary>Page text sample</summary>

```
☰ IAESTE My Next StepsPRIVATE TESTING · Demonstration records Next stepsSign out ↗ IAESTE KARUNYA · ROLE-BASED GUIDANCE What should I do next? A concise checklist for your current role. Select a category, read the required action and use its direct link to continue. YOUR WORKSPACE Faculty Researcher 01 Check the faculty offer window Review whether the current campaign is accepting new submissions. Faculty workspace → 02 Prepare or revise an internal offer Provide project, research and hosting information; revise if returned. My offers → 03 Track offer review decisions Check feedback and resubmit any offer requiring changes. Track submissions → This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above. IAESTE Karunya · Global opportunities, connected.
```

</details>

### Pages this login can open

#### `audit` — (no title)

#### `consular-library` — (no title)

#### `faculty-campaign` — (no title)

#### `faculty-dashboard` — IAESTE Faculty Dashboard
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - No active faculty offer campaign is available at present.
  - Excludes saved drafts
  - Submitted or under review
  - Review comments may need your response
  - Completed within this web app
- Tiles / cards:
  - Campaign closed
  - My submitted offers0Excludes saved draftsIn review0Submitted or under reviewRevision requested0Review comments may need your responseReady for AGC0Completed within this web app
  - My submitted offers0Excludes saved drafts
  - My submitted offers
  - 0
  - In review0Submitted or under review
  - In review
  - Revision requested0Review comments may need your response
  - Revision requested
  - Ready for AGC0Completed within this web app
  - Ready for AGC
  - 01Prepare offer0 draft offer(s)
  - 02Submit offer0 newly submitted
  - 03Review / revisions0 in active review
  - 04Ready for AGC0 ready offer(s)
  - 05External exchangeHandled outside the IAESTE web app
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Open Inbound Workspace** → `inbound-faculty` (a)

#### `faculty-offers` — (no title)

#### `iaeste-email-outbox` — (no title)

#### `iaeste-media-admin` — (no title)

#### `iaeste-media-gallery` — IAESTE Global Experience Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Explore professional learning, laboratory research, mentoring and academic collaborations. Content is curated by the PR Portfolio.
  - No approved social media posts are available yet. The PR team will publish and approve stories for this gallery.
- Filters:
  - **PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM** (`platform`): All platforms | YOUTUBE | FACEBOOK | INSTAGRAM
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `platform` (select) — options: All platforms | YOUTUBE | FACEBOOK | INSTAGRAM label: PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (submit)

#### `iaeste-media-pr` — (no title)

#### `iaeste-media-submit` — (no title)

#### `iaeste-my-internship` — IAESTE My Internship & Completion
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A single place for arrival, work reports, experience documents, and your professional media portfolio.
  - Internship monitoring opens once official host acceptance and pre-departure clearance are recorded. Existing application records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Media portfolio →** → `iaeste-media-submit` (a)
  - **View pre-departure status** → `iaeste-my-travel` (a)

#### `iaeste-my-notifications` — IAESTE Notifications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Your IAESTE updates will appear here.
- Tiles / cards:
  - You’re up to date.Your IAESTE updates will appear here.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-my-progress` — IAESTE My IAESTE Journey
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Follow your international internship application from selection through host response and travel clearance.
  - When you submit an IAESTE offer application, its decisions and subsequent nomination updates will appear here.
  - Updates shown here are read from saved IAESTE records. "Submitted to host" indicates a recorded administrative submission; it does not send documents automatically. Only confirmed host acceptance enables pre-departure activities.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)
  - **Portal Notifications** → `iaeste-my-notifications` (a)
  - **Explore IAESTE Offers** → `offers` (a)

#### `iaeste-my-travel` — (no title)

#### `iaeste-next-steps` — IAESTE My Next Steps
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
  - Review whether the current campaign is accepting new submissions.
  - Provide project, research and hosting information; revise if returned.
  - Check feedback and resubmit any offer requiring changes.
  - This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-nomination-dashboard` — (no title)

#### `iaeste-outbound-internships` — (no title)

#### `iaeste-travel-dashboard` — (no title)

#### `inbound-academics` — IAESTE Inbound Academic Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Manage only your assigned courses, attendance and assessments.
  - Select an assigned activity to manage scheduled attendance and marks.
  - No courses assigned yet.
- Tiles / cards:
  - No courses assigned yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `inbound-admin` — (no title)

#### `inbound-faculty` — IAESTE Inbound Faculty Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Manage only students and courses assigned to your faculty account.
- Tables:
  - Table 1 columns: Student | Country | Offer | Stage | 
    - sample: Student · Country · Offer · Stage · 
  - Table 2 columns: Code | Academic activity | Type | Enrolled | 
    - sample: Code · Academic activity · Type · Enrolled · 
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `inbound-finance` — (no title)

#### `inbound-finance-calendar` — (no title)

#### `inbound-finance-faculty` — IAESTE Daily Inbound Attendance
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Mark the daily internship attendance that Finance uses to calculate monthly stipends.
- Tables:
  - Table 1 columns: Student | Register number | Stipend period | Action
    - sample: Student · Register number · Stipend period · Action
    - sample: No inbound students are currently assigned to your faculty account.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `inbound-finance-invoices` — (no title)

#### `inbound-finance-policy` — (no title)

#### `inbound-media` — (no title)

#### `not-member` — IAESTE Membership Required
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - IAESTE internship offers are disclosed only to active IAESTE student members.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `offer-applications` — (no title)

#### `offer-release` — (no title)

#### `offer-selection` — (no title)

#### `offers` — IAESTE Offer Access Restricted
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - You cannot access IAESTE offers without an active membership.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `portfolio` — (no title)

#### `student-applications` — (no title)

#### `superadmin-applications` — (no title)

#### `superadmin-drive` — (no title)

#### `superadmin-security` — (no title)

#### `superadmin-users` — (no title)

#### `workspace` — IAESTE Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Choose a workspace to continue.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My dashboard →** → `dashboard` (a)

### What this login cannot do (from seed probes)
Requesting these pages while logged in as this role redirected away:
- `dashboard` → sent to `faculty-dashboard`
- `faculty-offer-form` → sent to `faculty-dashboard`
- `member-dashboard` → sent to `not-member`
- `membership-status` → sent to `not-member`

## President

- **Account key:** `president`
- **Home after login:** `portfolio?portfolio=president` — https://intaffairs.karunya.edu/globalinternship/index.php?page=portfolio&portfolio=president
- **Pages captured:** 42 unique destinations (51 requests)
- **Seed routes redirected away:** 3

### Blocked / redirected seed routes
| Requested | Landed on |
|---|---|
| `dashboard` | `portfolio?portfolio=president` |
| `not-member` | `member-dashboard` |
| `membership-status` | `member-dashboard` |

### Sidebar (as shown)
- **IAESTE KarunyaGlobal mobility workspace** → `workspace`
- **⌂IAESTE Workspace** → `workspace`
- **◫My dashboard** → `dashboard`
- **Applications** → `admin-applications`
- **My membership** → `membership-status`
- **Offer register** → `faculty-offers`
- **Offer register** → `offer-release`
- **Application review** → `offer-applications`
- **Available opportunities** → `offers`
- **My applications** → `student-applications`
- **Ranking & nominations** → `offer-selection`
- **My internship** → `iaeste-my-internship`
- **Institutional overview** → `inbound-overview`
- **Showcase** → `iaeste-media-gallery`
- **My internship media** → `iaeste-media-submit`
- **◇Notifications** → `iaeste-my-notifications`
- **Browse eligible offers↗** → `offers`

### My Next Steps
- PRIVATE TESTING · Demonstration records
- A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
- Inspect IAESTE performance and current work without changing decisions.
- Read the published candidate-ranking summary; individual reviews remain restricted.
- Review items and responsibilities assigned to the President portfolio.
- This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Link/action: **☰**
- Link/action: **Sign out ↗**

<details><summary>Page text sample</summary>

```
☰ IAESTE My Next StepsPRIVATE TESTING · Demonstration records Next stepsSign out ↗ IAESTE KARUNYA · ROLE-BASED GUIDANCE What should I do next? A concise checklist for your current role. Select a category, read the required action and use its direct link to continue. YOUR WORKSPACE President Show next steps for President Student Member <button class="btn btn-secondary" type="submit">View guide</button> 01 Review the institutional overview Inspect IAESTE performance and current work without changing decisions. Overview → 02 Monitor offer selection Read the published candidate-ranking summary; individual reviews remain restricted. Ranking overview → 03 Open your portfolio Review items and responsibilities assigned to the President portfolio. President workspace → This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above. IAESTE Karunya · Global opportunities, connected.
```

</details>

### Pages this login can open

#### `admin-applications` — IAESTE Membership Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Banners:
  - President oversight view. You can monitor applications and their current status, but you cannot change application decisions, approve or reject memberships, or open payment-proof files.
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
- Tiles / cards:
  - Student Register No. Drive Status Submitted No applications found.
- Tables:
  - Table 1 columns: Student | Register No. | Drive | Status | Submitted | 
    - sample: Student · Register No. · Drive · Status · Submitted · 
    - sample: No applications found.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `audit` — (no title)

#### `consular-library` — (no title)

#### `faculty-campaign` — (no title)

#### `faculty-dashboard` — (no title)

#### `faculty-offer-form` — (no title)

#### `faculty-offers` — IAESTE Faculty Offers
- Subtitle: PRIVATE TESTING · Demonstration records
- Banners:
  - Internal exchange offers only: These faculty-generated offers are not part of the student-facing offer pool.
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
- Tiles / cards:
  - All statuses Submitted Under Review Revision Required Ready For Agc Rejected All campaigns Filter Reset
  - FACULTY OFFER GENERATION 0 offers Offer Supervisor Division Research Interns Status No faculty offers match this view.
- Filters:
  - **q** (`q`, text) placeholder="Search offer, supervisor, division, research"
  - **status** (`status`): All statuses | Submitted | Under Review | Revision Required | Ready For Agc | Rejected
  - **All statuses Submitted Under Review Revision Required Ready For Agc Rejected** (`campaign`): All campaigns
- Tables:
  - Table 1 columns: Offer | Supervisor | Division | Research | Interns | Status | 
    - sample: Offer · Supervisor · Division · Research · Interns · Status · 
    - sample: No faculty offers match this view.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `q` (input) — placeholder="Search offer, supervisor, division, research" label: Search offer, supervisor, division, research
    - `status` (select) — options: All statuses | Submitted | Under Review | Revision Required | Ready For Agc | Rejected label: status
    - `campaign` (select) — options: All campaigns label: campaign
    - Button: **Filter** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (button)
  - **Reset** → `faculty-offers` (a)

#### `iaeste-email-outbox` — (no title)

#### `iaeste-media-admin` — (no title)

#### `iaeste-media-gallery` — IAESTE Global Experience Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Explore professional learning, laboratory research, mentoring and academic collaborations. Content is curated by the PR Portfolio.
  - No approved social media posts are available yet. The PR team will publish and approve stories for this gallery.
- Filters:
  - **PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM** (`platform`): All platforms | YOUTUBE | FACEBOOK | INSTAGRAM
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `platform` (select) — options: All platforms | YOUTUBE | FACEBOOK | INSTAGRAM label: PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (submit)

#### `iaeste-media-pr` — (no title)

#### `iaeste-media-submit` — IAESTE My Internship Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Document actual research and workplace activities. Sightseeing, shopping and tourism photos are not accepted. Promotional permission is entirely voluntary.
  - Your host acceptance and Pre-Departure pre-departure clearance must be recorded before Internship & Completion submissions open. Your earlier applications and saved records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Experience showcase** → `iaeste-media-gallery` (a)

#### `iaeste-my-internship` — IAESTE My Internship & Completion
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A single place for arrival, work reports, experience documents, and your professional media portfolio.
  - Internship monitoring opens once official host acceptance and pre-departure clearance are recorded. Existing application records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Media portfolio →** → `iaeste-media-submit` (a)
  - **View pre-departure status** → `iaeste-my-travel` (a)

#### `iaeste-my-notifications` — IAESTE Notifications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Your IAESTE updates will appear here.
- Tiles / cards:
  - You’re up to date.Your IAESTE updates will appear here.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-my-progress` — IAESTE My IAESTE Journey
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Follow your international internship application from selection through host response and travel clearance.
  - When you submit an IAESTE offer application, its decisions and subsequent nomination updates will appear here.
  - Updates shown here are read from saved IAESTE records. "Submitted to host" indicates a recorded administrative submission; it does not send documents automatically. Only confirmed host acceptance enables pre-departure activities.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)
  - **Portal Notifications** → `iaeste-my-notifications` (a)
  - **Explore IAESTE Offers** → `offers` (a)

#### `iaeste-my-travel` — (no title)

#### `iaeste-next-steps` — IAESTE My Next Steps
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
  - Inspect IAESTE performance and current work without changing decisions.
  - Read the published candidate-ranking summary; individual reviews remain restricted.
  - Review items and responsibilities assigned to the President portfolio.
  - This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Filters:
  - **Show next steps for** (`view`): President | Student Member
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `view` (select) — options: President | Student Member label: Show next steps for
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-nomination-dashboard` — (no title)

#### `iaeste-outbound-internships` — (no title)

#### `iaeste-travel-dashboard` — (no title)

#### `inbound-academics` — (no title)

#### `inbound-admin` — (no title)

#### `inbound-faculty` — (no title)

#### `inbound-finance` — (no title)

#### `inbound-finance-calendar` — (no title)

#### `inbound-finance-faculty` — (no title)

#### `inbound-finance-invoices` — (no title)

#### `inbound-finance-policy` — (no title)

#### `inbound-media` — (no title)

#### `inbound-overview` — IAESTE Inbound Institutional Overview
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Portfolio-level metrics without displaying private identity or immigration documents.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `member-dashboard` — IAESTE Student Dashboard
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - One secure view of your membership, eligible offers, applications, institutional nomination, host response and pre-departure.
  - Released to your registered division
  - Includes drafts and submitted applications
  - Submitted or under institutional review
  - Institutional nomination recorded
- Tiles / cards:
  - Active IAESTE membership
  - Eligible offers0Released to your registered division
  - Eligible offers
  - 0
  - My applications0Includes drafts and submitted applications
  - My applications
  - In review0Submitted or under institutional review
  - In review
  - Nominated0Institutional nomination recorded
  - Nominated
  - 01Membership & eligibilityActive member · division restricted
  - 02Offer applicationChoose an eligible offer
  - 03Review & selectionInstitutional review
  - 04NominationAwait official nomination
  - 05Nomination documentsAfter nomination only
  - 06Host submissionSubmission by IAESTE team
  - 07Host decisionAwait official response
  - 08Pre-departureOnly after host acceptance
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Explore media →** → `iaeste-media-gallery` (a)

#### `offer-applications` — IAESTE Student Offer Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Banners:
  - President view: Read-only process oversight. Student application documents are not exposed in the President view.
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - View application progress, selection and nomination status. Editing controls are disabled.
- Tiles / cards:
  - Submitted / Review0Shortlisted0Selected / Waitlisted0Nominated0
  - Submitted / Review0
  - Shortlisted0
  - Selected / Waitlisted0
  - Nominated0
- Filters:
  - **q** (`q`, text) placeholder="Search student, register no. or offer..."
  - **offer_id** (`offer_id`): All offers
  - **All offers** (`status`): All statuses | Submitted | Under Review | Shortlisted | Waitlisted | Selected | Not Selected | Withdrawn | Nominated
  - **All statusesSubmittedUnder ReviewShortlistedWaitlistedSelectedNot SelectedWithdrawnNominated** (`division`): All divisions | Civil Engineering | Electrical and Electronics Engineering | Electronics and Communication Engineering | Robotics Engineering | Mechanical Engineering | Aerospace Engineering | Biomedical Engineering | Bio-Technology | Food Processing Technology | Computer Science and Engineering | Data Science and Cyber Security | Artificial Intelligence and Machine Learning | Management Studies | Physical Sciences | Digital Sciences | Commerce & International Trade | Criminology and Forensic Science | Media Production and Digital Marketing | Agriculture | Water Institute
- Tables:
  - Table 1 columns: Student | Offer | Division | Submitted | Status | Rank | 
    - sample: Student · Offer · Division · Submitted · Status · Rank · 
    - sample: No applications match the selected filters.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `q` (input) — placeholder="Search student, register no. or offer..." label: Search student, register no. or offer...
    - `offer_id` (select) — options: All offers label: offer_id
    - `status` (select) — options: All statuses | Submitted | Under Review | Shortlisted | Waitlisted | Selected | Not Selected | Withdrawn | Nominated label: status
    - `division` (select) — options: All divisions | Civil Engineering | Electrical and Electronics Engineering | Electronics and Communication Engineering | Robotics Engineering | Mechanical Engineering | Aerospace Engineering | Biomedical Engineering | Bio-Technology | Food Processing Technology | Computer Science and Engineering | Data Science and Cyber Security | Artificial Intelligence and Machine Learning | Management Studies | Physical Sciences | Digital Sciences | Commerce & International Trade | Criminology and Forensic Science | Media Production and Digital Marketing | Agriculture | Water Institute label: division
    - Button: **Filter** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (button)
  - **Reset** → `offer-applications` (a)

#### `offer-release` — IAESTE Offer Release
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Manage received offers and their release status in one register.
- Tiles / cards:
  - All offers0
  - Need setup0
  - Ready / scheduled0
  - Released0
- Filters:
  - **Search offers** (`q`, search) placeholder="Search offer number, title, host or country"
  - **Status All statuses Draft Under Classification Ready For Release Scheduled Released Closed Withdrawn** (`status`): All statuses | Draft | Under Classification | Ready For Release | Scheduled | Released | Closed | Withdrawn
  - **Offer source All sources Exchange OfferGlobal OfferReserved Offer** (`source`): All sources | Exchange Offer | Global Offer | Reserved Offer
  - **Internship mode All modes RegularFirst Come First Serve (FCFS)Continuous Online Based Evaluation (COBE)Remote** (`mode`): All modes | Regular | First Come First Serve (FCFS) | Continuous Online Based Evaluation (COBE) | Remote
  - **Eligible division All divisions Civil EngineeringElectrical and Electronics EngineeringElectronics and Communication EngineeringRobotics EngineeringMechanical EngineeringAerospace EngineeringBiomedical EngineeringBio-TechnologyFood Processing Technology Computer Science and EngineeringData Science and Cyber SecurityArtificial Intelligence and Machine Learning Management Studies Physical SciencesDigital SciencesCommerce & International TradeCriminology and Forensic Science Media Production and Digital Marketing AgricultureWater Institute** (`division`): All divisions | Civil Engineering | Electrical and Electronics Engineering | Electronics and Communication Engineering | Robotics Engineering | Mechanical Engineering | Aerospace Engineering | Biomedical Engineering | Bio-Technology | Food Processing Technology | Computer Science and Engineering | Data Science and Cyber Security | Artificial Intelligence and Machine Learning | Management Studies | Physical Sciences | Digital Sciences | Commerce & International Trade | Criminology and Forensic Science | Media Production and Digital Marketing | Agriculture | Water Institute
- Tables:
  - Table 1 columns: Offer | Type / Mode | Eligible divisions | Timeline | Applicants | Offer PDF | Status | Action
    - sample: Offer · Type / Mode · Eligible divisions · Timeline · Applicants · Offer PDF · Status · Action
    - sample: No offers match your search. Adjust the filters or clear them.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `q` (search) — placeholder="Search offer number, title, host or country" label: Search offers
    - `status` (select) — options: All statuses | Draft | Under Classification | Ready For Release | Scheduled | Released | Closed | Withdrawn label: Status All statuses Draft Under Classification Ready For Release Scheduled Released Closed Withdrawn
    - `source` (select) — options: All sources | Exchange Offer | Global Offer | Reserved Offer label: Offer source All sources Exchange OfferGlobal OfferReserved Offer
    - `mode` (select) — options: All modes | Regular | First Come First Serve (FCFS) | Continuous Online Based Evaluation (COBE) | Remote label: Internship mode All modes RegularFirst Come First Serve (FCFS)Continuous Online Based Evaluation (COBE)Remote
    - `division` (select) — options: All divisions | Civil Engineering | Electrical and Electronics Engineering | Electronics and Communication Engineering | Robotics Engineering | Mechanical Engineering | Aerospace Engineering | Biomedical Engineering | Bio-Technology | Food Processing Technology | Computer Science and Engineering | Data Science and Cyber Security | Artificial Intelligence and Machine Learning | Management Studies | Physical Sciences | Digital Sciences | Commerce & International Trade | Criminology and Forensic Science | Media Production and Digital Marketing | Agriculture | Water Institute label: Eligible division All divisions Civil EngineeringElectrical and Electronics EngineeringElectronics and Communication EngineeringRobotics EngineeringMechanical EngineeringAerospace EngineeringBiomedical EngineeringBio-TechnologyFood Processing Technology Computer Science and EngineeringData Science and Cyber SecurityArtificial Intelligence and Machine Learning Management Studies Physical SciencesDigital SciencesCommerce & International TradeCriminology and Forensic Science Media Production and Digital Marketing AgricultureWater Institute
    - Button: **Apply** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Apply** (submit)

#### `offer-selection` — IAESTE Offer Selection
- Subtitle: PRIVATE TESTING · Demonstration records
- Banners:
  - President oversight is read-only. Ranking details, evidence review, and nomination controls remain restricted to the authorized Administration team.
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Generate a transparent shortlist, inspect the evidence-backed ranking and confirm exactly one nominated student for each offer. Use the candidate leaderboard to review eligibility and take the next action.
  - Open any received offer and move directly into ranking and nomination decisions.
- Filters:
  - **offer_id** (`offer_id`): Select an offer...
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `offer_id` (select) **required** — options: Select an offer... label: offer_id
    - Button: **Open Selection Desk** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Student Applications** → `offer-applications` (a)
  - **Open Selection Desk** (button)

#### `offers` — IAESTE Offers
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Only currently released offers assigned to your recorded division are shown. Each offer contains the official IAESTE Offer PDF and a controlled application workflow.
  - The system only displays offers that are currently released, within their valid release window, have an uploaded IAESTE Offer PDF, and are mapped to your division.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My Applications** → `student-applications` (a)

#### `portfolio` — IAESTE President Dashboard
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Monitor progress and follow up with portfolio teams. The President is not the system command centre.
  - The President may monitor statuses and remind the responsible teams, but cannot approve, edit, release or nominate on their behalf.
  - The dashboards and their links do not grant extra permissions. All decisions remain with the Student Administrator and Super Administrator.
- Tiles / cards:
  - Monitor and follow up only
  - Membership EoIs00 awaiting reviewFaculty exchange offers00 ready for AGCIncoming offer release00 ready or scheduledStudent applications00 in review
  - Membership EoIs00 awaiting review
  - Membership EoIs
  - 0
  - Faculty exchange offers00 ready for AGC
  - Faculty exchange offers
  - Incoming offer release00 ready or scheduled
  - Incoming offer release
  - Student applications00 in review
  - Student applications
  - 01Membership follow-up0 need attention
  - 02Faculty progress0 in review
  - 03Offer release status0 ready or scheduled
  - 04Candidate progress0 in review
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `student-applications` — IAESTE My Offer Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Application decisions and nomination progress are shown here. Submitted records remain available even after an offer closes.
- Tiles / cards:
  - OfferCountry / HostSubmittedStatusRank You have not submitted any offer applications yet.
- Tables:
  - Table 1 columns: Offer | Country / Host | Submitted | Status | Rank | 
    - sample: Offer · Country / Host · Submitted · Status · Rank · 
    - sample: You have not submitted any offer applications yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)

#### `superadmin-applications` — (no title)

#### `superadmin-drive` — (no title)

#### `superadmin-security` — (no title)

#### `superadmin-users` — (no title)

#### `workspace` — IAESTE Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Choose a workspace to continue.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My dashboard →** → `dashboard` (a)

### What this login cannot do (from seed probes)
Requesting these pages while logged in as this role redirected away:
- `dashboard` → sent to `portfolio?portfolio=president`
- `not-member` → sent to `member-dashboard`
- `membership-status` → sent to `member-dashboard`

## Inbound Head

- **Account key:** `inbound`
- **Home after login:** `inbound-admin` — https://intaffairs.karunya.edu/globalinternship/index.php?page=inbound-admin
- **Pages captured:** 40 unique destinations (50 requests)
- **Seed routes redirected away:** 3

### Blocked / redirected seed routes
| Requested | Landed on |
|---|---|
| `dashboard` | `inbound-admin` |
| `not-member` | `member-dashboard` |
| `membership-status` | `member-dashboard` |

### Sidebar (as shown)
- **IAESTE KarunyaGlobal mobility workspace** → `workspace`
- **⌂IAESTE Workspace** → `workspace`
- **◫My dashboard** → `dashboard`
- **My membership** → `membership-status`
- **Available opportunities** → `offers`
- **My applications** → `student-applications`
- **My internship** → `iaeste-my-internship`
- **Candidate register** → `inbound-admin`
- **Courses & assessments** → `inbound-academics`
- **Academic calendar** → `inbound-finance-calendar`
- **Stipend register** → `inbound-finance`
- **Showcase** → `iaeste-media-gallery`
- **My internship media** → `iaeste-media-submit`
- **Inbound media** → `inbound-media`
- **◇Notifications** → `iaeste-my-notifications`
- **Courses & projectsCreate and manage academic offerings** → `inbound-academics`
- **Student mappingAssign students to eligible offerings** → `inbound-academics`
- **RegistrationsView enrolment and student progress** → `inbound-academics`
- **Attendance & marksOpen assigned courses for faculty assessment** → `inbound-academics`

### My Next Steps
- PRIVATE TESTING · Demonstration records
- A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
- Review assigned incoming student coordination tasks and pending records.
- Review related IAESTE activity and coordination priorities.
- This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Link/action: **☰**
- Link/action: **Sign out ↗**

<details><summary>Page text sample</summary>

```
☰ IAESTE My Next StepsPRIVATE TESTING · Demonstration records Next stepsSign out ↗ IAESTE KARUNYA · ROLE-BASED GUIDANCE What should I do next? A concise checklist for your current role. Select a category, read the required action and use its direct link to continue. YOUR WORKSPACE Inbound Show next steps for Inbound Student Member <button class="btn btn-secondary" type="submit">View guide</button> 01 Open the Inbound portfolio Review assigned incoming student coordination tasks and pending records. Inbound workspace → 02 Check institutional overview Review related IAESTE activity and coordination priorities. Overview → This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above. IAESTE Karunya · Global opportunities, connected.
```

</details>

### Pages this login can open

#### `audit` — (no title)

#### `consular-library` — (no title)

#### `faculty-campaign` — (no title)

#### `faculty-dashboard` — (no title)

#### `faculty-offer-form` — (no title)

#### `faculty-offers` — (no title)

#### `iaeste-email-outbox` — (no title)

#### `iaeste-media-admin` — (no title)

#### `iaeste-media-gallery` — IAESTE Global Experience Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Explore professional learning, laboratory research, mentoring and academic collaborations. Content is curated by the PR Portfolio.
  - No approved social media posts are available yet. The PR team will publish and approve stories for this gallery.
- Filters:
  - **PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM** (`platform`): All platforms | YOUTUBE | FACEBOOK | INSTAGRAM
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `platform` (select) — options: All platforms | YOUTUBE | FACEBOOK | INSTAGRAM label: PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (submit)

#### `iaeste-media-pr` — (no title)

#### `iaeste-media-submit` — IAESTE My Internship Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Document actual research and workplace activities. Sightseeing, shopping and tourism photos are not accepted. Promotional permission is entirely voluntary.
  - Your host acceptance and Pre-Departure pre-departure clearance must be recorded before Internship & Completion submissions open. Your earlier applications and saved records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Experience showcase** → `iaeste-media-gallery` (a)

#### `iaeste-my-internship` — IAESTE My Internship & Completion
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A single place for arrival, work reports, experience documents, and your professional media portfolio.
  - Internship monitoring opens once official host acceptance and pre-departure clearance are recorded. Existing application records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Media portfolio →** → `iaeste-media-submit` (a)
  - **View pre-departure status** → `iaeste-my-travel` (a)

#### `iaeste-my-notifications` — IAESTE Notifications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Your IAESTE updates will appear here.
- Tiles / cards:
  - You’re up to date.Your IAESTE updates will appear here.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-my-progress` — IAESTE My IAESTE Journey
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Follow your international internship application from selection through host response and travel clearance.
  - When you submit an IAESTE offer application, its decisions and subsequent nomination updates will appear here.
  - Updates shown here are read from saved IAESTE records. "Submitted to host" indicates a recorded administrative submission; it does not send documents automatically. Only confirmed host acceptance enables pre-departure activities.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)
  - **Portal Notifications** → `iaeste-my-notifications` (a)
  - **Explore IAESTE Offers** → `offers` (a)

#### `iaeste-my-travel` — (no title)

#### `iaeste-next-steps` — IAESTE My Next Steps
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
  - Review assigned incoming student coordination tasks and pending records.
  - Review related IAESTE activity and coordination priorities.
  - This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Filters:
  - **Show next steps for** (`view`): Inbound | Student Member
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `view` (select) — options: Inbound | Student Member label: Show next steps for
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-nomination-dashboard` — (no title)

#### `iaeste-outbound-internships` — (no title)

#### `iaeste-travel-dashboard` — (no title)

#### `inbound-academics` — IAESTE Inbound Academic Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Create activities, assign students and follow enrolment.
  - Each course or project is linked to its academic instructor.
- Filters:
  - **Activity typeLaboratory courseInternship / Project** (`kind`): Laboratory course | Internship / Project
  - **Assigned faculty instructor *Select facultyTest Faculty Researcher** (`instructor_user_id`): Select faculty | Test Faculty Researcher
- Tables:
  - Table 1 columns: Code | Activity | Instructor | Type | Status | Action
    - sample: Code · Activity · Instructor · Type · Status · Action
    - sample: No academic activities available in your workspace.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `POST` → `(same page)`
    - `title` (text) **required** label: Course / project title *
    - `code` (text) **required** label: Course code *
    - `kind` (select) **required** — options: Laboratory course | Internship / Project label: Activity typeLaboratory courseInternship / Project
    - `instructor_user_id` (select) **required** — options: Select faculty | Test Faculty Researcher label: Assigned faculty instructor *Select facultyTest Faculty Researcher
    - `start_date` (date) label: Start date
    - `end_date` (date) label: End date
    - `venue` (text) label: Venue
    - `schedule_note` (text) label: Schedule / instructions
    - Button: **Create academic activity** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Create academic activity** (submit)

#### `inbound-admin` — IAESTE International Inbound Dashboard
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Coordinate international candidates, faculty reviews and active internships from one place.
  - No faculty reviews, clarifications or invitations currently need action.
  - Search students, find the current stage and open the relevant case.
  - No faculty offers marked Ready for AGC are available. A candidate can be created once an eligible offer exists.
- Tiles / cards:
  - International candidates0U Awaiting faculty review0R Invitation to prepare0I Active internships0A Completed0C
  - International candidates0U
  - International candidates
  - 0
  - U
  - Awaiting faculty review0R
  - Awaiting faculty review
  - R
  - Invitation to prepare0I
  - Invitation to prepare
  - I
  - Active internships0A
  - Active internships
  - A
  - Completed0C
  - Completed
  - C
  - No faculty reviews, clarifications or invitations currently need action.
- Filters:
  - **Student, offer or faculty** (`q`, search) placeholder="Search records"
  - **StageAll stagesDraftFaculty reviewAdditional informationNot acceptedAcademically acceptedInvitedInternship activeCompleted** (`status`): All stages | Draft | Faculty review | Additional information | Not accepted | Academically accepted | Invited | Internship active | Completed
  - **CountryAll countries** (`country`): All countries
  - **Karunya faculty offer *Select an original faculty offer** (`offer_id`): Select an original faculty offer
- Tables:
  - Table 1 columns: Student | Country | Faculty offer | Supervisor | Current stage | Action
    - sample: Student · Country · Faculty offer · Supervisor · Current stage · Action
    - sample: No candidates have been registered yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `q` (search) — placeholder="Search records" label: Student, offer or faculty
    - `status` (select) — options: All stages | Draft | Faculty review | Additional information | Not accepted | Academically accepted | Invited | Internship active | Completed label: StageAll stagesDraftFaculty reviewAdditional informationNot acceptedAcademically acceptedInvitedInternship activeCompleted
    - `country` (select) — options: All countries label: CountryAll countries
    - Button: **Filter** (submit)
  - Form 3: `POST` → `(same page)`
    - `offer_id` (select) **required** — options: Select an original faculty offer label: Karunya faculty offer *Select an original faculty offer
    - `full_name` (text) **required** label: Full name as passport *
    - `email` (email) **required** label: Student email *
    - `nationality` (text) **required** label: Nationality *
    - `home_university` (text) **required** label: Home university *
    - `degree_program` (text) label: Degree / programme
    - `discipline` (text) label: Discipline
    - `internship_title` (text) label: Internship or project title
    - `proposed_start` (date) label: Proposed start
    - `proposed_end` (date) label: Proposed end
    - `date_of_birth` (date) label: Date of birth
    - `passport_number` (text) label: Passport number
    - `passport_expiry` (date) label: Passport expiry
    - Button: **Save candidate and open record** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (submit)
  - **Save candidate and open record** (submit)

#### `inbound-faculty` — (no title)

#### `inbound-finance` — IAESTE Inbound Stipend & Accommodation
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Monthly ₹10,000 stipend, less ₹5,000 on-campus accommodation for a normal full month.
  - November 2026 · Monthly calculations are based on verified daily attendance.
  - Inbound confirms student dates and accommodation. Faculty marks each working day's stipend attendance. Finance reviews and issues the invoice. Super Administration prints it and records the processing reference. No payment is transferred by this application.
- Tiles / cards:
  - Students0Awaiting invoice0Issued to Super Admin0Processing recorded0
- Tables:
  - Table 1 columns: Inbound student | Register no. | Faculty supervisor | Invoice status | Next step
    - sample: Inbound student · Register no. · Faculty supervisor · Invoice status · Next step
    - sample: No eligible inbound records for this view.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `month` (month) **required** label: Month
    - Button: **View** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **View** (button)

#### `inbound-finance-calendar` — IAESTE Karunya Academic Calendar
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Enter official holiday dates and special Saturday/Sunday working days. Sundays are non-working by default; Saturdays are working unless recorded otherwise.
  - Source: Karunya Academic Calendar. Imported dates are not automatically verified by the application.
  - After checking the published Karunya calendar, confirm that all holidays and special working days have been recorded. Changing a calendar date removes its month's confirmation.
  - Current month: 2026-11 · Not confirmed
- Filters:
  - **Day classificationInstitutional holidayNon-working daySpecial working day** (`day_type`): Institutional holiday | Non-working day | Special working day
- Tables:
  - Table 1 columns: Date | Type | Description | 
    - sample: Date · Type · Description · 
    - sample: No exceptions recorded for this month.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `POST` → `(same page)`
    - `calendar_date` (date) **required** label: Date
    - `day_type` (select) — options: Institutional holiday | Non-working day | Special working day label: Day classificationInstitutional holidayNon-working daySpecial working day
    - `description` (text) **required** label: Official calendar label
    - `reference_url` (url) label: Reference URL (https://)
    - Button: **Save calendar day** (button)
  - Form 3: `POST` → `(same page)`
    - `reference_url` (url) **required** label: Reviewed academic calendar source
    - Button: **Confirm this month** (button)
  - Form 4: `GET` → `(same page)`
    - `month` (month) label: month
    - Button: **View** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Save calendar day** (button)
  - **Confirm this month** (button)
  - **View** (button)

#### `inbound-finance-faculty` — (no title)

#### `inbound-finance-invoices` — (no title)

#### `inbound-finance-policy` — (no title)

#### `inbound-media` — IAESTE My Professional Experience
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Professional work and learning only—not shopping, personal trips, or tourism.
- Tables:
  - Table 1 columns: Student / type | Experience | Documentation | Publicity | Review / File
    - sample: Student / type · Experience · Documentation · Publicity · Review / File
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `member-dashboard` — IAESTE Student Dashboard
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - One secure view of your membership, eligible offers, applications, institutional nomination, host response and pre-departure.
  - Released to your registered division
  - Includes drafts and submitted applications
  - Submitted or under institutional review
  - Institutional nomination recorded
- Tiles / cards:
  - Active IAESTE membership
  - Eligible offers0Released to your registered division
  - Eligible offers
  - 0
  - My applications0Includes drafts and submitted applications
  - My applications
  - In review0Submitted or under institutional review
  - In review
  - Nominated0Institutional nomination recorded
  - Nominated
  - 01Membership & eligibilityActive member · division restricted
  - 02Offer applicationChoose an eligible offer
  - 03Review & selectionInstitutional review
  - 04NominationAwait official nomination
  - 05Nomination documentsAfter nomination only
  - 06Host submissionSubmission by IAESTE team
  - 07Host decisionAwait official response
  - 08Pre-departureOnly after host acceptance
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Explore media →** → `iaeste-media-gallery` (a)

#### `offer-applications` — (no title)

#### `offer-release` — (no title)

#### `offer-selection` — (no title)

#### `offers` — IAESTE Offers
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Only currently released offers assigned to your recorded division are shown. Each offer contains the official IAESTE Offer PDF and a controlled application workflow.
  - The system only displays offers that are currently released, within their valid release window, have an uploaded IAESTE Offer PDF, and are mapped to your division.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My Applications** → `student-applications` (a)

#### `portfolio` — (no title)

#### `student-applications` — IAESTE My Offer Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Application decisions and nomination progress are shown here. Submitted records remain available even after an offer closes.
- Tiles / cards:
  - OfferCountry / HostSubmittedStatusRank You have not submitted any offer applications yet.
- Tables:
  - Table 1 columns: Offer | Country / Host | Submitted | Status | Rank | 
    - sample: Offer · Country / Host · Submitted · Status · Rank · 
    - sample: You have not submitted any offer applications yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)

#### `superadmin-applications` — (no title)

#### `superadmin-drive` — (no title)

#### `superadmin-security` — (no title)

#### `superadmin-users` — (no title)

#### `workspace` — IAESTE Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Choose a workspace to continue.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My dashboard →** → `dashboard` (a)

### What this login cannot do (from seed probes)
Requesting these pages while logged in as this role redirected away:
- `dashboard` → sent to `inbound-admin`
- `not-member` → sent to `member-dashboard`
- `membership-status` → sent to `member-dashboard`

## Outbound Head

- **Account key:** `outbound`
- **Home after login:** `iaeste-outbound-internships` — https://intaffairs.karunya.edu/globalinternship/index.php?page=iaeste-outbound-internships
- **Pages captured:** 40 unique destinations (45 requests)
- **Seed routes redirected away:** 3

### Blocked / redirected seed routes
| Requested | Landed on |
|---|---|
| `dashboard` | `iaeste-outbound-internships` |
| `not-member` | `member-dashboard` |
| `membership-status` | `member-dashboard` |

### Sidebar (as shown)
- **IAESTE KarunyaGlobal mobility workspace** → `workspace`
- **⌂IAESTE Workspace** → `workspace`
- **◫My dashboard** → `dashboard`
- **My membership** → `membership-status`
- **Available opportunities** → `offers`
- **My applications** → `student-applications`
- **Internship register** → `iaeste-outbound-internships`
- **My internship** → `iaeste-my-internship`
- **Showcase** → `iaeste-media-gallery`
- **My internship media** → `iaeste-media-submit`
- **◇Notifications** → `iaeste-my-notifications`
- **Browse eligible offers↗** → `offers`

### My Next Steps
- PRIVATE TESTING · Demonstration records
- A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
- Coordinate outgoing student applications, placements and next actions.
- Use the nomination desk if your account has administrative access.
- This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Link/action: **☰**
- Link/action: **Sign out ↗**

<details><summary>Page text sample</summary>

```
☰ IAESTE My Next StepsPRIVATE TESTING · Demonstration records Next stepsSign out ↗ IAESTE KARUNYA · ROLE-BASED GUIDANCE What should I do next? A concise checklist for your current role. Select a category, read the required action and use its direct link to continue. YOUR WORKSPACE Outbound Show next steps for Outbound Student Member <button class="btn btn-secondary" type="submit">View guide</button> 01 Open the Outbound portfolio Coordinate outgoing student applications, placements and next actions. Outbound workspace → 02 Review current nomination stages Use the nomination desk if your account has administrative access. Overview → This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above. IAESTE Karunya · Global opportunities, connected.
```

</details>

### Pages this login can open

#### `audit` — (no title)

#### `consular-library` — (no title)

#### `faculty-campaign` — (no title)

#### `faculty-dashboard` — (no title)

#### `faculty-offer-form` — (no title)

#### `faculty-offers` — (no title)

#### `iaeste-email-outbox` — (no title)

#### `iaeste-media-admin` — (no title)

#### `iaeste-media-gallery` — IAESTE Global Experience Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Explore professional learning, laboratory research, mentoring and academic collaborations. Content is curated by the PR Portfolio.
  - No approved social media posts are available yet. The PR team will publish and approve stories for this gallery.
- Filters:
  - **PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM** (`platform`): All platforms | YOUTUBE | FACEBOOK | INSTAGRAM
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `platform` (select) — options: All platforms | YOUTUBE | FACEBOOK | INSTAGRAM label: PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (submit)

#### `iaeste-media-pr` — (no title)

#### `iaeste-media-submit` — IAESTE My Internship Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Document actual research and workplace activities. Sightseeing, shopping and tourism photos are not accepted. Promotional permission is entirely voluntary.
  - Your host acceptance and Pre-Departure pre-departure clearance must be recorded before Internship & Completion submissions open. Your earlier applications and saved records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Experience showcase** → `iaeste-media-gallery` (a)

#### `iaeste-my-internship` — IAESTE My Internship & Completion
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A single place for arrival, work reports, experience documents, and your professional media portfolio.
  - Internship monitoring opens once official host acceptance and pre-departure clearance are recorded. Existing application records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Media portfolio →** → `iaeste-media-submit` (a)
  - **View pre-departure status** → `iaeste-my-travel` (a)

#### `iaeste-my-notifications` — IAESTE Notifications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Your IAESTE updates will appear here.
- Tiles / cards:
  - You’re up to date.Your IAESTE updates will appear here.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-my-progress` — IAESTE My IAESTE Journey
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Follow your international internship application from selection through host response and travel clearance.
  - When you submit an IAESTE offer application, its decisions and subsequent nomination updates will appear here.
  - Updates shown here are read from saved IAESTE records. "Submitted to host" indicates a recorded administrative submission; it does not send documents automatically. Only confirmed host acceptance enables pre-departure activities.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)
  - **Portal Notifications** → `iaeste-my-notifications` (a)
  - **Explore IAESTE Offers** → `offers` (a)

#### `iaeste-my-travel` — (no title)

#### `iaeste-next-steps` — IAESTE My Next Steps
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
  - Coordinate outgoing student applications, placements and next actions.
  - Use the nomination desk if your account has administrative access.
  - This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Filters:
  - **Show next steps for** (`view`): Outbound | Student Member
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `view` (select) — options: Outbound | Student Member label: Show next steps for
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-nomination-dashboard` — (no title)

#### `iaeste-outbound-internships` — IAESTE Internship & Completion
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Verify arrival, monitor international internships, review academic/experience documents, support students, and confirm final completion.
  - Host-accepted and pre-departure-cleared cases only. Click an internship to inspect its complete monitoring record.
  - No cleared internship cases have been recorded.
  - Actual arrival/start verification, periodic progress reports, host experience PDFs, private student support, completion readiness.
  - Student photographs, professional video testimonials, reflection verification, optional publicity approvals, and official social feeds. PR controls external publication.
- Tiles / cards:
  - Eligible internships0Arrival pending verification0Reports & PDFs to review0Open support requests0
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Media showcase →** → `iaeste-media-gallery` (a)

#### `iaeste-travel-dashboard` — (no title)

#### `inbound-academics` — (no title)

#### `inbound-admin` — (no title)

#### `inbound-faculty` — (no title)

#### `inbound-finance` — (no title)

#### `inbound-finance-calendar` — (no title)

#### `inbound-finance-faculty` — (no title)

#### `inbound-finance-invoices` — (no title)

#### `inbound-finance-policy` — (no title)

#### `inbound-media` — (no title)

#### `member-dashboard` — IAESTE Student Dashboard
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - One secure view of your membership, eligible offers, applications, institutional nomination, host response and pre-departure.
  - Released to your registered division
  - Includes drafts and submitted applications
  - Submitted or under institutional review
  - Institutional nomination recorded
- Tiles / cards:
  - Active IAESTE membership
  - Eligible offers0Released to your registered division
  - Eligible offers
  - 0
  - My applications0Includes drafts and submitted applications
  - My applications
  - In review0Submitted or under institutional review
  - In review
  - Nominated0Institutional nomination recorded
  - Nominated
  - 01Membership & eligibilityActive member · division restricted
  - 02Offer applicationChoose an eligible offer
  - 03Review & selectionInstitutional review
  - 04NominationAwait official nomination
  - 05Nomination documentsAfter nomination only
  - 06Host submissionSubmission by IAESTE team
  - 07Host decisionAwait official response
  - 08Pre-departureOnly after host acceptance
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Explore media →** → `iaeste-media-gallery` (a)

#### `offer-applications` — (no title)

#### `offer-release` — (no title)

#### `offer-selection` — (no title)

#### `offers` — IAESTE Offers
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Only currently released offers assigned to your recorded division are shown. Each offer contains the official IAESTE Offer PDF and a controlled application workflow.
  - The system only displays offers that are currently released, within their valid release window, have an uploaded IAESTE Offer PDF, and are mapped to your division.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My Applications** → `student-applications` (a)

#### `portfolio` — (no title)

#### `student-applications` — IAESTE My Offer Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Application decisions and nomination progress are shown here. Submitted records remain available even after an offer closes.
- Tiles / cards:
  - OfferCountry / HostSubmittedStatusRank You have not submitted any offer applications yet.
- Tables:
  - Table 1 columns: Offer | Country / Host | Submitted | Status | Rank | 
    - sample: Offer · Country / Host · Submitted · Status · Rank · 
    - sample: You have not submitted any offer applications yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)

#### `superadmin-applications` — (no title)

#### `superadmin-drive` — (no title)

#### `superadmin-security` — (no title)

#### `superadmin-users` — (no title)

#### `workspace` — IAESTE Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Choose a workspace to continue.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My dashboard →** → `dashboard` (a)

### What this login cannot do (from seed probes)
Requesting these pages while logged in as this role redirected away:
- `dashboard` → sent to `iaeste-outbound-internships`
- `not-member` → sent to `member-dashboard`
- `membership-status` → sent to `member-dashboard`

## Consular Member Affairs (CMA)

- **Account key:** `consular_member_affairs`
- **Home after login:** `consular-library` — https://intaffairs.karunya.edu/globalinternship/index.php?page=consular-library
- **Pages captured:** 40 unique destinations (45 requests)
- **Seed routes redirected away:** 3

### Blocked / redirected seed routes
| Requested | Landed on |
|---|---|
| `dashboard` | `consular-library` |
| `not-member` | `member-dashboard` |
| `membership-status` | `member-dashboard` |

### Sidebar (as shown)
- **IAESTE KarunyaGlobal mobility workspace** → `workspace`
- **⌂IAESTE Workspace** → `workspace`
- **◫My dashboard** → `dashboard`
- **My membership** → `membership-status`
- **Available opportunities** → `offers`
- **My applications** → `student-applications`
- **Visa guidance library** → `consular-library`
- **My internship** → `iaeste-my-internship`
- **Showcase** → `iaeste-media-gallery`
- **My internship media** → `iaeste-media-submit`
- **◇Notifications** → `iaeste-my-notifications`
- **Browse eligible offers↗** → `offers`

### My Next Steps
- PRIVATE TESTING · Demonstration records
- A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
- Open your portfolio to find assigned membership and student-support tasks.
- Coordinate outstanding actions through the institutional overview.
- This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Link/action: **☰**
- Link/action: **Sign out ↗**

<details><summary>Page text sample</summary>

```
☰ IAESTE My Next StepsPRIVATE TESTING · Demonstration records Next stepsSign out ↗ IAESTE KARUNYA · ROLE-BASED GUIDANCE What should I do next? A concise checklist for your current role. Select a category, read the required action and use its direct link to continue. YOUR WORKSPACE Consular & Member Affairs Show next steps for Consular & Member Affairs Student Member <button class="btn btn-secondary" type="submit">View guide</button> 01 Review membership coordination Open your portfolio to find assigned membership and student-support tasks. Member affairs → 02 Check overall progress Coordinate outstanding actions through the institutional overview. Overview → This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above. IAESTE Karunya · Global opportunities, connected.
```

</details>

### Pages this login can open

#### `audit` — (no title)

#### `consular-library` — IAESTE Visa Guidance Library
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Maintain visa instructions and reference PDFs for host-accepted IAESTE students. This is a publishing workspace only — no visa or travel approval actions.
  - No country instructions have been created. Choose a destination from the international-offer register below.
  - No international-offer destinations are currently available. Countries appear automatically when they are entered in the Offer Release system.
  - Country content is editorial information only. It does not update a student's application, visa status, travel clearance or Internship & Completion handoff.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `faculty-campaign` — (no title)

#### `faculty-dashboard` — (no title)

#### `faculty-offer-form` — (no title)

#### `faculty-offers` — (no title)

#### `iaeste-email-outbox` — (no title)

#### `iaeste-media-admin` — (no title)

#### `iaeste-media-gallery` — IAESTE Global Experience Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Explore professional learning, laboratory research, mentoring and academic collaborations. Content is curated by the PR Portfolio.
  - No approved social media posts are available yet. The PR team will publish and approve stories for this gallery.
- Filters:
  - **PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM** (`platform`): All platforms | YOUTUBE | FACEBOOK | INSTAGRAM
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `platform` (select) — options: All platforms | YOUTUBE | FACEBOOK | INSTAGRAM label: PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (submit)

#### `iaeste-media-pr` — (no title)

#### `iaeste-media-submit` — IAESTE My Internship Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Document actual research and workplace activities. Sightseeing, shopping and tourism photos are not accepted. Promotional permission is entirely voluntary.
  - Your host acceptance and Pre-Departure pre-departure clearance must be recorded before Internship & Completion submissions open. Your earlier applications and saved records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Experience showcase** → `iaeste-media-gallery` (a)

#### `iaeste-my-internship` — IAESTE My Internship & Completion
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A single place for arrival, work reports, experience documents, and your professional media portfolio.
  - Internship monitoring opens once official host acceptance and pre-departure clearance are recorded. Existing application records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Media portfolio →** → `iaeste-media-submit` (a)
  - **View pre-departure status** → `iaeste-my-travel` (a)

#### `iaeste-my-notifications` — IAESTE Notifications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Your IAESTE updates will appear here.
- Tiles / cards:
  - You’re up to date.Your IAESTE updates will appear here.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-my-progress` — IAESTE My IAESTE Journey
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Follow your international internship application from selection through host response and travel clearance.
  - When you submit an IAESTE offer application, its decisions and subsequent nomination updates will appear here.
  - Updates shown here are read from saved IAESTE records. "Submitted to host" indicates a recorded administrative submission; it does not send documents automatically. Only confirmed host acceptance enables pre-departure activities.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)
  - **Portal Notifications** → `iaeste-my-notifications` (a)
  - **Explore IAESTE Offers** → `offers` (a)

#### `iaeste-my-travel` — (no title)

#### `iaeste-next-steps` — IAESTE My Next Steps
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
  - Open your portfolio to find assigned membership and student-support tasks.
  - Coordinate outstanding actions through the institutional overview.
  - This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Filters:
  - **Show next steps for** (`view`): Consular & Member Affairs | Student Member
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `view` (select) — options: Consular & Member Affairs | Student Member label: Show next steps for
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-nomination-dashboard` — (no title)

#### `iaeste-outbound-internships` — (no title)

#### `iaeste-travel-dashboard` — (no title)

#### `inbound-academics` — (no title)

#### `inbound-admin` — (no title)

#### `inbound-faculty` — (no title)

#### `inbound-finance` — (no title)

#### `inbound-finance-calendar` — (no title)

#### `inbound-finance-faculty` — (no title)

#### `inbound-finance-invoices` — (no title)

#### `inbound-finance-policy` — (no title)

#### `inbound-media` — (no title)

#### `member-dashboard` — IAESTE Student Dashboard
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - One secure view of your membership, eligible offers, applications, institutional nomination, host response and pre-departure.
  - Released to your registered division
  - Includes drafts and submitted applications
  - Submitted or under institutional review
  - Institutional nomination recorded
- Tiles / cards:
  - Active IAESTE membership
  - Eligible offers0Released to your registered division
  - Eligible offers
  - 0
  - My applications0Includes drafts and submitted applications
  - My applications
  - In review0Submitted or under institutional review
  - In review
  - Nominated0Institutional nomination recorded
  - Nominated
  - 01Membership & eligibilityActive member · division restricted
  - 02Offer applicationChoose an eligible offer
  - 03Review & selectionInstitutional review
  - 04NominationAwait official nomination
  - 05Nomination documentsAfter nomination only
  - 06Host submissionSubmission by IAESTE team
  - 07Host decisionAwait official response
  - 08Pre-departureOnly after host acceptance
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Explore media →** → `iaeste-media-gallery` (a)

#### `offer-applications` — (no title)

#### `offer-release` — (no title)

#### `offer-selection` — (no title)

#### `offers` — IAESTE Offers
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Only currently released offers assigned to your recorded division are shown. Each offer contains the official IAESTE Offer PDF and a controlled application workflow.
  - The system only displays offers that are currently released, within their valid release window, have an uploaded IAESTE Offer PDF, and are mapped to your division.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My Applications** → `student-applications` (a)

#### `portfolio` — (no title)

#### `student-applications` — IAESTE My Offer Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Application decisions and nomination progress are shown here. Submitted records remain available even after an offer closes.
- Tiles / cards:
  - OfferCountry / HostSubmittedStatusRank You have not submitted any offer applications yet.
- Tables:
  - Table 1 columns: Offer | Country / Host | Submitted | Status | Rank | 
    - sample: Offer · Country / Host · Submitted · Status · Rank · 
    - sample: You have not submitted any offer applications yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)

#### `superadmin-applications` — (no title)

#### `superadmin-drive` — (no title)

#### `superadmin-security` — (no title)

#### `superadmin-users` — (no title)

#### `workspace` — IAESTE Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Choose a workspace to continue.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My dashboard →** → `dashboard` (a)

### What this login cannot do (from seed probes)
Requesting these pages while logged in as this role redirected away:
- `dashboard` → sent to `consular-library`
- `not-member` → sent to `member-dashboard`
- `membership-status` → sent to `member-dashboard`

## Public Relations

- **Account key:** `public_relations`
- **Home after login:** `iaeste-media-pr` — https://intaffairs.karunya.edu/globalinternship/index.php?page=iaeste-media-pr
- **Pages captured:** 40 unique destinations (45 requests)
- **Seed routes redirected away:** 3

### Blocked / redirected seed routes
| Requested | Landed on |
|---|---|
| `dashboard` | `iaeste-media-pr` |
| `not-member` | `member-dashboard` |
| `membership-status` | `member-dashboard` |

### Sidebar (as shown)
- **IAESTE KarunyaGlobal mobility workspace** → `workspace`
- **⌂IAESTE Workspace** → `workspace`
- **◫My dashboard** → `dashboard`
- **My membership** → `membership-status`
- **Available opportunities** → `offers`
- **My applications** → `student-applications`
- **My internship** → `iaeste-my-internship`
- **Showcase** → `iaeste-media-gallery`
- **My internship media** → `iaeste-media-submit`
- **Verification** → `iaeste-media-admin`
- **Publication studio** → `iaeste-media-pr`
- **Inbound media** → `inbound-media`
- **◇Notifications** → `iaeste-my-notifications`
- **Browse eligible offers↗** → `offers`

### My Next Steps
- PRIVATE TESTING · Demonstration records
- A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
- Open your portfolio for publicity, outreach and communication responsibilities.
- Use the overview to identify information requiring communication.
- This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Link/action: **☰**
- Link/action: **Sign out ↗**

<details><summary>Page text sample</summary>

```
☰ IAESTE My Next StepsPRIVATE TESTING · Demonstration records Next stepsSign out ↗ IAESTE KARUNYA · ROLE-BASED GUIDANCE What should I do next? A concise checklist for your current role. Select a category, read the required action and use its direct link to continue. YOUR WORKSPACE Public Relations Show next steps for Public Relations Student Member <button class="btn btn-secondary" type="submit">View guide</button> 01 Review communications work Open your portfolio for publicity, outreach and communication responsibilities. PR workspace → 02 Follow institutional activity Use the overview to identify information requiring communication. Overview → This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above. IAESTE Karunya · Global opportunities, connected.
```

</details>

### Pages this login can open

#### `audit` — (no title)

#### `consular-library` — (no title)

#### `faculty-campaign` — (no title)

#### `faculty-dashboard` — (no title)

#### `faculty-offer-form` — (no title)

#### `faculty-offers` — (no title)

#### `iaeste-email-outbox` — (no title)

#### `iaeste-media-admin` — IAESTE PR Media Documentation Review
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - This page accepts internship documentation for the Outbound handoff. Students do not have to consent to publicity. Official social-media publishing is a separate PR decision.
  - Select a student to see exactly which media requirements are met and which files still need review.
  - No student media have been submitted yet. Ask the student to upload material from My Internship Media.
  - Inspect original media before accepting. Use the checkboxes to accept several files that you have individually reviewed.
  - No media documentation is awaiting review. If the handoff remains blocked, students may still need to submit the required files.
- Tiles / cards:
  - Pending documentation review0 Documentation accepted0 Returned for correction0
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **PR Publishing Studio →** → `iaeste-media-pr` (a)

#### `iaeste-media-gallery` — IAESTE Global Experience Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Explore professional learning, laboratory research, mentoring and academic collaborations. Content is curated by the PR Portfolio.
  - No approved social media posts are available yet. The PR team will publish and approve stories for this gallery.
- Filters:
  - **PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM** (`platform`): All platforms | YOUTUBE | FACEBOOK | INSTAGRAM
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `platform` (select) — options: All platforms | YOUTUBE | FACEBOOK | INSTAGRAM label: PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (submit)

#### `iaeste-media-pr` — IAESTE PR Media Studio
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Only consented, PR-verified professional content can be approved and queued here. Publishing credentials stay on the server.
  - 0 items awaiting documentation acceptance. This determines Outbound handoff readiness. Students do not need publicity consent for documentation to be accepted.
  - Preview and accept professional photos, videos and reflections for academic documentation before considering publication.
  - No documentation awaits PR verification. If handoff counts are still short, the student may need to upload the missing materials.
  - No content awaiting PR approval.
- Tiles / cards:
  - Awaiting documentation review0Awaiting PR decision0Ready for publishing0Recent publishing jobs0
- Tables:
  - Table 1 columns: Asset | Platform | Status | Link / message
    - sample: Asset · Platform · Status · Link / message
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **View live gallery** → `iaeste-media-gallery` (a)
  - **Open full verification queue →** → `iaeste-media-admin` (a)
  - **Review all students →** → `iaeste-media-admin` (a)

#### `iaeste-media-submit` — IAESTE My Internship Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Document actual research and workplace activities. Sightseeing, shopping and tourism photos are not accepted. Promotional permission is entirely voluntary.
  - Your host acceptance and Pre-Departure pre-departure clearance must be recorded before Internship & Completion submissions open. Your earlier applications and saved records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Experience showcase** → `iaeste-media-gallery` (a)

#### `iaeste-my-internship` — IAESTE My Internship & Completion
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A single place for arrival, work reports, experience documents, and your professional media portfolio.
  - Internship monitoring opens once official host acceptance and pre-departure clearance are recorded. Existing application records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Media portfolio →** → `iaeste-media-submit` (a)
  - **View pre-departure status** → `iaeste-my-travel` (a)

#### `iaeste-my-notifications` — IAESTE Notifications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Your IAESTE updates will appear here.
- Tiles / cards:
  - You’re up to date.Your IAESTE updates will appear here.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-my-progress` — IAESTE My IAESTE Journey
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Follow your international internship application from selection through host response and travel clearance.
  - When you submit an IAESTE offer application, its decisions and subsequent nomination updates will appear here.
  - Updates shown here are read from saved IAESTE records. "Submitted to host" indicates a recorded administrative submission; it does not send documents automatically. Only confirmed host acceptance enables pre-departure activities.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)
  - **Portal Notifications** → `iaeste-my-notifications` (a)
  - **Explore IAESTE Offers** → `offers` (a)

#### `iaeste-my-travel` — (no title)

#### `iaeste-next-steps` — IAESTE My Next Steps
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
  - Open your portfolio for publicity, outreach and communication responsibilities.
  - Use the overview to identify information requiring communication.
  - This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Filters:
  - **Show next steps for** (`view`): Public Relations | Student Member
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `view` (select) — options: Public Relations | Student Member label: Show next steps for
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-nomination-dashboard` — (no title)

#### `iaeste-outbound-internships` — (no title)

#### `iaeste-travel-dashboard` — (no title)

#### `inbound-academics` — (no title)

#### `inbound-admin` — (no title)

#### `inbound-faculty` — (no title)

#### `inbound-finance` — (no title)

#### `inbound-finance-calendar` — (no title)

#### `inbound-finance-faculty` — (no title)

#### `inbound-finance-invoices` — (no title)

#### `inbound-finance-policy` — (no title)

#### `inbound-media` — IAESTE PR · Inbound Media Studio
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Professional work and learning only—not shopping, personal trips, or tourism.
  - This queue provides documentation and promotional review. Publication of an inbound asset must still go through the existing institution-managed PR publishing workflow; no direct publishing credentials are exposed to students.
- Tables:
  - Table 1 columns: Student / type | Experience | Documentation | Publicity | Review / File
    - sample: Student / type · Experience · Documentation · Publicity · Review / File
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `member-dashboard` — IAESTE Student Dashboard
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - One secure view of your membership, eligible offers, applications, institutional nomination, host response and pre-departure.
  - Released to your registered division
  - Includes drafts and submitted applications
  - Submitted or under institutional review
  - Institutional nomination recorded
- Tiles / cards:
  - Active IAESTE membership
  - Eligible offers0Released to your registered division
  - Eligible offers
  - 0
  - My applications0Includes drafts and submitted applications
  - My applications
  - In review0Submitted or under institutional review
  - In review
  - Nominated0Institutional nomination recorded
  - Nominated
  - 01Membership & eligibilityActive member · division restricted
  - 02Offer applicationChoose an eligible offer
  - 03Review & selectionInstitutional review
  - 04NominationAwait official nomination
  - 05Nomination documentsAfter nomination only
  - 06Host submissionSubmission by IAESTE team
  - 07Host decisionAwait official response
  - 08Pre-departureOnly after host acceptance
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Explore media →** → `iaeste-media-gallery` (a)

#### `offer-applications` — (no title)

#### `offer-release` — (no title)

#### `offer-selection` — (no title)

#### `offers` — IAESTE Offers
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Only currently released offers assigned to your recorded division are shown. Each offer contains the official IAESTE Offer PDF and a controlled application workflow.
  - The system only displays offers that are currently released, within their valid release window, have an uploaded IAESTE Offer PDF, and are mapped to your division.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My Applications** → `student-applications` (a)

#### `portfolio` — (no title)

#### `student-applications` — IAESTE My Offer Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Application decisions and nomination progress are shown here. Submitted records remain available even after an offer closes.
- Tiles / cards:
  - OfferCountry / HostSubmittedStatusRank You have not submitted any offer applications yet.
- Tables:
  - Table 1 columns: Offer | Country / Host | Submitted | Status | Rank | 
    - sample: Offer · Country / Host · Submitted · Status · Rank · 
    - sample: You have not submitted any offer applications yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)

#### `superadmin-applications` — (no title)

#### `superadmin-drive` — (no title)

#### `superadmin-security` — (no title)

#### `superadmin-users` — (no title)

#### `workspace` — IAESTE Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Choose a workspace to continue.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My dashboard →** → `dashboard` (a)

### What this login cannot do (from seed probes)
Requesting these pages while logged in as this role redirected away:
- `dashboard` → sent to `iaeste-media-pr`
- `not-member` → sent to `member-dashboard`
- `membership-status` → sent to `member-dashboard`

## Human Resources

- **Account key:** `human_resources`
- **Home after login:** `workspace` — https://intaffairs.karunya.edu/globalinternship/index.php?page=workspace
- **Pages captured:** 40 unique destinations (45 requests)
- **Seed routes redirected away:** 3

### Blocked / redirected seed routes
| Requested | Landed on |
|---|---|
| `dashboard` | `workspace` |
| `not-member` | `member-dashboard` |
| `membership-status` | `member-dashboard` |

### Sidebar (as shown)
- **IAESTE KarunyaGlobal mobility workspace** → `workspace`
- **⌂IAESTE Workspace** → `workspace`
- **◫My dashboard** → `dashboard`
- **My membership** → `membership-status`
- **Available opportunities** → `offers`
- **My applications** → `student-applications`
- **My internship** → `iaeste-my-internship`
- **Showcase** → `iaeste-media-gallery`
- **My internship media** → `iaeste-media-submit`
- **◇Notifications** → `iaeste-my-notifications`
- **Browse eligible offers↗** → `offers`

### My Next Steps
- PRIVATE TESTING · Demonstration records
- A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
- Review assigned recruitment, coordination and faculty-support activities.
- Use the overview to identify items requiring coordination.
- This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Link/action: **☰**
- Link/action: **Sign out ↗**

<details><summary>Page text sample</summary>

```
☰ IAESTE My Next StepsPRIVATE TESTING · Demonstration records Next stepsSign out ↗ IAESTE KARUNYA · ROLE-BASED GUIDANCE What should I do next? A concise checklist for your current role. Select a category, read the required action and use its direct link to continue. YOUR WORKSPACE Human Resources Show next steps for Human Resources Student Member <button class="btn btn-secondary" type="submit">View guide</button> 01 Check HR portfolio tasks Review assigned recruitment, coordination and faculty-support activities. HR workspace → 02 Check current workflow Use the overview to identify items requiring coordination. Overview → This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above. IAESTE Karunya · Global opportunities, connected.
```

</details>

### Pages this login can open

#### `audit` — (no title)

#### `consular-library` — (no title)

#### `faculty-campaign` — (no title)

#### `faculty-dashboard` — (no title)

#### `faculty-offer-form` — (no title)

#### `faculty-offers` — (no title)

#### `iaeste-email-outbox` — (no title)

#### `iaeste-media-admin` — (no title)

#### `iaeste-media-gallery` — IAESTE Global Experience Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Explore professional learning, laboratory research, mentoring and academic collaborations. Content is curated by the PR Portfolio.
  - No approved social media posts are available yet. The PR team will publish and approve stories for this gallery.
- Filters:
  - **PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM** (`platform`): All platforms | YOUTUBE | FACEBOOK | INSTAGRAM
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `platform` (select) — options: All platforms | YOUTUBE | FACEBOOK | INSTAGRAM label: PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (submit)

#### `iaeste-media-pr` — (no title)

#### `iaeste-media-submit` — IAESTE My Internship Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Document actual research and workplace activities. Sightseeing, shopping and tourism photos are not accepted. Promotional permission is entirely voluntary.
  - Your host acceptance and Pre-Departure pre-departure clearance must be recorded before Internship & Completion submissions open. Your earlier applications and saved records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Experience showcase** → `iaeste-media-gallery` (a)

#### `iaeste-my-internship` — IAESTE My Internship & Completion
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A single place for arrival, work reports, experience documents, and your professional media portfolio.
  - Internship monitoring opens once official host acceptance and pre-departure clearance are recorded. Existing application records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Media portfolio →** → `iaeste-media-submit` (a)
  - **View pre-departure status** → `iaeste-my-travel` (a)

#### `iaeste-my-notifications` — IAESTE Notifications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Your IAESTE updates will appear here.
- Tiles / cards:
  - You’re up to date.Your IAESTE updates will appear here.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-my-progress` — IAESTE My IAESTE Journey
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Follow your international internship application from selection through host response and travel clearance.
  - When you submit an IAESTE offer application, its decisions and subsequent nomination updates will appear here.
  - Updates shown here are read from saved IAESTE records. "Submitted to host" indicates a recorded administrative submission; it does not send documents automatically. Only confirmed host acceptance enables pre-departure activities.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)
  - **Portal Notifications** → `iaeste-my-notifications` (a)
  - **Explore IAESTE Offers** → `offers` (a)

#### `iaeste-my-travel` — (no title)

#### `iaeste-next-steps` — IAESTE My Next Steps
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
  - Review assigned recruitment, coordination and faculty-support activities.
  - Use the overview to identify items requiring coordination.
  - This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Filters:
  - **Show next steps for** (`view`): Human Resources | Student Member
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `view` (select) — options: Human Resources | Student Member label: Show next steps for
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-nomination-dashboard` — (no title)

#### `iaeste-outbound-internships` — (no title)

#### `iaeste-travel-dashboard` — (no title)

#### `inbound-academics` — (no title)

#### `inbound-admin` — (no title)

#### `inbound-faculty` — (no title)

#### `inbound-finance` — (no title)

#### `inbound-finance-calendar` — (no title)

#### `inbound-finance-faculty` — (no title)

#### `inbound-finance-invoices` — (no title)

#### `inbound-finance-policy` — (no title)

#### `inbound-media` — (no title)

#### `member-dashboard` — IAESTE Student Dashboard
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - One secure view of your membership, eligible offers, applications, institutional nomination, host response and pre-departure.
  - Released to your registered division
  - Includes drafts and submitted applications
  - Submitted or under institutional review
  - Institutional nomination recorded
- Tiles / cards:
  - Active IAESTE membership
  - Eligible offers0Released to your registered division
  - Eligible offers
  - 0
  - My applications0Includes drafts and submitted applications
  - My applications
  - In review0Submitted or under institutional review
  - In review
  - Nominated0Institutional nomination recorded
  - Nominated
  - 01Membership & eligibilityActive member · division restricted
  - 02Offer applicationChoose an eligible offer
  - 03Review & selectionInstitutional review
  - 04NominationAwait official nomination
  - 05Nomination documentsAfter nomination only
  - 06Host submissionSubmission by IAESTE team
  - 07Host decisionAwait official response
  - 08Pre-departureOnly after host acceptance
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Explore media →** → `iaeste-media-gallery` (a)

#### `offer-applications` — (no title)

#### `offer-release` — (no title)

#### `offer-selection` — (no title)

#### `offers` — IAESTE Offers
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Only currently released offers assigned to your recorded division are shown. Each offer contains the official IAESTE Offer PDF and a controlled application workflow.
  - The system only displays offers that are currently released, within their valid release window, have an uploaded IAESTE Offer PDF, and are mapped to your division.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My Applications** → `student-applications` (a)

#### `portfolio` — (no title)

#### `student-applications` — IAESTE My Offer Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Application decisions and nomination progress are shown here. Submitted records remain available even after an offer closes.
- Tiles / cards:
  - OfferCountry / HostSubmittedStatusRank You have not submitted any offer applications yet.
- Tables:
  - Table 1 columns: Offer | Country / Host | Submitted | Status | Rank | 
    - sample: Offer · Country / Host · Submitted · Status · Rank · 
    - sample: You have not submitted any offer applications yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)

#### `superadmin-applications` — (no title)

#### `superadmin-drive` — (no title)

#### `superadmin-security` — (no title)

#### `superadmin-users` — (no title)

#### `workspace` — IAESTE Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Choose a workspace to continue.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My dashboard →** → `dashboard` (a)

### What this login cannot do (from seed probes)
Requesting these pages while logged in as this role redirected away:
- `dashboard` → sent to `workspace`
- `not-member` → sent to `member-dashboard`
- `membership-status` → sent to `member-dashboard`

## Finance

- **Account key:** `finance`
- **Home after login:** `inbound-finance` — https://intaffairs.karunya.edu/globalinternship/index.php?page=inbound-finance
- **Pages captured:** 40 unique destinations (45 requests)
- **Seed routes redirected away:** 3

### Blocked / redirected seed routes
| Requested | Landed on |
|---|---|
| `dashboard` | `inbound-finance` |
| `not-member` | `member-dashboard` |
| `membership-status` | `member-dashboard` |

### Sidebar (as shown)
- **IAESTE KarunyaGlobal mobility workspace** → `workspace`
- **⌂IAESTE Workspace** → `workspace`
- **◫My dashboard** → `dashboard`
- **My membership** → `membership-status`
- **Available opportunities** → `offers`
- **My applications** → `student-applications`
- **My internship** → `iaeste-my-internship`
- **Stipend register** → `inbound-finance`
- **Invoices** → `inbound-finance-invoices`
- **Showcase** → `iaeste-media-gallery`
- **My internship media** → `iaeste-media-submit`
- **◇Notifications** → `iaeste-my-notifications`
- **Browse eligible offers↗** → `offers`

### My Next Steps
- PRIVATE TESTING · Demonstration records
- A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
- Review assigned financial and membership-related records.
- Check the overview for current administrative context.
- This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Link/action: **☰**
- Link/action: **Sign out ↗**

<details><summary>Page text sample</summary>

```
☰ IAESTE My Next StepsPRIVATE TESTING · Demonstration records Next stepsSign out ↗ IAESTE KARUNYA · ROLE-BASED GUIDANCE What should I do next? A concise checklist for your current role. Select a category, read the required action and use its direct link to continue. YOUR WORKSPACE Finance Show next steps for Finance Student Member <button class="btn btn-secondary" type="submit">View guide</button> 01 Open Finance portfolio Review assigned financial and membership-related records. Finance workspace → 02 Review institutional activity Check the overview for current administrative context. Overview → This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above. IAESTE Karunya · Global opportunities, connected.
```

</details>

### Pages this login can open

#### `audit` — (no title)

#### `consular-library` — (no title)

#### `faculty-campaign` — (no title)

#### `faculty-dashboard` — (no title)

#### `faculty-offer-form` — (no title)

#### `faculty-offers` — (no title)

#### `iaeste-email-outbox` — (no title)

#### `iaeste-media-admin` — (no title)

#### `iaeste-media-gallery` — IAESTE Global Experience Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Explore professional learning, laboratory research, mentoring and academic collaborations. Content is curated by the PR Portfolio.
  - No approved social media posts are available yet. The PR team will publish and approve stories for this gallery.
- Filters:
  - **PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM** (`platform`): All platforms | YOUTUBE | FACEBOOK | INSTAGRAM
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `platform` (select) — options: All platforms | YOUTUBE | FACEBOOK | INSTAGRAM label: PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (submit)

#### `iaeste-media-pr` — (no title)

#### `iaeste-media-submit` — IAESTE My Internship Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Document actual research and workplace activities. Sightseeing, shopping and tourism photos are not accepted. Promotional permission is entirely voluntary.
  - Your host acceptance and Pre-Departure pre-departure clearance must be recorded before Internship & Completion submissions open. Your earlier applications and saved records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Experience showcase** → `iaeste-media-gallery` (a)

#### `iaeste-my-internship` — IAESTE My Internship & Completion
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A single place for arrival, work reports, experience documents, and your professional media portfolio.
  - Internship monitoring opens once official host acceptance and pre-departure clearance are recorded. Existing application records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Media portfolio →** → `iaeste-media-submit` (a)
  - **View pre-departure status** → `iaeste-my-travel` (a)

#### `iaeste-my-notifications` — IAESTE Notifications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Your IAESTE updates will appear here.
- Tiles / cards:
  - You’re up to date.Your IAESTE updates will appear here.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-my-progress` — IAESTE My IAESTE Journey
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Follow your international internship application from selection through host response and travel clearance.
  - When you submit an IAESTE offer application, its decisions and subsequent nomination updates will appear here.
  - Updates shown here are read from saved IAESTE records. "Submitted to host" indicates a recorded administrative submission; it does not send documents automatically. Only confirmed host acceptance enables pre-departure activities.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)
  - **Portal Notifications** → `iaeste-my-notifications` (a)
  - **Explore IAESTE Offers** → `offers` (a)

#### `iaeste-my-travel` — (no title)

#### `iaeste-next-steps` — IAESTE My Next Steps
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
  - Review assigned financial and membership-related records.
  - Check the overview for current administrative context.
  - This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Filters:
  - **Show next steps for** (`view`): Finance | Student Member
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `view` (select) — options: Finance | Student Member label: Show next steps for
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-nomination-dashboard` — (no title)

#### `iaeste-outbound-internships` — (no title)

#### `iaeste-travel-dashboard` — (no title)

#### `inbound-academics` — (no title)

#### `inbound-admin` — (no title)

#### `inbound-faculty` — (no title)

#### `inbound-finance` — IAESTE Inbound Stipend & Accommodation
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Monthly ₹10,000 stipend, less ₹5,000 on-campus accommodation for a normal full month.
  - November 2026 · Monthly calculations are based on verified daily attendance.
  - Inbound confirms student dates and accommodation. Faculty marks each working day's stipend attendance. Finance reviews and issues the invoice. Super Administration prints it and records the processing reference. No payment is transferred by this application.
- Tiles / cards:
  - Students0Awaiting invoice0Issued to Super Admin0Processing recorded0
- Tables:
  - Table 1 columns: Inbound student | Register no. | Faculty supervisor | Invoice status | Next step
    - sample: Inbound student · Register no. · Faculty supervisor · Invoice status · Next step
    - sample: No eligible inbound records for this view.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `month` (month) **required** label: Month
    - Button: **View** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **View** (button)

#### `inbound-finance-calendar` — (no title)

#### `inbound-finance-faculty` — (no title)

#### `inbound-finance-invoices` — IAESTE Stipend Invoice Register
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Download issued invoices and record subsequent institutional processing.
- Tiles / cards:
  - Invoices awaiting processing0Net balance awaiting processingINR 0.00Processing recorded0Invoice records0
- Tables:
  - Table 1 columns: Student | Invoice reference | Gross | Room deduction | Net | Status | Action
    - sample: Student · Invoice reference · Gross · Room deduction · Net · Status · Action
    - sample: No stipend invoices have been issued for this month.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `month` (month) label: Month
    - Button: **View** (button)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **View** (button)

#### `inbound-finance-policy` — (no title)

#### `inbound-media` — (no title)

#### `member-dashboard` — IAESTE Student Dashboard
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - One secure view of your membership, eligible offers, applications, institutional nomination, host response and pre-departure.
  - Released to your registered division
  - Includes drafts and submitted applications
  - Submitted or under institutional review
  - Institutional nomination recorded
- Tiles / cards:
  - Active IAESTE membership
  - Eligible offers0Released to your registered division
  - Eligible offers
  - 0
  - My applications0Includes drafts and submitted applications
  - My applications
  - In review0Submitted or under institutional review
  - In review
  - Nominated0Institutional nomination recorded
  - Nominated
  - 01Membership & eligibilityActive member · division restricted
  - 02Offer applicationChoose an eligible offer
  - 03Review & selectionInstitutional review
  - 04NominationAwait official nomination
  - 05Nomination documentsAfter nomination only
  - 06Host submissionSubmission by IAESTE team
  - 07Host decisionAwait official response
  - 08Pre-departureOnly after host acceptance
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Explore media →** → `iaeste-media-gallery` (a)

#### `offer-applications` — (no title)

#### `offer-release` — (no title)

#### `offer-selection` — (no title)

#### `offers` — IAESTE Offers
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Only currently released offers assigned to your recorded division are shown. Each offer contains the official IAESTE Offer PDF and a controlled application workflow.
  - The system only displays offers that are currently released, within their valid release window, have an uploaded IAESTE Offer PDF, and are mapped to your division.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My Applications** → `student-applications` (a)

#### `portfolio` — (no title)

#### `student-applications` — IAESTE My Offer Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Application decisions and nomination progress are shown here. Submitted records remain available even after an offer closes.
- Tiles / cards:
  - OfferCountry / HostSubmittedStatusRank You have not submitted any offer applications yet.
- Tables:
  - Table 1 columns: Offer | Country / Host | Submitted | Status | Rank | 
    - sample: Offer · Country / Host · Submitted · Status · Rank · 
    - sample: You have not submitted any offer applications yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)

#### `superadmin-applications` — (no title)

#### `superadmin-drive` — (no title)

#### `superadmin-security` — (no title)

#### `superadmin-users` — (no title)

#### `workspace` — IAESTE Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Choose a workspace to continue.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My dashboard →** → `dashboard` (a)

### What this login cannot do (from seed probes)
Requesting these pages while logged in as this role redirected away:
- `dashboard` → sent to `inbound-finance`
- `not-member` → sent to `member-dashboard`
- `membership-status` → sent to `member-dashboard`

## Active Member (student)

- **Account key:** `active_member`
- **Home after login:** `member-dashboard` — https://intaffairs.karunya.edu/globalinternship/index.php?page=member-dashboard
- **Pages captured:** 40 unique destinations (44 requests)
- **Seed routes redirected away:** 3

### Blocked / redirected seed routes
| Requested | Landed on |
|---|---|
| `dashboard` | `member-dashboard` |
| `not-member` | `member-dashboard` |
| `membership-status` | `member-dashboard` |

### Sidebar (as shown)
- **IAESTE KarunyaGlobal mobility workspace** → `workspace`
- **⌂IAESTE Workspace** → `workspace`
- **◫My dashboard** → `dashboard`
- **My membership** → `membership-status`
- **Available opportunities** → `offers`
- **My applications** → `student-applications`
- **My internship** → `iaeste-my-internship`
- **Showcase** → `iaeste-media-gallery`
- **My internship media** → `iaeste-media-submit`
- **◇Notifications** → `iaeste-my-notifications`
- **Browse eligible offers↗** → `offers`

### My Next Steps
- PRIVATE TESTING · Demonstration records
- A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
- Check eligibility, work description and deadlines before applying.
- Your applications, decisions and document requests will appear here.
- See updates from administrators and any official workflow decisions.
- This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Link/action: **☰**
- Link/action: **Sign out ↗**

<details><summary>Page text sample</summary>

```
☰ IAESTE My Next StepsPRIVATE TESTING · Demonstration records Next stepsSign out ↗ IAESTE KARUNYA · ROLE-BASED GUIDANCE What should I do next? A concise checklist for your current role. Select a category, read the required action and use its direct link to continue. YOUR WORKSPACE Student Member 01 Browse available internship offers Check eligibility, work description and deadlines before applying. Browse offers → 02 Track your submitted applications Your applications, decisions and document requests will appear here. My IAESTE Journey → 03 Read portal notifications See updates from administrators and any official workflow decisions. My notifications → This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above. IAESTE Karunya · Global opportunities, connected.
```

</details>

### Pages this login can open

#### `audit` — (no title)

#### `consular-library` — (no title)

#### `faculty-campaign` — (no title)

#### `faculty-dashboard` — (no title)

#### `faculty-offer-form` — (no title)

#### `faculty-offers` — (no title)

#### `iaeste-email-outbox` — (no title)

#### `iaeste-media-admin` — (no title)

#### `iaeste-media-gallery` — IAESTE Global Experience Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Explore professional learning, laboratory research, mentoring and academic collaborations. Content is curated by the PR Portfolio.
  - No approved social media posts are available yet. The PR team will publish and approve stories for this gallery.
- Filters:
  - **PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM** (`platform`): All platforms | YOUTUBE | FACEBOOK | INSTAGRAM
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `platform` (select) — options: All platforms | YOUTUBE | FACEBOOK | INSTAGRAM label: PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (submit)

#### `iaeste-media-pr` — (no title)

#### `iaeste-media-submit` — IAESTE My Internship Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Document actual research and workplace activities. Sightseeing, shopping and tourism photos are not accepted. Promotional permission is entirely voluntary.
  - Your host acceptance and Pre-Departure pre-departure clearance must be recorded before Internship & Completion submissions open. Your earlier applications and saved records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Experience showcase** → `iaeste-media-gallery` (a)

#### `iaeste-my-internship` — IAESTE My Internship & Completion
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A single place for arrival, work reports, experience documents, and your professional media portfolio.
  - Internship monitoring opens once official host acceptance and pre-departure clearance are recorded. Existing application records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Media portfolio →** → `iaeste-media-submit` (a)
  - **View pre-departure status** → `iaeste-my-travel` (a)

#### `iaeste-my-notifications` — IAESTE Notifications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Your IAESTE updates will appear here.
- Tiles / cards:
  - You’re up to date.Your IAESTE updates will appear here.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-my-progress` — IAESTE My IAESTE Journey
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Follow your international internship application from selection through host response and travel clearance.
  - When you submit an IAESTE offer application, its decisions and subsequent nomination updates will appear here.
  - Updates shown here are read from saved IAESTE records. "Submitted to host" indicates a recorded administrative submission; it does not send documents automatically. Only confirmed host acceptance enables pre-departure activities.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)
  - **Portal Notifications** → `iaeste-my-notifications` (a)
  - **Explore IAESTE Offers** → `offers` (a)

#### `iaeste-my-travel` — (no title)

#### `iaeste-next-steps` — IAESTE My Next Steps
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
  - Check eligibility, work description and deadlines before applying.
  - Your applications, decisions and document requests will appear here.
  - See updates from administrators and any official workflow decisions.
  - This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-nomination-dashboard` — (no title)

#### `iaeste-outbound-internships` — (no title)

#### `iaeste-travel-dashboard` — (no title)

#### `inbound-academics` — (no title)

#### `inbound-admin` — (no title)

#### `inbound-faculty` — (no title)

#### `inbound-finance` — (no title)

#### `inbound-finance-calendar` — (no title)

#### `inbound-finance-faculty` — (no title)

#### `inbound-finance-invoices` — (no title)

#### `inbound-finance-policy` — (no title)

#### `inbound-media` — (no title)

#### `member-dashboard` — IAESTE Student Dashboard
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - One secure view of your membership, eligible offers, applications, institutional nomination, host response and pre-departure.
  - Released to your registered division
  - Includes drafts and submitted applications
  - Submitted or under institutional review
  - Institutional nomination recorded
- Tiles / cards:
  - Active IAESTE membership
  - Eligible offers0Released to your registered division
  - Eligible offers
  - 0
  - My applications0Includes drafts and submitted applications
  - My applications
  - In review0Submitted or under institutional review
  - In review
  - Nominated0Institutional nomination recorded
  - Nominated
  - 01Membership & eligibilityActive member · division restricted
  - 02Offer applicationChoose an eligible offer
  - 03Review & selectionInstitutional review
  - 04NominationAwait official nomination
  - 05Nomination documentsAfter nomination only
  - 06Host submissionSubmission by IAESTE team
  - 07Host decisionAwait official response
  - 08Pre-departureOnly after host acceptance
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Explore media →** → `iaeste-media-gallery` (a)

#### `offer-applications` — (no title)

#### `offer-release` — (no title)

#### `offer-selection` — (no title)

#### `offers` — IAESTE Offers
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Only currently released offers assigned to your recorded division are shown. Each offer contains the official IAESTE Offer PDF and a controlled application workflow.
  - The system only displays offers that are currently released, within their valid release window, have an uploaded IAESTE Offer PDF, and are mapped to your division.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My Applications** → `student-applications` (a)

#### `portfolio` — (no title)

#### `student-applications` — IAESTE My Offer Applications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Application decisions and nomination progress are shown here. Submitted records remain available even after an offer closes.
- Tiles / cards:
  - OfferCountry / HostSubmittedStatusRank You have not submitted any offer applications yet.
- Tables:
  - Table 1 columns: Offer | Country / Host | Submitted | Status | Rank | 
    - sample: Offer · Country / Host · Submitted · Status · Rank · 
    - sample: You have not submitted any offer applications yet.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)

#### `superadmin-applications` — (no title)

#### `superadmin-drive` — (no title)

#### `superadmin-security` — (no title)

#### `superadmin-users` — (no title)

#### `workspace` — IAESTE Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Choose a workspace to continue.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My dashboard →** → `dashboard` (a)

### What this login cannot do (from seed probes)
Requesting these pages while logged in as this role redirected away:
- `dashboard` → sent to `member-dashboard`
- `not-member` → sent to `member-dashboard`
- `membership-status` → sent to `member-dashboard`

## Non-member student

- **Account key:** `non_member`
- **Home after login:** `not-member` — https://intaffairs.karunya.edu/globalinternship/index.php?page=not-member
- **Pages captured:** 40 unique destinations (45 requests)
- **Seed routes redirected away:** 3

### Blocked / redirected seed routes
| Requested | Landed on |
|---|---|
| `dashboard` | `not-member` |
| `member-dashboard` | `not-member` |
| `membership-status` | `not-member` |

### Sidebar (as shown)
- **IAESTE KarunyaGlobal mobility workspace** → `workspace`
- **⌂IAESTE Workspace** → `workspace`
- **◫My dashboard** → `dashboard`
- **My membership** → `membership-status`
- **Showcase** → `iaeste-media-gallery`
- **◇Notifications** → `iaeste-my-notifications`

### My Next Steps
- PRIVATE TESTING · Demonstration records
- A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
- Membership approval is required before viewing members-only offers.
- If you have not applied yet, use the membership application page.
- Your applications, decisions and document requests will appear here.
- See updates from administrators and any official workflow decisions.
- This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above.
- Link/action: **☰**
- Link/action: **Sign out ↗**

<details><summary>Page text sample</summary>

```
☰ IAESTE My Next StepsPRIVATE TESTING · Demonstration records Next stepsSign out ↗ IAESTE KARUNYA · ROLE-BASED GUIDANCE What should I do next? A concise checklist for your current role. Select a category, read the required action and use its direct link to continue. YOUR WORKSPACE Student 01 Complete or check IAESTE membership Membership approval is required before viewing members-only offers. Membership status → 02 Submit an application when applications are open If you have not applied yet, use the membership application page. Membership application → 03 Track your submitted applications Your applications, decisions and document requests will appear here. My IAESTE Journey → 04 Read portal notifications See updates from administrators and any official workflow decisions. My notifications → This guide is a navigation aid, not evidence of approval or task completion. Each destination applies the portal's normal authorization and workflow requirements. For multiple roles, choose the relevant workspace above. IAESTE Karunya · Global opportunities, connected.
```

</details>

### Pages this login can open

#### `audit` — (no title)

#### `consular-library` — (no title)

#### `faculty-campaign` — (no title)

#### `faculty-dashboard` — (no title)

#### `faculty-offer-form` — (no title)

#### `faculty-offers` — (no title)

#### `iaeste-email-outbox` — (no title)

#### `iaeste-media-admin` — (no title)

#### `iaeste-media-gallery` — IAESTE Global Experience Media
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Explore professional learning, laboratory research, mentoring and academic collaborations. Content is curated by the PR Portfolio.
  - No approved social media posts are available yet. The PR team will publish and approve stories for this gallery.
- Filters:
  - **PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM** (`platform`): All platforms | YOUTUBE | FACEBOOK | INSTAGRAM
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
  - Form 2: `GET` → `(same page)`
    - `platform` (select) — options: All platforms | YOUTUBE | FACEBOOK | INSTAGRAM label: PlatformAll platformsYOUTUBEFACEBOOKINSTAGRAM
    - Button: **Filter** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Filter** (submit)

#### `iaeste-media-pr` — (no title)

#### `iaeste-media-submit` — (no title)

#### `iaeste-my-internship` — IAESTE My Internship & Completion
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A single place for arrival, work reports, experience documents, and your professional media portfolio.
  - Internship monitoring opens once official host acceptance and pre-departure clearance are recorded. Existing application records remain unchanged.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Media portfolio →** → `iaeste-media-submit` (a)
  - **View pre-departure status** → `iaeste-my-travel` (a)

#### `iaeste-my-notifications` — IAESTE Notifications
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Your IAESTE updates will appear here.
- Tiles / cards:
  - You’re up to date.Your IAESTE updates will appear here.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-my-progress` — IAESTE My IAESTE Journey
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Follow your international internship application from selection through host response and travel clearance.
  - When you submit an IAESTE offer application, its decisions and subsequent nomination updates will appear here.
  - Updates shown here are read from saved IAESTE records. "Submitted to host" indicates a recorded administrative submission; it does not send documents automatically. Only confirmed host acceptance enables pre-departure activities.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **Browse Offers** → `offers` (a)
  - **Portal Notifications** → `iaeste-my-notifications` (a)
  - **Explore IAESTE Offers** → `offers` (a)

#### `iaeste-my-travel` — (no title)

#### `iaeste-next-steps` — IAESTE My Next Steps
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - A concise checklist for your current role. Select a category, read the required action and use its direct link to continue.
  - Membership approval is required before viewing members-only offers.
  - If you have not applied yet, use the membership application page.
  - Your applications, decisions and document requests will appear here.
  - See updates from administrators and any official workflow decisions.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `iaeste-nomination-dashboard` — (no title)

#### `iaeste-outbound-internships` — (no title)

#### `iaeste-travel-dashboard` — (no title)

#### `inbound-academics` — (no title)

#### `inbound-admin` — (no title)

#### `inbound-faculty` — (no title)

#### `inbound-finance` — (no title)

#### `inbound-finance-calendar` — (no title)

#### `inbound-finance-faculty` — (no title)

#### `inbound-finance-invoices` — (no title)

#### `inbound-finance-policy` — (no title)

#### `inbound-media` — (no title)

#### `not-member` — IAESTE Membership Required
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - IAESTE internship offers are disclosed only to active IAESTE student members.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `offer-applications` — (no title)

#### `offer-release` — (no title)

#### `offer-selection` — (no title)

#### `offers` — IAESTE Offer Access Restricted
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - You cannot access IAESTE offers without an active membership.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)

#### `portfolio` — (no title)

#### `student-applications` — (no title)

#### `superadmin-applications` — (no title)

#### `superadmin-drive` — (no title)

#### `superadmin-security` — (no title)

#### `superadmin-users` — (no title)

#### `workspace` — IAESTE Workspace
- Subtitle: PRIVATE TESTING · Demonstration records
- Purpose / copy:
  - PRIVATE TESTING · Demonstration records
  - Choose a workspace to continue.
- Forms:
  - Form 1: `POST` → `https://intaffairs.karunya.edu/globalinternship/logout.php`
    - Button: **Sign out ↗** (submit)
- Buttons / CTAs:
  - **☰** (button)
  - **Sign out ↗** (submit)
  - **My dashboard →** → `dashboard` (a)

### What this login cannot do (from seed probes)
Requesting these pages while logged in as this role redirected away:
- `dashboard` → sent to `not-member`
- `member-dashboard` → sent to `not-member`
- `membership-status` → sent to `not-member`

## Role × page access matrix

Legend: `full` = can open and has write-looking forms · `view` = can open, mostly read · `read` = President-style oversight · `blocked` = seed probe redirected away · `—` = not observed

| Page | super admin | student administrator | faculty researcher | president | inbound | outbound | consular member affairs | public relations | human resources | finance | active member | non member |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `admin-applications` | view | view | — | read | — | — | — | — | — | — | — | — |
| `audit` | view | view | view | read | view | view | view | view | view | view | view | view |
| `consular-library` | view | view | view | read | view | view | view | view | view | view | view | view |
| `dashboard` | view | blocked | blocked | blocked | blocked | blocked | blocked | blocked | blocked | blocked | blocked | blocked |
| `faculty-campaign` | full | view | view | read | view | view | view | view | view | view | view | view |
| `faculty-dashboard` | view | view | view | read | view | view | view | view | view | view | view | view |
| `faculty-offer-form` | view | view | blocked | read | view | view | view | view | view | view | view | view |
| `faculty-offers` | view | view | view | read | view | view | view | view | view | view | view | view |
| `iaeste-email-outbox` | view | view | view | read | view | view | view | view | view | view | view | view |
| `iaeste-media-admin` | view | view | view | read | view | view | view | view | view | view | view | view |
| `iaeste-media-gallery` | view | view | view | read | view | view | view | view | view | view | view | view |
| `iaeste-media-pr` | view | view | view | read | view | view | view | view | view | view | view | view |
| `iaeste-media-submit` | view | view | view | read | view | view | view | view | view | view | view | view |
| `iaeste-my-internship` | view | view | view | read | view | view | view | view | view | view | view | view |
| `iaeste-my-notifications` | view | view | view | read | view | view | view | view | view | view | view | view |
| `iaeste-my-progress` | view | view | view | read | view | view | view | view | view | view | view | view |
| `iaeste-my-travel` | view | view | view | read | view | view | view | view | view | view | view | view |
| `iaeste-next-steps` | view | view | view | read | view | view | view | view | view | view | view | view |
| `iaeste-nomination-dashboard` | view | view | view | read | view | view | view | view | view | view | view | view |
| `iaeste-outbound-internships` | view | view | view | read | view | view | view | view | view | view | view | view |
| `iaeste-travel-dashboard` | view | view | view | read | view | view | view | view | view | view | view | view |
| `iaeste-viii-handoff` | view | — | — | — | — | — | — | — | — | — | — | — |
| `inbound-academics` | full | view | view | read | full | view | view | view | view | view | view | view |
| `inbound-academics?section=activities` | — | — | — | — | — | — | — | — | — | — | — | — |
| `inbound-academics?section=assessment` | — | — | — | — | — | — | — | — | — | — | — | — |
| `inbound-academics?section=mapping` | — | — | — | — | — | — | — | — | — | — | — | — |
| `inbound-academics?section=registrations` | — | — | — | — | — | — | — | — | — | — | — | — |
| `inbound-admin` | full | view | view | read | full | view | view | view | view | view | view | view |
| `inbound-faculty` | view | view | view | read | view | view | view | view | view | view | view | view |
| `inbound-finance` | view | view | view | read | view | view | view | view | view | view | view | view |
| `inbound-finance-calendar` | full | view | view | read | full | view | view | view | view | view | view | view |
| `inbound-finance-faculty` | view | view | view | read | view | view | view | view | view | view | view | view |
| `inbound-finance-invoices` | view | view | view | read | view | view | view | view | view | view | view | view |
| `inbound-finance-policy` | full | view | view | read | view | view | view | view | view | view | view | view |
| `inbound-media` | view | view | view | read | view | view | view | view | view | view | view | view |
| `inbound-overview` | — | — | — | read | — | — | — | — | — | — | — | — |
| `member-dashboard` | blocked | view | blocked | read | view | view | view | view | view | view | view | blocked |
| `not-member` | view | blocked | view | blocked | blocked | blocked | blocked | blocked | blocked | blocked | blocked | view |
| `offer-applications` | view | view | view | read | view | view | view | view | view | view | view | view |
| `offer-release` | view | view | view | read | view | view | view | view | view | view | view | view |
| `offer-release-form` | full | full | — | — | — | — | — | — | — | — | — | — |
| `offer-selection` | view | view | view | read | view | view | view | view | view | view | view | view |
| `offers` | view | view | view | read | view | view | view | view | view | view | view | view |
| `portfolio` | view | view | view | read | view | view | view | view | view | view | view | view |
| `student-applications` | view | view | view | read | view | view | view | view | view | view | view | view |
| `superadmin-applications` | view | view | view | read | view | view | view | view | view | view | view | view |
| `superadmin-drive` | full | view | view | read | view | view | view | view | view | view | view | view |
| `superadmin-security` | full | view | view | read | view | view | view | view | view | view | view | view |
| `superadmin-users` | full | view | view | read | view | view | view | view | view | view | view | view |
| `workspace` | view | view | view | read | view | view | view | view | view | view | view | view |

---

*Generated from Playwright crawl JSON (12 logins).*