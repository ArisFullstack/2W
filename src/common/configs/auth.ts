import Credentials from "next-auth/providers/credentials";
import { type NextAuthConfig } from "next-auth";
import { prisma } from "./prisma";
import { comparePassword } from "../utils/bcrypt";
import { InvalidCredentials } from "../res/error.response";
import { getLocale, getTranslations } from "next-intl/server";

interface Credentials {
  email: string;
  password: string;
}

export default {
  providers: [
    Credentials({
      async authorize(credentials) {
        const email = credentials.email as string;
        const password = credentials.password as string;
        const locale = await getLocale();
        const cr = await getTranslations({ locale, namespace: "API.ERROR" });

        // Find user
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) throw new InvalidCredentials(cr("GLOBAL.USER_NOT_FOUND"));

        // Check password
        const passwordMatch = await comparePassword(password, user.password);
        if (!passwordMatch) throw new InvalidCredentials(cr("GLOBAL.INCORRECT_PASSWORD"));
        return user;
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }: { token: any; user: any }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    session({ session, token }: { session: any; token: any }) {
      session.user.id = token.id;
      session.user.role = token.role;
      return session;
    },
  },
} satisfies NextAuthConfig;
