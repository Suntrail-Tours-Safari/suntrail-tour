import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const selectedLocale = request.cookies.get("suntrail-locale")?.value;

  // Keep the visitor's selected language when legacy or raw links omit the locale prefix.
  if (selectedLocale === "en" && !/^\/(?:fr|en)(?:\/|$)/.test(pathname)) {
    const englishPath = request.nextUrl.clone();
    englishPath.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
    return NextResponse.redirect(englishPath);
  }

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

  return handleI18nRouting(request);
}

export const config = {
  matcher: [
    "/((?!api|_next|_vercel|.*\\..*).*)",
    "/circuits/:path*",
    "/circuit/:path*",
  ],
};
