import { timingSafeEqual } from 'node:crypto';
import { next } from '@vercel/functions';

export const config = { runtime: 'nodejs' };

export const privateHeaders = { 'Cache-Control': 'private, no-store' };

/**
 * @param {string | null | undefined} authorization
 * @param {string | undefined} password
 */
export function checkSiteAccess(authorization, password) {
  if (!password?.trim()) {
    return { status: 503, headers: privateHeaders, body: 'Site password is not configured.' };
  }

  const token = /^Basic +(\S+)$/i.exec(authorization ?? '')?.[1];
  if (token) {
    const supplied = Buffer.from(token);
    const expected = Buffer.from(Buffer.from(`viewer:${password}`).toString('base64'));
    if (supplied.length === expected.length && timingSafeEqual(supplied, expected)) return null;
  }

  return {
    status: 401,
    headers: {
      ...privateHeaders,
      'WWW-Authenticate': 'Basic realm="Mahaut Dossier (username: viewer)", charset="UTF-8"',
    },
    body: 'Sign in as viewer to access the dossier.',
  };
}

/** @param {Request} request */
export default function middleware(request) {
  const denial = checkSiteAccess(request.headers.get('authorization'), process.env.SITE_PASSWORD);
  return denial ? new Response(denial.body, denial) : next({ headers: privateHeaders });
}
