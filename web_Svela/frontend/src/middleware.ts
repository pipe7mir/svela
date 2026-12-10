import { NextResponse } from 'next/server';

import type { NextRequest } from 'next/server';

const ADMIN_SESSION_COOKIE = 'sv_admin_session';

export function middleware(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;
  if (pathname === '/admin/login') {
    return NextResponse.next();
  }
  const hasSession = request.cookies.get(ADMIN_SESSION_COOKIE)?.value === '1';
  if (!hasSession) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
