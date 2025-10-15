import { getList } from "@/app/api/_global";
import { ROLEBASE } from "@/common/constants/role.constant";
import { withAuthorization } from "@/common/middleware/authorization";
import { withErrorHandling } from "@/common/middleware/error.middleware";

export const GET = withAuthorization([ROLEBASE.admin, ROLEBASE.controller])(
  withErrorHandling(async (req) => {
    const { searchParams } = req.nextUrl;
    const result = await getList({
      model: "user",
      searchParams,
      select: {
        id: true,
        name: true,
        email: true,
        verified: true,
        role: true,
        phone: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return Response.json(result);
  })
);
