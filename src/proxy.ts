import { NextResponse, type NextRequest } from "next/server";

/**
 * English is served unprefixed; Arabic lives under /ar.
 * /x is rewritten to /en/x internally, and a typed /en/x is sent back to /x.
 * Redirects stay 307 so no browser pins a locale permanently.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 307);
  }

  if (pathname === "/ar" || pathname.startsWith("/ar/")) return;

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next|images|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)"],
};
