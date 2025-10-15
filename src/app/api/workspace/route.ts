import { prisma } from "@/common/configs/prisma";
import { ROLEBASE } from "@/common/constants/role.constant";
import { withAuthorization } from "@/common/middleware/authorization";
import { withErrorHandling } from "@/common/middleware/error.middleware";
import { BadRequestException } from "@/common/res/error.response";
import { workSpaceSchema } from "@/common/schemas/workspace.schemas";

export const GET = withErrorHandling(async () => {
  const workspaces = await prisma.workspaces.findMany();
  return Response.json(workspaces);
});

export const POST = withAuthorization([ROLEBASE.admin, ROLEBASE.controller, ROLEBASE.user])(
  withErrorHandling(async (req) => {
    const body = await req.json();
    const data = workSpaceSchema().parse(body);

    const existingWorkspace = await prisma.workspaces.findFirst({
      where: {
        OR: [{ name: data.name }, { domain: data.domain }],
      },
    });

    if (existingWorkspace) {
      throw new BadRequestException("Workspace with the same name or domain already exists.");
    }

    await prisma.workspaces.create({
      data,
    });
    return Response.json({
      message: "Workspace created successfully",
    });
  })
);

export const PUT = withAuthorization([ROLEBASE.admin, ROLEBASE.controller, ROLEBASE.user])(
  withErrorHandling(async (req) => {
    const { searchParams } = req.nextUrl;
    const id = searchParams.get("id");

    if (!id) {
      throw new BadRequestException("Id is required.");
    }

    const body = await req.json();
    const data = workSpaceSchema().parse(body);

    const workspace = await prisma.workspaces.findUnique({
      where: {
        id: id,
      },
    });

    if (!workspace) {
      throw new BadRequestException("Workspace not found.");
    }

    await prisma.workspaces.update({
      where: {
        id: id,
      },
      data,
    });
    return Response.json({
      message: "Workspace updated successfully",
    });
  })
);

export const DELETE = withAuthorization([ROLEBASE.admin, ROLEBASE.controller, ROLEBASE.user])(
  withErrorHandling(async (req) => {
    const { searchParams } = req.nextUrl;
    const id = searchParams.get("id");

    if (!id) {
      throw new BadRequestException("Id is required.");
    }

    // Delete the workspace
    const delWorkspace = await prisma.workspaces.delete({
      where: {
        id: id,
      },
    });

    if (!delWorkspace) {
      throw new BadRequestException("Workspace not found.");
    }

    return Response.json({
      message: "Workspace updated successfully",
    });
  })
);
