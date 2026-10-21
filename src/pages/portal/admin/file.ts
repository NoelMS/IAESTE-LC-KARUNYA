import type { APIRoute } from 'astro';
import { db, files, type Application } from '../../../lib/db';

// Middleware has already checked the visitor is signed in to Admin (or super) before this runs.
export const prerender = false;
export const GET: APIRoute = async ({ url }) => {
  const names = { factsheet: 'Factsheet', pul: 'PUL', marksheet: 'Marksheet' } as const;
  const doc = url.searchParams.get('doc') as keyof typeof names;
  if (!(doc in names)) return new Response('Not found', { status: 404 });
  const app = await db().prepare('SELECT register_number, factsheet_key, pul_key, marksheet_key FROM applications WHERE id = ?')
    .bind(url.searchParams.get('id') ?? '')
    .first<Pick<Application, 'register_number' | 'factsheet_key' | 'pul_key' | 'marksheet_key'>>();
  const key = app?.[`${doc}_key`];
  const file = key ? await files().getWithMetadata<{ type: string }>(key, 'stream') : null;
  if (!app || !key || !file?.value) return new Response('Not found', { status: 404 });
  return new Response(file.value, {
    headers: {
      'Content-Type': file.metadata?.type ?? 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${app.register_number}-${names[doc]}.${key.split('.').pop()}"`,
    },
  });
};
