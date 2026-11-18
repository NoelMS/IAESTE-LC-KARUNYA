import { env } from 'cloudflare:workers';
import { closesAt, fmtTime, isReleasedNow } from './members';

export type Offer = {
  id: string;
  offer_number: string;
  country: string;
  field: string;
  company: string;
  min_weeks: number;
  max_weeks: number;
  deadline: string; // YYYY-MM-DD, India time
  deadline_time: string; // HH:MM, India time
  description: string;
  pdf_key: string | null;
  is_open: number; // SQLite boolean: 1 or 0
  source: string; // exchange | global | reserved
  mode: string; // regular | fcfs | cobe | remote
  divisions: string; // newline-separated; blank = all members
  release_opens_at: string; // YYYY-MM-DDTHH:MM India local, or blank
  release_closes_at: string;
  created_at: string;
};

export type Application = {
  id: string;
  offer_id: string;
  name: string;
  register_number: string;
  email: string;
  phone: string;
  attendance: number | null; // percent
  passport_expiry: string; // YYYY-MM-DD
  nationality: string;
  factsheet_key: string;
  pul_key: string;
  marksheet_key: string | null;
  links: string; // proof-of-work URLs, one per line
  selected: number; // 1 when status is selected or nominated (kept for sort/export compat)
  status: string; // submitted | under_review | shortlisted | selected | waitlisted | not_selected | nominated | withdrawn
  rank: number | null; // 1 = top; null = unranked
  host_stage: string; // blank until nominated; then documents_pending → … → accepted/rejected
  created_at: string;
};

export const db = () => env.DB;
export const files = () => env.FILES;

// Free-plan guard for KV (1 GB stored, 1,000 writes a day; nothing is ever billed, writes just fail past it).
// Uploads stop at 900 MB, and at 250 applications a day (3 writes each: Factsheet, PUL, marksheet),
// leaving room for offer PDFs. Admin frees space by exporting an offer to Excel and deleting it.
export const storageCap = 900 * 1024 ** 2;
export const dailyApplicationCap = 250;

export async function storageUsed() {
  const row = await env.DB.prepare(
    'SELECT (SELECT COALESCE(SUM(bytes), 0) FROM offers) + (SELECT COALESCE(SUM(bytes), 0) FROM applications) AS used',
  ).first<{ used: number }>();
  return row?.used ?? 0;
}

export async function applicationsToday() {
  const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM applications WHERE created_at >= strftime('%Y-%m-%dT00:00:00Z', 'now')").first<{ n: number }>();
  return row?.n ?? 0;
}

export const fmtBytes = (n: number) => (n >= 1024 ** 3 ? `${(n / 1024 ** 3).toFixed(2)} GB` : `${(n / 1024 ** 2).toFixed(1)} MB`);

export const isUnique = (e: unknown) => String(e).includes('UNIQUE constraint failed');

export const todayIST = () => new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
// Open until Admin closes it, the release window ends, or the deadline plus grace passes.
export const isAccepting = (o: Offer) =>
  o.is_open === 1 && isReleasedNow(o) && Date.now() <= closesAt(o.deadline, o.deadline_time);
export const fmtDeadline = (o: Offer) => `${fmtDate(o.deadline)}, ${fmtTime(o.deadline_time)}`;
export const weeks = (o: Offer) => (o.min_weeks === o.max_weeks ? `${o.min_weeks} weeks` : `${o.min_weeks}–${o.max_weeks} weeks`);

// For values passed to components that render with set:html (PageIntro titles).
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const fmtDate = (d: string) =>
  new Date(`${d}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
