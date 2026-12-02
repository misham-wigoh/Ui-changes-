// /middleware.ts
import {NextRequest, NextResponse} from 'next/server';
import createMiddleware from 'next-intl/middleware';
import {clerkMiddleware} from '@clerk/nextjs/server';
import {routing} from './i18n/routing'; // ← your path is ./i18n/routing

// Map hosts -> locales for local & prod
const HOST_LOCALE: Record<string, string> = {
  'lvh.me': 'en',
  'ta.lvh.me': 'ta',
  'hi.lvh.me': 'hi',
  'te.lvh.me': 'te',
  'de.lvh.me': 'de',

  'aimarketingtechnology.com': 'en',
  'ta.aimarketingtechnology.com': 'ta',
  'hi.aimarketingtechnology.com': 'hi',
  'te.aimarketingtechnology.com': 'te',
  'de.aimarketingtechnology.com': 'de'
};

// Build next-intl middleware (disable auto locale detection so it
// doesn't recreate a cookie from Accept-Language)
const i18n = createMiddleware(routing, {localeDetection: false});

// Existing host -> locale rewrite behavior, unchanged.
function handleI18n(req: NextRequest) {
  const host = (req.headers.get('host') || '').split(':')[0];
  const forced = HOST_LOCALE[host];

  // Clone URL to mutate path when needed
  const url = req.nextUrl.clone();

  // 1) If host maps to a locale, ensure the URL path starts with /<locale>
  if (forced) {
    const path = url.pathname;
    const hasLocalePrefix =
      path === `/${forced}` || path.startsWith(`/${forced}/`);
    if (!hasLocalePrefix) {
      url.pathname = `/${forced}${path === '/' ? '' : path}`;
      const res = NextResponse.rewrite(url);
      res.cookies.set('NEXT_LOCALE', forced, {path: '/', sameSite: 'lax'});
      return res;
    }
    const existing = req.cookies.get('NEXT_LOCALE')?.value;
    if (existing !== forced) {
      const res = NextResponse.next();
      res.cookies.set('NEXT_LOCALE', forced, {path: '/', sameSite: 'lax'});
      return res;
    }
  }

  return i18n(req);
}

// Wrap in clerkMiddleware so the primary app can host the Clerk sign-in/up
// flow (<SignIn/> / <SignUp/>) and the satellite redirect handshake works.
// No routes are protected here — clerkMiddleware only establishes auth context;
// the i18n response is returned unchanged.
//
// Local dev only: with NEXT_PUBLIC_DISABLE_CLERK=true (no Clerk keys) clerkMiddleware never reaches
// the i18n handler, so "/" is not rewritten to "/<locale>" and 404s. Skip Clerk in that case.
// /sign-in and /sign-up do not work while it is disabled.
const clerkDisabled = process.env.NEXT_PUBLIC_DISABLE_CLERK === 'true';

export default clerkDisabled
  ? (req: NextRequest) => handleI18n(req)
  : clerkMiddleware((_auth, req) => handleI18n(req));

export const config = {
  // `web-design-company` is excluded so the static PPC landing page is served
  // as-is, without locale rewriting. Dotted paths are already excluded.
  matcher: '/((?!api|trpc|_next|_vercel|ppc/|web-design-company|lp/|.*\\..*).*)'
};
