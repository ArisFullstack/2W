import { ROLEBASE } from "@/common/constants/role.constant";
import { withErrorHandling } from "@/common/middleware/error.middleware";
import { withAuthorization } from "@/common/middleware/authorization";
import { BadRequestException } from "@/common/res/error.response";
import { prisma } from "@/common/configs/prisma";

//withAuthorization([ROLEBASE.admin, ROLEBASE.controller]);
export const GET = withErrorHandling(async (req) => {
  const { searchParams } = new URL(req.url);
  const domain = searchParams.get("domain") || "";

  const layout = await prisma.dynamic.findFirst({
    where: {
      type: "layout",
      domain: domain,
    },
    select: {
      data: true,
    },
  });

  if (!layout) {
    throw new BadRequestException("Layout not found");
  }
  return Response.json(layout?.data?.edit);
});
