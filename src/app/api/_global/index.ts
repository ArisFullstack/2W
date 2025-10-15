import { prisma } from "@/common/configs/prisma";

type PrismaModelName = keyof typeof prisma;

interface GetListParams {
  model: PrismaModelName;

  searchableFields?: string[];
  select?: Record<string, boolean>;
  orderBy?: Record<string, any>;
}

export async function getList({
  model,
  searchParams,
  searchableFields,
  select,
  orderBy = { createdAt: "desc" },
}: Omit<GetListParams, "pageIndex" | "pageSize" | "search"> & { searchParams: URLSearchParams }) {
  const search = searchParams.get("search") || "";
  const pageIndex = parseInt(searchParams.get("pageIndex") || "1", 10);
  const pageSize = parseInt(searchParams.get("pageSize") || "10", 10);
  const skip = pageIndex * pageSize;
  const prismaModel = prisma[model] as any;

  let where = {};
  if (search && searchableFields?.length) {
    where = {
      OR: searchableFields.map((field) => ({
        [field]: { contains: search, mode: "insensitive" },
      })),
    };
  }

  const [data, total] = await Promise.all([
    prismaModel.findMany({ where, skip, take: pageSize, orderBy, select }),
    prismaModel.count({ where }),
  ]);

  return { rows: data, rowCount: total, pageCount: Math.ceil(total / pageSize) };
}

export async function deleteData({
  model,
  searchParams,
}: {
  model: PrismaModelName;
  searchParams: URLSearchParams;
}) {
  const id = searchParams.get("id");
  if (!id) {
    throw new Error("Invalid id");
  }

  const prismaModel = prisma[model] as any;
  const data = await prismaModel.delete({ where: { id } });
  return data;
}
