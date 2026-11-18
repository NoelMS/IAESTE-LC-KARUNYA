// Self-check for the document rules. Run: node src/lib/verify.check.ts
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkFactsheet, checkPul, field, parseWeeks, readDoc, readMark, regionalLanguages } from './verify.ts';
import { marksheetKind, parseLinks } from './files.ts';
import {
  applicationStatuses,
  checkApplicant,
  checkIdToken,
  closesAt,
  encodeDivisions,
  canAccess,
  exclusiveNominate,
  fmtTime,
  home,
  hostStageLabel,
  hostStages,
  internshipModes,
  isReleasedNow,
  karunyaDivisions,
  modeLabel,
  offerSources,
  offerVisibleTo,
  parseApplicationStatus,
  parseDivisions,
  parseHostStage,
  parseInternshipMode,
  parseIstLocal,
  parseOfferSource,
  parseRank,
  readMembers,
  safeNext,
  sortByRank,
  sourceLabel,
  statusLabel,
  statusMeansSelected,
} from './members.ts';

// Offer deadline 8:30 PM IST (15:00 UTC) keeps accepting until 10:30 PM IST (17:00 UTC).
assert.equal(closesAt('2026-10-25', '20:30'), Date.parse('2026-10-25T17:00:00Z'));
assert.equal(fmtTime('20:30'), '8:30 PM');
assert.equal(fmtTime('00:05'), '12:05 AM');
assert.equal(fmtTime('12:00'), '12:00 PM');

// Applicant details: phone digits, attendance %, passport not expired, nationality letters.
const ok = checkApplicant({ phone: '+91 98765-43210', attendance: '87.5%', passportExpiry: '2030-01-31', nationality: ' Indian ' }, '2026-10-23');
assert.deepEqual(ok.value, { phone: '+919876543210', attendance: 87.5, passportExpiry: '2030-01-31', nationality: 'Indian' });
assert.equal(checkApplicant({ phone: '12345', attendance: '87', passportExpiry: '2030-01-31', nationality: 'Indian' }, '2026-10-23').errors.length, 1);
assert.equal(checkApplicant({ phone: '9876543210', attendance: '120', passportExpiry: '2030-01-31', nationality: 'Indian' }, '2026-10-23').errors.length, 1);
assert.ok(checkApplicant({ phone: '9876543210', attendance: '80', passportExpiry: '2026-10-01', nationality: 'Indian' }, '2026-10-23').errors[0].includes('expired'));
assert.equal(checkApplicant({ phone: '9876543210', attendance: '80', passportExpiry: '2030-01-31', nationality: 'Indian123' }, '2026-10-23').errors.length, 1);

// Google ID token claims: only verified @karunya.edu.in Workspace accounts, for this app, not expired.
const idToken = (claims: object) => `x.${Buffer.from(JSON.stringify(claims)).toString('base64url')}.sig`;
const good = { iss: 'https://accounts.google.com', aud: 'client-1', exp: Date.now() / 1000 + 600, email: 'Asha@Karunya.edu.in', email_verified: true, hd: 'karunya.edu.in', name: 'Asha' };
assert.deepEqual(checkIdToken(idToken(good), 'client-1'), { email: 'asha@karunya.edu.in', name: 'Asha' });
assert.deepEqual(checkIdToken(idToken({ ...good, aud: 'other-app' }), 'client-1'), { error: 'failed' });
assert.deepEqual(checkIdToken(idToken({ ...good, exp: 1 }), 'client-1'), { error: 'failed' });
assert.deepEqual(checkIdToken(idToken({ ...good, iss: 'evil.com' }), 'client-1'), { error: 'failed' });
assert.deepEqual(checkIdToken(idToken({ ...good, email: 'x@gmail.com', hd: undefined }), 'client-1'), { error: 'domain' });
assert.deepEqual(checkIdToken(idToken({ ...good, email_verified: false }), 'client-1'), { error: 'domain' });
assert.deepEqual(checkIdToken('garbage', 'client-1'), { error: 'failed' });

// Redirect after sign-in stays inside the portal.
assert.equal(safeNext('/portal/apply/abc'), '/portal/apply/abc');
assert.equal(safeNext('//evil.com/portal'), null);
assert.equal(safeNext('https://evil.com'), null);
assert.equal(safeNext('/portalx'), null);
assert.equal(home('admin'), '/portal/admin');
assert.equal(home('member'), '/portal');
assert.equal(home('super'), '/portal');

// Application status pipeline (admin sets; students only see the label).
assert.deepEqual(applicationStatuses, [
  'submitted',
  'under_review',
  'shortlisted',
  'selected',
  'waitlisted',
  'not_selected',
  'nominated',
  'withdrawn',
]);
assert.equal(parseApplicationStatus('selected'), 'selected');
assert.equal(parseApplicationStatus('under_review'), 'under_review');
assert.equal(parseApplicationStatus('nope'), null);
assert.equal(parseApplicationStatus(''), null);
assert.equal(statusLabel('under_review'), 'Under review');
assert.equal(statusLabel('not_selected'), 'Not selected');
assert.equal(statusMeansSelected('selected'), true);
assert.equal(statusMeansSelected('nominated'), true);
assert.equal(statusMeansSelected('shortlisted'), false);
assert.equal(statusMeansSelected('submitted'), false);

// Selection desk: manual rank (1 = top) and exactly one nominee per offer.
assert.equal(parseRank('1'), 1);
assert.equal(parseRank(' 12 '), 12);
assert.equal(parseRank(''), null);
assert.equal(parseRank('0'), null);
assert.equal(parseRank('1.5'), null);
assert.equal(parseRank('nope'), null);
assert.deepEqual(
  sortByRank([
    { id: 'c', rank: null, created_at: '2026-01-03' },
    { id: 'a', rank: 2, created_at: '2026-01-01' },
    { id: 'b', rank: 1, created_at: '2026-01-02' },
  ]).map((x) => x.id),
  ['b', 'a', 'c'],
);
assert.deepEqual(
  exclusiveNominate(
    [
      { id: 'a', status: 'selected', host_stage: '' },
      { id: 'b', status: 'nominated', host_stage: 'submitted_to_host' },
      { id: 'c', status: 'shortlisted', host_stage: '' },
    ],
    'a',
  ),
  [
    { id: 'a', status: 'nominated', host_stage: 'documents_pending' },
    { id: 'b', status: 'selected', host_stage: '' },
  ],
);
assert.deepEqual(exclusiveNominate([{ id: 'a', status: 'submitted' }], 'missing'), []);
assert.equal(parseHostStage('accepted_by_host'), 'accepted_by_host');
assert.equal(parseHostStage('nope'), null);
assert.equal(hostStageLabel('documents_pending'), 'Documents pending');
assert.equal(hostStages.length, 6);
assert.equal(canAccess('admin', 'outgoing'), true);
assert.equal(canAccess('outgoing', 'outgoing'), true);
assert.equal(canAccess('hr', 'outgoing'), false);

// Richer offers: source, mode, divisions, release window, division visibility.
assert.ok(karunyaDivisions.includes('Computer Science and Engineering'));
assert.equal(parseOfferSource('global'), 'global');
assert.equal(parseOfferSource('nope'), null);
assert.equal(parseInternshipMode('fcfs'), 'fcfs');
assert.equal(parseInternshipMode('COBE'), null); // stored lowercase keys only
assert.equal(sourceLabel('exchange'), 'Exchange Offer');
assert.equal(modeLabel('cobe'), 'COBE');
assert.deepEqual(parseDivisions(['Computer Science and Engineering', 'nope', 'Computer Science and Engineering']), [
  'Computer Science and Engineering',
]);
assert.equal(encodeDivisions(['Water Institute', 'Agriculture']), 'Agriculture\nWater Institute');
assert.equal(parseIstLocal('2026-11-17T20:30'), Date.parse('2026-11-17T20:30:00+05:30'));
assert.equal(parseIstLocal(''), null);
assert.equal(isReleasedNow({ release_opens_at: '', release_closes_at: '' }, Date.parse('2026-11-17T12:00:00+05:30')), true);
assert.equal(isReleasedNow({ release_opens_at: '2026-11-18T00:00', release_closes_at: '' }, Date.parse('2026-11-17T12:00:00+05:30')), false);
assert.equal(isReleasedNow({ release_opens_at: '', release_closes_at: '2026-11-17T10:00' }, Date.parse('2026-11-17T12:00:00+05:30')), false);
assert.equal(
  offerVisibleTo({ divisions: '', release_opens_at: '', release_closes_at: '', is_open: 1, deadline: '2099-01-01', deadline_time: '23:59' }, 'Computer Science and Engineering'),
  true,
);
assert.equal(
  offerVisibleTo(
    { divisions: 'Computer Science and Engineering\nMechanical Engineering', release_opens_at: '', release_closes_at: '', is_open: 1, deadline: '2099-01-01', deadline_time: '23:59' },
    'Agriculture',
  ),
  false,
);
assert.equal(
  offerVisibleTo(
    { divisions: 'Agriculture', release_opens_at: '', release_closes_at: '', is_open: 1, deadline: '2099-01-01', deadline_time: '23:59' },
    'Agriculture',
  ),
  true,
);
assert.equal(offerSources.length, 3);
assert.equal(internshipModes.length, 4);

// Spreadsheet import (Excel CSV with BOM, quotes, semicolons tolerated).
const sheet = readMembers('\uFEFFName,Email,Register Number,Role\r\n"Mary, Asha",ASHA@karunya.edu.in,urk21cs1,admin\r\nRahul,rahul@gmail.com,,\r\nNo Role,nr@karunya.edu.in,,\r\nBad,b@karunya.edu.in,,king\r\n');
assert.deepEqual(sheet.rows, [
  { email: 'asha@karunya.edu.in', name: 'Mary, Asha', reg: 'URK21CS1', role: 'admin', division: null },
  { email: 'nr@karunya.edu.in', name: 'No Role', reg: '', role: null, division: null },
]);
assert.equal(sheet.errors.length, 2);
assert.ok(readMembers('Email\nx@karunya.edu.in').errors[0].includes('Name'));

assert.deepEqual(parseLinks('github.com/asha\nhttps://drive.google.com/drive/folders/x').links, ['https://github.com/asha', 'https://drive.google.com/drive/folders/x']);
assert.ok(parseLinks('').error);
assert.ok(parseLinks('javascript:alert(1)').error);
assert.ok(parseLinks('not a link').error);
assert.equal(parseLinks('a.com b.com c.com d.com e.com f.com g.com').links.length, 7); // no count limit
assert.equal(marksheetKind(new Uint8Array([0xff, 0xd8, 0xff, 0xe0])), 'jpg');
assert.equal(marksheetKind(new TextEncoder().encode('PK\x03\x04')), null);

assert.equal(field('Name of the Ward: Asha\tIAESTE Offer Number: DE-2026-14', 'IAESTE Offer Number'), 'DE-2026-14');
assert.equal(field('Register Number: URK21\tDuration: 8 weeks', 'Duration'), '8 weeks');
assert.equal(field('Country to be visited:\t', 'Country to be visited'), '');

assert.deepEqual(parseWeeks('8 weeks'), [8]);
assert.deepEqual(parseWeeks('3 months'), [13]);
assert.deepEqual(parseWeeks('8-10 weeks'), [8, 10]);
assert.equal(parseWeeks('two months'), null);

assert.equal(readMark('\tSt. Mary School\t2019\t95%'), 'percent');
assert.equal(readMark('\tKarunya\t2027\t8.4'), 'cgpa');
assert.equal(readMark('\tKarunya\t2027\t87.5'), 'percent');
assert.equal(readMark('\tKarunya\t2027\t180'), 'invalid');
assert.equal(readMark('\tKarunya\t2027\t(Kindly stick to one format)'), null);

assert.deepEqual(regionalLanguages('English, Tamil, malayalam'), ['Tamil', 'Malayalam']);
assert.deepEqual(regionalLanguages('English, German (Refrain from regional languages like Tamil)'), []);

const offer = { offer_number: 'DE-2026-14', country: 'Germany', min_weeks: 8, max_weeks: 12 };
const load = (f: string) => readDoc(new Uint8Array(readFileSync(new URL(`../../public/downloads/${f}`, import.meta.url))));

const blankFactsheet = await load('IAESTE-Factsheet.docx');
assert.ok(blankFactsheet);
const fsErrors = checkFactsheet(blankFactsheet, offer);
assert.ok(fsErrors.some((e) => e.includes('offer number')));
assert.ok(fsErrors.some((e) => e.includes('Class X marks')));

const blankPul = await load('Parent-Undertaking-Letter.docx');
assert.ok(blankPul);
const pulErrors = checkPul(blankPul, offer);
assert.ok(pulErrors.some((e) => e.includes('Offer Number')));
assert.ok(pulErrors.some((e) => e.includes('signatures')));

assert.equal(await readDoc(new TextEncoder().encode('not a document')), null);
console.log('verify: all checks passed');
