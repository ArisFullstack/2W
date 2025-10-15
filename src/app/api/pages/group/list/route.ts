import { getList } from "@/app/api/_global";
import { ROLEBASE } from "@/common/constants/role.constant";
import { withAuthorization } from "@/common/middleware/authorization";
import { withErrorHandling } from "@/common/middleware/error.middleware";

export const GET = withAuthorization([ROLEBASE.admin, ROLEBASE.controller])(
  withErrorHandling(async (req) => {
    const { searchParams } = req.nextUrl;
    const result = await getList({
      model: "pageGroups",
      searchParams,
      searchableFields: ["name", "path"],
    });

    return Response.json(result);
  })
);
