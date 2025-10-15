import { prisma } from "@/common/configs/prisma";
import { withErrorHandling } from "@/common/middleware/error.middleware";

export const GET = withErrorHandling(async (req) => {
  const { searchParams } = req.nextUrl;
  const group = searchParams.get("group") || undefined;
  const domain = searchParams.get("domain") || undefined;

  const pages = await prisma.pages.findMany({
    where: {
      group: {
        path: group,
      },
      OR: [{ domain: domain }, { domain: "all" }],
    },
    orderBy: {
      createdAt: "desc",
    },
    select: {
      name: true,
      path: true,
      seo: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return Response.json(pages);
});
