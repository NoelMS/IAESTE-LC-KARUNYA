import type { APIRoute } from 'astro';
import { cookieName } from '../../lib/auth';

export const prerender = false;
export const GET: APIRoute = ({ cookies, redirect }) => {
  cookies.delete(cookieName, { path: '/' });
  return redirect('/portal/login');
};
