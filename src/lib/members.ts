// Pure rules for who may sign in and where they go. No Cloudflare imports, so `npm run check:verify` can test it.

export const domain = 'karunya.edu.in';
export const portfolios = ['outgoing', 'hr', 'admin'] as const;
export type Portfolio = (typeof portfolios)[number];
export type Role = Portfolio | 'super' | 'member';
export const roles: Role[] = ['member', 'admin', 'outgoing', 'hr', 'super'];
export type Member = { email: string; name: string; register_number: string; role: Role; division: string; created_at: string };

/** Admin also opens Outgoing — they nominate, then track host cases there. */
export const canAccess = (role: Role | null | undefined, p: Portfolio) =>
  role === 'super' || role === p || (p === 'outgoing' && role === 'admin');

/** Where a member lands after signing in. */
export const home = (role: Role) => (role === 'admin' || role === 'outgoing' || role === 'hr' ? `/portal/${role}` : '/portal');

/** Only same-site portal paths, so a crafted ?next= can't send people elsewhere. */
export const safeNext = (next: string | null | undefined) => (next && /^\/portal(\/|$|\?)/.test(next) && !next.startsWith('//') ? next : null);

export const validEmail = (e: string) => new RegExp(`^[a-z0-9._%+-]+@${domain.replace(/\./g, '\\.')}$`).test(e);

export type GoogleResult = { email: string; name: string } | { error: 'state' | 'failed' | 'domain' };

/**
 * Claims of an ID token received straight from Google's token endpoint over TLS. OpenID Connect (Core §3.1.3.7)
 * allows trusting such a token without verifying its signature; issuer, audience, expiry and domain are still checked.
 */
export function checkIdToken(idToken: string | undefined, clientId: string, now = Date.now()): GoogleResult {
  let c: Record<string, unknown>;
  try {
    c = JSON.parse(Buffer.from(idToken!.split('.')[1], 'base64url').toString());
  } catch {
    return { error: 'failed' };
  }
  if (!['accounts.google.com', 'https://accounts.google.com'].includes(String(c.iss)) || c.aud !== clientId || Number(c.exp) * 1000 < now)
    return { error: 'failed' };
  const email = String(c.email ?? '').toLowerCase();
  if (c.email_verified !== true || c.hd !== domain || !email.endsWith(`@${domain}`)) return { error: 'domain' };
  return { email, name: String(c.name ?? email) };
}

// ---------- offer deadlines ----------

/** Late applications are still accepted for this long after the published deadline, then the offer closes itself. */
export const graceHours = 2;
/** `date` YYYY-MM-DD and `time` HH:MM are India time. Returns the published deadline as epoch ms. */
export const deadlineAt = (date: string, time: string) => Date.parse(`${date}T${time}:00+05:30`);
export const closesAt = (date: string, time: string) => deadlineAt(date, time) + graceHours * 3600 * 1000;
export const fmtTime = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};

// ---------- application status (admin review pipeline) ----------

export const applicationStatuses = [
  'submitted',
  'under_review',
  'shortlisted',
  'selected',
  'waitlisted',
  'not_selected',
  'nominated',
  'withdrawn',
] as const;
export type ApplicationStatus = (typeof applicationStatuses)[number];

const statusLabels: Record<ApplicationStatus, string> = {
  submitted: 'Submitted',
  under_review: 'Under review',
  shortlisted: 'Shortlisted',
  selected: 'Selected',
  waitlisted: 'Waitlisted',
  not_selected: 'Not selected',
  nominated: 'Nominated',
  withdrawn: 'Withdrawn',
};

export const parseApplicationStatus = (raw: string | null | undefined): ApplicationStatus | null =>
  applicationStatuses.includes(raw as ApplicationStatus) ? (raw as ApplicationStatus) : null;

export const statusLabel = (status: ApplicationStatus) => statusLabels[status];

/** Keep the legacy `selected` column in sync for exports/ZIP that still sort on it. */
export const statusMeansSelected = (status: ApplicationStatus) => status === 'selected' || status === 'nominated';

// ---------- selection desk (manual rank + one nominee per offer) ----------

/** Rank 1 is best. Blank clears the rank; invalid values are rejected as null. */
export const parseRank = (raw: string | null | undefined): number | null => {
  const s = String(raw ?? '').trim();
  if (!s) return null;
  if (!/^\d{1,3}$/.test(s)) return null;
  const n = Number(s);
  return n >= 1 && n <= 999 ? n : null;
};

/** Lower rank first; unranked last; then older applications first. */
export function sortByRank<T extends { rank: number | null; created_at: string }>(list: T[]): T[] {
  return [...list].sort((a, b) => {
    const ar = a.rank == null ? Infinity : a.rank;
    const br = b.rank == null ? Infinity : b.rank;
    if (ar !== br) return ar - br;
    return a.created_at.localeCompare(b.created_at);
  });
}

export type NominateUpdate = { id: string; status: ApplicationStatus; host_stage: string };

/**
 * Nominate `nomineeId` and demote any other nominated applicant on the same offer to selected.
 * New nominee starts host coordination at documents_pending; demoted nominees clear host_stage.
 * Returns only rows that need a write.
 */
export function exclusiveNominate(
  apps: { id: string; status: ApplicationStatus; host_stage?: string }[],
  nomineeId: string,
): NominateUpdate[] {
  if (!apps.some((a) => a.id === nomineeId)) return [];
  const out: NominateUpdate[] = [];
  for (const a of apps) {
    if (a.id === nomineeId) {
      if (a.status !== 'nominated' || a.host_stage !== 'documents_pending')
        out.push({ id: a.id, status: 'nominated', host_stage: 'documents_pending' });
    } else if (a.status === 'nominated') {
      out.push({ id: a.id, status: 'selected', host_stage: '' });
    }
  }
  return out;
}

// ---------- host coordination (after nomination) ----------

export const hostStages = [
  'documents_pending',
  'ready_to_submit',
  'submitted_to_host',
  'additional_info',
  'accepted_by_host',
  'rejected_by_host',
] as const;
export type HostStage = (typeof hostStages)[number];

const hostStageLabels: Record<HostStage, string> = {
  documents_pending: 'Documents pending',
  ready_to_submit: 'Ready to submit',
  submitted_to_host: 'Submitted to host',
  additional_info: 'Additional information',
  accepted_by_host: 'Accepted by host',
  rejected_by_host: 'Rejected by host',
};

export const parseHostStage = (raw: string | null | undefined): HostStage | null =>
  hostStages.includes(raw as HostStage) ? (raw as HostStage) : null;

export const hostStageLabel = (stage: HostStage) => hostStageLabels[stage];

// ---------- richer offers (source, mode, divisions, release window) ----------

export const karunyaDivisions = [
  'Civil Engineering',
  'Electrical and Electronics Engineering',
  'Electronics and Communication Engineering',
  'Robotics Engineering',
  'Mechanical Engineering',
  'Aerospace Engineering',
  'Biomedical Engineering',
  'Bio-Technology',
  'Food Processing Technology',
  'Computer Science and Engineering',
  'Data Science and Cyber Security',
  'Artificial Intelligence and Machine Learning',
  'Management Studies',
  'Physical Sciences',
  'Digital Sciences',
  'Commerce & International Trade',
  'Criminology and Forensic Science',
  'Media Production and Digital Marketing',
  'Agriculture',
  'Water Institute',
] as const;

export const offerSources = ['exchange', 'global', 'reserved'] as const;
export type OfferSource = (typeof offerSources)[number];
export const internshipModes = ['regular', 'fcfs', 'cobe', 'remote'] as const;
export type InternshipMode = (typeof internshipModes)[number];

const sourceLabels: Record<OfferSource, string> = {
  exchange: 'Exchange Offer',
  global: 'Global Offer',
  reserved: 'Reserved Offer',
};
const modeLabels: Record<InternshipMode, string> = {
  regular: 'Regular',
  fcfs: 'FCFS',
  cobe: 'COBE',
  remote: 'Remote',
};

export const parseOfferSource = (raw: string | null | undefined): OfferSource | null =>
  offerSources.includes(raw as OfferSource) ? (raw as OfferSource) : null;
export const parseInternshipMode = (raw: string | null | undefined): InternshipMode | null =>
  internshipModes.includes(raw as InternshipMode) ? (raw as InternshipMode) : null;
export const sourceLabel = (s: OfferSource) => sourceLabels[s];
export const modeLabel = (m: InternshipMode) => modeLabels[m];

export const parseDivisions = (raw: string | string[] | null | undefined): string[] => {
  const parts = Array.isArray(raw) ? raw : String(raw ?? '').split(/\n/);
  const allowed = new Set<string>(karunyaDivisions);
  return [...new Set(parts.map((p) => p.trim()).filter((p) => allowed.has(p)))].sort((a, b) => a.localeCompare(b));
};
export const encodeDivisions = (list: string[]) => parseDivisions(list).join('\n');

/** `datetime-local` value in India time → epoch ms, or null if blank/invalid. */
export const parseIstLocal = (raw: string | null | undefined): number | null => {
  const s = String(raw ?? '').trim();
  if (!s) return null;
  const m = s.match(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})/);
  if (!m) return null;
  const t = Date.parse(`${m[1]}T${m[2]}:00+05:30`);
  return Number.isNaN(t) ? null : t;
};

export type ReleaseWindow = { release_opens_at: string; release_closes_at: string };

/** Empty opens/closes means no extra window (always released while the offer is accepting). */
export const isReleasedNow = (o: ReleaseWindow, now = Date.now()) => {
  const opens = parseIstLocal(o.release_opens_at);
  const closes = parseIstLocal(o.release_closes_at);
  if (opens != null && now < opens) return false;
  if (closes != null && now > closes) return false;
  return true;
};

export type OfferVisibility = ReleaseWindow & {
  divisions: string;
  is_open: number;
  deadline: string;
  deadline_time: string;
};

/** Open + deadline grace + release window + division map (blank divisions = all members). */
export const offerVisibleTo = (o: OfferVisibility, memberDivision: string, now = Date.now()) => {
  if (o.is_open !== 1 || now > closesAt(o.deadline, o.deadline_time) || !isReleasedNow(o, now)) return false;
  const allowed = parseDivisions(o.divisions);
  if (!allowed.length) return true;
  return allowed.includes(memberDivision.trim());
};

// ---------- applicant details (apply form) ----------

export type ApplicantInput = { phone: string; attendance: string; passportExpiry: string; nationality: string };
export type Applicant = { phone: string; attendance: number; passportExpiry: string; nationality: string };

/** Contact number, class attendance, passport expiry and nationality. `today` is YYYY-MM-DD. */
export function checkApplicant(input: ApplicantInput, today: string): { value?: Applicant; errors: string[] } {
  const errors: string[] = [];
  const phone = input.phone.trim().replace(/[\s()-]/g, '');
  if (!/^\+?\d{10,15}$/.test(phone)) errors.push('Enter a valid contact number with 10 to 15 digits, for example +91 98765 43210.');

  const attendance = Number(input.attendance.trim().replace(/%$/, ''));
  if (!input.attendance.trim() || !Number.isFinite(attendance) || attendance < 0 || attendance > 100)
    errors.push('Enter your class attendance as a percentage between 0 and 100.');

  const expiry = input.passportExpiry.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(expiry) || Number.isNaN(Date.parse(expiry))) errors.push('Enter your passport expiry date.');
  else if (expiry <= today) errors.push('Your passport has expired. Renew it before applying.');

  const nationality = input.nationality.trim().replace(/\s+/g, ' ');
  if (!/^[\p{L} .'-]{2,60}$/u.test(nationality)) errors.push('Enter the nationality shown on your passport, for example Indian.');

  return errors.length ? { errors } : { value: { phone, attendance: Math.round(attendance * 10) / 10, passportExpiry: expiry, nationality }, errors };
}

// ---------- spreadsheet import ----------

export type MemberRow = { email: string; name: string; reg: string; role: Role | null; division: string | null };

/** RFC 4180-style CSV (quoted fields, "" escapes, CRLF), as saved by Excel or Google Sheets. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], field = '', quoted = false;
  const s = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c === '"' && s[i + 1] === '"') field += '"', i++;
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',' || c === ';') row.push(field), (field = '');
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && s[i + 1] === '\n') i++;
      row.push(field), rows.push(row), (row = []), (field = '');
    } else field += c;
  }
  if (field || row.length) row.push(field), rows.push(row);
  return rows.filter((r) => r.some((v) => v.trim()));
}

/** Members from a spreadsheet: Name, Email; optional Register number, Role, Division. */
export function readMembers(text: string): { rows: MemberRow[]; errors: string[] } {
  const [header, ...data] = parseCsv(text);
  if (!header) return { rows: [], errors: ['The file is empty.'] };
  const col = (re: RegExp) => header.findIndex((h) => re.test(h.trim()));
  const at = {
    name: col(/^(full\s*)?name$/i),
    email: col(/e-?mail/i),
    reg: col(/reg/i),
    role: col(/^(role|portfolio)$/i),
    division: col(/^division$/i),
  };
  if (at.email < 0 || at.name < 0) return { rows: [], errors: ['The first row must have column titles, including "Name" and "Email".'] };

  const rows: MemberRow[] = [], errors: string[] = [];
  data.forEach((r, i) => {
    const line = i + 2;
    const email = (r[at.email] ?? '').trim().toLowerCase();
    const name = (r[at.name] ?? '').trim().slice(0, 100);
    const reg = at.reg >= 0 ? (r[at.reg] ?? '').trim().toUpperCase().slice(0, 15) : '';
    const rawRole = at.role >= 0 ? (r[at.role] ?? '').trim().toLowerCase() : '';
    const rawDiv = at.division >= 0 ? (r[at.division] ?? '').trim() : '';
    if (!validEmail(email)) return void errors.push(`Row ${line}: "${email || '(empty)'}" isn't a @${domain} email.`);
    if (!name) return void errors.push(`Row ${line}: name is missing.`);
    if (rawRole && !roles.includes(rawRole as Role)) return void errors.push(`Row ${line}: role "${rawRole}" should be one of ${roles.join(', ')}.`);
    if (rawDiv && !karunyaDivisions.includes(rawDiv as (typeof karunyaDivisions)[number]))
      return void errors.push(`Row ${line}: division "${rawDiv}" isn't on the Karunya division list.`);
    rows.push({ email, name, reg, role: (rawRole as Role) || null, division: at.division >= 0 ? rawDiv : null });
  });
  return { rows, errors };
}
