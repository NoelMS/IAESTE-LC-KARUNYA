import type { APIRoute } from 'astro';
import { db, files, type GalleryPhoto } from '../../../../lib/db';

/** PR preview of any gallery photo (draft or published). Gated by /portal/pr middleware. */
export const prerender = false;
export const GET: APIRoute = async ({ params }) => {
  const id = params.id ?? '';
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new Response('Not found', { status: 404 });
  const row = await db().prepare(`SELECT * FROM gallery_photos WHERE id = ?`).bind(id).first<GalleryPhoto>();
  const file = row ? await files().getWithMetadata<{ type: string }>(row.file_key, 'stream') : null;
  if (!row || !file?.value) return new Response('Not found', { status: 404 });
  return new Response(file.value, {
    headers: {
      'Content-Type': row.mime || file.metadata?.type || 'image/jpeg',
      'Cache-Control': 'private, no-store',
    },
  });
};
