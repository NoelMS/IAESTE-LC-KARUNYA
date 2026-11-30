// Runs in the student's browser before upload (Cloudflare's free plan has too little CPU for PDF parsing).
import { strFromU8, unzipSync } from 'fflate';
import { extractTextItems } from 'unpdf';
import type { Offer } from './db';
import { docKind } from './files.ts'; // explicit extension so `node src/lib/verify.check.ts` can run it

type Block = { table: true } | { table: false; text: string };
export type Doc = {
  kind: 'docx' | 'pdf';
  pages: number;
  lines: string[]; // reading order; table cells and wide gaps become tabs
  text: string;
  images: number;
  blocks: Block[] | null; // docx body in order, for the layout check
};

// ---------- reading ----------

const decode = (s: string) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');

const runText = (xml: string) =>
  decode(
    (xml.match(/<w:t(?:\s[^>]*)?>[^<]*<\/w:t>|<w:tab\/>|<w:br\b[^>]*\/>|<w:cr\/>/g) ?? [])
      .map((t) => (t.startsWith('<w:tab') ? '\t' : t.startsWith('<w:br') || t.startsWith('<w:cr') ? '\n' : t.replace(/<[^>]+>/g, '')))
      .join(''),
  );

function readDocx(bytes: Uint8Array): Doc | null {
  let files: Record<string, Uint8Array>;
  try {
    files = unzipSync(bytes, { filter: (f) => f.name === 'word/document.xml' || f.name === 'docProps/app.xml' });
  } catch {
    return null;
  }
  if (!files['word/document.xml']) return null;
  const xml = strFromU8(files['word/document.xml']);
  const body = xml.slice(xml.indexOf('<w:body'));

  const blocks: Block[] = [];
  const lines: string[] = [];
  // ponytail: regex walk, no XML parser; nested tables flatten into their parent table.
  for (const [m] of body.matchAll(/<w:tbl\b[^>]*>[\s\S]*?<\/w:tbl>|<w:p\b[^>]*\/>|<w:p\b[^>]*>[\s\S]*?<\/w:p>/g)) {
    if (m.startsWith('<w:tbl')) {
      blocks.push({ table: true });
      for (const [row] of m.matchAll(/<w:tr\b[\s\S]*?<\/w:tr>/g)) {
        const cells = [...row.matchAll(/<w:tc\b[\s\S]*?<\/w:tc>/g)].map(([c]) => runText(c).replace(/\s+/g, ' ').trim());
        lines.push(cells.join('\t'));
      }
    } else {
      const text = runText(m);
      blocks.push({ table: false, text });
      lines.push(...text.split('\n'));
    }
  }

  // Word and LibreOffice record the page count on save; otherwise fall back to page breaks.
  const app = files['docProps/app.xml'] ? strFromU8(files['docProps/app.xml']) : '';
  const recorded = Number(app.match(/<Pages>(\d+)<\/Pages>/)?.[1]);
  const pages = recorded || 1 + (xml.match(/<w:lastRenderedPageBreak\/>|<w:br\b[^>]*w:type="page"/g) ?? []).length;

  const images = (xml.replace(/<mc:Fallback>[\s\S]*?<\/mc:Fallback>/g, '').match(/<w:(?:drawing|pict)[\s>]/g) ?? []).length;
  return { kind: 'docx', pages, lines, text: lines.join('\n'), images, blocks };
}

async function readPdf(bytes: Uint8Array): Promise<Doc | null> {
  try {
    const { totalPages, items } = await extractTextItems(bytes.slice());
    const lines: string[] = [];
    for (const page of items) {
      const sorted = page.filter((i) => i.str.trim()).sort((a, b) => b.y - a.y || a.x - b.x);
      let row: typeof sorted = [];
      const flush = () => {
        row.sort((a, b) => a.x - b.x);
        lines.push(
          row.reduce((s, it, i) => {
            const prev = row[i - 1];
            const gap = prev ? it.x - (prev.x + prev.width) : 0;
            return s + (i === 0 ? '' : gap > Math.max(it.fontSize, 8) * 1.5 ? '\t' : ' ') + it.str.trim();
          }, ''),
        );
        row = [];
      };
      for (const it of sorted) {
        if (row.length && Math.abs(row[0].y - it.y) > 3) flush();
        row.push(it);
      }
      if (row.length) flush();
    }
    const raw = new TextDecoder('latin1').decode(bytes);
    const images = (raw.match(/\/Subtype\s*\/Image\b/g) ?? []).length;
    return { kind: 'pdf', pages: totalPages, lines, text: lines.join('\n'), images, blocks: null };
  } catch {
    return null;
  }
}

/** Reads a Word (.docx) or PDF file. Returns null for anything else or a damaged file. */
export async function readDoc(bytes: Uint8Array): Promise<Doc | null> {
  const kind = docKind(bytes);
  return kind === 'docx' ? readDocx(bytes) : kind === 'pdf' ? readPdf(bytes) : null;
}

// ---------- helpers ----------

const normId = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '');
const normCountry = (s: string) => s.toLowerCase().replace(/[^a-z]/g, '');
const normLine = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase();

/** Value written after "Label:" up to the next tab or line end. */
export function field(text: string, label: string) {
  const m = text.match(new RegExp(`${label}\\s*:[ \\u00a0]*([^\\t\\n]*)`, 'i'));
  return m ? m[1].replace(/[_.\s]+$/, '').trim() : '';
}

/** Duration in weeks: "8 weeks", "2 months", "60 days", "8-10 weeks". Every number must fit. */
export function parseWeeks(s: string): number[] | null {
  const nums = (s.match(/\d+(?:\.\d+)?/g) ?? []).map(Number);
  if (!nums.length) return null;
  const per = /month/i.test(s) ? 52 / 12 : /day/i.test(s) ? 1 / 7 : 1;
  return nums.map((n) => n * per);
}

type Mark = 'cgpa' | 'percent' | 'invalid';
/** Last non-year number in a row: ≤10 is CGPA, otherwise (or with %) a percentage. */
export function readMark(row: string): Mark | null {
  const tokens = (row.replace(/\([^)]*\)/g, '').match(/\d+(?:\.\d+)?\s*%?/g) ?? [])
    .map((t) => t.trim())
    .filter((t) => !/^(19|20)\d\d$/.test(t));
  const last = tokens.at(-1);
  if (!last) return null;
  const n = parseFloat(last);
  if (last.endsWith('%') || n > 10) return n <= 100 ? 'percent' : 'invalid';
  return 'cgpa';
}

const regional =
  /\b(malayalam|tamil|telugu|kannada|hindi|marathi|bengali|bangla|gujarati|punjabi|odia|oriya|urdu|konkani|assamese|tulu|sanskrit|kashmiri|sindhi|manipuri|meitei|maithili|santali|dogri|bodo)\b/gi;

export function regionalLanguages(value: string) {
  return [...new Set((value.replace(/\([^)]*\)/g, '').match(regional) ?? []).map((l) => l[0].toUpperCase() + l.slice(1).toLowerCase()))];
}

// ---------- Factsheet ----------

const factsheetTemplate = new Set(
  [
    'Section 1: Academics', 'Section 2: Offer Related Skills', 'Section 3: Work Experience', 'Paper Presentations',
    'Projects and Trainings', '(Please briefly describe your previous technical experience in the form of projects or training)',
    'Internships', '(Please briefly describe your previous internships and work experience)',
    'Section 4: Co-Scholastic Activities', 'Co-Curricular Achievements:', '(Please mention your awards or scholarships if any)',
    'Extra-Curricular Achievements:', '(Please mention your sports/music/club activities etc. after Class X)',
  ].map(normLine),
);
// Headings whose answers are written as free text below them rather than in a table.
const freeText = new Set(['paper presentations', 'co-curricular achievements:', 'extra-curricular achievements:']);

export function checkFactsheet(doc: Doc, offer: Pick<Offer, 'offer_number'>): string[] {
  if (!/Section 1:\s*Academics/i.test(doc.text) || !/Languages Known/i.test(doc.text))
    return ["This file doesn't look like the IAESTE Factsheet. Download the template on this page and fill it in."];
  const errors: string[] = [];

  if (doc.pages > 3) errors.push(`The Factsheet is ${doc.pages} pages long. The limit is 3 pages.`);

  const no = field(doc.text, 'OFFER NUMBER');
  if (!no) errors.push('Fill in the offer number at the top of the Factsheet.');
  else if (normId(no) !== normId(offer.offer_number))
    errors.push(`The Factsheet offer number (${no}) doesn't match this offer (${offer.offer_number}).`);

  // Marks: one format throughout. PDF rows can wrap, so a missing mark is only reported for Word files.
  const levels: [RegExp, string, boolean][] = [
    [/^Class X(?!I)/i, 'Class X', true],
    [/^Class XII/i, 'Class XII/Diploma', true],
    [/^Graduation/i, 'Graduation', true],
    [/^Post-Graduation/i, 'Post-Graduation', false],
  ];
  const kinds = new Set<Mark>();
  for (const [re, label, required] of levels) {
    const row = doc.lines.find((l) => re.test(l.trim()));
    const mark = row ? readMark(row.trim().replace(re, '')) : null;
    if (mark === 'invalid') errors.push(`${label} marks must be a CGPA (out of 10) or a percentage (out of 100).`);
    else if (mark) kinds.add(mark);
    else if (required && doc.kind === 'docx') errors.push(`Add your ${label} marks as a CGPA or a percentage.`);
  }
  if (kinds.has('cgpa') && kinds.has('percent'))
    errors.push('Use one format for all marks: either CGPA or percentage, not a mix of both.');

  const i = doc.lines.findIndex((l) => /^Languages Known/i.test(l.trim()));
  if (i >= 0) {
    let value = doc.lines[i].trim().replace(/^Languages Known/i, '');
    if (doc.kind === 'pdf' && doc.lines[i + 1] && !/^Other\b/i.test(doc.lines[i + 1].trim())) value += ' ' + doc.lines[i + 1];
    const found = regionalLanguages(value);
    if (found.length)
      errors.push(`Remove regional languages from Languages Known (${found.join(', ')}). List only international languages such as English, French or German.`);
    else if (!/[a-z]/i.test(value.replace(/\([^)]*\)/g, ''))) errors.push('Fill in Languages Known (for example English, German).');
  }

  if (doc.blocks) {
    let free = false;
    const stray: string[] = [];
    for (const b of doc.blocks) {
      if (b.table) { free = false; continue; }
      const t = normLine(b.text);
      if (!t || t.startsWith('offer number')) continue;
      if (factsheetTemplate.has(t)) {
        if (!t.startsWith('(')) free = freeText.has(t); // "(Please mention…)" hints don't change the section
        continue;
      }
      if (!free) stray.push(b.text.trim());
    }
    if (stray.length) {
      const first = stray[0].length > 60 ? `${stray[0].slice(0, 60)}…` : stray[0];
      errors.push(
        `Some text is outside the tables ("${first}"${stray.length > 1 ? ` and ${stray.length - 1} more` : ''}). Keep your answers inside the table cells; only Paper Presentations and the Achievements sections take free text.`,
      );
    }
  }
  return errors;
}

// ---------- Parent Undertaking Letter ----------

const templateImages = 2; // logos already in the PUL template (unused while signature image check is off)
void templateImages;

export function checkPul(doc: Doc, offer: Pick<Offer, 'offer_number' | 'country' | 'min_weeks' | 'max_weeks'>): string[] {
  if (doc.text.replace(/\s/g, '').length < 200)
    return ["We couldn't read the text in the PUL. Fill in the details on the computer (Word or a typed PDF). A photo or scan of a handwritten form can't be checked."];
  if (!/Undertaking/i.test(doc.text))
    return ["This file doesn't look like the Parent Undertaking Letter. Download the template on this page and fill it in."];
  const errors: string[] = [];

  const no = field(doc.text, 'IAESTE Offer Number');
  if (!no) errors.push('Fill in the IAESTE Offer Number in the PUL.');
  else if (normId(no) !== normId(offer.offer_number))
    errors.push(`The PUL offer number (${no}) doesn't match this offer (${offer.offer_number}).`);

  const country = field(doc.text, 'Country to be visited');
  if (!country) errors.push('Fill in the Country to be visited in the PUL.');
  else if (normCountry(country) !== normCountry(offer.country))
    errors.push(`The PUL says the country is "${country}", but this offer is in ${offer.country}.`);

  const duration = field(doc.text, 'Duration');
  const weeks = duration ? parseWeeks(duration) : null;
  const range = offer.min_weeks === offer.max_weeks ? `${offer.min_weeks} weeks` : `${offer.min_weeks}–${offer.max_weeks} weeks`;
  if (!duration) errors.push('Fill in the Duration in the PUL.');
  else if (!weeks) errors.push(`Write the PUL duration in weeks or months, for example "${offer.min_weeks} weeks".`);
  else if (weeks.some((w) => w < offer.min_weeks - 0.25 || w > offer.max_weeks + 0.25))
    errors.push(`The PUL duration (${duration}) is outside this offer's range of ${range}.`);

  // shortcut: parent/mentor signature image count check off for now — re-enable when committee wants auto-reject without signatures.
  // Was: if (doc.images < templateImages + 2) errors.push("Add both the parent's and the mentor's signatures…");
  return errors;
}
