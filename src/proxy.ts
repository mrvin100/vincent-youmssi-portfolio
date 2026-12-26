import { NextResponse, type NextRequest } from "next/server";

import { DEFAULT_LANG, LANGS } from "@/lib/i18n";

const PREFIXED = LANGS.filter((lang) => lang !== DEFAULT_LANG);

/**
 * English is served from the root and French from /fr, while both render from
 * the same [lang] route tree. Unprefixed requests are rewritten to the default
 * language (the visitor keeps the clean URL), and an explicit /en prefix
 * redirects to the root so a page is never reachable at two addresses.
 */
export default function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === `/${DEFAULT_LANG}` || pathname.startsWith(`/${DEFAULT_LANG}/`)) {
    const stripped = pathname.slice(DEFAULT_LANG.length + 1) || "/";
    return NextResponse.redirect(new URL(`${stripped}${search}`, request.url), 308);
  }

  if (PREFIXED.some((lang) => pathname === `/${lang}` || pathname.startsWith(`/${lang}/`))) {
    return NextResponse.next();
  }

  return NextResponse.rewrite(
    new URL(`/${DEFAULT_LANG}${pathname === "/" ? "" : pathname}${search}`, request.url),
  );
}

export const config = {
  /**
   * Everything except Next internals, the generated resume, SEO files and
   * anything with a file extension, which are served as-is in both languages.
   */
  matcher: ["/((?!_next/|resume\.pdf|robots\.txt|sitemap\.xml|favicon\.ico|.*\.[\w]+$).*)"],
};
