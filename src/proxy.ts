import { type NextRequest, NextResponse } from "next/server";

/**
 * Publication pages are static, so they cannot read the query string or cookies. A request
 * that needs either (`?view=text`, `?sidebar=false`, or a visitor holding an unlock cookie)
 * is rewritten to the per-request twin; everything else falls through to the static page.
 * Keying on the cookie's presence means this file needs no list of locked publications.
 */
const PREFIX = "/works/publications/";
const UNLOCK_COOKIE = "pub_access_";

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const rest = pathname.slice(PREFIX.length).split("/").filter(Boolean);
  const id = rest[0];
  if (!id) return NextResponse.next();

  const needsRequestData =
    searchParams.has("view") ||
    searchParams.has("sidebar") ||
    request.cookies.has(`${UNLOCK_COOKIE}${id}`);
  if (!needsRequestData) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/publication-live/${rest.join("/")}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: "/works/publications/:id/:path*",
};
