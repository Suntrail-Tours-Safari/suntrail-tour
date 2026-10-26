import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);
const englishPathRewrites = [
  ["/engagements/notre-equipe", "/our-team"],
  ["/engagements/notre-agence", "/our-agency"],
  ["/engagements/a-propos", "/about"],
  ["/demande-devis", "/request-a-quote"],
  ["/circuits", "/tours"],
] as const;

function getEnglishPath(pathname: string) {
  return englishPathRewrites.reduce((path, [frenchPath, englishPath]) => {
    if (path === frenchPath || path.startsWith(`${frenchPath}/`)) {
      return `${englishPath}${path.slice(frenchPath.length)}`;
    }
    return path;
  }, pathname);
}

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const selectedLocale = request.cookies.get("suntrail-locale")?.value;

  if (pathname.startsWith("/en/")) {
    const englishPath = getEnglishPath(pathname.slice(3));
    if (englishPath !== pathname.slice(3)) {
      const localizedUrl = request.nextUrl.clone();
      localizedUrl.pathname = `/en${englishPath}`;
      return NextResponse.redirect(localizedUrl, 308);
    }
  }

  // Keep the visitor's selected language when legacy or raw links omit the locale prefix.
  if (selectedLocale === "en" && !/^\/(?:fr|en)(?:\/|$)/.test(pathname)) {
    const englishPath = request.nextUrl.clone();
    englishPath.pathname =
      pathname === "/" ? "/en" : `/en${getEnglishPath(pathname)}`;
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
    "/circuits/:path*",
    "/circuit/:path*",
    "/((?!api|studio|admin|_next|_vercel|.*\\..*).*)",
  ],
};
