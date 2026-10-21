import type { APIRoute } from 'astro';
import { db, files, type Offer } from '../../../lib/db';

export const prerender = false;
export const GET: APIRoute = async ({ params }) => {
  const offer = await db().prepare('SELECT offer_number, pdf_key FROM offers WHERE id = ?').bind(params.id ?? '').first<Pick<Offer, 'offer_number' | 'pdf_key'>>();
  const body = offer?.pdf_key ? await files().get(offer.pdf_key, 'stream') : null;
  if (!offer || !body) return new Response('Not found', { status: 404 });
  return new Response(body, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `inline; filename="IAESTE-${offer.offer_number.replace(/[^\w-]/g, '')}.pdf"`,
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
