import { NextRequest, NextResponse } from "next/server";
import { localeCookieName, locales } from "@/lib/i18n";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const lang = url.searchParams.get("lang");
  const redirectTo = url.searchParams.get("redirect") || "/";
  const safeRedirect = redirectTo.startsWith("/") ? redirectTo : "/";
  const locale = locales.includes(lang as (typeof locales)[number]) ? (lang as (typeof locales)[number]) : "en";

  const response = NextResponse.redirect(new URL(safeRedirect, request.url));
  response.cookies.set(localeCookieName, locale, {
    httpOnly: false,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365
  });

  return response;
}
