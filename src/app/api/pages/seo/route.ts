import { withErrorHandling } from "@/common/middleware/error.middleware";
import { prisma } from "@/common/configs/prisma";
import { BadRequestException } from "@/common/res/error.response";

export const GET = withErrorHandling(async (req) => {
  const searchParams = new URL(req.url).searchParams;
  const path = searchParams.get("path");
  const domain = searchParams.get("domain") || "";

  if (!path) {
    throw new BadRequestException("Invalid path");
  }

  // Lấy layout chung
  const layout = await prisma.dynamic.findFirst({
    where: { type: "layout", domain: domain },
    select: { data: true },
  });

  // Lấy thông tin trang theo path
  const page = await prisma.pages.findFirst({
    where: { path, OR: [{ domain: domain }, { domain: "all" }], status: "PUBLISHED" },
    select: {
      seo: true,
      name: true,
    },
  });

  if (!page) {
    return Response.json({ seo: layout?.data?.seo });
  }

  // Gộp dữ liệu: nếu field nào rỗng thì lấy từ layout
  const mergedSeo = {
    title: page.seo?.title || layout?.data?.seo?.title,
    slug: page.seo?.slug ?? layout?.data?.seo?.slug,
    description: page.seo?.description || layout?.data?.seo?.description,
    favicon: page.seo?.favicon || layout?.data?.seo?.favicon,
    keywords: page.seo?.keywords || layout?.data?.seo?.keywords,
    socialTitle: page.seo?.socialTitle || layout?.data?.seo?.socialTitle,
    socialImage: page.seo?.socialImage || layout?.data?.seo?.socialImage,
    socialDescription: page.seo?.socialDescription || layout?.data?.seo?.socialDescription,
    customCodeBody: page.seo?.customCodeBody || layout?.data?.seo?.customCodeBody,
  };

  return Response.json({ seo: mergedSeo, name: page.name });
});
