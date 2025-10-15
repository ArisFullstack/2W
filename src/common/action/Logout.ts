"use server";

import { signOut } from "@/auth";
import { getPathname } from "@/i18n/routing";
import { defaultAuthRoute } from "@/common/configs/routes";

export async function handleSignOut(locale: string) {
  await signOut({
    redirectTo: getPathname({ locale, href: defaultAuthRoute }),
  });
}
