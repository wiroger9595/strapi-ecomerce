import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('ms_token')?.value;

  const isLoginPage = pathname === '/merchant/login';
  const isMerchantRoute = pathname.startsWith('/merchant');

  if (isMerchantRoute && !isLoginPage && !token) {
    return NextResponse.redirect(new URL('/merchant/login', request.url));
  }

  if (isLoginPage && token) {
    return NextResponse.redirect(new URL('/merchant/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/merchant/:path*'],
};
