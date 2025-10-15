import NextAuth from "next-auth";
import { routing } from "@/i18n/routing";
import authConfig from "@/common/configs/auth";
import createMiddleware from "next-intl/middleware";
import {
  authRoutes,
  defaultAuthRoute,
  defaultLoggedInRoute,
  privateRoutes,
  rolePermissions,
} from "@/common/configs/routes";
import { listWorkSpace } from "./common/api/workspace.api";

const { auth } = NextAuth(authConfig);
const intlMiddleware = createMiddleware(routing);

export default auth(async (req) => {
  const { nextUrl, cookies } = req;
  const host = req.nextUrl.origin;
  const user = req.auth?.user;
  const pathname = nextUrl.pathname;
  const role = user?.role as keyof typeof rolePermissions;
  const isLoggedIn = req.auth && typeof user === "object";
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));
  const isPrivateRoute = privateRoutes.some((route) => pathname.startsWith(route));
  const hasPermission = rolePermissions[role]?.some((route) => pathname.startsWith(route));

  // Traffic
  if (!cookies.get("traffic")) {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0] ||
      req.headers.get("cf-connecting-ip") ||
      "Unknown";
    const userAgent = req.headers.get("user-agent") || "Unknown";
    await fetch(`${host}/api/traffic`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ip, userAgent }),
    });
  }

  // Check is logged in
  if (isLoggedIn && isAuthRoute) {
    return Response.redirect(`${host}${defaultLoggedInRoute}`);
  }

  // Check private route
  if (!isLoggedIn && isPrivateRoute) {
    return Response.redirect(`${host}${defaultAuthRoute}`);
  }

  // Check permission
  if (!hasPermission && isPrivateRoute) {
    return Response.redirect(`${host}`);
  }

  // ✅ Check for domain param on private routes
  if (isPrivateRoute) {
    const workspace: any[] = await listWorkSpace();
    const domains = workspace.map((w) => w.domain);
    const currentDomain = nextUrl.searchParams.get("domain");

    if (!currentDomain || !domains.includes(currentDomain)) {
      const newUrl = new URL(nextUrl.href);
      newUrl.searchParams.set("domain", workspace[0]?.domain);
      return Response.redirect(newUrl);
    }
  }

  // Set traffic cookie
  const res = intlMiddleware(req);
  if (!cookies.get("traffic")) {
    res.cookies.set("traffic", "1", {
      maxAge: 86400,
      httpOnly: true,
    });
  }

  return res;
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|uploads|assets).*)"],
};
