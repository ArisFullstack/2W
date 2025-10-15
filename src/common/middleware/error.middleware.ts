import { ZodError } from "zod";
import { ErrorResponse } from "@/common/res/response";
import { getLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { StatusCodes } from "http-status-codes";
import { AuthError } from "next-auth";

export function withErrorHandling(handler: (req: any) => Promise<Response>) {
  return async (req: any) => {
    const locale = await getLocale();
    const t = await getTranslations({ locale, namespace: "API.ERROR.GLOBAL" });
    try {
      return await handler(req);
    } catch (error) {
      // Error Auth
      if (error instanceof AuthError) {
        return Response.json({ message: error.message }, { status: StatusCodes.UNAUTHORIZED });
      }

      // Error JSON
      if (error instanceof SyntaxError) {
        return Response.json({ message: t("INVALID_JSON_FORMAT") }, { status: StatusCodes.BAD_REQUEST });
      }

      // Error Zod
      if (error instanceof ZodError) {
        const errors = error.issues.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        }));
        return Response.json(
          { message: t("VALIDATION_ERROR"), errors },
          { status: StatusCodes.BAD_REQUEST }
        );
      }

      // Error Response
      if (error instanceof ErrorResponse) {
        return Response.json(
          { message: error.message },
          { status: error.statusCode || StatusCodes.BAD_REQUEST }
        );
      }

      // Error Global
      return Response.json(
        { message: t("INTERNAL_SERVER_ERROR"), error },
        { status: StatusCodes.INTERNAL_SERVER_ERROR }
      );
    }
  };
}
