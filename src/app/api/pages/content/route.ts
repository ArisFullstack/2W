import { withErrorHandling } from "@/common/middleware/error.middleware";
import { prisma } from "@/common/configs/prisma";
import { BadRequestException } from "@/common/res/error.response";

export const GET = withErrorHandling(async (req) => {
  const searchParams = new URL(req.url).searchParams;
  const path = searchParams.get("path");
  const domain = searchParams.get("domain");

  if (!path) {
    throw new BadRequestException("Invalid path");
  }

  const page = await prisma.pages.findFirst({
    where: {
      path: path,
      OR: [{ domain: domain }, { domain: "all" }],
    },
    select: {
      id: true,
      status: true,
      content: true,
    },
  });

  if (!page) {
    throw new BadRequestException("Page not found");
  }

  if (page.status == "DRAFT") {
    return Response.json({
      content: "DRAFT",
    });
  }

  await prisma.pages.update({
    where: { id: page.id },
    data: { views: { increment: 1 } },
  });

  return Response.json(page);
});
