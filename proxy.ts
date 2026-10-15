import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const selectedLocale = request.cookies.get("suntrail-locale")?.value;

  // Unprefixed visits default to French and honor a language chosen in the switcher.
  if (pathname === "/") {
    const frenchHome = request.nextUrl.clone();
    frenchHome.pathname = selectedLocale === "en" ? "/en" : "/fr";
    return NextResponse.redirect(frenchHome);
  }

  // Treat an English URL as the default only after the visitor chose English.
  if (/^\/en(?:\/|$)/.test(pathname) && selectedLocale !== "en") {
    const frenchPath = request.nextUrl.clone();
    frenchPath.pathname = pathname.replace(/^\/en(?=\/|$)/, "/fr");
    return NextResponse.redirect(frenchPath);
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
