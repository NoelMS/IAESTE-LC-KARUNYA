import type { APIRoute } from 'astro';
import { db, files } from '../../../lib/db';

export const prerender = false;

/** Any visa PDF for CMA / admin / super (middleware gates /portal/cma). */
export const GET: APIRoute = async ({ url }) => {
  const id = url.searchParams.get('id') ?? '';
  const row = await db()
    .prepare('SELECT country, pdf_key FROM visa_guides WHERE id = ?')
    .bind(id)
    .first<{ country: string; pdf_key: string | null }>();
  const file = row?.pdf_key ? await files().getWithMetadata<{ type: string }>(row.pdf_key, 'stream') : null;
  if (!row?.pdf_key || !file?.value) return new Response('Not found', { status: 404 });
  const safe = row.country.replace(/[^\w.-]+/g, '-').slice(0, 40) || 'visa';
  return new Response(file.value, {
    headers: {
      'Content-Type': file.metadata?.type ?? 'application/pdf',
      'Content-Disposition': `attachment; filename="IAESTE-visa-${safe}.pdf"`,
    },
  });
};
