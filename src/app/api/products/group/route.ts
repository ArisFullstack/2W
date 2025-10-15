import { prisma } from "@/common/configs/prisma";
import { withAuthorization } from "@/common/middleware/authorization";
import { withErrorHandling } from "@/common/middleware/error.middleware";
import { BadRequestException } from "@/common/res/error.response";
import { ROLEBASE } from "@/common/constants/role.constant";
import { deleteData } from "../../_global";
import { groupPagechema } from "@/common/schemas/page.shemas";

export const GET = withErrorHandling(async () => {
  const products = await prisma.categoryProducts.findMany();
  return Response.json(products);
});

export const POST = withAuthorization([ROLEBASE.admin, ROLEBASE.controller])(
  withErrorHandling(async (req) => {
    const body = await req.json();
    const data = groupPagechema().parse(body);

    const oldGroup = await prisma.categoryProducts.findFirst({
      where: {
        name: data.name,
      },
    });

    if (oldGroup) {
      return Response.json({ message: "Page already exists" }, { status: 400 });
    }

    const newGroup = await prisma.categoryProducts.create({
      data: {
        name: data.name,
        path: data.path,
      },
    });
    return Response.json(newGroup);
  })
);

export const DELETE = withAuthorization([ROLEBASE.admin, ROLEBASE.controller])(
  withErrorHandling(async (req) => {
    const data = await deleteData({
      model: "categoryProducts",
      searchParams: new URL(req.url).searchParams,
    });

    if (!data) {
      throw new BadRequestException("Not found");
    }

    return Response.json(data);
  })
);
