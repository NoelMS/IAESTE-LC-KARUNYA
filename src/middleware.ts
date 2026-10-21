import { defineMiddleware } from 'astro:middleware';
import { canAccess, cookieName, portfolios, roleFromToken, type Portfolio } from './lib/auth';

export const onRequest = defineMiddleware(async (ctx, next) => {
  const path = ctx.url.pathname.replace(/\/$/, '');
  if (!path.startsWith('/portal')) return next();

  const role = roleFromToken(ctx.cookies.get(cookieName)?.value);
  ctx.locals.role = role;
  const open = path === '/portal/login' || path === '/portal/logout';
  const portfolio = path.split('/')[2] as Portfolio | undefined;

  let res: Response;
  if (open) res = await next();
  else if (!role) res = ctx.redirect('/portal/login');
  // Wrong portfolio: plain 404, as for a page that doesn't exist, so nothing is revealed.
  else if (portfolio && portfolios.includes(portfolio) && !canAccess(role, portfolio)) res = new Response('Not found', { status: 404 });
  else res = await next();

  res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  res.headers.set('Cache-Control', 'private, no-store');
  return res;
});
