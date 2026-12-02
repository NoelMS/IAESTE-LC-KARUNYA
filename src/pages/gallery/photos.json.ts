import type { APIRoute } from 'astro';
import { categories } from '../../data/gallery';
import { db, type GalleryPhoto } from '../../lib/db';

/** Published CMS gallery photos merged into the prerendered /gallery page at runtime. */
export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    const { results } = await db()
      .prepare(`SELECT id, category, title, alt, place, year FROM gallery_photos WHERE published = 1 ORDER BY created_at DESC`)
      .all<Pick<GalleryPhoto, 'id' | 'category' | 'title' | 'alt' | 'place' | 'year'>>();
    const items = results.filter((g) => categories.includes(g.category as (typeof categories)[number]));
    return new Response(JSON.stringify(items), {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=60',
      },
    });
  } catch (e) {
    console.error('gallery cms photos.json load', e);
    return new Response('[]', {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  }
};
