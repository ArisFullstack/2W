import { loginSchema } from "@/common/schemas/auth.schemas";
import { withErrorHandling } from "@/common/middleware/error.middleware";
import { signIn } from "@/auth";

export const POST = withErrorHandling(async (req) => {
  const body = await req.json();

  // Validation
  const data = loginSchema().parse(body);

  await signIn("credentials", {
    ...data,
    redirect: false,
  });

  return Response.json({
    message: "Login successful",
  });
});
