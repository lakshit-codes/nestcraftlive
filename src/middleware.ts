import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const pathname = url.pathname;

  // Protocol 1: Canonical Redirect Rule targeting explicit default locales (e.g., '/en', '/en/about', '/en/shop')
  const defaultLocalePattern = /^\/en(\/|$)/;
  if (defaultLocalePattern.test(pathname)) {
    // Strip the primary token to map directly to clean canonical slug
    const cleanPath = pathname.replace(defaultLocalePattern, "/");
    const redirectUrl = new URL(cleanPath + url.search, url.origin);
    
    // Perform 301 Canonical permanent redirect to preserve indexing integrity
    return NextResponse.redirect(redirectUrl, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
