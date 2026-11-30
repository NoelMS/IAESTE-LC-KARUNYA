// Shared by the server and the browser checks; keep it free of server-only imports.
export const maxUpload = 2 * 1024 * 1024; // keeps KV's free 1 GB for hundreds of applications
export const mime = {
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  pdf: 'application/pdf',
  jpg: 'image/jpeg',
  png: 'image/png',
} as const;
export type Kind = keyof typeof mime;

/** File type from its first bytes, so a renamed file can't pass as a document. */
export function fileKind(bytes: Uint8Array): Kind | null {
  const b = bytes.slice(0, 4);
  const head = String.fromCharCode(...b);
  if (head === 'PK\x03\x04') return 'docx';
  if (head === '%PDF') return 'pdf';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (head === '\x89PNG') return 'png';
  return null;
}

/** Factsheet and PUL: Word or PDF only. */
export const docKind = (bytes: Uint8Array) => {
  const k = fileKind(bytes);
  return k === 'docx' || k === 'pdf' ? k : null;
};

/** Marksheet: PDF, or a photo/scan as JPG or PNG. */
export const marksheetKind = (bytes: Uint8Array) => {
  const k = fileKind(bytes);
  return k === 'pdf' || k === 'jpg' || k === 'png' ? k : null;
};

/** Public gallery uploads: JPG or PNG only. */
export const galleryImageKind = (bytes: Uint8Array) => {
  const k = fileKind(bytes);
  return k === 'jpg' || k === 'png' ? k : null;
};

export const maxGalleryUpload = 3 * 1024 * 1024;

export const maxLinksText = 10_000; // characters; roughly 100+ links, only there to stop abuse

/** Proof-of-work links: one or more http(s) URLs, separated by new lines, spaces or commas. */
export function parseLinks(text: string): { links: string[]; error?: string } {
  const parts = text.split(/[\s,]+/).filter(Boolean);
  if (!parts.length) return { links: [], error: 'Add at least one link to your work, such as your GitHub profile or a certificates folder.' };
  const links: string[] = [];
  for (const p of parts) {
    let url: URL;
    try {
      url = new URL(/^https?:\/\//i.test(p) ? p : `https://${p}`);
    } catch {
      return { links: [], error: `"${p.slice(0, 60)}" isn't a valid link.` };
    }
    if (!/^https?:$/.test(url.protocol) || !url.hostname.includes('.') || p.length > 300)
      return { links: [], error: `"${p.slice(0, 60)}" isn't a valid link.` };
    links.push(url.href);
  }
  return { links };
}
