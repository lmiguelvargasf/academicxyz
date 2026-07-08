import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { defaultLocale, resolveLocale } from "./lib/i18n";

export function middleware(request: NextRequest) {
  const langParam = request.nextUrl.searchParams.get("lang");
  const locale = resolveLocale(langParam ?? defaultLocale);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", locale);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
