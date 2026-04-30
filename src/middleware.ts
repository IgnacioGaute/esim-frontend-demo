import jwt from 'jsonwebtoken';
import { withAuth } from 'next-auth/middleware';
import createMiddleware from 'next-intl/middleware';
import { defineRouting } from 'next-intl/routing';
import { NextRequest, NextResponse } from 'next/server';

const locales = ['en', 'es', 'br'] as const;
const defaultLocale = 'es' as const;

const routing = defineRouting({
  locales,
  defaultLocale,
  localeDetection: true,
});

const intlMiddleware = createMiddleware(routing);

const PROTECTED_PATHS = ['/dashboard', '/esim-user', '/esim-user-details', '/user'] as const;

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const protectedRegex = new RegExp(
  `^(?:/(?:${locales.join('|')}))?(?:${PROTECTED_PATHS.map(escapeRegExp).join('|')})(?:/|$)`,
  'i'
);

const authMiddleware = withAuth(req => intlMiddleware(req), {
  callbacks: {
    authorized: ({ token }) => {
      if (!token?.access_token) return false;
      const jwtToken: any = token.access_token;
      const decoded: any = jwt.decode(jwtToken);
      const now = Math.floor(Date.now() / 1000);
      if (decoded?.exp < now) return false;
      return true;
    },
  },
  secret: process.env.NEXT_PUBLIC_JWT_SECRET,
});

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/reseller') ||
    /\.[^/]+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  const hasLocale = locales.some(l => pathname === `/${l}` || pathname.startsWith(`/${l}/`));

  if (!hasLocale) {
    const url = req.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname}`;
    return NextResponse.redirect(url);
  }

  if (protectedRegex.test(pathname)) {
    return (authMiddleware as any)(req);
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: ['/:path*'],
};
