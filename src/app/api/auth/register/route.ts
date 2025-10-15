import { ROLEBASE } from "@/common/constants/role.constant";
import { prisma } from "@/common/configs/prisma";
import { hashPassword } from "@/common/utils/bcrypt";
import { registerSchema } from "@/common/schemas/auth.schemas";
import { BadRequestException } from "@/common/res/error.response";
import { withErrorHandling } from "@/common/middleware/error.middleware";
import { getTranslationApi } from "@/app/api/_global/getTranslation";

export const POST = withErrorHandling(async (req) => {
  const body = await req.json();
  const { trForm, trApi } = await getTranslationApi();

  // Validation
  const data = registerSchema().parse(body);

  // Check user existence
  const existingUser = await prisma.user.findFirst({
    where: { OR: [{ email: data.email }, { phone: data.phone }] },
  });
  if (existingUser) {
    const field = existingUser.email === data.email ? "FIELD.EMAIL" : "FIELD.PHONE";
    throw new BadRequestException(trApi("EXISTED", { field: trForm(field) }));
  }

  // Create user
  await prisma.user.create({
    data: { ...data, role: ROLEBASE.user, password: await hashPassword(data.password) },
  });

  return Response.json({ message: "Tạo tài khoản thành công" });
});
