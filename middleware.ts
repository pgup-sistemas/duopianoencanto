import { NextRequest, NextResponse } from 'next/server';

const PUBLIC_ADMIN = ['/admin/login'];
const ADMIN_PREFIX = '/admin';
const COOKIE = 'admin_session';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (!pathname.startsWith(ADMIN_PREFIX)) return NextResponse.next();
  if (PUBLIC_ADMIN.some((p) => pathname.startsWith(p))) return NextResponse.next();

  const token = req.cookies.get(COOKIE)?.value;
  if (!token) {
    const login = req.nextUrl.clone();
    login.pathname = '/admin/login';
    login.searchParams.set('from', pathname);
    return NextResponse.redirect(login);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
