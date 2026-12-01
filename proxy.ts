// proxy.ts
import { auth } from '@/auth';
import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';

// Sign-in rules for account, cart and archived routes.
const memberRoutes = auth((req) => {
  const { pathname } = req.nextUrl;
  const isCustomer = !!req.auth && req.auth?.user?.role === 'user';

  const isArchivedRoute = ['/feed', '/artists', '/dashboard'].some(
    (base) => pathname === base || pathname.startsWith(`${base}/`)
  );

  if (isArchivedRoute) {
    return NextResponse.redirect(new URL('/', req.nextUrl));
  }

  if (pathname === '/account/register') {
    return NextResponse.redirect(new URL('/account/login?mode=register', req.nextUrl));
  }

  const isLoginPage = pathname === '/account/login';
  const isAccountRoute = pathname.startsWith('/account');
  const isCartRoute = pathname.startsWith('/cart');

  if (isAccountRoute && !isLoginPage && !isCustomer) {
    return NextResponse.redirect(new URL('/account/login', req.nextUrl));
  }

  if (isCartRoute && !isCustomer) {
    return NextResponse.redirect(new URL('/account/login', req.nextUrl));
  }

  if (isLoginPage && isCustomer) {
    return NextResponse.redirect(new URL('/account', req.nextUrl));
  }

  return NextResponse.next();
});

const MEMBER_ROUTE = /^\/(account|cart|feed|artists|dashboard)(\/|$)/;

export default async function proxy(req: NextRequest, event: NextFetchEvent) {
  if (!MEMBER_ROUTE.test(req.nextUrl.pathname)) return NextResponse.next();
  return (memberRoutes as unknown as (r: NextRequest, e: NextFetchEvent) => Promise<Response>)(req, event);
}

export const config = {
  // Everything except build assets and public files with an extension (images, fonts, icons).
  matcher: ['/((?!_next/static|_next/image|.*\\.[a-zA-Z0-9]+$).*)'],
};