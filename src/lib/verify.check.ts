// Self-check for the document rules. Run: node src/lib/verify.check.ts
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkFactsheet, checkPul, field, parseWeeks, readDoc, readMark, regionalLanguages } from './verify.ts';
import { marksheetKind, parseLinks } from './files.ts';

assert.deepEqual(parseLinks('github.com/asha\nhttps://drive.google.com/drive/folders/x').links, ['https://github.com/asha', 'https://drive.google.com/drive/folders/x']);
assert.ok(parseLinks('').error);
assert.ok(parseLinks('javascript:alert(1)').error);
assert.ok(parseLinks('not a link').error);
assert.ok(parseLinks('a.com b.com c.com d.com e.com f.com').error);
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
