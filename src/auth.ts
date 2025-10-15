import NextAuth from "next-auth";

import authConfig from "@/common/configs/auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/common/configs/prisma";

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  ...authConfig,
});
