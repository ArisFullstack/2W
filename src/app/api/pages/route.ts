import { ROLEBASE } from "@/common/constants/role.constant";
import { withErrorHandling } from "@/common/middleware/error.middleware";
import { withAuthorization } from "@/common/middleware/authorization";
import { pageSchema, pageSchemaPut } from "@/common/schemas/page.shemas";
import { prisma } from "@/common/configs/prisma";
import { BadRequestException } from "@/common/res/error.response";
import { deleteData } from "../_global";
import { revalidatePath } from "next/cache";

const types = {
  edit: "edit",
  content: "content",
};

export const GET = withAuthorization([ROLEBASE.admin, ROLEBASE.controller])(
  withErrorHandling(async (req) => {
    const searchParams = new URL(req.url).searchParams;
    const type = searchParams.get("type");
    const path = searchParams.get("path");
    const domain = searchParams.get("domain") || "";

    if (!type || !Object.values(types).includes(type)) {
      throw new BadRequestException("Invalid type");
    }

    if (!path) {
      throw new BadRequestException("Invalid path");
    }

    if (!domain) {
      throw new BadRequestException("Invalid domain");
    }

    const page = await prisma.pages.findFirst({
      where: {
        OR: [{ domain: domain }, { domain: "all" }],
        path: path,
      },
      select: {
        id: true,
        name: true,
        edit: type === types.edit ? true : undefined,
        content: type === types.content ? true : undefined,
      },
    });

    if (!page) {
      throw new BadRequestException("Page not found");
    }

    return Response.json(page);
  })
);

export const POST = withAuthorization([ROLEBASE.admin, ROLEBASE.controller])(
  withErrorHandling(async (req) => {
    const body = await req.json();
    const data = pageSchema().parse(body);

    const oldPage = await prisma.pages.findFirst({
      where: {
        OR: [{ name: data.name }, { path: data.path }],
      },
    });

    if (oldPage) {
      return Response.json({ message: "Page already exists" }, { status: 400 });
    }

    await prisma.pages.create({
      data,
    });
    return Response.json({ message: "Page created successfully" });
  })
);

export const PUT = withAuthorization([ROLEBASE.admin, ROLEBASE.controller])(
  withErrorHandling(async (req) => {
    const searchParams = new URL(req.url).searchParams;
    const path = searchParams.get("path");
    const type = searchParams.get("type") || "page";

    if (!path) {
      throw new BadRequestException("Invalid path");
    }

    const body = await req.json();
    const data = pageSchemaPut().parse(body);

    if (type === "page") {
      const page = await prisma.pages.findFirst({
        where: {
          path: path,
          OR: [{ domain: data.domain }, { domain: "all" }],
        },
        select: {
          id: true,
        },
      });

      if (!page) {
        throw new BadRequestException("Page not found");
      }

      const pageData = await prisma.pages.update({
        where: {
          id: page.id,
        },
        data: {
          ...data,
          seo: data?.edit?.custom?.globalPageSettings || undefined,
        },
        select: {
          id: true,
          path: true,
        },
      });

      if (path === "/trang-chu") {
        revalidatePath("/");
        revalidatePath("/trang-chu");
      }

      revalidatePath(path);
      return Response.json({ message: "Page updated successfully", path: pageData.path });
    }

    if (type === "layout") {
      const existingLayout = await prisma.dynamic.findFirst({
        where: {
          type: type,
          domain: data.domain,
        },
        select: { data: true, id: true },
      });

      const layout = await prisma.dynamic.upsert({
        where: { id: existingLayout?.id },
        update: {
          type: type,
          domain: data.domain,
          data: {
            edit: data.edit,
            content: data.content,
            seo: data?.edit?.custom?.globalPageSettings
              ? data?.edit?.custom?.globalPageSettings
              : existingLayout?.data?.seo,
          },
        },
        create: {
          type: type,
          domain: data.domain,
          data: {
            edit: data.edit,
            content: data.content,
            seo: data.seo,
          },
        },
      });

      return Response.json(layout);
    }

    return Response.json({ message: "Invalid type" }, { status: 400 });
  })
);

export const DELETE = withAuthorization([ROLEBASE.admin, ROLEBASE.controller])(
  withErrorHandling(async (req) => {
    await deleteData({
      model: "pages",
      searchParams: new URL(req.url).searchParams,
    });

    return Response.json({ message: "Page deleted successfully" });
  })
);
