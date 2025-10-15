import { locales } from "./locales";
import { getPathname } from "@/i18n/routing";

const privatePathNames = ["/account", "/dashboard", "/website", "/editor", "/checkout", "/edit"];
const authPathNames = ["/login", "/register", "/verify", "/password"];
const privateRoutes = locales.flatMap((locale) =>
  privatePathNames.map((href) => getPathname({ locale, href }))
);
const authRoutes = locales.flatMap((locale) =>
  authPathNames.map((href) => getPathname({ locale, href }))
);

const rolePermissions = {
  admin: privateRoutes,
  controller: ["/website", "/checkout"],
  user: ["/user", "/checkout"],
};

const defaultAuthRoute = `/login`;
const defaultLoggedInRoute = `/dashboard`;

export { privateRoutes, authRoutes, defaultLoggedInRoute, defaultAuthRoute, rolePermissions };
