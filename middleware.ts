import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname === "/circuits/circuits-guidés" ||
    pathname === "/circuits/ciruits-guidés" ||
    pathname === "/circuit/circuits-guidés"
  ) {
    return NextResponse.redirect(new URL("/circuits/circuits-guides", request.url), 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/circuits/:path*", "/circuit/:path*"],
};