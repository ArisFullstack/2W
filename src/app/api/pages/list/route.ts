import { prisma } from "@/common/configs/prisma";
import { ROLEBASE } from "@/common/constants/role.constant";
import { withAuthorization } from "@/common/middleware/authorization";
import { withErrorHandling } from "@/common/middleware/error.middleware";

export const GET = withAuthorization([ROLEBASE.admin, ROLEBASE.controller])(
  withErrorHandling(async (req) => {
    const { searchParams } = req.nextUrl;
    const domain = searchParams.get("domain") || undefined;
    const pageIndex = parseInt(searchParams.get("pageIndex") || "1", 10);
    const pageSize = parseInt(searchParams.get("pageSize") || "10", 10);
    const skip = pageIndex * pageSize;

    const [data, total] = await Promise.all([
      prisma.pages.findMany({
        where: {
          OR: [{ domain: domain }, { domain: "all" }],
        },
        skip: skip,
        take: pageSize,
        orderBy: {
          createdAt: "desc",
        },
        select: {
          id: true,
          name: true,
          path: true,
          views: true,
          status: true,
          group: true,
          domain: true,
          createdAt: true,
          updatedAt: true,
        },
      }),
      prisma.pages.count({
        where: {
          OR: [{ domain: domain }, { domain: "all" }],
        },
      }),
    ]);

    return Response.json({
      rows: data,
      rowCount: total,
      pageCount: Math.ceil(total / 10),
    });
  })
);
