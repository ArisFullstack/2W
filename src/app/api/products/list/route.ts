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
      prisma.products.findMany({
        where: {
          domain: domain,
        },
        skip: skip,
        take: pageSize,
        orderBy: {
          createdAt: "desc",
        },
      }),
      prisma.products.count({
        where: {
          domain: domain,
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
