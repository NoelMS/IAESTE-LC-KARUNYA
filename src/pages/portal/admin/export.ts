import type { APIRoute } from 'astro';
import { db, type Application, type Offer } from '../../../lib/db';
import {
  hostStageLabel,
  internshipStageLabel,
  parseApplicationStatus,
  parseHostStage,
  parseInternshipStage,
  parseTravelStage,
  statusLabel,
  travelStageLabel,
} from '../../../lib/members';

// Applicant list for one offer as a CSV that opens directly in Excel. Admin-only via middleware.
export const prerender = false;

// Quote every cell; a leading = + - @ would make Excel run a student-typed value as a formula.
const cell = (v: string | number) => {
  const s = String(v);
  return `"${(/^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
};

export const GET: APIRoute = async ({ url }) => {
  const id = url.searchParams.get('offer') ?? '';
  const offer = await db().prepare('SELECT * FROM offers WHERE id = ?').bind(id).first<Offer>();
  if (!offer) return new Response('Not found', { status: 404 });
  const { results } = await db()
    .prepare('SELECT * FROM applications WHERE offer_id = ? ORDER BY CASE WHEN rank IS NULL THEN 1 ELSE 0 END, rank, created_at')
    .bind(id)
    .all<Application>();

  const ist = (t: string) => new Date(Date.parse(t) + 5.5 * 3600 * 1000).toISOString().slice(0, 16).replace('T', ' ');
  const rows = [
    ['Offer number', 'Country', 'Employer', 'Field', 'Rank', 'Name', 'Register number', 'Email', 'Contact number', 'Class attendance (%)', 'Passport expiry', 'Passport nationality', 'Proof of work links', 'Applied on (IST)', 'Status', 'Host stage', 'Pre-departure', 'Internship'],
    ...results.map((a) => [
      offer.offer_number, offer.country, offer.company, offer.field, a.rank ?? '', a.name, a.register_number, a.email,
      a.phone, a.attendance ?? '', a.passport_expiry, a.nationality,
      a.links.split('\n').join(' '), ist(a.created_at), statusLabel(parseApplicationStatus(a.status) ?? 'submitted'),
      parseHostStage(a.host_stage) ? hostStageLabel(parseHostStage(a.host_stage)!) : '',
      parseTravelStage(a.travel_stage) ? travelStageLabel(parseTravelStage(a.travel_stage)!) : '',
      parseInternshipStage(a.internship_stage) ? internshipStageLabel(parseInternshipStage(a.internship_stage)!) : '',
    ]),
  ];
  const csv = '\uFEFF' + rows.map((r) => r.map(cell).join(',')).join('\r\n'); // BOM so Excel reads UTF-8 names correctly

  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="IAESTE-${offer.offer_number.replace(/[^\w-]/g, '')}-applicants.csv"`,
    },
  });
};
