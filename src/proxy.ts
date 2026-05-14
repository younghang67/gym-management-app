import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// ─── Route Definitions ────────────────────────────────────────────────────────

const PROTECTED_ROUTES = ["/dashboard", "/profile", "/settings", "/register"];
const AUTH_ROUTES = ["/login"];

// Redirect targets — single source of truth
const HOME_ROUTE = "/dashboard";
const LOGIN_ROUTE = "/login";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function matchesRoutes(pathname: string, routes: string[]): boolean {
  return routes.some((route) => pathname.startsWith(route));
}

/**
 * Lightweight JWT expiry check.
 * Only checks expiration time — signature verification
 * should happen in your backend/API layer.
 */
function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));

    return typeof payload.exp === "number" && payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
}

function isValidToken(token?: string): boolean {
  return Boolean(token) && !isTokenExpired(token!);
}

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;

  const isProtectedRoute = matchesRoutes(pathname, PROTECTED_ROUTES);
  const isAuthRoute = matchesRoutes(pathname, AUTH_ROUTES);
  const authenticated = isValidToken(token);

  // Authenticated users should not access auth pages
  if (isAuthRoute && authenticated) {
    return NextResponse.redirect(new URL(HOME_ROUTE, request.url));
  }

  // Unauthenticated users trying to access protected routes
  if (isProtectedRoute && !authenticated) {
    const loginUrl = new URL(LOGIN_ROUTE, request.url);
    loginUrl.searchParams.set("returnTo", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// ─── Config ───────────────────────────────────────────────────────────────────
export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/settings/:path*", "/login", "/register"],
};
