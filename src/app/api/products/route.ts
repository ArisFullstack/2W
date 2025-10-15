import { prisma } from "@/common/configs/prisma";
import { withAuthorization } from "@/common/middleware/authorization";
import { withErrorHandling } from "@/common/middleware/error.middleware";
import { deleteData } from "../_global";
import { BadRequestException } from "@/common/res/error.response";
import { ROLEBASE } from "@/common/constants/role.constant";
import { productSchema } from "@/common/schemas/product.schemas";

export const GET = withErrorHandling(async () => {
  const products = await prisma.products.findMany();
  return Response.json(products);
});

export const POST = withAuthorization([ROLEBASE.admin, ROLEBASE.controller])(
  withErrorHandling(async (req) => {
    const body = await req.json();
    const data = productSchema().parse(body);

    const oldGroup = await prisma.products.findFirst({
      where: {
        name: data.name,
      },
    });

    if (oldGroup) {
      return Response.json({ message: "Page already exists" }, { status: 400 });
    }

    const newGroup = await prisma.products.create({
      data: data,
    });
    return Response.json(newGroup);
  })
);

export const PUT = withAuthorization([ROLEBASE.admin, ROLEBASE.controller])(
  withErrorHandling(async (req) => {
    const body = await req.json();
    const searchParams = new URL(req.url).searchParams;
    const id = searchParams.get("id") || "";
    const data = productSchema().parse(body);

    const oldGroup = await prisma.products.findFirst({
      where: {
        id: id,
      },
    });

    if (!oldGroup) {
      return Response.json({ message: "Page not found" }, { status: 400 });
    }

    await prisma.products.update({
      where: {
        id: id,
      },
      data: data,
    });

    return Response.json({
      message: "Update successfully",
    });
  })
);

export const DELETE = withAuthorization([ROLEBASE.admin, ROLEBASE.controller])(
  withErrorHandling(async (req) => {
    const data = await deleteData({
      model: "products",
      searchParams: new URL(req.url).searchParams,
    });

    if (!data) {
      throw new BadRequestException("Not found");
    }

    return Response.json(data);
  })
);
