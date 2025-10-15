import { withErrorHandling } from "@/common/middleware/error.middleware";
import { BadRequestException } from "@/common/res/error.response";
import { prisma } from "@/common/configs/prisma";

export const GET = withErrorHandling(async (req) => {
  const searchParams = new URL(req.url).searchParams;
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
  return Response.json({
    content: layout?.data?.content,
    seo: layout?.data?.seo,
  });
});
