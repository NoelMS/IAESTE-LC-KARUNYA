import type { APIRoute } from 'astro';
import { googleConfigured, oauthCookie, safeNext, startGoogle } from '../../../lib/auth';

export const prerender = false;
export const GET: APIRoute = ({ url, cookies, redirect }) => {
  if (!googleConfigured()) return redirect('/portal/login?error=failed');
  const { url: google, cookie } = startGoogle(url.origin, safeNext(url.searchParams.get('next')) ?? '');
  cookies.set(oauthCookie, cookie, { httpOnly: true, secure: url.protocol === 'https:', sameSite: 'lax', path: '/portal/auth', maxAge: 600 });
  return redirect(google);
};
