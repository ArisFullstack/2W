import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import { ROLEBASE } from "@/common/constants/role.constant";
import { withErrorHandling } from "@/common/middleware/error.middleware";
import { withAuthorization } from "@/common/middleware/authorization";

const prisma = new PrismaClient();

export const POST = withAuthorization([ROLEBASE.admin, ROLEBASE.controller])(
  withErrorHandling(async (req) => {
    const searchParams = new URL(req.url).searchParams;
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ message: "Page ID is required" }, { status: 400 });
    }

    // Find the original page
    const originalPage = await prisma.pages.findUnique({
      where: { id },
    });

    if (!originalPage) {
      return NextResponse.json({ message: "Page not found" }, { status: 404 });
    }

    const data = {
      ...originalPage,
      id: undefined,
      views: undefined,
      createdAt: undefined,
      updatedAt: undefined,
    };

    // Create a copy with a unique name and path
    const copiedPage = await prisma.pages.create({
      data: {
        ...data,
        name: `${originalPage.name} (Copy)`,
        path: `${originalPage.path}-copy`,
      },
    });

    return NextResponse.json({
      message: "Page copied successfully",
      data: copiedPage,
    });
  })
);
