import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";
import { pathnames } from "@/common/configs/pathnames";
import { defaultLocale, locales } from "@/common/configs/locales";

export const routing = defineRouting({
  locales,
  pathnames,
  defaultLocale,
  localePrefix: "as-needed",
});

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
