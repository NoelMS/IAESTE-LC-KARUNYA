// Pure rules for who may sign in and where they go. No Cloudflare imports, so `npm run check:verify` can test it.

export const domain = 'karunya.edu.in';
export const portfolios = ['outgoing', 'hr', 'admin'] as const;
export type Portfolio = (typeof portfolios)[number];
export type Role = Portfolio | 'super' | 'member';
export const roles: Role[] = ['member', 'admin', 'outgoing', 'hr', 'super'];
export type Member = { email: string; name: string; register_number: string; role: Role; created_at: string };

export const canAccess = (role: Role | null | undefined, p: Portfolio) => role === 'super' || role === p;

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

export type MemberRow = { email: string; name: string; reg: string; role: Role | null };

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

/** Members from a spreadsheet with a header row: Name, Email, Register number (optional), Role (optional). */
export function readMembers(text: string): { rows: MemberRow[]; errors: string[] } {
  const [header, ...data] = parseCsv(text);
  if (!header) return { rows: [], errors: ['The file is empty.'] };
  const col = (re: RegExp) => header.findIndex((h) => re.test(h.trim()));
  const at = { name: col(/^(full\s*)?name$/i), email: col(/e-?mail/i), reg: col(/reg/i), role: col(/^(role|portfolio)$/i) };
  if (at.email < 0 || at.name < 0) return { rows: [], errors: ['The first row must have column titles, including "Name" and "Email".'] };

  const rows: MemberRow[] = [], errors: string[] = [];
  data.forEach((r, i) => {
    const line = i + 2;
    const email = (r[at.email] ?? '').trim().toLowerCase();
    const name = (r[at.name] ?? '').trim().slice(0, 100);
    const reg = at.reg >= 0 ? (r[at.reg] ?? '').trim().toUpperCase().slice(0, 15) : '';
    const rawRole = at.role >= 0 ? (r[at.role] ?? '').trim().toLowerCase() : '';
    if (!validEmail(email)) return void errors.push(`Row ${line}: "${email || '(empty)'}" isn't a @${domain} email.`);
    if (!name) return void errors.push(`Row ${line}: name is missing.`);
    if (rawRole && !roles.includes(rawRole as Role)) return void errors.push(`Row ${line}: role "${rawRole}" should be one of ${roles.join(', ')}.`);
    rows.push({ email, name, reg, role: (rawRole as Role) || null });
  });
  return { rows, errors };
}
