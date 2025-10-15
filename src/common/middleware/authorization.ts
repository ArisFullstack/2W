import { auth } from "@/auth";
import { StatusCodes } from "http-status-codes";
import { getLocale, getTranslations } from "next-intl/server";

export const withAuthorization =
  (allowedRoles: string[]) => (handler: (req: any) => Promise<Response>) =>
    auth(async (req: any) => {
      const locale = await getLocale();
      const auth = await getTranslations({ locale, namespace: "API.ERROR" });

      if (!req.auth)
        return Response.json(
          { message: auth("GLOBAL.UNAUTHORIZED") },
          { status: StatusCodes.UNAUTHORIZED }
        );

      if (!allowedRoles.includes(req.auth.user.role)) {
        return Response.json({ message: auth("GLOBAL.FORBIDDEN") }, { status: StatusCodes.FORBIDDEN });
      }

      return handler(req);
    });
