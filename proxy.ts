import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
export default createMiddleware(routing);

export const config = {
  matcher: [
    "/((?!api|_next|_vercel|.*\\..*).*)",
    "/circuits/:path*",
    "/circuit/:path*",
  ],
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname === "/circuits/circuits-guidés" ||
    pathname === "/circuits/ciruits-guidés" ||
    pathname === "/circuit/circuits-guidés"
  ) {
    return NextResponse.redirect(
      new URL("/circuits/circuits-guides", request.url),
      308,
    );
  }

  return NextResponse.next();
}
