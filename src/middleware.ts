import { defineMiddleware } from 'astro:middleware';
import { canAccess, emailFromSession, portfolios, sessionCookie, type Member, type Portfolio } from './lib/auth';
import { db } from './lib/db';

function isSameSitePost(request: Request, url: URL): boolean {
  if (request.method === 'GET' || request.method === 'HEAD' || request.method === 'OPTIONS') return true;
  const expectedHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim() || request.headers.get('host') || url.host;
  const origin = request.headers.get('origin');
  if (origin && origin !== 'null') {
    try {
      return new URL(origin).host === expectedHost;
    } catch {
      return false;
    }
  }
  const referer = request.headers.get('referer');
  if (referer) {
    try {
      return new URL(referer).host === expectedHost;
    } catch {
      return false;
    }
  }
  return origin !== 'null';
}

export const onRequest = defineMiddleware(async (ctx, next) => {
  const path = ctx.url.pathname.replace(/\/$/, '') || '/';
  if (!path.startsWith('/portal')) return next();

  if (!isSameSitePost(ctx.request, ctx.url)) {
    return new Response('Forbidden', { status: 403 });
  }

  // Looked up on every request, so removing a member or changing a role takes effect immediately.
  const email = emailFromSession(ctx.cookies.get(sessionCookie)?.value);
  const member = email ? await db().prepare('SELECT * FROM members WHERE email = ?').bind(email).first<Member>() : null;
  ctx.locals.member = member;

  const open =
    path === '/portal/login' ||
    path === '/portal/logout' ||
    path === '/portal/join' ||
    path.startsWith('/portal/auth/');
  const portfolio = path.split('/')[2] as Portfolio | undefined;

  let res: Response;
  if (open) res = await next();
  else if (!email) res = ctx.redirect(`/portal/login?next=${encodeURIComponent(path + ctx.url.search)}`);
  else if (!member) res = ctx.redirect('/portal/join');
  // Wrong portfolio: plain 404, as for a page that doesn't exist, so nothing is revealed.
  else if (portfolio && portfolios.includes(portfolio) && !canAccess(member.role, portfolio)) res = new Response('Not found', { status: 404 });
  else res = await next();

  res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  res.headers.set('Cache-Control', 'private, no-store');
  return res;
});
